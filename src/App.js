import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Goals from './components/Goals';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

const PAGES = ['Home & About Me', 'Career', 'Goals', 'Projects', 'Skills', 'Contact'];

export default function App() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(null);
  const [dir, setDir] = useState('down'); // 'down' | 'up'
  const busy = useRef(false);
  const touchY = useRef(0);

  const go = (n) => {
    if (n === cur || busy.current) return;
    busy.current = true;
    setDir(n > cur ? 'down' : 'up');
    setPrev(cur);
    setCur(n);
    setTimeout(() => {
      setPrev(null);
      busy.current = false;
    }, 600);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowDown' && cur < PAGES.length - 1) go(cur + 1);
      if (e.key === 'ArrowUp' && cur > 0) go(cur - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cur]);

  const pages = [
    <Home key="home" onNavigate={go} />,
    <About key="career" onHome={() => go(0)} />,
    <Goals key="goals" onHome={() => go(0)} />,
    <Projects key="projects" onHome={() => go(0)} />,
    <Skills key="skills" onHome={() => go(0)} />,
    <Contact key="contact" onHome={() => go(0)} />,
  ];

  return (
    <div className="app">
      <Navbar cur={cur} go={go} pages={PAGES} />

      {/* side dots */}
      <div className="dots">
        {PAGES.map((_, i) => (
          <div
            key={i}
            className={`dot${cur === i ? ' on' : ''}`}
            onClick={() => go(i)}
          />
        ))}
      </div>

      {/* pages */}
      {pages.map((page, i) => {
        let cls = 'pg';
        if (i === 2 || i === 3) cls += ' pg-scroll';
        if (i === 0 || i === 1) cls += ' pg-about-scroll';
        if (i === cur) cls += ' show';
        else if (i === prev) cls += dir === 'down' ? ' hide-up' : ' hide-down';
        return (
          <div key={i} className={cls}>
            {page}
          </div>
        );
      })}
    </div>
  );
}