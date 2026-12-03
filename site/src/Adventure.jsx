import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const symbols = ['✦', '☾', '❀', '⚡', '❄', '☀'];

export function Mascot({ item }) {
  return <svg viewBox="0 0 240 260" role="img" aria-label={`${item.name} illustrated companion`}>
    <ellipse cx="120" cy="241" rx="64" ry="9" fill="#000" opacity=".18" />
    <path d="M160 195 Q237 192 215 113 Q176 133 155 170" fill={item.accent} stroke="#233a32" strokeWidth="5" />
    <ellipse cx="120" cy="184" rx="49" ry="54" fill={item.accent} stroke="#233a32" strokeWidth="5" />
    <path d="M72 101 Q37 25 68 16 L103 88 M137 88 L178 16 Q203 31 168 107" fill={item.accent} stroke="#233a32" strokeWidth="6" strokeLinejoin="round" />
    <path d="M75 73 L66 36 L90 81 M151 80 L178 36 L168 76" fill="#233a32" opacity=".6" />
    <path d="M70 165 L87 147 L120 160 L151 147 L173 165 L157 178 L148 199 L122 184 L101 199 L90 178Z" fill="#fff1d5" />
    <ellipse cx="120" cy="121" rx="58" ry="46" fill={item.accent} stroke="#233a32" strokeWidth="5" />
    <ellipse cx="97" cy="119" rx="8" ry="12" fill="#233a32" /><ellipse cx="146" cy="119" rx="8" ry="12" fill="#233a32" />
    <circle cx="99" cy="115" r="3" fill="white" /><circle cx="148" cy="115" r="3" fill="white" />
    <path d="M115 135 L126 135 L121 141Z M106 144 Q114 153 121 144 Q129 153 137 144" fill="none" stroke="#233a32" strokeWidth="3" strokeLinecap="round" />
    <path d="M89 210 L85 238 L110 238 L113 214 M133 214 L135 238 L160 238 L153 209" fill={item.accent} stroke="#233a32" strokeWidth="5" strokeLinejoin="round" />
    <text x="121" y="101" textAnchor="middle" fill="#233a32" fontSize="21">{symbols[(Number(item.id.slice(1)) - 1) % symbols.length]}</text>
  </svg>;
}

export function CameraPortal({ item, onClose }) {
  const video = useRef(null);
  const viewer = useRef(null);
  const panel = useRef(null);
  const [status, setStatus] = useState('Opening camera…');
  const [ready, setReady] = useState(false);
  const [scale, setScale] = useState(1);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let disposed = false;
    let stream;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    async function open() {
      try {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error('Camera needs HTTPS or localhost and a browser with camera support.');
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
        if (disposed) { stream.getTracks().forEach(track => track.stop()); return; }
        video.current.srcObject = stream;
        await video.current.play();
        setReady(true);
        setStatus('Drag your companion into position. Pinch the 3D model to explore.');
      } catch (error) {
        stream?.getTracks().forEach(track => track.stop());
        if (!disposed) setStatus(error.name === 'NotAllowedError' ? 'Camera permission was denied. Allow camera access in your browser, then retry.' : error.name === 'NotFoundError' ? 'No camera found. Connect a camera and retry.' : error.message || 'Camera could not start. Close other camera apps and retry.');
      }
    }
    open();
    return () => { disposed = true; stream?.getTracks().forEach(track => track.stop()); document.body.style.overflow = overflow; previous?.focus(); };
  }, [attempt]);
  const keyDown = e => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Tab') {
      const controls = [...panel.current.querySelectorAll('button, input, model-viewer')].filter(el => !el.disabled);
      if (e.shiftKey && (document.activeElement === controls[0] || document.activeElement === panel.current)) { e.preventDefault(); controls.at(-1)?.focus(); }
      else if (!e.shiftKey && document.activeElement === controls.at(-1)) { e.preventDefault(); controls[0]?.focus(); }
    }
  };
  return <div className="camera-portal" ref={panel} role="dialog" aria-modal="true" aria-labelledby="camera-title" tabIndex={-1} onKeyDown={keyDown}>
    <video ref={video} autoPlay playsInline muted className="camera-feed" />
    <div className="camera-top"><div><small>WILDSCULPT / LIVE COMPANION</small><h2 id="camera-title">{item.name}, in your world.</h2></div><button onClick={onClose} aria-label="Close camera"><X /></button></div>
    {ready && <motion.div drag dragMomentum={false} dragConstraints={panel} className="camera-mascot" style={{ width: `${240 * scale}px` }}>
      {item.id === '#001' ? <model-viewer ref={viewer} src={import.meta.env.BASE_URL + "eevee-small.glb"} alt="Eevee companion" camera-controls ar ar-modes="webxr scene-viewer quick-look" shadow-intensity="1" onError={() => setStatus('The 3D model could not load. Check your connection and retry.')}><button slot="ar-button" className="portal-ar" onClick={() => viewer.current?.activateAR()?.catch(() => setStatus('Native AR is unavailable here. You can still use the camera overlay.'))}>Place in AR</button></model-viewer> : <Mascot item={item} />}
    </motion.div>}
    <div className="camera-bottom"><p role="status">{status}</p>{!ready && <button onClick={() => { setStatus('Opening camera…'); setAttempt(a => a + 1); }}>Retry camera</button>}
      {ready && <label>Companion size <input type="range" min="0.5" max="1.6" step="0.05" value={scale} onChange={e => setScale(Number(e.target.value))} /></label>}
      <small>{item.id === '#001' ? 'Camera overlay • Use “Place in AR” on supported phones for surface placement.' : 'Illustrated camera companion • Drag to position; no surface tracking.'} Camera stays on your device.</small>
    </div>
  </div>;
}

