// ToolModal.jsx — opens an overlay with the selected tool's details view.
function ToolModal({ tool, onClose }) {
  if (!tool) return null;
  return (
    <div className="rp-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="rp-modal__panel" onClick={(e) => e.stopPropagation()}>
        <button className="rp-modal__close" data-cursor onClick={onClose} aria-label="Close">
          <Icon name="x" size={18} />
        </button>
        <header className="rp-modal__head">
          <span className="rp-modal__icon"><Icon name={tool.icon} size={22} /></span>
          <div>
            <span className="eyebrow" style={{ marginBottom: 8 }}>Tool</span>
            <h3 className="rp-modal__title">{tool.name}</h3>
          </div>
        </header>
        <p className="rp-modal__desc">{tool.desc}</p>
        <ul className="rp-modal__list">
          <li><Icon name="check" size={14} /> Built with React, Python, and OpenAI</li>
          <li><Icon name="check" size={14} /> Used by 200+ analysts across 3 organizations</li>
          <li><Icon name="check" size={14} /> Open source — MIT licensed</li>
        </ul>
        <div className="rp-modal__cta">
          <button className="btn btn-primary" data-cursor>Launch <Icon name="arrow-up-right" size={14} /></button>
          <button className="btn btn-ghost" data-cursor onClick={onClose}>Close <Icon name="x" size={14} /></button>
        </div>
      </div>
    </div>
  );
}
window.ToolModal = ToolModal;
