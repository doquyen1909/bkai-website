import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer, BackToTop } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { localeFromPath } from "@/lib/seo";

function NotFoundComponent() {
  const { t, lp } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.common.notFoundTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.common.notFoundDesc}</p>
        <div className="mt-6">
          <Link
            to={lp("/")}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.common.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&subset=vietnamese&display=swap";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BKAI – Giải pháp công nghệ cho nhà máy" },
      { name: "description", content: "BKAI chuẩn hóa quy trình, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất." },
      { name: "author", content: "BKAI JSC" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Favicon vuông (bội số 48px theo khuyến nghị của Google Search) + .ico và icon cho iPhone
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/icons/favicon-96.png", type: "image/png", sizes: "96x96" },
      { rel: "icon", href: "/icons/favicon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png", sizes: "180x180" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Font CSS is preloaded and applied without blocking first paint (display=swap already shows fallback text first).
      { rel: "preload", as: "style", href: FONT_CSS },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});


function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <html lang={localeFromPath(pathname)} suppressHydrationWarning>
      <head>
        {/* Bật class "js" trước khi vẽ để hiệu ứng chữ có trạng thái ẩn ban đầu; nếu app không hydrate
            trong 4 giây (JS lỗi/chặn) thì gỡ class để toàn bộ chữ hiện ra. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');var f=document.createElement('link');f.rel='stylesheet';f.href='"+FONT_CSS+"';document.head.appendChild(f);setTimeout(function(){if(!window.__bkaiHydrated)document.documentElement.classList.remove('js')},4000);",
          }}
        />
        <HeadContent />
        <noscript>
          <link rel="stylesheet" href={FONT_CSS} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useEffect(() => {
    (window as unknown as { __bkaiHydrated?: boolean }).__bkaiHydrated = true;
  }, []);

  return (
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <BackToTop />
        <Toaster position="top-center" />
      </QueryClientProvider>
    </I18nProvider>
  );
}
