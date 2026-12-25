import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  active: boolean;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  opacity: number;
  phase: number;
}

export function SnowCanvas({ active }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createFlake = (randomY = true): Snowflake => {
      const isMobile = width < 768;
      const maxRadius = isMobile ? 2.6 : 3.4;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        radius: 0.9 + Math.random() * maxRadius,
        speedY: (isMobile ? 0.35 : 0.48) + Math.random() * (isMobile ? 0.65 : 1.05),
        driftX: (Math.random() - 0.5) * 0.45,
        opacity: 0.28 + Math.random() * 0.56,
        phase: Math.random() * Math.PI * 2,
      };
    };

    setSize();
    const isMobileInit = width < 768;
    const flakeCount = prefersReduced ? 16 : isMobileInit ? 30 : 84;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => createFlake(true));

    const handleResize = () => {
      setSize();
      const target = prefersReduced ? 16 : width < 768 ? 30 : 84;
      while (flakes.length < target) flakes.push(createFlake(true));
      if (flakes.length > target) flakes.length = target;
    };

    window.addEventListener('resize', handleResize);

    let tick = 0;
    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity})`;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    const animate = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.driftX + Math.sin(tick + f.phase) * 0.32;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
