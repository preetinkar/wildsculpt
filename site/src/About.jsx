import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

function CardScene({ item, index }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotateY = useTransform(p, [0, .3, .65, 1], [65, 0, 0, -55]);
  const rotateZ = useTransform(p, [0, .3, .65, 1], [index % 2 ? -22 : 22, 0, 0, index % 2 ? 16 : -16]);
  const scale = useTransform(p, [0, .3, .65, 1], [.65, 1, 1, .8]);
  const x = useTransform(p, [0, .35, .65, 1], [index % 2 ? -140 : 140, 0, 0, index % 2 ? 100 : -100]);
  const textX = useTransform(p, [0, 1], [80, -80]);
  return <section ref={ref} className="card-scene" style={{ '--card-accent': item.accent }} aria-label={item.name + ' collector edition'}>
    <motion.div className="scene-word" aria-hidden="true" style={{ x: reduced ? 0 : textX }}>{item.name}</motion.div>
    <div className="scene-stage"><motion.a href={(import.meta.env.BASE_URL + "cards/") + item.name.toLowerCase() + '.jpg'} target="_blank" rel="noreferrer" className="scene-card" style={reduced ? {} : { rotateY, rotateZ, scale, x }} aria-label={'View full-size ' + item.name + ' card'}><img src={(import.meta.env.BASE_URL + "cards/") + item.name.toLowerCase() + '.jpg'} alt={item.name + ' botanical collector card'} loading="lazy" /></motion.a>
    <div className="scene-caption"><span>0{index + 1} / 08 — {item.type}</span><h2>{item.name}</h2><p className={`edition-status ${item.id === "#001" ? "unlocked" : "locked"}`}>{item.id === "#001" ? "Unlocked" : "Locked"}</p><p>{item.subtitle}</p><small>Tap the card to view the artwork</small></div></div>
  </section>;
}
export default function About({ editions }) {
 return <main className="studio-about"><section className="studio-intro"><img src={import.meta.env.BASE_URL + "logo.jpg"} alt="WildSculpt Studio" /><p>ABOUT WILDSCULPT</p><h1>Nature. Miniatures.<br />A little magic.</h1><p>We bring nature-inspired miniatures and botanical collector cards together.</p><a href="#editions">Scroll to explore all 8 editions ↓</a></section><div id="editions">{editions.map((item,index) => <CardScene key={item.id} item={item} index={index} />)}</div><div className="about-return"><a className="adventure-link" href="#home">Back to the studio →</a></div></main>;
}
