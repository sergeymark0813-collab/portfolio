import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Canvas particle field with proximity links, gently repelled by the cursor.
 *
 * Perf design:
 * - particles are bucketed into a uniform grid, so link-finding is O(n)
 *   against neighbouring cells instead of O(n²) against everything
 * - the frame rate is capped (links do not need 120fps)
 * - drawing stops when the tab is hidden or the canvas leaves the viewport
 * - disabled entirely on small screens and for reduced-motion users
 */
export default function Particles({ className = '' }) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const active = !reduced && isDesktop;

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const LINK_DISTANCE = 118;
    const LINK_SQ = LINK_DISTANCE * LINK_DISTANCE;
    const REPEL = 110;
    const FRAME_MS = 1000 / 40; // cap at ~40fps

    let width = 0;
    let height = 0;
    let particles = [];
    let cols = 0;
    let rows = 0;
    let buckets = [];
    let raf = 0;
    let last = 0;
    let running = false;

    const pointer = { x: -9999, y: -9999 };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // roughly one particle per 22 000 px², capped for very large screens
      const count = Math.min(70, Math.max(24, Math.round((width * height) / 22000)));

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        r: Math.random() * 1.6 + 0.6,
        blue: Math.random() > 0.5,
        a: Math.random() * 0.45 + 0.25,
      }));

      cols = Math.max(1, Math.ceil(width / LINK_DISTANCE));
      rows = Math.max(1, Math.ceil(height / LINK_DISTANCE));
      buckets = Array.from({ length: cols * rows }, () => []);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < buckets.length; i += 1) buckets[i].length = 0;

      // move + bucket
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        else if (p.y > height + 20) p.y = -20;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < REPEL * REPEL && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const push = (1 - dist / REPEL) * 0.9;
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push;
        }

        const cx = Math.min(cols - 1, Math.max(0, Math.floor(p.x / LINK_DISTANCE)));
        const cy = Math.min(rows - 1, Math.max(0, Math.floor(p.y / LINK_DISTANCE)));
        buckets[cy * cols + cx].push(p);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.blue
          ? `rgba(59,130,246,${p.a})`
          : `rgba(139,92,246,${p.a})`;
        ctx.fill();
      }

      // links: each cell only checks itself and the 4 cells "ahead" of it
      ctx.lineWidth = 1;
      for (let cy = 0; cy < rows; cy += 1) {
        for (let cx = 0; cx < cols; cx += 1) {
          const cell = buckets[cy * cols + cx];
          if (!cell.length) continue;

          for (let n = 0; n < 5; n += 1) {
            const nx = cx + [0, 1, -1, 0, 1][n];
            const ny = cy + [0, 0, 1, 1, 1][n];
            if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;

            const other = buckets[ny * cols + nx];
            if (!other.length) continue;
            const sameCell = n === 0;

            for (let i = 0; i < cell.length; i += 1) {
              const p = cell[i];
              for (let j = sameCell ? i + 1 : 0; j < other.length; j += 1) {
                const q = other[j];
                const lx = p.x - q.x;
                const ly = p.y - q.y;
                const dSq = lx * lx + ly * ly;
                if (dSq >= LINK_SQ) continue;

                ctx.strokeStyle = `rgba(129,140,248,${(1 - Math.sqrt(dSq) / LINK_DISTANCE) * 0.13})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
              }
            }
          }
        }
      }
    }

    function loop(time) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (time - last < FRAME_MS) return;
      last = time;
      draw();
    }

    function start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function onPointerMove(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function onPointerLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
    }

    const onVisibilityChange = () => (document.hidden ? stop() : start());

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 }
    );
    visibility.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
