import { useEffect, useRef } from 'react';

/**
 * Ultra-lightweight diffused ambient silk-light backdrop for the flagship Hero.
 * Uses a low-resolution offscreen buffer scaled smoothly by the GPU compositor
 * and throttled gentle motion so CPU/GPU cost stays near zero on every device.
 */
export function AmbientSilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const W = 480;
    const H = 300;
    canvas.width = W;
    canvas.height = H;

    let rafId = 0;
    let lastDraw = 0;
    let pointerX = 0.68;
    let pointerY = 0.36;
    let targetX = 0.68;
    let targetY = 0.36;

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth <= 0 || window.innerHeight <= 0) return;
      targetX = Math.min(Math.max(e.clientX / window.innerWidth, 0.12), 0.88);
      targetY = Math.min(Math.max(e.clientY / window.innerHeight, 0.12), 0.88);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const drawFrame = (timeMs: number) => {
      if (timeMs - lastDraw >= 48 || lastDraw === 0) {
        lastDraw = timeMs;
        const t = timeMs * 0.00025;
        pointerX += (targetX - pointerX) * 0.06;
        pointerY += (targetY - pointerY) * 0.06;

        ctx.clearRect(0, 0, W, H);

        // Deep sapphire silk wash
        const x1 = W * (0.64 + Math.sin(t * 1.1) * 0.08 + (pointerX - 0.5) * 0.12);
        const y1 = H * (0.28 + Math.cos(t * 0.9) * 0.07 + (pointerY - 0.5) * 0.1);
        const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, W * 0.58);
        g1.addColorStop(0, 'rgba(28, 79, 161, 0.36)');
        g1.addColorStop(0.55, 'rgba(18, 45, 96, 0.14)');
        g1.addColorStop(1, 'rgba(7, 13, 25, 0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, W, H);

        // Subtle champagne brass glow
        const x2 = W * (0.22 + Math.cos(t * 0.8) * 0.06);
        const y2 = H * (0.78 + Math.sin(t * 1.0) * 0.05);
        const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, W * 0.44);
        g2.addColorStop(0, 'rgba(201, 164, 92, 0.15)');
        g2.addColorStop(0.5, 'rgba(201, 164, 92, 0.04)');
        g2.addColorStop(1, 'rgba(7, 13, 25, 0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, W, H);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame(0);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
