// Contact.jsx — form + contact list, with click-thru "Sent" state.
function Field({ name, placeholder, value, onChange, full = false, textarea = false }) {
  const cls = `rp-field${full ? ' is-full' : ''}`;
  if (textarea) {
    return <textarea className={cls} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} data-cursor />;
  }
  return <input className={cls} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} data-cursor />;
}

function Contact() {
  const [form, setForm] = React.useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = React.useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <section className="section" id="contact">
      <div className="wrap rp-contact">
        <div className="rp-contact__left">
          <span className="eyebrow">Contact Me</span>
          <h2 className="rp-contact__title">Let's build something <span className="hl">meaningful</span> together.</h2>
          <p className="rp-contact__lede">
            I'm always open to discussing product opportunities, data challenges, or exciting ideas.
          </p>
        </div>
        <form className="rp-contact__form" onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 2400); }}>
          <div className="rp-contact__grid">
            <Field placeholder="Your Name"    value={form.name}    onChange={set('name')} />
            <Field placeholder="Your Email"   value={form.email}   onChange={set('email')} />
            <Field placeholder="Subject"      value={form.subject} onChange={set('subject')} full />
            <Field placeholder="Your Message" value={form.message} onChange={set('message')} full textarea />
          </div>
          <div className="rp-contact__send">
            <button type="submit" className="btn btn-primary" data-cursor>
              {sent ? (<>Message Sent <Icon name="check" size={14} /></>) : (<>Send Message <Icon name="arrow-right" size={14} /></>)}
            </button>
          </div>
        </form>
        <aside className="rp-contact__details">
          <a className="rp-detail" href="mailto:hello@rpfolio.com" data-cursor>
            <span className="rp-detail__icon"><Icon name="mail" size={16} /></span>
            <span>hello@rpfolio.com</span>
          </a>
          <a className="rp-detail" href="#" data-cursor>
            <span className="rp-detail__icon"><Icon name="linkedin" size={16} /></span>
            <span>linkedin.com/in/rp</span>
          </a>
          <a className="rp-detail" href="#" data-cursor>
            <span className="rp-detail__icon"><Icon name="github" size={16} /></span>
            <span>github.com/rp</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
window.Contact = Contact;
