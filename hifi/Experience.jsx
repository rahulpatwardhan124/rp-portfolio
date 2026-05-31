// Experience.jsx — timeline OR career-as-chart, toggled by segmented control.

const EXPERIENCE = [
  {
    when: 'Jan 2023 – Present', dur: '2 yrs 4 mos',
    role: 'Lead Data Analyst', org: 'TechSolutions Inc.',
    bullets: [
      'Led data initiatives that improved reporting efficiency by 40%',
      'Built automated dashboards used by 8+ teams for decision making',
      'Partnered with PMs to define metrics and track product KPIs',
      'Conducted user and product analytics to identify growth opportunities',
    ],
  },
  {
    when: 'May 2021 – Dec 2022', dur: '1 yr 8 mos',
    role: 'Data Analyst', org: 'Insights Co.',
    bullets: [
      'Developed SQL pipelines that reduced data processing time by 35%',
      'Created self-serve dashboards adopted by 50+ stakeholders',
      'Analyzed user behavior and provided actionable recommendations',
      'Supported A/B testing and feature impact analysis',
    ],
  },
  {
    when: 'Jun 2019 – Apr 2021', dur: '1 yr 11 mos',
    role: 'Business Intelligence Analyst', org: 'DataBridge Ltd.',
    bullets: [
      'Built reporting solutions that improved data accuracy by 25%',
      'Automated recurring reports saving 15+ hours per week',
      'Identified trends and insights that influenced business strategy',
      'Collaborated with engineering and product teams on data projects',
    ],
  },
];

const CHART_POINTS = [
  { t: 0.05, y: 0.94, kind: 'role', label: 'BI Analyst',                side: 'above' },
  { t: 0.20, y: 0.82, kind: 'ship', label: 'Automated reports',        side: 'below' },
  { t: 0.34, y: 0.68, kind: 'role', label: 'Analyst · Insights Co.',   side: 'above' },
  { t: 0.50, y: 0.54, kind: 'ship', label: 'Self-serve dashboards',    side: 'below' },
  { t: 0.62, y: 0.42, kind: 'ship', label: 'SQL Copilot',              side: 'above' },
  { t: 0.74, y: 0.28, kind: 'role', label: 'Lead · TechSolutions',     side: 'above' },
  { t: 0.82, y: 0.20, kind: 'ship', label: 'KPI Tracker',              side: 'below' },
  { t: 0.90, y: 0.12, kind: 'talk', label: 'Berlin Data talk',         side: 'below' },
  { t: 0.96, y: 0.06, kind: 'ship', label: 'InsightGen AI',            side: 'above' },
];

function curveY(t) {
  return 1 - Math.pow(t, 1.6);
}

function ExperienceChart() {
  const W = 1120;
  const H = 460;
  const padL = 64;
  const padR = 56;
  const padT = 56;
  const padB = 56;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const px = (t) => padL + t * innerW;
  const py = (y) => padT + y * innerH;

  const lineEndT = 0.96;
  const samples = 60;
  const pts = Array.from({ length: samples + 1 }, (_, i) => {
    const t = (i / samples) * lineEndT;
    return [px(t), py(curveY(t))];
  });
  const path =
    'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1) + ' ' +
    pts.slice(1).map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

  const yLines = [0.25, 0.5, 0.75, 1.0];
  const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
  const xTicks = years.map((y, i) => ({ y, t: i / (years.length - 1) }));

  const lastT = 0.96, lastY = curveY(lastT);
  const endX = px(lastT), endY = py(lastY);

  return (
    <figure className="rp-chart" aria-label="Career impact chart">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} className="rp-chart__svg" role="img">
        <defs>
          <linearGradient id="rp-chart-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"  stopColor="var(--purple-500)" stopOpacity="0.55" />
            <stop offset="60%" stopColor="var(--purple-400)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--purple-300)" />
          </linearGradient>
          <radialGradient id="rp-chart-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"  stopColor="var(--purple-400)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--purple-400)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* dot matrix background */}
        {Array.from({ length: 20 }).map((_, c) =>
          Array.from({ length: 8 }).map((_, r) => {
            const x = padL + (innerW / 19) * c;
            const y = padT + (innerH / 7) * r;
            return <circle key={`${c}-${r}`} cx={x} cy={y} r="1" fill="currentColor" className="rp-chart__dot" />;
          })
        )}

        {/* y gridlines */}
        {yLines.map((g, i) => (
          <line key={i}
                x1={padL} x2={W - padR}
                y1={padT + innerH * g} y2={padT + innerH * g}
                className="rp-chart__grid" />
        ))}

        {/* axes */}
        <line x1={padL} x2={padL}      y1={padT} y2={H - padB} className="rp-chart__axis" />
        <line x1={padL} x2={W - padR}  y1={H - padB} y2={H - padB} className="rp-chart__axis" />

        {/* year ticks */}
        {xTicks.map((tk, i) => (
          <g key={i}>
            <line x1={px(tk.t)} x2={px(tk.t)} y1={H - padB} y2={H - padB + 6} className="rp-chart__axis" />
            <text x={px(tk.t)} y={H - padB + 22} className="rp-chart__ticktext" textAnchor="middle">{tk.y}</text>
          </g>
        ))}

        {/* y axis label */}
        <text x={padL - 22} y={padT + innerH / 2} className="rp-chart__axislabel"
              textAnchor="middle" transform={`rotate(-90 ${padL - 22} ${padT + innerH / 2})`}>Impact →</text>

        {/* area under curve */}
        <path d={`${path} L ${px(lineEndT)} ${H - padB} L ${px(0)} ${H - padB} Z`} className="rp-chart__area" />

        {/* trend line */}
        <path d={path} className="rp-chart__line" stroke="url(#rp-chart-line)" />

        {/* plotted points */}
        {CHART_POINTS.map((p, i) => {
          const cx = px(p.t);
          const cy = py(p.y);
          const isRole = p.kind === 'role';
          const labelY = p.side === 'above' ? cy - 22 : cy + 30;
          const anchor = p.t > 0.92 ? 'end' : (p.t < 0.08 ? 'start' : 'middle');
          const labelX = anchor === 'end' ? cx + 6 : (anchor === 'start' ? cx - 6 : cx);
          return (
            <g key={i} className={`rp-chart__point rp-chart__point--${p.kind}`}>
              <circle cx={cx} cy={cy} r="18" className="rp-chart__halo" />
              <circle cx={cx} cy={cy} r={isRole ? 6 : 4.5} className="rp-chart__dotmark" />
              <text x={labelX} y={labelY} textAnchor={anchor} className="rp-chart__plabel">{p.label}</text>
            </g>
          );
        })}

        {/* endpoint glow */}
        <circle cx={endX} cy={endY} r="28" fill="url(#rp-chart-glow)" />
        <circle cx={endX} cy={endY} r="6"  className="rp-chart__end" />
      </svg>

      <figcaption className="rp-chart__legend" aria-hidden="true">
        <span className="rp-chart__legend-item">
          <span className="rp-chart__legend-swatch rp-chart__legend-swatch--role" /> Role
        </span>
        <span className="rp-chart__legend-item">
          <span className="rp-chart__legend-swatch rp-chart__legend-swatch--ship" /> Ship
        </span>
        <span className="rp-chart__legend-item">
          <span className="rp-chart__legend-swatch rp-chart__legend-swatch--talk" /> Talk
        </span>
      </figcaption>
    </figure>
  );
}

function ExperienceTimeline() {
  return (
    <div className="rp-timeline">
      {EXPERIENCE.map((x, i) => (
        <article key={i} className="rp-timeline__row">
          <div className="rp-timeline__date">
            <div className="when">{x.when}</div>
            <div className="dur">{x.dur}</div>
          </div>
          <div className="rp-timeline__axis">
            <span className="dot"></span>
          </div>
          <div className="rp-timeline__who">
            <div className="role">{x.role}</div>
            <div className="org">{x.org}</div>
          </div>
          <ul className="rp-timeline__bullets">
            {x.bullets.map((b, j) => <li key={j}>{b}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}

function Experience() {
  const [view, setView] = React.useState('timeline');
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="rp-exp__head">
          <span className="eyebrow">Experience</span>
          <div className="rp-seg" role="tablist" aria-label="Experience view">
            <button
              type="button"
              role="tab"
              data-cursor
              aria-selected={view === 'timeline'}
              className={`rp-seg__opt ${view === 'timeline' ? 'is-on' : ''}`}
              onClick={() => setView('timeline')}
            >
              <Icon name="list" size={14} /> Timeline
            </button>
            <button
              type="button"
              role="tab"
              data-cursor
              aria-selected={view === 'chart'}
              className={`rp-seg__opt ${view === 'chart' ? 'is-on' : ''}`}
              onClick={() => setView('chart')}
            >
              <Icon name="activity" size={14} /> Chart
            </button>
          </div>
        </div>
        <div className="rp-exp__body" key={view}>
          {view === 'timeline' ? <ExperienceTimeline /> : <ExperienceChart />}
        </div>
      </div>
    </section>
  );
}
window.Experience = Experience;
