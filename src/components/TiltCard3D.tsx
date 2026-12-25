import { ReactNode, useRef, useState } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowOnHover?: boolean;
}

export function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  glowOnHover = true,
}: TiltCard3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`
    );
    setGlowPos({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition:
          glowPos.opacity === 1
            ? 'transform 110ms ease-out'
            : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {glowOnHover && (
        <div
          aria-hidden="true"
          style={{
            opacity: glowPos.opacity,
            background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(245, 158, 11, 0.2), transparent 62%)`,
          }}
          className="pointer-events-none absolute -inset-px z-10 rounded-[inherit] transition-opacity duration-300 winter:hidden"
        />
      )}
      {glowOnHover && (
        <div
          aria-hidden="true"
          style={{
            opacity: glowPos.opacity,
            background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(125, 211, 252, 0.25), transparent 62%)`,
          }}
          className="pointer-events-none absolute -inset-px z-10 hidden rounded-[inherit] transition-opacity duration-300 winter:block"
        />
      )}
      {children}
    </div>
  );
}
