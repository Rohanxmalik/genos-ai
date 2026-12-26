'use client';
import { useRef, useEffect, HTMLAttributes } from 'react';
import { useFinePointer, useReducedMotion } from '@/hooks/useMotionPrefs';

interface SpotlightConfig {
  radius?: number;
  brightness?: number;
  color?: string;
  smoothing?: number;
}

const OFFSCREEN = -1000;

const hexToRgb = (hex: string) => {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r},${g},${b}`;
};

const useSpotlightEffect = (config: SpotlightConfig, enabled: boolean) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let mouseX = OFFSCREEN;
    let mouseY = OFFSCREEN;
    let currentX = OFFSCREEN;
    let currentY = OFFSCREEN;

    const smoothing = config.smoothing || 0.1;
    const radius = config.radius || 200;
    const brightness = config.brightness || 0.15;
    const rgbColor = hexToRgb(config.color || '#ffffff');

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Draws only while the light is still catching up with the cursor, then stops,
    // so an idle mouse costs nothing.
    const draw = () => {
      animationFrameId = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      currentX += (mouseX - currentX) * smoothing;
      currentY += (mouseY - currentY) * smoothing;

      if (mouseX !== OFFSCREEN && mouseY !== OFFSCREEN) {
        const coreGradient = ctx.createRadialGradient(currentX, currentY, 0, currentX, currentY, radius);
        coreGradient.addColorStop(0, `rgba(${rgbColor}, ${brightness})`);
        coreGradient.addColorStop(0.4, `rgba(${rgbColor}, ${brightness * 0.3})`);
        coreGradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = coreGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      if (Math.abs(mouseX - currentX) > 0.5 || Math.abs(mouseY - currentY) > 0.5) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    const requestDraw = () => {
      if (!animationFrameId) animationFrameId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (mouseX === OFFSCREEN) {
        // Entering the window: start the light where the cursor is instead of sliding in from a corner
        currentX = event.clientX;
        currentY = event.clientY;
      }
      mouseX = event.clientX;
      mouseY = event.clientY;
      requestDraw();
    };

    const handleMouseLeave = () => {
      mouseX = OFFSCREEN;
      mouseY = OFFSCREEN;
      currentX = OFFSCREEN;
      currentY = OFFSCREEN;
      requestDraw();
    };

    const handleResize = () => {
      resizeCanvas();
      requestDraw();
    };

    resizeCanvas();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [config.radius, config.brightness, config.color, config.smoothing, enabled]);

  return canvasRef;
};

interface SpotlightCursorProps extends HTMLAttributes<HTMLCanvasElement> {
  config?: SpotlightConfig;
}

export function SpotlightCursor({
  config = {},
  className,
  ...rest
}: SpotlightCursorProps) {
  const isFinePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const enabled = isFinePointer && !reducedMotion;

  const spotlightConfig: SpotlightConfig = {
    radius: 200,
    brightness: 0.15,
    color: '#ffffff',
    smoothing: 0.1,
    ...config,
  };

  const canvasRef = useSpotlightEffect(spotlightConfig, enabled);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none z-[9999] w-full h-full mix-blend-soft-light ${className ?? ''}`}
      {...rest}
    />
  );
}
