// Footer.jsx
function Footer() {
  return (
    <footer className="rp-footer">
      <div className="wrap rp-footer__row">
        <div className="rp-footer__brand">
          <img src="assets/rp-logo.svg" alt="RP" width="32" />
          <span>© 2024 RP. All rights reserved.</span>
        </div>
        <div className="rp-footer__sign">
          Built with passion <Icon name="heart" size={14} style={{ color: 'var(--purple-400)' }} />
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
