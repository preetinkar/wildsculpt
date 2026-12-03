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
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [sensorReady, setSensorReady] = useState(false);
  const [motionMessage, setMotionMessage] = useState('Hold your phone comfortably and enable motion.');
  const baseline = useRef(null);
  const live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  async function enableMotion() {
    try {
      if (!window.DeviceOrientationEvent) throw new Error('This device does not provide motion controls. Open on a phone.');
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const result = await DeviceOrientationEvent.requestPermission();
        if (result !== 'granted') throw new Error('Motion permission denied. Allow motion access in your browser and retry.');
      }
      if (!live.current) return;
      baseline.current = null;
      setMotionEnabled(true);
      setMotionMessage('Hold steady to calibrate, then tilt left or right.');
    } catch (e) { if (live.current) setMotionMessage(e.message); }
  }
  useEffect(() => {
    const el = model.current;
    const load = () => setLoaded(true);
    const fail = () => setError(true);
    el.addEventListener('load', load); el.addEventListener('error', fail);
    return () => { el.removeEventListener('load', load); el.removeEventListener('error', fail); };
  }, []);
  useEffect(() => {
    if (!motionEnabled) return;
    let received = false;
    const timeout = setTimeout(() => {
      if (!received) { setMotionEnabled(false); setSensorReady(false); setMotionMessage('No motion data received. Enable motion sensors in your browser or try Safari/Chrome on your phone.'); }
    }, 6000);
    const orient = e => {
      if (!Number.isFinite(e.gamma) || !Number.isFinite(e.beta)) return;
      received = true; clearTimeout(timeout); setSensorReady(true);
      const angle = ((screen.orientation?.angle ?? window.orientation ?? 0) + 360) % 360;
      const tilt = angle === 90 ? e.beta : angle === 270 ? -e.beta : angle === 180 ? -e.gamma : e.gamma;
      if (!baseline.current || baseline.current.angle !== angle) baseline.current = { tilt, angle };
      const delta = tilt - baseline.current.tilt;
      const target = delta < -10 ? 0 : delta > 10 ? 2 : Math.abs(delta) < 6 ? 1 : player.current;
      player.current = target; setLane(target);
    };
    window.addEventListener('deviceorientation', orient);
    return () => { clearTimeout(timeout); window.removeEventListener('deviceorientation', orient); };
  }, [motionEnabled]);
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
  </div><div className="berry-controls"><p role="status">{error ? 'Eevee could not load. Close and reopen to retry.' : !loaded ? 'Loading Eevee…' : misses >= 5 ? `Round over! You caught ${score} berries.` : 'Tilt your phone left and right to catch the berries.'}</p><p role="status">{motionMessage}</p><div>{!motionEnabled && <button onClick={enableMotion}>Enable phone motion</button>}<button disabled={!loaded || error || playing || !sensorReady} onClick={() => { baseline.current = null; setScore(0); setMisses(0); setBerries([]); setPlaying(true); }}>{playing ? 'Catching?' : 'Start round'}</button>{motionEnabled && <button onClick={() => { baseline.current = null; player.current = 1; setLane(1); }}>Recenter</button>}</div></div></div>;
}
