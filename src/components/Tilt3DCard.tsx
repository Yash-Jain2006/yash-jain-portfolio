import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 7,
  glareColor = 'rgba(56, 189, 248, 0.16)',
  onMouseEnter,
  onMouseLeave,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * (maxTilt * 2);
    const rotX = (0.5 - py) * (maxTilt * 2);

    setTransformStyle(
      `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
        2
      )}deg) scale3d(1.012, 1.012, 1.012)`
    );
    setGlarePos({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      opacity: 1,
    });
  };

  const handleEnter = () => {
    onMouseEnter?.();
  };

  const handleLeave = () => {
    setTransformStyle(
      'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    );
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    onMouseLeave?.();
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        transform: transformStyle,
        transition:
          glarePos.opacity > 0
            ? 'transform 0.08s ease-out'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {/* Dynamic 3D Specular Holographic Glare Overlay */}
      <div
        aria-hidden="true"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(460px circle at ${glarePos.x}% ${glarePos.y}%, ${glareColor}, transparent 65%)`,
          transition: 'opacity 0.3s ease',
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
      />
      {children}
    </div>
  );
};
