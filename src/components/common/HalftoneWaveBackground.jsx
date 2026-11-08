import React, { useEffect, useRef } from 'react';

/**
 * HalftoneWaveBackground
 * High-performance 60fps Canvas animated Halftone Dot-Matrix Wave background
 * Accurately replicates undulating 3D drape/topography waves with interactive mouse physics.
 */
export default function HalftoneWaveBackground({
  className = '',
  bgColor = '#0a0806',
  dotColor = '245, 239, 230',
  accentColor = '176, 111, 59', // roasted coffee caramel
  gap = 16,
  minRadius = 1.1,
  maxRadius = 5.8,
  speed = 1.0,
  interactive = true,
  scrollReactive = true,
  children
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const scrollRef = useRef({ current: 0, target: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const handleResize = () => {
      const parent = containerRef.current || canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.ceil(rect.width);
      height = Math.ceil(rect.height);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleScroll = () => {
      if (!scrollReactive) return;
      scrollRef.current.target = window.scrollY || document.documentElement.scrollTop || 0;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Diagonal wave angle (-35 degrees in radians)
    const angle = -0.61;
    const cosAngle = Math.cos(angle);
    const sinAngle = Math.sin(angle);

    let startTime = performance.now();

    const render = (now) => {
      const elapsed = (now - startTime) * speed;

      // Smooth mouse lerp
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Smooth scroll lerp (creates the cinematic video streaming effect as you scroll)
      const scroll = scrollRef.current;
      scroll.current += (scroll.target - scroll.current) * 0.08;
      const scrollOffset = scroll.current * 0.0035;

      // Clear with background color
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      const timeSec = elapsed * 0.001;
      const t1 = timeSec * 1.8 + scrollOffset * 2.4;
      const t2 = timeSec * 1.3 + scrollOffset * 1.7;
      const t3 = timeSec * 2.1 + scrollOffset * 2.9;

      const cols = Math.ceil(width / gap) + 2;
      const rows = Math.ceil(height / gap) + 2;
      const startX = -gap;
      const startY = -gap;

      // Render dots
      for (let r = 0; r < rows; r++) {
        const y = startY + r * gap;
        for (let c = 0; c < cols; c++) {
          const x = startX + c * gap;

          // Rotated wave coordinates
          const u = x * cosAngle - y * sinAngle;
          const v = x * sinAngle + y * cosAngle;

          // Multiple harmonic wave functions creating the undulating cloth drape
          const w1 = Math.sin(u * 0.0068 + t1);
          const w2 = Math.cos(v * 0.0052 - t2);
          const w3 = Math.sin((x * 0.0035 + y * 0.004) - t3);
          const w4 = Math.cos(Math.hypot(x - width * 0.25, y - height * 0.45) * 0.0055 - t1 * 0.9);

          let elevation = w1 * 0.44 + w2 * 0.32 + w3 * 0.16 + w4 * 0.08;

          // Mouse ripple interaction
          if (mouse.active || mouse.x > 0) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.hypot(dx, dy);
            const radiusLimit = 220;
            if (dist < radiusLimit) {
              const push = Math.cos((dist / radiusLimit) * (Math.PI / 2));
              elevation += push * 0.55;
            }
          }

          // Normalize elevation to [0, 1] with high-contrast power curve
          const norm = Math.max(0, Math.min(1, (elevation + 1.1) / 2.2));
          const intensity = Math.pow(norm, 2.3);

          const radius = minRadius + intensity * (maxRadius - minRadius);
          const alpha = 0.12 + intensity * 0.88;

          // Subtle accent color hint near peak waves
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);

          if (intensity > 0.88) {
            // Near peak crests: pure brilliant white with soft glow
            ctx.fillStyle = `rgba(${dotColor}, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(${dotColor}, ${alpha})`;
          }
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [bgColor, dotColor, accentColor, gap, minRadius, maxRadius, speed, interactive]);

  return (
    <div
      ref={containerRef}
      className={`halftone-wave-container ${className}`}
      style={{ position: 'relative', width: '100%', overflow: 'hidden' }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        {children}
      </div>
    </div>
  );
}

