import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { buildSitemap } from "./lib/sitemap";
import { localizeNotFoundHtml } from "./lib/not-found";

/** Chỉ host production được lập chỉ mục; mọi host khác (workers.dev, preview, localhost) gắn noindex. */
const PRODUCTION_HOST = "bkaitech.vn";

function withIndexingPolicy(response: Response, host: string): Response {
  if (host === PRODUCTION_HOST) return response;
  const res = new Response(response.body, response);
  res.headers.set("x-robots-tag", "noindex, nofollow");
  return res;
}

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
// Khóa xem thử bằng mật khẩu (HTTP Basic Auth). Chỉ bật khi Cloudflare có secret SITE_PASSWORD;
// chạy ở máy (npm run dev) không có biến này nên không bị hỏi. Tên đăng nhập lấy từ SITE_USER, mặc định "bkai".
type LockEnv = { SITE_USER?: string; SITE_PASSWORD?: string };

function isAuthorized(request: Request, env: LockEnv): boolean {
  const password = env.SITE_PASSWORD;
  if (!password) return true;
  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return false;
  let decoded = "";
  try {
    decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
  } catch {
    return false;
  }
  const sep = decoded.indexOf(":");
  const user = decoded.slice(0, sep);
  const pass = decoded.slice(sep + 1);
  return sep > 0 && safeEqual(user, env.SITE_USER || "bkai") && safeEqual(pass, password);
}

function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    if (!isAuthorized(request, (env ?? {}) as LockEnv)) {
      return new Response("Cần đăng nhập để xem trang này.", {
        status: 401,
        headers: {
          "www-authenticate": 'Basic realm="BKAI website", charset="UTF-8"',
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }
    const url = new URL(request.url);
    // www → non-www (301), chỉ áp dụng khi domain production trỏ về Worker này
    if (url.hostname === `www.${PRODUCTION_HOST}`) {
      url.hostname = PRODUCTION_HOST;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    // Bỏ dấu "/" cuối URL (trừ trang gốc) bằng 301 để mỗi trang chỉ có một URL
    if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
      url.pathname = url.pathname.replace(/\/+$/, "");
      return withIndexingPolicy(Response.redirect(url.toString(), 301), url.hostname);
    }
    if (url.pathname === "/sitemap.xml") {
      return withIndexingPolicy(
        new Response(buildSitemap(), {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        }),
        url.hostname,
      );
    }
    try {
      const handler = await getServerEntry();
      let response = await normalizeCatastrophicSsrResponse(await handler.fetch(request, env, ctx));
      if (response.status === 404 && (response.headers.get("content-type") ?? "").includes("text/html")) {
        // Trang 404: title theo ngôn ngữ và không lập chỉ mục (kể cả trên production)
        const html = localizeNotFoundHtml(await response.text(), url.pathname);
        const headers = new Headers(response.headers);
        headers.delete("content-length");
        headers.set("x-robots-tag", "noindex");
        response = new Response(html, { status: 404, headers });
      }
      return withIndexingPolicy(response, url.hostname);
    } catch (error) {
      console.error(error);
      return withIndexingPolicy(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        url.hostname,
      );
    }
  },
};
