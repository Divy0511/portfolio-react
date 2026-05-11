import React, { useRef } from 'react';
import { useWireframe } from '../hooks/useWireframe';
import './About.css';

export default function About() {
  // Create two separate references for the left and right canvases
  const canvasRefLeft = useRef(null);
  const canvasRefRight = useRef(null);

  // Trigger the animation hook for both canvases
  useWireframe(canvasRefLeft, 'bars');
  useWireframe(canvasRefRight, 'bars');

  return (
    <section className="about-container">
      {/* Background Canvases */}
      <canvas className="bgc bgc-left" ref={canvasRefLeft} />
      <canvas className="bgc bgc-right" ref={canvasRefRight} />
      
      {/* Foreground Content */}
      <div className="about-wrap">
        <div className="about-grid">
          
          <div className="a-left">
            <div className="eyebrow">About me</div>
            <h2>Analytical<br />by nature.</h2>
            <p>
              CS student at York University focused on data analytics,
              database systems, and business intelligence. I find patterns in noise
              and turn them into decisions people can act on.
            </p>
            
          </div>

          <div className="a-right">

            <div className="exp-block">
            <div className="exp-tag">Experience</div>
                 <div className="exp-title">Website & Communication Analyst</div>
                  <div className="exp-place">Schulich School of Business · Sept 2025 – Present</div>
                  <div className="exp-bullet">
                         · Built Power BI & Excel executive dashboards for KPI monitoring<br />
                         · Automated data pipeline via Google Apps Script — saved 15+ hrs/month<br />
                        · Ensured 100% data integrity across all platform datasets<br />
                         · Cross-functional coordination between marketing & web teams
                 </div>
                </div>

            <div className="acard">
              <div className="acard-l">Education</div>
              <div className="acard-v">York University</div>
              <div className="acard-s">BSc Computer Science · 2023–2027</div>
            </div>
            <div className="acard">
              <div className="acard-l">Coursework</div>
              <div className="acard-v">Data Structures · Database Systems · Software Design · Operating System · Security</div>
              
            </div>
            <div className="acard">
              <div className="acard-l">Focus</div>
              <div className="acard-v">Data &amp; Business Analytics</div>
              <div className="acard-s">SQL · Python · Power BI · ETL</div>
            </div>
            <div className="acard">
              <div className="acard-l">Status</div>
              <div className="acard-v">Open to co-ops &amp; internships</div>
              <div className="acard-s">Toronto, ON · divparikh0511@gmail.com</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}