import { memo, useEffect, useRef } from "react";

type Vec3 = { x: number; y: number; z: number };

/**
 * Quả cầu mạng lưới dữ liệu 3D chiếu lên Canvas (lấy cảm hứng từ overview-globe 3D của fptsoftware.com).
 * - Các điểm phát sáng trên mặt cầu (Fibonacci sphere)
 * - Đường cong kết nối (arc) và hạt tín hiệu chạy dọc theo đường nối
 * - Xoay tự động + nghiêng nhẹ theo con trỏ chuột; tự dừng khi không active hoặc reduce-motion.
 */
export const OrbitalNetworkCanvas = memo(function OrbitalNetworkCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let radius = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cachedGlow: CanvasGradient | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      cx = width * 0.5;
      cy = height * 0.52;
      radius = Math.min(width, height) * 0.34;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Cache radial gradient khi resize thay vì tạo mới 60 lần/giây
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.25);
      glow.addColorStop(0, "rgba(31, 91, 255, 0.22)");
      glow.addColorStop(0.55, "rgba(14, 165, 233, 0.08)");
      glow.addColorStop(1, "rgba(6, 19, 46, 0)");
      cachedGlow = glow;
    };
    resize();
    window.addEventListener("resize", resize);

    // Tạo 130 điểm phân bố đều trên mặt cầu (Fibonacci lattice)
    const count = 130;
    const points: Vec3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    // Chọn 6 hub nổi bật + 14 cung kết nối giữa các điểm
    const hubs = [14, 34, 56, 78, 98, 114];
    const arcs: { a: number; b: number; t: number; speed: number }[] = [
      { a: 14, b: 56, t: 0.1, speed: 0.0045 },
      { a: 34, b: 78, t: 0.4, speed: 0.0052 },
      { a: 56, b: 98, t: 0.7, speed: 0.0042 },
      { a: 78, b: 114, t: 0.25, speed: 0.0048 },
      { a: 98, b: 14, t: 0.6, speed: 0.0038 },
      { a: 114, b: 34, t: 0.85, speed: 0.005 },
      { a: 14, b: 78, t: 0.5, speed: 0.0036 },
      { a: 34, b: 98, t: 0.2, speed: 0.0044 },
    ];

    let rotY = 0;
    let targetTiltX = 0.18;
    let tiltX = 0.18;
    let pointerOffsetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetTiltX = 0.18 + ny * 0.24;
      pointerOffsetY = nx * 0.35;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const project = (v: Vec3, radius: number, cx: number, cy: number, ry: number, rx: number) => {
      // Xoay quanh trục Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.x * sinY + v.z * cosY;
      // Xoay quanh trục X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      const fov = 3.2;
      const scale = fov / (fov - z2);
      return {
        x: cx + x1 * radius * scale,
        y: cy + y2 * radius * scale,
        z: z2,
        scale,
      };
    };

    let raf = 0;
    const render = () => {
      if (document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(render);
      rotY += 0.0038;
      tiltX += (targetTiltX - tiltX) * 0.05;
      const ry = rotY + pointerOffsetY;

      ctx.clearRect(0, 0, width, height);

      // Vầng sáng lõi quả cầu (dùng gradient đã cache)
      if (cachedGlow) {
        ctx.fillStyle = cachedGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vòng kinh/vĩ tuyến mảnh
      ctx.strokeStyle = "rgba(127, 166, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.stroke();

      // Vẽ cung kết nối (arcs) + hạt sáng chạy dọc cung
      ctx.lineWidth = 1.2;
      for (const arc of arcs) {
        arc.t = (arc.t + arc.speed) % 1;
        const pa = points[arc.a];
        const pb = points[arc.b];
        if (!pa || !pb) continue;

        const p1 = project(pa, radius, cx, cy, ry, tiltX);
        const p2 = project(pb, radius, cx, cy, ry, tiltX);

        const midRaw = {
          x: (pa.x + pb.x) * 0.5,
          y: (pa.y + pb.y) * 0.5,
          z: (pa.z + pb.z) * 0.5,
        };
        const len = Math.hypot(midRaw.x, midRaw.y, midRaw.z) || 1;
        const midVec = {
          x: (midRaw.x / len) * 1.32,
          y: (midRaw.y / len) * 1.32,
          z: (midRaw.z / len) * 1.32,
        };
        const pm = project(midVec, radius, cx, cy, ry, tiltX);

        const avgZ = (p1.z + p2.z) * 0.5;
        ctx.globalAlpha = Math.max(0.08, Math.min(0.55, (avgZ + 1.1) * 0.28));
        ctx.strokeStyle = "#60a5fa";
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(pm.x, pm.y, p2.x, p2.y);
        ctx.stroke();

        const t = arc.t;
        const inv = 1 - t;
        const dx = inv * inv * p1.x + 2 * inv * t * pm.x + t * t * p2.x;
        const dy = inv * inv * p1.y + 2 * inv * t * pm.y + t * t * p2.y;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = "#bae6fd";
        ctx.beginPath();
        ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vẽ 130 chấm trên mặt cầu (dùng globalAlpha tránh cấp phát 130 chuỗi rgba/frame)
      ctx.fillStyle = "#93c5fd";
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        if (!pt) continue;
        const pr = project(pt, radius, cx, cy, ry, tiltX);
        const depth = (pr.z + 1) * 0.5;
        const size = 1.1 + depth * 1.6;
        ctx.globalAlpha = 0.14 + depth * 0.65;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vẽ 6 hub nổi bật
      for (let hi = 0; hi < hubs.length; hi++) {
        const pt = points[hubs[hi]!];
        if (!pt) continue;
        const pr = project(pt, radius, cx, cy, ry, tiltX);
        if (pr.z < -0.15) continue;
        const pulse = 0.65 + 0.35 * Math.sin(rotY * 6 + hi * 1.3);

        ctx.globalAlpha = 0.25 * pulse;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 11 * pr.scale, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 3.2 * pr.scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const onVisibility = () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(render);
    };
    document.addEventListener("visibilitychange", onVisibility);

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
});
