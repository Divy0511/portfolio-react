import React, { useEffect, useRef } from 'react';
import './Contact.css';
import { PageFooter } from './Shared';

function ShootingStars() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2,
      o: 0.1 + Math.random() * 0.4,
    }));

    const shoots = [];
    const spawnShoot = () => {
      shoots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        len: 80 + Math.random() * 120,
        speed: 6 + Math.random() * 8,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.4,
        alpha: 1,
        progress: 0,
      });
    };
    const spawnInterval = setInterval(() => spawnShoot(), 400 + Math.random() * 600);
    spawnShoot();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.o})`;
        ctx.fill();
      });

      for (let i = shoots.length - 1; i >= 0; i--) {
        const s = shoots[i];
        s.progress += s.speed;
        const tx = s.x + Math.cos(s.angle) * s.progress;
        const ty = s.y + Math.sin(s.angle) * s.progress;
        const tail = Math.min(s.progress, s.len);
        const tx0 = tx - Math.cos(s.angle) * tail;
        const ty0 = ty - Math.sin(s.angle) * tail;

        const grad = ctx.createLinearGradient(tx0, ty0, tx, ty);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(1, `rgba(255,255,255,${s.alpha * 0.7})`);

        ctx.beginPath();
        ctx.moveTo(tx0, ty0);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(tx, ty, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha * 0.9})`;
        ctx.fill();

        s.alpha -= 0.012;
        if (s.alpha <= 0 || tx > canvas.width + 50 || ty > canvas.height + 50) {
          shoots.splice(i, 1);
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(spawnInterval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

export default function Contact({ onHome }) {
  return (
    <>
      <ShootingStars />
      <div className="ct-wrap">
        <div className="eyebrow" style={{ textAlign: 'center', marginBottom: '18px' }}>Contact</div>
        <h2>Let's<br />talk.</h2>
        <p>Open to internships, co-ops, and interesting data problems.<br />I respond fast.</p>
        <div className="clinks">
          <a href="mailto:divparikh0511@gmail.com" className="clink">
            ✉ divparikh0511@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/divy-parikh/" className="clink" target="_blank" rel="noopener noreferrer">
            in LinkedIn
          </a>
          <a href="https://github.com/Divy0511" className="clink" target="_blank" rel="noopener noreferrer">
            ⌥ GitHub
          </a>
          <a href="/Divy_Parikh_Resume_2027.pdf" className="clink" target="_blank" rel="noopener noreferrer">
            ↓ Resume
          </a>
        </div>
      </div>
      <PageFooter onHome={onHome} />
    </>
  );
}