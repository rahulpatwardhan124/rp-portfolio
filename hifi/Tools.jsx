// Tools.jsx — grid of tool cards + View All link.
const TOOLS = [
  { icon: 'file-text',      name: 'InsightGen AI', desc: 'AI-powered insights generator for dashboard summaries.' },
  { icon: 'bar-chart',      name: 'SQL Copilot',   desc: 'Generate, optimize, and explain SQL queries instantly.' },
  { icon: 'trending-up',    name: 'KPI Tracker AI', desc: 'Automated KPI tracking with anomaly detection and alerts.' },
  { icon: 'message-square', name: 'ReportGPT',     desc: 'Turn data into clear business reports using AI.' },
];

function ToolCard({ icon, name, desc, onOpen }) {
  return (
    <article className="rp-tool" data-cursor onClick={onOpen}>
      <header>
        <span className="rp-tool__icon"><Icon name={icon} size={18} /></span>
        <span className="rp-tool__name">{name}</span>
      </header>
      <p className="rp-tool__desc">{desc}</p>
      <span className="rp-tool__open">Open Tool <Icon name="arrow-right" size={14} /></span>
    </article>
  );
}

function Tools({ onOpenTool, onViewAll }) {
  return (
    <section className="section" id="tools">
      <div className="wrap">
        <span className="eyebrow">Tools I've Built</span>
        <div className="rp-tools__grid">
          {TOOLS.map((t) => (
            <ToolCard key={t.name} {...t} onOpen={() => onOpenTool && onOpenTool(t)} />
          ))}
        </div>
        <div className="rp-tools__more">
          <button className="btn btn-ghost" data-cursor onClick={onViewAll}>
            View All Tools <Icon name="arrow-right" size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
window.Tools = Tools;
window.ToolCard = ToolCard;
