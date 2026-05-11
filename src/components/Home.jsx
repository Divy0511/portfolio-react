import React, { useRef } from 'react';
import { useWireframe } from '../hooks/useWireframe';
import './Home.css';

export default function Home({ onViewProjects, onContact }) {
  const canvasRef = useRef(null);
  useWireframe(canvasRef, 'network');

  return (
    <>
      <canvas className="bgc" ref={canvasRef} />
      <div className="home-inner">
        <div className="home-tag">CS · York University · Analytics</div>
        <div className="home-h1">
          Data tells<br />
           <em>the story<span className="accent-dot">.</span><span className="accent-dot2">.</span><span className="accent-dot3">.</span></em>
        </div>
        <p className="home-p">
          CS student building analytical systems, data pipelines, and software
          that turns raw data into real decisions.
        </p>
        <div className="home-btns">
          <button className="btn-solid" onClick={onViewProjects}>View projects</button>
          <button className="btn-outline" onClick={onContact}>Get in touch</button>
        </div>
        <div className="stats">
          <div className="st">
            <div className="st-n">8+</div>
            <div className="st-l">Projects</div>
          </div>
          <div className="st">
            <div className="st-n">12K+</div>
            <div className="st-l">Records analysed</div>
          </div>
          <div className="st">
            <div className="st-n">6+</div>
            <div className="st-l">Languages</div>
          </div>
          
        </div>
      </div>
    </>
  );
}
