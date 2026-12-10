import { useEffect, useRef } from 'react';

/**
 * Lightweight 60fps HTML5 Canvas particle system:
 * - Ambient floating gold sparkles + falling marigold & rose petals (capped at 40 mobile / 80 desktop)
 * - 3-second celebratory burst of gold dust & rose petals on 'royal-burst' custom event
 * - Pauses automatically when tab is hidden (visibilitychange)
 * - Disabled completely when prefers-reduced-motion is enabled
 */
export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = () => width < 768;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Cap at 40 on mobile and 80 on desktop
    const totalCap = isMobile() ? 40 : 80;
    const petalCount = isMobile() ? 7 : 12;
    const sparkleCount = totalCap - petalCount;

    // Ambient upward-drifting gold sparkles
    const sparkles = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.7 + 0.6,
      speedY: -(Math.random() * 0.42 + 0.14),
      speedX: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.55 + 0.25,
      twinkleSpeed: Math.random() * 0.025 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }));

    // Low-density falling marigold & rose petals with natural sway + rotation
    const petalColors = [
      'rgba(245, 158, 11, 0.55)', // marigold
      'rgba(251, 191, 36, 0.5)', // light marigold
      'rgba(190, 18, 60, 0.6)', // deep rose
      'rgba(244, 63, 94, 0.45)', // soft rose
    ];

    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 4.5 + 3.5,
      speedY: Math.random() * 0.55 + 0.35,
      swayAmp: Math.random() * 0.6 + 0.3,
      swaySpeed: Math.random() * 0.025 + 0.012,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));

    // Temporary confetti burst particles (for Intro open & Footer finale)
    let burstParticles = [];

    const handleBurst = (e) => {
      const originY =
        e?.detail?.type === 'finale' ? height * 0.85 : height * 0.48;
      const originX = width * 0.5;
      const count = isMobile() ? 36 : 64;
      const now = performance.now();

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5.2 + 1.8;
        const isPetal = i % 3 === 0;
        burstParticles.push({
          x: originX + (Math.random() - 0.5) * 40,
          y: originY + (Math.random() - 0.5) * 30,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          gravity: isPetal ? 0.045 : 0.065,
          drag: 0.985,
          size: isPetal ? Math.random() * 4.5 + 3.5 : Math.random() * 2.2 + 1,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          isPetal,
          color: isPetal
            ? petalColors[Math.floor(Math.random() * petalColors.length)]
            : 'rgba(243, 217, 139, 0.95)',
          bornAt: now,
          lifeMs: 3000, // 3 seconds
        });
      }
    };

    window.addEventListener('royal-burst', handleBurst);

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity = (currentY - lastScrollY) * 0.12;
      lastScrollY = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const render = (now) => {
      if (document.hidden) return;

      ctx.clearRect(0, 0, width, height);
      const parallaxShift = Math.max(-4, Math.min(4, scrollVelocity));
      scrollVelocity *= 0.85;

      // 1. Gold sparkles
      for (const p of sparkles) {
        p.y += p.speedY - parallaxShift;
        p.x += p.speedX;
        p.phase += p.twinkleSpeed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        } else if (p.y > height + 10) {
          p.y = -10;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const alpha = p.alpha * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 217, 139, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Falling marigold & rose petals
      for (const pt of petals) {
        pt.y += pt.speedY;
        pt.phase += pt.swaySpeed;
        pt.x += Math.sin(pt.phase) * pt.swayAmp;
        pt.angle += pt.spin;

        if (pt.y > height + 16) {
          pt.y = -16;
          pt.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size, pt.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.fill();
        ctx.restore();
      }

      // 3. Celebratory burst particles (gold dust & rose petals for 3s)
      if (burstParticles.length > 0) {
        burstParticles = burstParticles.filter((b) => now - b.bornAt < b.lifeMs);
        for (const b of burstParticles) {
          const progress = (now - b.bornAt) / b.lifeMs;
          const fade = Math.max(0, 1 - progress);
          b.vx *= b.drag;
          b.vy = b.vy * b.drag + b.gravity;
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.spin;

          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(b.x, b.y);
          ctx.rotate(b.angle);
          ctx.fillStyle = b.color;
          if (b.isPetal) {
            ctx.beginPath();
            ctx.ellipse(0, 0, b.size, b.size * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, b.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!animationFrameId && !document.hidden) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        document.documentElement.classList.add('tab-hidden');
        stopLoop();
      } else {
        document.documentElement.classList.remove('tab-hidden');
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('royal-burst', handleBurst);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30"
    />
  );
}
