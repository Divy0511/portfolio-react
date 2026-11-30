import React, { useRef } from 'react';
import { useWireframe } from '../hooks/useWireframe';
import './About.css';
import { PageFooter } from './Shared';

export default function About({ onHome }) {
  // Create two separate references for the left and right canvases
  const canvasRefLeft = useRef(null);
  const canvasRefRight = useRef(null);

  // Trigger the animation hook for both canvases
  useWireframe(canvasRefLeft, 'bars');
  useWireframe(canvasRefRight, 'bars');

  return (
    <section className="about-container" id="career">
      <button className="home-link" onClick={onHome}>Home</button>
      {/* Background Canvases */}
      <canvas className="bgc bgc-left" ref={canvasRefLeft} />
      <canvas className="bgc bgc-right" ref={canvasRefRight} />
      
      {/* Foreground Content */}
      <div className="about-wrap">
        <div className="about-grid">
          
          <div className="a-left">
            <div className="eyebrow">Career</div>
            <h2>Analytical<br />by nature.</h2>
            <p>
              CS student at York University focused on data analytics,
              database systems, and business intelligence. I find patterns in noise
              and turn them into decisions people can act on.
            </p>
            <a className="resume-download" href="/Divy_Parikh_Resume_2027.pdf" target="_blank" rel="noopener noreferrer">Download Resume (PDF) ↗</a>
          </div>

          <div className="a-right">

            <div className="exp-block">
              <div className="exp-tag">Experience</div>
              <div className="exp-title">Business Analyst Co-op, Automations</div>
              <div className="exp-place">Royal Bank of Canada, Technology &amp; Operations · Sept 2026 – Present</div>
              <div className="exp-bullet">
                · Built the department's first automated reporting tool using Python, internal APIs, and an internal AI service, cutting monthly reporting from 2–3 days to 1 hour.<br />
                · Built a Python pipeline for HR hiring, terminations, and conversions that generates standardized Excel reports.<br />
                · Embedded Python scripts in Excel workbooks to streamline headcount analysis.<br />
                · Contributed data insights and slides to monthly senior leadership presentations.<br />
                · Partnered monthly with Program Managers to keep reporting pages accurate.<br />
                <strong>Skills used:</strong> Python, Excel, data pipelines, API integration, stakeholder communication.
              </div>
            </div>
            <div className="exp-block">
              <div className="exp-tag">Experience</div>
              <div className="exp-title">Website and Communication Assistant, Social Media Analytics</div>
              <div className="exp-place">Schulich School of Business · Aug 2025 – Aug 2026</div>
              <div className="exp-bullet">
                · Designed an automated Google Apps Script ETL pipeline across 3 social platforms, eliminating 15+ hours of manual monthly processing.<br />
                · Enforced 100% reporting accuracy through data validation and reconciliation.<br />
                · Built interactive Power BI and Excel dashboards for senior leadership.<br />
                · Synthesized Reach, Impressions, and Engagement Rate trends for executive presentations.<br />
                · Analyzed paid Meta and LinkedIn campaign performance with agency partners.<br />
                <strong>Skills used:</strong> Google Apps Script, ETL, Power BI, Excel, data validation, reporting.
              </div>
            </div>

            <div className="acard">
              <div className="acard-l">Education</div>
              <div className="acard-v">York University, Lassonde School of Engineering</div>
              <div className="acard-s">Bachelor of Science (Honours) in Computer Science · Sept 2023 – April 2027 (expected graduation April 2027)</div>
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
              <div className="acard-v">Building data and automation experience</div>
              <div className="acard-s">Graduating April 2027</div>
            </div>
          </div>

        </div>
        <PageFooter onHome={onHome} />
      </div>
    </section>
  );
}