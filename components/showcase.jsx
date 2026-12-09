"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";

const modes = [
  { key:"smcc", name:"Space Mission Control Center", short:"Launch dashboard", note:"Launch schedules, countdowns, and a searchable mission map." },
  { key:"crm", name:"CRM Tickets Module", short:"CRM workspace", note:"A searchable ticket list, filters, and add/edit drawers." },
  { key:"shopsphere", name:"ShopSphere", short:"Online store", note:"A filterable catalog, product details, and a shared cart." },
];

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress,{ stiffness:170, damping:30, restDelta:0.001 });
  return <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX }} />;
}

function Visual({ mode }) {
  if(mode === "smcc") return (
    <svg viewBox="0 0 420 230" role="img" aria-label="Orbital trajectories around a planet, an illustration for the launch dashboard" className="diagram">
      <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#62615a" /></pattern><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0v6" stroke="#e88b5b" strokeOpacity=".55" /></pattern></defs>
      <rect width="420" height="230" fill="url(#dots)" opacity=".65" />
      <g stroke="#76736a" opacity=".7"><path d="M210 12v206M7 114h406" strokeDasharray="2 5" /><circle cx="210" cy="114" r="91" fill="none" strokeDasharray="2 7" /></g>
      <g transform="translate(210 114) rotate(-19)" fill="none" stroke="#ee935e"><ellipse rx="167" ry="54" opacity=".6"/><ellipse rx="129" ry="78" strokeDasharray="3 6" opacity=".61"/><ellipse rx="186" ry="34" opacity=".4"/></g>
      <circle cx="210" cy="114" r="55" fill="#27221e" stroke="#f5a47a" strokeWidth="1.2"/><circle cx="210" cy="114" r="54" fill="url(#hatch)" opacity=".72"/>
      <path d="M162 137c30-27 63-37 100-31M167 150c30-24 61-32 89-28" fill="none" stroke="#f9b089" opacity=".75"/>
      <g className="orbit-marker"><circle cx="210" cy="25" r="5.5" fill="#ff9d66"/><circle cx="210" cy="25" r="9.5" fill="none" stroke="#ff9d66" opacity=".7"/></g>
      <g fill="#f3b597" fontFamily="monospace" fontSize="10" letterSpacing="1.5"><text x="12" y="23">ORBITAL VIEW</text><text x="293" y="213">ILLUSTRATION</text></g>
    </svg>
  );
  if(mode === "crm") return (
    <div className="diagram ticket-diagram" aria-label="Illustrative CRM ticket workspace" role="img">
      <div className="diag-heading"><strong>Ticket queue</strong><span>WORKSPACE</span></div>
      <div className="diag-search">Search tickets <span>Status filter</span></div>
      <div className="diag-row"><span>Review contact form</span><b>Open</b></div>
      <div className="diag-row"><span>Update delivery address</span><b>In progress</b></div>
      <div className="diag-row"><span>Confirm account details</span><b>Resolved</b></div>
    </div>
  );
  return (
    <div className="diagram store-diagram" aria-label="Illustrative ShopSphere product-to-cart flow" role="img">
      <div className="diag-heading"><strong>Product to cart</strong><span>SHOPSPHERE</span></div>
      <div className="diag-products"><div><i>01</i><strong>Browse</strong><small>Find a product</small></div><div><i>02</i><strong>Review</strong><small>See the details</small></div><div><i>03</i><strong>Add</strong><small>Update the cart</small></div></div>
    </div>
  );
}

export function ProjectConsole() {
  const [active,setActive] = useState(0);
  const reduced = useReducedMotion();
  const x = useMotionValue(210), y = useMotionValue(112), strength = useMotionValue(0);
  const spotlight=useMotionTemplate`radial-gradient(180px circle at ${x}px ${y}px, rgb(249 140 82 / ${strength}), transparent 70%)`;
  const mode=modes[active];
  function track(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds=event.currentTarget.getBoundingClientRect();
    x.set(event.clientX-bounds.left); y.set(event.clientY-bounds.top); strength.set(0.18);
  }
  return (
    <div className="console">
      <div className="console-top"><span><i aria-hidden="true" />PROJECT EXPLORER</span><span>PREVIEW</span></div>
      <div className="console-screen" onPointerMove={track} onPointerLeave={()=>strength.set(0)}>
        <motion.div className="console-light" style={{ background:spotlight }} aria-hidden="true" />
        <AnimatePresence initial={false} mode="wait">
          <motion.div key={mode.key} initial={reduced ? false : { opacity:0, y:9 }} animate={{ opacity:1, y:0 }} exit={reduced ? undefined : { opacity:0, y:-6 }} transition={{ duration:reduced ? 0 : .18 }}><Visual mode={mode.key} /></motion.div>
        </AnimatePresence>
      </div>
      <div className="console-picker" aria-label="Choose a project">
        {modes.map((item,index)=><button type="button" key={item.key} aria-pressed={active===index} onClick={()=>setActive(index)}>{item.short}</button>)}
      </div>
      <div className="console-caption"><div aria-live="polite"><strong>{mode.name}</strong><p>{mode.note}</p></div><a href={"#"+mode.key}>Project details<span className="sr-only">: {mode.name}</span></a></div>
    </div>
  );
}
