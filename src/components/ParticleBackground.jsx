import { useEffect, useRef } from 'react';
import './ParticleBackground.css';

const PARTICLE_COLORS = [
  'rgba(255, 30, 66, 0.85)',
  'rgba(255, 46, 126, 0.78)',
  'rgba(255, 92, 128, 0.65)',
  'rgba(255, 210, 220, 0.42)',
];

/**
 * Cinematic animated crimson/pink particle canvas with floating nebula orbs.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: -9999, y: -9999, active: false };

    const getParticleCount = () => {
      if (width < 640) return 38;
      if (width < 1024) return 60;
      return 88;
    };

    let particles = [];

    const createParticle = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 12,
      radius: Math.random() * 2.1 + 0.6,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -(Math.random() * 0.38 + 0.12),
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      hasGlow: Math.random() > 0.55,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleCount();
      if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(true));
        }
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkleSpeed;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 19600 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (140 - dist) / 140;
              p.x += (dx / dist) * force * 0.9;
              p.y += (dy / dist) * force * 0.9;
            }
          }

          if (p.y < -16) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x < -16) p.x = width + 14;
          if (p.x > width + 16) p.x = -14;
        }

        const pulse = 0.65 + 0.35 * Math.sin(p.phase);
        ctx.save();
        ctx.globalAlpha = p.alpha * pulse;
        if (p.hasGlow) {
          ctx.shadowBlur = 14;
          ctx.shadowColor = '#ff1e42';
        }
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="atmosphere-layer" aria-hidden="true">
      <div className="ambient-orb ambient-orb--top-right" />
      <div className="ambient-orb ambient-orb--mid-left" />
      <div className="ambient-orb ambient-orb--bottom-right" />
      <canvas ref={canvasRef} className="particle-canvas" />
    </div>
  );
}
