import React, { useRef, useEffect } from 'react';
import { useWireframe } from '../hooks/useWireframe';
import './Skills.css';
import { PageFooter } from './Shared';

const SKILLS = [
  { key: 'sql',   name: 'SQL & MySQL',    desc: 'CTEs, window functions, ETL, schema design' },
  { key: 'py',    name: 'Python',          desc: 'Pandas, NumPy, Jupyter, data pipelines' },
  { key: 'bi',    name: 'Power BI',        desc: 'KPI dashboards, executive reporting' },
  { key: 'java',  name: 'Java',            desc: 'Spring Boot, OOP, data structures' },
  { key: 'react', name: 'React.js',        desc: 'Components, hooks, frontend design' },
  { key: 'shell', name: 'Shell / Unix',    desc: 'Scripting, automation, Linux env' },
  { key: 'git',   name: 'Git & GitHub',    desc: 'Version control, code review, CI' },
  { key: 'xl',    name: 'Excel',           desc: 'Pivot tables, KPI analysis, reporting' },
];

function drawSkillIcon(canvas, type) {
  if (!canvas) return;
  canvas.width = 44; canvas.height = 44;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = 'rgba(255,255,255,.5)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const icons = {
    sql: () => {
      ctx.beginPath(); ctx.ellipse(22,14,14,6,0,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8,14); ctx.lineTo(8,30); ctx.bezierCurveTo(8,34,36,34,36,30); ctx.lineTo(36,14); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8,22); ctx.bezierCurveTo(8,26,36,26,36,22); ctx.stroke();
    },
    py: () => {
      ctx.beginPath(); ctx.roundRect(10,8,12,14,4); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(22,22,12,14,4); ctx.stroke();
      ctx.beginPath(); ctx.arc(16,15,2,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fill();
      ctx.beginPath(); ctx.arc(28,29,2,0,Math.PI*2); ctx.fill();
    },
    bi: () => {
      ctx.beginPath(); ctx.moveTo(10,36); ctx.lineTo(10,24); ctx.lineTo(18,24); ctx.lineTo(18,36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20,36); ctx.lineTo(20,16); ctx.lineTo(28,16); ctx.lineTo(28,36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30,36); ctx.lineTo(30,20); ctx.lineTo(38,20); ctx.lineTo(38,36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8,36); ctx.lineTo(40,36); ctx.stroke();
    },
    java: () => {
      ctx.beginPath(); ctx.moveTo(22,8); ctx.bezierCurveTo(14,16,18,20,22,28); ctx.bezierCurveTo(26,20,30,16,22,8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14,32); ctx.bezierCurveTo(14,38,30,38,30,32); ctx.stroke();
    },
    react: () => {
      ctx.beginPath(); ctx.ellipse(22,22,18,7,0,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(22,22,18,7,Math.PI/3,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(22,22,18,7,-Math.PI/3,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(22,22,3,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fill();
    },
    shell: () => {
      ctx.beginPath(); ctx.moveTo(10,14); ctx.lineTo(24,22); ctx.lineTo(10,30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(26,30); ctx.lineTo(38,30); ctx.stroke();
    },
    git: () => {
      ctx.beginPath(); ctx.arc(16,14,5,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(16,34,5,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(32,24,5,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16,19); ctx.lineTo(16,29); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20,24); ctx.lineTo(27,24); ctx.stroke();
    },
    xl: () => {
      ctx.beginPath(); ctx.roundRect(10,8,24,28,3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10,16); ctx.lineTo(34,16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22,16); ctx.lineTo(22,36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10,24); ctx.lineTo(34,24); ctx.stroke();
    },
  };
  icons[type]?.();
}

function SkillIcon({ type }) {
  const ref = useRef(null);
  useEffect(() => { drawSkillIcon(ref.current, type); }, [type]);
  return <canvas ref={ref} />;
}

export default function Skills({ onHome }) {
  const canvasRef = useRef(null);
  useWireframe(canvasRef, 'radar');

  return (
    <>
      <canvas className="bgc" ref={canvasRef} />
      <div className="sk-wrap">
        <div className="eyebrow">Stack</div>
        <h2>Skills</h2>
        <p className="sub">The tools I reach for — from raw data to deployed product.</p>
        <div className="skgrid">
          {SKILLS.map((s) => (
            <div key={s.key} className="sktile">
              <div className="sk-icon"><SkillIcon type={s.key} /></div>
              <div className="sk-n">{s.name}</div>
              <div className="sk-d">{s.desc}</div>
            </div>
          ))}
        </div>
        <button className="home-link" onClick={onHome}>Home</button>
        <PageFooter onHome={onHome} />
      </div>
    </>
  );
}
