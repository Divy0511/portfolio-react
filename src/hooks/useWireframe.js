import { useEffect, useRef } from 'react';

export function useWireframe(canvasRef, type = 'network') {
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.width  = canvas.offsetWidth  || 680;
    const H = canvas.height = canvas.offsetHeight || 560;
    const ctx = canvas.getContext('2d');

    const stop = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };

    if (type === 'network') {
      const pts = Array.from({ length: 65 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
      }));
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        pts.forEach(p => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        });
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 135) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(255,255,255,${(1 - d / 135) * .45})`;
              ctx.lineWidth = .5;
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.stroke();
            }
          }
        }
        pts.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,.6)';
          ctx.fill();
        });
        rafRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    if (type === 'bars') {
      const bars = Array.from({ length: 9 }, (_, i) => ({
        x: 55 + i * 72, h: 60 + Math.random() * 130, th: 60 + Math.random() * 130,
      }));
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        bars.forEach(b => {
          b.h += (b.th - b.h) * .035;
          if (Math.abs(b.h - b.th) < 1) b.th = 60 + Math.random() * 160;
        });
        for (let i = 0; i < 4; i++) {
          const y = H * .82 - i * 55;
          ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y);
          ctx.strokeStyle = 'rgba(255,255,255,.04)'; ctx.lineWidth = .5; ctx.stroke();
        }
        bars.forEach(b => {
          ctx.fillStyle = 'rgba(255,255,255,.06)';
          ctx.fillRect(b.x - 14, H * .82 - b.h, 28, b.h);
          ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = .6;
          ctx.beginPath(); ctx.moveTo(b.x - 14, H * .82 - b.h); ctx.lineTo(b.x + 14, H * .82 - b.h); ctx.stroke();
        });
        rafRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    if (type === 'nodes') {
      const nodes = Array.from({ length: 22 }, () => ({
        x: 60 + Math.random() * (W - 120), y: 60 + Math.random() * (H - 120),
        vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
        r: 1.5 + Math.random() * 2.5,
      }));
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        nodes.forEach(p => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 50 || p.x > W - 50) p.vx *= -1;
          if (p.y < 50 || p.y > H - 50) p.vy *= -1;
        });
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 150) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(255,255,255,${(1 - d / 150) * .14})`;
              ctx.lineWidth = .5;
              ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }
        nodes.forEach(p => {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = .4; ctx.stroke();
        });
        rafRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    if (type === 'radar') {
      const data = [.92, .82, .78, .76, .68, .65, .80, .74];
      const n = 8; let prog = 0;
      const drawRadar = (p) => {
        ctx.clearRect(0, 0, W, H);
        const cx = W / 2, cy = H / 2 + 10, rx = W * .28, ry = H * .32;
        for (let s = 1; s <= 4; s++) {
          ctx.beginPath();
          for (let i = 0; i < n; i++) {
            const a = i * (Math.PI * 2 / n) - Math.PI / 2;
            const x = cx + Math.cos(a) * rx * (s / 4), y = cy + Math.sin(a) * ry * (s / 4);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.closePath(); ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = .6; ctx.stroke();
        }
        for (let i = 0; i < n; i++) {
          const a = i * (Math.PI * 2 / n) - Math.PI / 2;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry);
          ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.stroke();
        }
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const a = i * (Math.PI * 2 / n) - Math.PI / 2;
          const f = data[i] * p;
          const x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * f;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1; ctx.stroke();
        for (let i = 0; i < n; i++) {
          const a = i * (Math.PI * 2 / n) - Math.PI / 2;
          const f = data[i] * p;
          const px = cx + Math.cos(a) * rx * f, py = cy + Math.sin(a) * ry * f;
          ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
        }
      };
      const animate = () => {
        prog = Math.min(prog + .016, 1);
        drawRadar(prog);
        if (prog < 1) {
          rafRef.current = requestAnimationFrame(animate);
        } else {
          const pulse = () => {
            const t = Date.now() * .0004;
            drawRadar(1 + Math.sin(t) * .025);
            rafRef.current = requestAnimationFrame(pulse);
          };
          pulse();
        }
      };
      animate();
    }

    if (type === 'lines') {
      const lines = Array.from({ length: 14 }, (_, i) => ({
        x: i * (W / 13), sp: .15 + Math.random() * .25, off: Math.random() * Math.PI * 2,
      }));
      const draw = () => {
        const t = Date.now() * .001;
        ctx.clearRect(0, 0, W, H);
        lines.forEach(l => {
          const x = l.x + Math.sin(t * l.sp + l.off) * 28;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + Math.sin(t + l.off) * 45, H);
          ctx.strokeStyle = 'rgba(255,255,255,.045)'; ctx.lineWidth = .6; ctx.stroke();
        });
        for (let r = 0; r < 3; r++) {
          const radius = 70 + r * 90 + Math.sin(t * .35 + r) * 12;
          ctx.beginPath(); ctx.arc(W / 2, H / 2, radius, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.lineWidth = .6; ctx.stroke();
        }
        rafRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    return stop;
  }, [canvasRef, type]);
}
