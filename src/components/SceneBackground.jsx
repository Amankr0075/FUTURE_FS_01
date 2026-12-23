import { useEffect, useRef } from 'react';

// A dependency-free, responsive particle field. It deliberately uses a small
// number of points so it feels alive without competing with the content.
const SceneBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let width;
    let height;
    let particles = [];
    const pointer = { x: -1000, y: -1000 };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(46, Math.max(24, Math.floor(width / 34)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        size: Math.random() * 1.5 + 0.5,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const point = particles[i];
        const dx = pointer.x - point.x;
        const dy = pointer.y - point.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 170) {
          point.vx -= dx * 0.000012;
          point.vy -= dy * 0.000012;
        }
        point.x += point.vx;
        point.y += point.vy;
        point.vx *= 0.995;
        point.vy *= 0.995;
        if (point.x < -10 || point.x > width + 10) point.vx *= -1;
        if (point.y < -10 || point.y > height + 10) point.vy *= -1;
        context.fillStyle = 'rgba(182, 180, 255, .62)';
        context.beginPath();
        context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const linkDistance = Math.hypot(point.x - other.x, point.y - other.y);
          if (linkDistance < 92) {
            context.strokeStyle = `rgba(130, 125, 255, ${0.10 * (1 - linkDistance / 92)})`;
            context.lineWidth = 0.6;
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      }
      if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
    };

    const move = (event) => { pointer.x = event.clientX; pointer.y = event.clientY; };
    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas className="scene-background" ref={canvasRef} aria-hidden="true" />;
};

export default SceneBackground;
