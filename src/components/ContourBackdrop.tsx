import { useEffect, useRef } from 'react';

interface ContourBackdropProps {
  variant?: 'dark' | 'light';
  className?: string;
}

const MARKERS = Array.from({ length: 24 }, (_, idx) => ({
  x: ((idx * 37 + 13) % 92 + 4) / 100,
  y: ((idx * 53 + 19) % 88 + 6) / 100,
  phase: idx * 0.85,
  size: idx % 4 === 0 ? 3.2 : 2,
  cross: idx % 5 === 0,
}));

export function ContourBackdrop({ variant = 'dark', className = '' }: ContourBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastTime = 0;
    let elapsed = 0;
    let visible = true;

    const isDark = variant === 'dark';

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const animate = !reduceMotion.matches && width >= 640;

      const waves = [
        { y: 0.28, amp: 24, freq: 0.0028, speed: 0.22, opacity: isDark ? 0.14 : 0.09 },
        { y: 0.56, amp: 30, freq: 0.0022, speed: -0.17, opacity: isDark ? 0.11 : 0.075 },
        { y: 0.82, amp: 20, freq: 0.0031, speed: 0.14, opacity: isDark ? 0.095 : 0.06 },
      ];

      waves.forEach((wave, index) => {
        ctx.beginPath();
        for (let x = -48; x <= width + 48; x += 48) {
          const t = x * wave.freq + elapsed * wave.speed + index * 1.4;
          const y = height * wave.y + Math.sin(t) * wave.amp + Math.cos(t * 0.6) * wave.amp * 0.45;
          if (x === -48) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isDark
          ? `rgba(165, 180, 252, ${wave.opacity})`
          : `rgba(99, 102, 241, ${wave.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      const list = width < 640 ? MARKERS.slice(0, 12) : MARKERS;
      list.forEach((marker) => {
        const x = marker.x * width + (animate ? Math.sin(elapsed * 0.35 + marker.phase) * 6 : 0);
        const y = marker.y * height;
        const pulse = animate ? 0.5 + 0.5 * Math.sin(elapsed * 0.9 + marker.phase) : 0.5;
        const alpha = (isDark ? 0.14 : 0.09) + pulse * (isDark ? 0.13 : 0.08);

        ctx.beginPath();
        if (marker.cross) {
          ctx.strokeStyle = isDark
            ? `rgba(196, 203, 214, ${alpha})`
            : `rgba(100, 116, 139, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.moveTo(x - marker.size, y);
          ctx.lineTo(x + marker.size, y);
          ctx.moveTo(x, y - marker.size);
          ctx.lineTo(x, y + marker.size);
          ctx.stroke();
        } else {
          ctx.fillStyle = isDark
            ? `rgba(165, 180, 252, ${alpha})`
            : `rgba(79, 70, 229, ${alpha})`;
          ctx.arc(x, y, marker.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || document.hidden || reduceMotion.matches || width < 640) return;
      elapsed += Math.min((now - (lastTime || now)) / 1000, 0.05);
      lastTime = now;
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const restart = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      draw();
      if (visible && !document.hidden && !reduceMotion.matches && width >= 640) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    io.observe(parent);

    reduceMotion.addEventListener('change', restart);
    document.addEventListener('visibilitychange', restart);
    resize();
    restart();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      reduceMotion.removeEventListener('change', restart);
      document.removeEventListener('visibilitychange', restart);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
