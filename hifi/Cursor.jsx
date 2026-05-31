// Cursor.jsx — custom purple ring + dot that lerps toward the pointer.
// Expands on [data-cursor] hover, contracts on press. Hidden on touch.

function Cursor() {
  const ringRef = React.useRef(null);
  const dotRef  = React.useRef(null);
  const target  = React.useRef({ x: -100, y: -100 });
  const pos     = React.useRef({ rx: -100, ry: -100, dx: -100, dy: -100 });
  const [mode, setMode] = React.useState('rest'); // rest | hover | press

  React.useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e) => { target.current.x = e.clientX; target.current.y = e.clientY; };
    const onDown = () => setMode('press');
    const onUp   = () => setMode((m) => (m === 'press' ? 'hover' : 'rest'));

    const onOver = (e) => {
      const t = e.target.closest('[data-cursor], a, button, input, textarea, [role="button"]');
      if (t) setMode('hover');
    };
    const onOut = (e) => {
      const t = e.target.closest('[data-cursor], a, button, input, textarea, [role="button"]');
      if (t && !t.contains(e.relatedTarget)) setMode('rest');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup',   onUp);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout',  onOut);

    let raf = 0;
    const loop = () => {
      const p = pos.current, t = target.current;
      p.rx += (t.x - p.rx) * 0.18;
      p.ry += (t.y - p.ry) * 0.18;
      p.dx += (t.x - p.dx) * 0.45;
      p.dy += (t.y - p.dy) * 0.45;
      if (ringRef.current) ringRef.current.style.transform = `translate(${p.rx}px, ${p.ry}px) translate(-50%, -50%)`;
      if (dotRef.current)  dotRef.current.style.transform  = `translate(${p.dx}px, ${p.dy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup',   onUp);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout',  onOut);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={`rp-cursor-ring ${mode}`} aria-hidden="true"></div>
      <div ref={dotRef}  className={`rp-cursor-dot ${mode}`}  aria-hidden="true"></div>
    </>
  );
}

window.Cursor = Cursor;
