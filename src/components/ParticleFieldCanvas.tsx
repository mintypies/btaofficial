import { useEffect, useRef } from 'react';

/**
 * Subtle ambient starlight dust particle field behind the centered Orbiting Hero
 * (lightweight GPU-friendly canvas throttled to ~20fps so it stays silky smooth everywhere).
 */
export function ParticleFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 720;
    const H = 450;
    canvas.width = W;
    canvas.height = H;

    const particles = Array.from({ length: 95 }, (_, idx) => {
      const seed = (idx + 1) * 9301 + 49297;
      const r1 = ((seed * 17) % 1000) / 1000;
      const r2 = ((seed * 31) % 1000) / 1000;
      const r3 = ((seed * 47) % 1000) / 1000;
      return {
        x: r1 * W,
        y: r2 * H,
        radius: 0.65 + r3 * 1.45,
        vx: (r1 - 0.5) * 0.14,
        vy: (r2 - 0.5) * 0.14,
        alpha: 0.14 + r3 * 0.42,
        isGold: idx % 5 === 0,
      };
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastDraw = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, W, H);

      // Subtle central royal-sapphire & warm champagne nebula aura
      const g1 = ctx.createRadialGradient(W * 0.5, H * 0.48, 10, W * 0.5, H * 0.48, W * 0.46);
      g1.addColorStop(0, 'rgba(59, 110, 246, 0.13)');
      g1.addColorStop(0.55, 'rgba(201, 164, 92, 0.05)');
      g1.addColorStop(1, 'rgba(9, 9, 13, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x = (p.x + p.vx + W) % W;
          p.y = (p.y + p.vy + H) % H;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0014 + p.x * 0.05);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgba(227, 193, 124, ${(p.alpha * twinkle).toFixed(3)})`
          : `rgba(226, 232, 245, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
    };

    draw(0);
    if (prefersReduced) return;

    const tick = (now: number) => {
      if (now - lastDraw >= 48) {
        lastDraw = now;
        draw(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-90"
    />
  );
}
