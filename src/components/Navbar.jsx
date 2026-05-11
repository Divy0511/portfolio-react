import React from 'react';

export default function Navbar({ cur, go, pages }) {
  return (
    <div className="nav">
      <div className="nav-brand">Divy Parikh</div>
      <div className="nav-center">
        {pages.map((label, i) => (
          <button
            key={i}
            className={`nb${cur === i ? ' on' : ''}`}
            onClick={() => go(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="nav-right">
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume ↗
        </a>
      </div>
    </div>
  );
}
