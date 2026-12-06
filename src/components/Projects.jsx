import React, { useState, useRef } from 'react';
import { useWireframe } from '../hooks/useWireframe';
import './Projects.css';
import { ArtifactMeta, PageFooter } from './Shared';
import { ARTIFACT_CONFIG } from '../data/artifactConfig';

function ProjectsBg() {
  const canvasRef = useRef(null);
  useWireframe(canvasRef, 'lines');
  return <canvas className="bgc" ref={canvasRef} style={{ position: 'fixed' }} />;
}

// ── B&W SVG "AI-generated" project images ──────────────────────────────────
const ProjectImages = {
  layoffs: (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#060606"/>
      {/* grid lines */}
      {[30,60,90,120,150].map(y=><line key={y} x1="20" y1={y} x2="300" y2={y} stroke="#111" strokeWidth=".5"/>)}
      {[60,100,140,180,220,260].map(x=><line key={x} x1={x} y1="10" x2={x} y2="160" stroke="#111" strokeWidth=".5"/>)}
      {/* bar chart */}
      {[[60,90],[100,130],[140,60],[180,150],[220,80],[260,110]].map(([x,h],i)=>(
        <g key={i}>
          <rect x={x-14} y={160-h} width="28" height={h} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth=".8"/>
          <rect x={x-14} y={160-h} width="28" height="3" fill="rgba(255,255,255,.35)"/>
        </g>
      ))}
      {/* trend line */}
      <polyline points="46,120 86,80 126,110 166,50 206,90 246,60 286,75" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" strokeDasharray="4,2"/>
      {[46,86,126,166,206,246,286].map((x,i)=>{
        const y=[120,80,110,50,90,60,75][i];
        return <circle key={i} cx={x} cy={y} r="2.5" fill="#fff" opacity=".6"/>;
      })}
      {/* label */}
      <text x="20" y="175" fill="rgba(255,255,255,.15)" fontSize="8" fontFamily="monospace" letterSpacing="2">GLOBAL LAYOFFS 2020–2024</text>
    </svg>
  ),
  cardb: (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#060606"/>
      {/* ER diagram style boxes */}
      <rect x="20" y="20" width="80" height="36" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      <text x="60" y="42" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="monospace">CUSTOMERS</text>
      <rect x="120" y="20" width="80" height="36" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      <text x="160" y="42" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="monospace">RENTALS</text>
      <rect x="220" y="20" width="80" height="36" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      <text x="260" y="42" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="monospace">VEHICLES</text>
      <rect x="20" y="100" width="80" height="36" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      <text x="60" y="122" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="monospace">PAYMENTS</text>
      <rect x="120" y="100" width="80" height="36" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      <text x="160" y="122" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="monospace">LOCATIONS</text>
      <rect x="220" y="100" width="80" height="36" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      <text x="260" y="122" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9" fontFamily="monospace">EXTRAS</text>
      {/* connectors */}
      {[[100,38,120,38],[200,38,220,38],[60,56,60,100],[160,56,160,100],[260,56,260,100],[100,118,120,118],[200,118,220,118]].map(([x1,y1,x2,y2],i)=>(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,.2)" strokeWidth=".6" markerEnd="url(#arr)"/>
      ))}
      {/* center hub */}
      <circle cx="160" cy="72" r="14" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth=".8"/>
      <text x="160" y="76" textAnchor="middle" fill="rgba(255,255,255,.35)" fontSize="7" fontFamily="monospace">3NF</text>
      <text x="20" y="170" fill="rgba(255,255,255,.12)" fontSize="8" fontFamily="monospace" letterSpacing="2">SQL SERVER · 8 TABLES · ER MODEL</text>
    </svg>
  ),
  stockeasy: (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#060606"/>
      {/* candlestick chart */}
      {[[50,80,100,70,110],[90,60,90,50,95],[130,75,110,65,120],[170,55,85,50,90],[210,65,95,60,100],[250,45,75,40,80],[290,50,70,45,75]].map(([x,open,close,low,high],i)=>{
        const isUp=close<open;
        const col=`rgba(255,255,255,${isUp?'.5':'.2'})`;
        const top=Math.min(open,close), bot=Math.max(open,close);
        return (
          <g key={i}>
            <line x1={x} y1={low} x2={x} y2={high} stroke={col} strokeWidth=".8"/>
            <rect x={x-7} y={top} width="14" height={Math.max(bot-top,2)} fill={isUp?'rgba(255,255,255,.35)':'rgba(255,255,255,.08)'} stroke={col} strokeWidth=".6"/>
          </g>
        );
      })}
      {/* moving average */}
      <polyline points="50,90 90,75 130,88 170,68 210,78 250,58 290,62" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth=".8" strokeDasharray="3,2"/>
      {/* grid */}
      {[50,80,110,140].map(y=><line key={y} x1="20" y1={y} x2="310" y2={y} stroke="#0f0f0f" strokeWidth=".4"/>)}
      <text x="20" y="175" fill="rgba(255,255,255,.12)" fontSize="8" fontFamily="monospace" letterSpacing="2">STOCKEASY · JAVA · SPRING BOOT · API</text>
    </svg>
  ),
  laliga: (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#060606"/>
      {/* scatter plot */}
      {[[60,130],[80,100],[100,145],[120,90],[140,120],[160,70],[180,105],[200,85],[220,110],[240,65],[260,95],[280,75]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="4" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth=".8"/>
      ))}
      {/* regression line */}
      <line x1="50" y1="140" x2="290" y2="60" stroke="rgba(255,255,255,.3)" strokeWidth=".8" strokeDasharray="5,3"/>
      {/* axes */}
      <line x1="30" y1="155" x2="300" y2="155" stroke="rgba(255,255,255,.15)" strokeWidth=".6"/>
      <line x1="30" y1="20" x2="30" y2="155" stroke="rgba(255,255,255,.15)" strokeWidth=".6"/>
      {/* season labels */}
      {['14','16','18','20','22','24'].map((yr,i)=>(
        <text key={i} x={60+i*44} y="168" fill="rgba(255,255,255,.15)" fontSize="7" fontFamily="monospace" textAnchor="middle">{`'${yr}`}</text>
      ))}
      {/* area fill */}
      <polyline points="60,130 80,100 100,145 120,90 140,120 160,70 180,105 200,85 220,110 240,65 260,95 280,75" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.2"/>
      <text x="20" y="178" fill="rgba(255,255,255,.12)" fontSize="8" fontFamily="monospace" letterSpacing="2">LA LIGA TITLES 2014–2025 · PANDAS</text>
    </svg>
  ),
  jobsurvey: (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#060606"/>
      {/* horizontal bar chart */}
      {[['Data Analyst',85],['Data Engineer',72],['Data Scientist',90],['BI Developer',65],['DB Admin',58]].map(([label,val],i)=>(
        <g key={i}>
          <text x="105" y={28+i*28} fill="rgba(255,255,255,.25)" fontSize="8" fontFamily="monospace" textAnchor="end">{label}</text>
          <rect x="112" y={17+i*28} width={val*1.6} height="14" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".6"/>
          <rect x="112" y={17+i*28} width={val*1.6} height="14" fill="rgba(255,255,255,.07)"/>
          <rect x="112" y={17+i*28} width="3" height="14" fill="rgba(255,255,255,.4)"/>
          <text x={120+val*1.6} y={28+i*28} fill="rgba(255,255,255,.2)" fontSize="8" fontFamily="monospace">{val}k</text>
        </g>
      ))}
      {/* satisfaction circles */}
      {[260,285].map((cx,i)=>(
        <g key={i}>
          <circle cx={cx} cy={80} r={22-i*6} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth=".6"/>
        </g>
      ))}
      <text x="20" y="175" fill="rgba(255,255,255,.12)" fontSize="8" fontFamily="monospace" letterSpacing="2">JOB SURVEY · POWER BI · EXCEL</text>
    </svg>
  ),
};

const PROJECTS = [
  {
    num: '01',
    title: 'Global Layoffs Data Analysis',
    subtitle: 'Python · SQL · Power BI',
    tags: [['Python','w'],['SQL','w'],['Power BI','g']],
    url: 'https://github.com/Divy0511/Data-Cleaning-Project-Layoffs',
    image: 'layoffs',
    description: 'ETL pipeline with SQL (CTEs, window functions) and Python (Pandas) on 12,000+ layoff records. Cleaned and standardized the data, resolved 2,500+ inconsistencies, and built Power BI visualizations that identified the 38% tech-sector trend.',
    role: 'Sole developer and analyst.',
    artifactKey: 'layoffs',
    highlights: ['12K+ records processed','2,500+ inconsistencies resolved','38% tech sector identified','Full ETL pipeline'],
  },
  {
    num: '02',
    title: 'Car Rental Database System',
    subtitle: 'MySQL · ER Modelling · SQL Server',
    tags: [['MySQL','w'],['ERD','g'],['SQL','w']],
    url: 'https://github.com/Divy0511/Car-Rental-Database-System-',
    image: 'cardb',
    description: 'Normalized 3NF MySQL database across 8 tables with ER documentation and BI queries for rental demand, vehicle utilization, and customer segmentation.',
    role: 'Database designer and SQL developer (EECS 3421).',
    artifactKey: 'carRental',
    highlights: ['8 interconnected tables','3NF normalization','78% fleet efficiency','BI reporting queries'],
  },
  {
    num: '03',
    title: 'StockEasy — Trading Simulator',
    subtitle: 'Java · Spring Boot · REST API',
    tags: [['Java','w'],['Spring Boot','w'],['API','g']],
    url: 'https://github.com/Divy0511',
    image: 'stockeasy',
    description: 'Java and Spring Boot backend with real-time market data APIs and 99.9% P&L accuracy across 500+ test cases.',
    role: 'Backend developer (Java, Spring Boot).',
    artifactKey: 'stockEasy',
    highlights: ['Real-time market data API','99.9% P&L accuracy','500+ test cases','Spring Boot backend'],
  },
  {
    num: '04',
    title: 'La Liga Performance Analysis 2014–2025',
    subtitle: 'Python · Pandas · Jupyter Notebook',
    tags: [['Python','w'],['Pandas','g'],['Jupyter','w']],
    url: 'https://github.com/Divy0511/La-Liga-Title-Performance-Analysis-2014-2025',
    image: 'laliga',
    description: 'Statistical deep-dive into a decade of La Liga title races from 2014 to 2025. Used Python and Pandas to collect, clean, and model performance data across seasons. Built visualizations showing win rates, point differentials, and head-to-head records between title contenders. Applied trend analysis and regression modelling to surface patterns in championship dominance.',
    role: 'Personal project. I did all of the data collection, cleaning, modelling, and visualization myself.',
    artifactKey: 'laLiga',
    highlights: ['11 seasons analysed','Statistical regression','Win rate modelling','Trend visualizations'],
  },
  {
    num: '05',
    title: 'Job Survey Analytics',
    subtitle: 'Power BI · Excel · Business Intelligence',
    tags: [['Power BI','w'],['Excel','g'],['BI','w']],
    url: 'https://github.com/Divy0511/Job-Survey-Analytics',
    image: 'jobsurvey',
    description: 'Business intelligence dashboard built from a real-world data professional survey dataset. Cleaned and transformed raw survey responses in Excel, then built an interactive Power BI dashboard uncovering salary ranges by role, job satisfaction scores, work-life balance ratings, and career transition patterns. Designed for non-technical stakeholders to explore insights through slicers and KPI cards.',
    role: 'Personal project. I cleaned the survey data in Excel and built the Power BI dashboard myself.',
    artifactKey: 'jobSurvey',
    highlights: ['Interactive Power BI dashboard','Salary trend analysis','Job satisfaction KPIs','Stakeholder-ready design'],
  },
];

export default function Projects({ onHome }) {
  const propsOnHome = onHome;
  const [expanded, setExpanded] = useState(() => new Set(PROJECTS.map(p => p.num)));

  const toggle = (num) => {
    setExpanded(prev => {
      const next = new Set(prev);
      next.has(num) ? next.delete(num) : next.add(num);
      return next;
    });
  };

  return (
    <>
      <ProjectsBg />
      <div className="proj-page">
      <div className="proj-header">
        <div className="eyebrow">Work</div>
        <h2>Projects</h2>
        <p className="sub">Analytics, databases, and software built for real problems.</p>
      </div>
      <div className="proj-cards">
        {PROJECTS.map((p) => (
          <div key={p.num} className={`pcard${expanded.has(p.num) ? ' open' : ''}`}>
            {/* collapsed row */}
            <div className="pcard-row" onClick={() => toggle(p.num)}>
              <span className="pnum">{p.num}</span>
              <div className="pcard-img">{ProjectImages[p.image]}</div>
              <div className="pcard-info">
                <div className="pcard-title">{p.title}</div>
                <div className="pcard-sub">{p.subtitle}</div>
              </div>
              <div className="ptags">
                {p.tags.map(([label, cls]) => (
                  <span key={label} className={`ptag ${cls}`}>{label}</span>
                ))}
              </div>
              <span className={`pcard-chevron${expanded.has(p.num) ? ' up' : ''}`}>↓</span>
            </div>
            {/* expanded detail */}
            {expanded.has(p.num) && (
              <div className="pcard-detail">
                <div className="pcard-detail-img">{ProjectImages[p.image]}</div>
                <div className="pcard-detail-right">
                  <p className="pcard-desc">{p.description}</p>
                  {p.role && <p className="pcard-role"><strong>My role:</strong> {p.role}</p>}
                  <div className="pcard-highlights">
                    {p.highlights.map((h) => (
                      <span key={h} className="highlight-tag">{h}</span>
                    ))}
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pcard-link"
                  >
                    View on GitHub ↗
                  </a>
                  {p.artifactKey && <ArtifactMeta {...ARTIFACT_CONFIG.projects[p.artifactKey]} />}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <button className="home-link" onClick={propsOnHome}>Home</button>
      <PageFooter onHome={propsOnHome} />
      </div>
    </>
  );
}