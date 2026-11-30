import React from 'react';

export default function Navbar({ cur, go, pages }) {
  return (
    <div className="nav">
      <button className="nav-brand nav-brand-button" onClick={() => go(0)}>Divy Parikh</button>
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
        <a href="/Divy_Parikh_Resume_2027.pdf" target="_blank" rel="noopener noreferrer">
          Resume ↗
        </a>
      </div>
    </div>
  );
}
