import React, { useRef } from 'react';
import { useWireframe } from '../hooks/useWireframe';
import './Home.css';
import { PageFooter } from './Shared';

export default function Home({ onNavigate }) {
  const canvasRef = useRef(null);
  useWireframe(canvasRef, 'network');

  const toc = [
    ['Home & About Me', 0], ['Career', 1], ['Projects', 2], ['Skills', 3], ['Contact', 4]
  ];

  return (
    <div className="home-scroll">
      <canvas className="bgc" ref={canvasRef} />
      <section className="home-inner" id="home">
        <div className="home-tag">CS · York University · Analytics</div>
        <div className="home-h1">
          Data tells<br />
          <em>the story<span className="accent-dot">.</span><span className="accent-dot2">.</span><span className="accent-dot3">.</span></em>
        </div>
        <p className="home-p">CS student building analytical systems, data pipelines, and software that turns raw data into real decisions.</p>
        <div className="home-btns">
          <button className="btn-solid" onClick={() => onNavigate(2)}>View projects</button>
          <button className="btn-outline" onClick={() => onNavigate(4)}>Get in touch</button>
        </div>
        <div className="stats">
          <div className="st"><div className="st-n">12K+</div><div className="st-l">Records analysed</div></div>
          <div className="st"><div className="st-n">15+</div><div className="st-l">Hours automated monthly</div></div>
          <div className="st"><div className="st-n">2</div><div className="st-l">Co-op environments</div></div>
        </div>

        <nav className="table-of-contents" aria-label="Table of contents">
          <div className="eyebrow">Table of contents</div>
          {toc.map(([label, index]) => (
            <button key={label} type="button" onClick={() => onNavigate(index)}>{label}</button>
          ))}
        </nav>

        <div className="peer-note"><strong>What I changed after peer review:</strong> I reorganized the portfolio around the Lassonde competency structure and added clearer navigation, competency tags, captions, and reflection sections so reviewers can locate and understand each artifact quickly.</div>
      </section>

      <section className="about-section" id="about">
        <div className="eyebrow">About Me</div>
        <h2>About Me</h2>
        <p className="about-bio">"I'm a third-year Computer Science (Honours) student at York University's Lassonde School of Engineering, graduating in April 2027. I specialize in data analytics, database systems, and automation, using SQL, Python, and Power BI to turn raw data into decisions. As a Business Analyst co-op at RBC Technology &amp; Operations, I built the department's first automated reporting tool, cutting monthly reporting from 2-3 days to 1 hour. Previously at the Schulich School of Business, I automated a social media ETL pipeline that eliminated 15+ hours of manual work each month. I'm looking to grow into a data-focused technology role where I can design systems that make teams faster and decisions better."</p>
        <p className="program-line"><strong>Program:</strong> BSc (Honours) Computer Science, Lassonde School of Engineering, York University | <strong>Expected graduation:</strong> April 2027</p>
        <h3>Career Goals</h3>
        <p>I want to build a career in data analytics and business intelligence, designing automated systems and dashboards that help organizations make faster, better-informed decisions.</p>
        <a className="linkedin-button" href="https://www.linkedin.com/in/divy-parikh/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </section>
      <PageFooter />
    </div>
  );
}
