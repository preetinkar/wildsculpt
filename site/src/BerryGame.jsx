import { useEffect, useRef, useState } from 'react';

export default function BerryGame() {
  const player = useRef(1);
  const [lane, setLane] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [berries, setBerries] = useState([]);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const model = useRef(null);
  function move(delta) { player.current = Math.max(0, Math.min(2, player.current + delta)); setLane(player.current); }
  useEffect(() => {
    const el = model.current;
    const load = () => setLoaded(true);
    const fail = () => setError(true);
    el.addEventListener('load', load); el.addEventListener('error', fail);
    return () => { el.removeEventListener('load', load); el.removeEventListener('error', fail); };
  }, []);
  useEffect(() => {
    const key = e => { if (['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1); } };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (!playing) return;
    let frame, last = performance.now(), spawn = 0, id = 0, caught = 0, lost = 0;
    let falling = [];
    const tick = now => {
      const dt = document.hidden ? 0 : Math.min((now - last) / 1000, .05); last = now;
      spawn += dt;
      if (spawn >= .95) { spawn = 0; falling.push({ id: id++, lane: Math.floor(Math.random() * 3), y: 0 }); }
      falling = falling.filter(b => {
        b.y += dt * (24 + Math.min(caught, 20) * .5);
        if (b.y >= 76) { if (b.lane === player.current) { caught++; setScore(caught); } else { lost++; setMisses(lost); } return false; }
        return true;
      });
      setBerries(falling.map(b => ({ ...b })));
      if (lost >= 5) { setPlaying(false); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  return <div className="berry-game"><div className="berry-hud">Berries {score} · Misses {misses}/5</div><div className="berry-field">
    {berries.map(b => <span key={b.id} className="falling-berry" style={{ left: `${18 + b.lane * 32}%`, top: `${b.y}%` }} aria-hidden="true">🍓</span>)}
    <div className="berry-player" style={{ left: `${18 + lane * 32}%` }}><model-viewer ref={model} src={import.meta.env.BASE_URL + 'eevee-figurine.glb'} alt="Eevee berry catcher" shadow-intensity="1" interaction-prompt="none" /></div>
  </div><div className="berry-controls"><p role="status">{error ? 'Eevee could not load. Close and reopen to retry.' : !loaded ? 'Loading Eevee…' : misses >= 5 ? `Round over! You caught ${score} berries.` : 'Move left and right to catch the falling berries.'}</p><div><button onClick={() => move(-1)} aria-label="Move Eevee left">← Left</button><button disabled={!loaded || error || playing} onClick={() => { setScore(0); setMisses(0); setBerries([]); setPlaying(true); }}>{playing ? 'Catching…' : 'Start round'}</button><button onClick={() => move(1)} aria-label="Move Eevee right">Right →</button></div></div></div>;
}
