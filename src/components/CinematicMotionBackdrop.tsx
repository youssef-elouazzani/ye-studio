import { useEffect, useRef } from 'react';
import { CameraMotion, MotionEffect } from '../data/showcase';

interface CinematicMotionBackdropProps {
  image: string;
  alt: string;
  effect?: MotionEffect;
  cameraMotion?: CameraMotion;
  playing?: boolean;
  className?: string;
  imageClassName?: string;
  showGrain?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export function CinematicMotionBackdrop({
  image,
  alt,
  effect = 'rain',
  cameraMotion = 'dolly',
  playing = true,
  className = '',
  imageClassName = '',
  showGrain = true,
}: CinematicMotionBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = canvas.clientWidth || 640;
    let height = canvas.clientHeight || 360;

    const resize = () => {
      if (!canvas) return;
      width = canvas.clientWidth || 640;
      height = canvas.clientHeight || 360;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const count =
      effect === 'rain' ? 75 : effect === 'dust' ? 42 : effect === 'caustics' ? 32 : 24;

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx:
        effect === 'rain'
          ? -1.2 - Math.random() * 0.8
          : effect === 'dust'
            ? 0.5 + Math.random() * 0.9
            : effect === 'mist'
              ? 0.35 + Math.random() * 0.45
              : (Math.random() - 0.5) * 0.35,
      vy:
        effect === 'rain'
          ? 7.5 + Math.random() * 6.5
          : effect === 'steam'
            ? -0.6 - Math.random() * 0.65
            : effect === 'caustics'
              ? -0.15 + Math.random() * 0.3
              : (Math.random() - 0.5) * 0.25,
      size:
        effect === 'rain'
          ? 12 + Math.random() * 20
          : effect === 'mist'
            ? 45 + Math.random() * 65
            : effect === 'steam'
              ? 28 + Math.random() * 44
              : 1.4 + Math.random() * 3.2,
      alpha:
        effect === 'rain'
          ? 0.14 + Math.random() * 0.26
          : effect === 'mist' || effect === 'steam'
            ? 0.03 + Math.random() * 0.06
            : 0.2 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const drawFrame = () => {
      time += 0.018;
      ctx.clearRect(0, 0, width, height);

      if (effect === 'light') {
        const sweepX = ((time * 90) % (width + 400)) - 200;
        const grad = ctx.createLinearGradient(sweepX - 180, 0, sweepX + 180, 0);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0)');
        grad.addColorStop(0.5, 'rgba(251, 191, 36, 0.2)');
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of particles) {
        if (playing && !prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (effect === 'steam') {
            p.x += Math.sin(time + p.phase) * 0.35;
          }
          if (p.y > height + p.size) {
            p.y = -p.size;
            p.x = Math.random() * width;
          }
          if (p.y < -p.size * 1.5) {
            p.y = height + p.size;
            p.x = Math.random() * width;
          }
          if (p.x > width + p.size) p.x = -p.size;
          if (p.x < -p.size) p.x = width + p.size;
        }

        if (effect === 'rain') {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.4, p.y + p.size);
          ctx.strokeStyle = `rgba(219, 234, 254, ${p.alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (effect === 'dust') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha})`;
          ctx.fill();
        } else if (effect === 'caustics') {
          const pulse = 0.55 + Math.sin(time * 2.2 + p.phase) * 0.45;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${p.alpha * pulse})`;
          ctx.fill();
        } else if (effect === 'mist' || effect === 'steam') {
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.size);
          const color =
            effect === 'steam' ? `rgba(254, 243, 199, ${p.alpha})` : `rgba(203, 213, 225, ${p.alpha})`;
          grad.addColorStop(0, color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (playing && !prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [effect, playing]);

  const motionClass =
    cameraMotion === 'pan'
      ? 'motion-pan'
      : cameraMotion === 'tilt'
        ? 'motion-tilt'
        : 'motion-dolly';

  return (
    <div className={`relative overflow-hidden bg-slate-950 ${className}`}>
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover ${motionClass} ${playing ? '' : 'motion-paused'} ${imageClassName}`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {showGrain && (
        <div aria-hidden="true" className="film-grain-overlay pointer-events-none absolute inset-0" />
      )}
    </div>
  );
}
