// Gold artwork for the page tops:
//   "fire"  - the Wisp W written in fire (home hero)
//   "cloud" - moving, glowing gold clouds (About)
//   "orb"   - a liquid gold orb (other pages)
import { useEffect, useRef } from "react";
import { startFire } from "../fire.js";

const W_SHAPE = "/brand/wisp-mark-white.png";

function FireW() {
  const backRef = useRef(null);
  const frontRef = useRef(null);
  useEffect(() => {
    if (!backRef.current || !frontRef.current) return undefined;
    return startFire({ back: backRef.current, front: frontRef.current, img: W_SHAPE });
  }, []);
  return (
    <>
      <canvas className="ha-back" ref={backRef}></canvas>
      <canvas className="ha-front" ref={frontRef}></canvas>
    </>
  );
}

// Soft cloud shapes made of overlapping puffs [x, y, radius]
const CLOUD_SHAPES = [
  [[120, 150, 62], [178, 118, 78], [250, 108, 90], [320, 132, 70], [372, 160, 52], [90, 180, 44], [200, 170, 70], [290, 178, 66], [340, 186, 48]],
  [[110, 160, 50], [170, 130, 70], [240, 124, 64], [300, 150, 56], [200, 178, 62], [140, 182, 46], [270, 182, 52]],
];

function CloudShape({ id, shape }) {
  return (
    <svg viewBox="0 0 460 260" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}f`} cx="45%" cy="22%" r="85%">
          <stop offset="0%" stopColor="#FFF3D1" />
          <stop offset="35%" stopColor="#F6D57E" />
          <stop offset="70%" stopColor="#D9A23A" />
          <stop offset="100%" stopColor="#7A4E15" />
        </radialGradient>
        <filter id={`${id}g`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}b`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <g className="ha-cloud-glow" filter={`url(#${id}g)`}>
        {shape.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * 1.05} fill="#F0C058" />)}
      </g>
      <g filter={`url(#${id}b)`}>
        {shape.map(([x, y, r], i) => (
          <circle
            key={i}
            className="ha-puff"
            style={{ animationDelay: `${-i * 0.9}s`, transformOrigin: `${x}px ${y}px` }}
            cx={x}
            cy={y}
            r={r}
            fill={`url(#${id}f)`}
          />
        ))}
      </g>
    </svg>
  );
}

function Clouds() {
  return (
    <div className="ha-clouds">
      <div className="ha-cloud ha-cloud-1"><CloudShape id="hc1" shape={CLOUD_SHAPES[0]} /></div>
      <div className="ha-cloud ha-cloud-2"><CloudShape id="hc2" shape={CLOUD_SHAPES[1]} /></div>
      <div className="ha-cloud ha-cloud-3"><CloudShape id="hc3" shape={CLOUD_SHAPES[1]} /></div>
    </div>
  );
}

function LiquidOrb() {
  return (
    <div className="ha-orb">
      <span className="ha-orb-glow"></span>
      <span className="ha-orb-ball">
        <span className="ha-orb-flow"></span>
        <span className="ha-orb-shine"></span>
      </span>
      <span className="ha-drop ha-drop-1"></span>
      <span className="ha-drop ha-drop-2"></span>
      <span className="ha-drop ha-drop-3"></span>
    </div>
  );
}

export default function HaloArt({ kind = "orb", className = "" }) {
  return (
    <div className={`ha-stage is-${kind} ${className}`} aria-hidden="true">
      {kind === "fire" ? <FireW /> : kind === "cloud" ? <Clouds /> : <LiquidOrb />}
    </div>
  );
}
