import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface ConfettiBurstOptions {
  x?: number; // normalized 0..1 viewport X
  y?: number; // normalized 0..1 viewport Y
  count?: number;
  heartsOnly?: boolean;
}

export interface ConfettiHandle {
  burst: (opts?: ConfettiBurstOptions) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  alpha: number;
  shape: 'rect' | 'heart' | 'star';
  gravity: number;
}

const COLORS = ['#c93b3b', '#9e2424', '#f4ecd6', '#1c1917', '#eab308', '#2a69ac', '#ec4899'];

export const ConfettiCanvas = forwardRef<ConfettiHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const startLoop = () => {
    if (rafRef.current !== null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rotation += p.vr;
        p.alpha -= 0.011;

        if (p.alpha > 0.02 && p.y < h + 60) {
          next.push(p);
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'heart') {
            const s = p.size * 0.55;
            ctx.beginPath();
            ctx.moveTo(0, s * 0.4);
            ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.1, s * 0.8, 0, s * 1.45);
            ctx.bezierCurveTo(s * 1.1, s * 0.8, s, -s * 0.4, 0, s * 0.4);
            ctx.fill();
          } else if (p.shape === 'star') {
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
              const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
              const r = p.size * 0.65;
              const px = Math.cos(a) * r;
              const py = Math.sin(a) * r;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.55);
          }
          ctx.restore();
        }
      }

      particlesRef.current = next;
      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useImperativeHandle(ref, () => ({
    burst(opts = {}) {
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
        canvas.width = cw * dpr;
        canvas.height = ch * dpr;
        const ctx = canvas.getContext('2d');
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const ox = (opts.x ?? 0.5) * cw;
      const oy = (opts.y ?? 0.45) * ch;
      const count = opts.count ?? 42;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 9.5;
        const shapePool: Particle['shape'][] = opts.heartsOnly
          ? ['heart']
          : ['rect', 'rect', 'star', 'heart'];
        particlesRef.current.push({
          x: ox + (Math.random() - 0.5) * 24,
          y: oy + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4.2,
          size: 7 + Math.random() * 8,
          color: opts.heartsOnly
            ? Math.random() > 0.35
              ? '#c93b3b'
              : '#9e2424'
            : COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.24,
          alpha: 1,
          shape: shapePool[Math.floor(Math.random() * shapePool.length)],
          gravity: opts.heartsOnly ? 0.14 : 0.25,
        });
      }
      startLoop();
    },
  }));

  useEffect(() => {
    const onResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext('2d');
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
});

ConfettiCanvas.displayName = 'ConfettiCanvas';
