import React from 'react';
import './Goals.css';
import { ArtifactMeta, PageFooter } from './Shared';

const GOAL_GROUPS = [
  {
    title: 'Creative Thinking and Problem Solving',
    goals: [
      {
        name: 'Goal 1',
        objective: 'By the end of this semester, I will analyze at least two datasets from my classes or the internet to identify trends and explain what each implies, and have a classmate review whether my conclusions are supported by the data.',
        deadline: 'December 10, 2026',
        measure: '2 datasets analyzed, with 1 classmate review of whether each conclusion is supported by the data.',
        approach: 'Choose datasets, write up each trend and what it implies, then ask a classmate to challenge my conclusions and note what changes.'
      },
      {
        name: 'Goal 2',
        objective: 'Before my co-op ends, I will take on at least two manual tasks currently done by senior team members, automate one using Excel (formulas, pivot tables, or Power Query), test the output against the seniors\' results, and record and correct any errors.',
        deadline: 'April 30, 2027',
        measure: '2 manual tasks taken over, 1 or more automated, with output compared to the seniors\' results and every error logged and fixed.',
        approach: 'Learn each task manually, automate it, compare outputs side by side, and log discrepancies.',
        progress: 'I have automated reporting and workforce-data tasks at my co-op and compare my output against the seniors\' results, logging any differences.',
        status: 'In progress'
      }
    ]
  },
  {
    title: 'Communication Skills',
    goals: [
      {
        name: 'Goal 1',
        objective: 'By the end of this semester, I will give at least two presentations, one explaining a data analysis I conducted myself, and ask classmates and the instructor for feedback on clarity and organization after each.',
        deadline: 'December 14, 2026',
        measure: '2 presentations, 1 explaining my own data analysis, with feedback collected after each.',
        approach: 'Present in class or at work, then ask the instructor and classmates whether it was clear and well organized.',
        progress: 'First presentation completed on October 20. Second presentation scheduled for December 14.',
        status: 'In progress'
      },
      {
        name: 'Goal 2',
        objective: 'Before my co-op ends, I will share at least two of my automations with senior colleagues, provide step-by-step instructions for each, and have a teammate follow the steps unassisted to test how easy they are to follow.',
        deadline: 'April 30, 2027',
        measure: '2 automations documented, with a teammate completing the steps unassisted.',
        approach: 'Write simple step-by-step guides, then watch a teammate follow them and revise anything unclear.'
      }
    ]
  },
  {
    title: 'Agility and Adaptability',
    goals: [
      {
        name: 'Goal 1',
        objective: 'This academic year, I will take part in at least two collaborative projects and keep a log of how I adapted to different project styles and changes.',
        deadline: 'April 2027',
        measure: '2 collaborative projects, with a log entry for each change in approach or requirements.',
        approach: 'Record each change as it happens, what I changed, and how it went.'
      },
      {
        name: 'Goal 2',
        objective: 'In the first month of my co-op, I will learn the team\'s main tools and data sources well enough to run a project independently, and before the co-op ends, document at least three cases of changing requirements or deadlines, how I adapted my automations, and the time each took.',
        deadline: 'April 30, 2027',
        measure: 'Run a project independently after month one, plus 3 documented changes in requirements or deadlines with the time each took.',
        approach: 'Learn the team\'s tools and data sources first, then log each change and my response.'
      }
    ]
  },
  {
    title: 'Workplace Goal',
    goals: [
      {
        name: 'Goal 1',
        objective: 'At the start of my co-op, I will learn at least two workplace tasks manually with my supervisor, then automate them for my team. I will also host at least two knowledge-sharing sessions with my team before the co-op ends to strengthen my technical communication.',
        deadline: 'April 30, 2027',
        measure: '2 tasks automated, 2 knowledge-sharing sessions held.',
        approach: 'Shadow each task, automate it, then present the automation to the team.',
        progress: 'I am automating manual tasks that senior team members previously did by hand.',
        status: 'In progress'
      }
    ]
  }
];

function GoalCard({ goal }) {
  return (
    <article className="goal-card">
      <div className="goal-card-heading">
        <h4>{goal.name}</h4>
        {goal.status && <span className="goal-status">{goal.status}</span>}
      </div>
      <p className="goal-objective">{goal.objective}</p>
      <dl className="goal-details">
        <div><dt>Deadline</dt><dd>{goal.deadline}</dd></div>
        <div><dt>How I'll measure it</dt><dd>{goal.measure}</dd></div>
        <div><dt>How I'm working toward it</dt><dd>{goal.approach}</dd></div>
        {goal.progress && <div><dt>Progress</dt><dd>{goal.progress}</dd></div>}
      </dl>
    </article>
  );
}

export default function Goals({ onHome }) {
  return (
    <div className="proj-page goals-page">
      <header className="proj-header">
        <div className="eyebrow">Development</div>
        <h2>Goals</h2>
        <p className="sub">My SMART personal development goals, with deadlines, how I measure each one, and an honest update on my progress.</p>
      </header>
      <div className="goal-groups">
        {GOAL_GROUPS.map(group => (
          <section className="goal-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="goal-list">
              {group.goals.map(goal => <GoalCard key={goal.name} goal={goal} />)}
            </div>
          </section>
        ))}
      </div>
      <ArtifactMeta
        tags={['Life-Long Learning', 'Professionalism']}
        caption="Tagged Life-Long Learning because these goals track how my skills grow and where I fall short. Tagged Professionalism because they are tied to real workplace expectations."
        reflection={false}
      />
      <button className="home-link" onClick={onHome}>Home</button>
      <PageFooter onHome={onHome} />
    </div>
  );
}