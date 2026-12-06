import React from 'react';
import './Shared.css';

const DEFAULT_REFLECTION = {
  retell: 'I designed or completed this work, recorded the main steps, and evaluated the resulting outcome.',
  relate: 'It connects to COOP 2100 by demonstrating how technical skills, professional communication, and responsible judgment work together.',
  reflect: 'I learned that verification, clear documentation, and feedback improve both the quality of the result and the experience of the people using it.'
};

export function ArtifactMeta({ tags = [], caption, reflection = DEFAULT_REFLECTION }) {
  return (
    <>
      <div className="competency-tags">
        {tags.map(tag => <span className="competency-tag" key={tag}>{tag}</span>)}
      </div>
      {caption && <p className="artifact-caption">{caption}</p>}
      {reflection && (
        <details className="reflection">
          <summary>Reflection</summary>
          <div className="reflection-grid">
            <p><strong>Retell</strong> — {reflection.retell}</p>
            <p><strong>Relate</strong> — {reflection.relate}</p>
            <p><strong>Reflect</strong> — {reflection.reflect}</p>
          </div>
        </details>
      )}
    </>
  );
}

export function PageFooter({ onHome }) {
  return (
    <footer className="page-footer">
      <span>Divy Parikh</span>
      <a href="mailto:divparikh0511@gmail.com">divparikh0511@gmail.com</a>
      <span>Last updated: November 29, 2026</span>
      {onHome && <button type="button" onClick={onHome}>Home</button>}
    </footer>
  );
}
