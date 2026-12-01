"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./OrderRoute.module.css";

// EgyIShop's order statuses drawn as a route: across the page when there is room, down it on a phone.
// For right-to-left languages the drawing is mirrored, so the order moves from right to left.
// The SVG text inherits the page's direction, so "start" is the right-hand side there.

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
};

function Station({ x, y, last }) {
  return (
    <>
      <circle cx={x} cy={y} r="18" className={last ? styles.stLast : styles.st} />
      {last ? (
        <path d={`M${x - 7} ${y} l5 5 l9 -10`} className={styles.check} />
      ) : (
        <circle cx={x} cy={y} r="6" className={styles.ring} />
      )}
    </>
  );
}

function EndNode({ x, y }) {
  return (
    <>
      <circle cx={x} cy={y} r="13" className={styles.end} />
      <path d={`M${x - 5} ${y - 5}l10 10m0-10l-10 10`} className={styles.x} />
    </>
  );
}

export function OrderRoute({ t, rtl = false }) {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  const still = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wide = width >= 760;
  const height = wide ? 300 : 400;
  // Mirror a left-to-right x position for right-to-left pages.
  const mx = (x) => (rtl ? width - x : x);

  return (
    <div ref={box} className={styles.fig} style={{ height }}>
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label={t.label}>
          {wide ? <Across t={t} width={width} mx={mx} still={still} /> : <Down t={t} mx={mx} still={still} />}
        </svg>
      )}
    </div>
  );
}

function Across({ t, width, mx, still }) {
  const m = 110, y = 138, gap = (width - 2 * m) / 3;
  const xs = t.stations.map((_, i) => mx(m + i * gap));
  const bx = (xs[0] + xs[1]) / 2, by = 236;
  const toward = xs[0] < bx ? -13 : 13;
  return (
    <>
      <path d={`M${xs[0]} ${y + 18} V${by} H${bx + toward} M${xs[1]} ${y + 18} V${by} H${bx - toward}`} className={styles.branch} />
      <EndNode x={bx} y={by} />
      <text x={bx} y={by + 38} textAnchor="middle" className={styles.sub}>{t.cancelled}</text>
      <line x1={xs[0]} y1={y} x2={xs[3]} y2={y} className={styles.main} />
      {xs.map((x, i) => (
        <g key={i}>
          <Station x={x} y={y} last={i === 3} />
          <text x={x} y={y - 58} textAnchor="middle" className={styles.name}>{t.stations[i].name}</text>
          <text x={x} y={y - 36} textAnchor="middle" className={styles.sub}>{t.stations[i].detail}</text>
        </g>
      ))}
      <circle cx={xs[0]} cy={y} r="8" className={styles.token}>
        {!still && <animate attributeName="cx" values={`${xs[0]};${xs[3]};${xs[3]}`} keyTimes="0;0.8;1" dur="6s" repeatCount="indefinite" />}
      </circle>
    </>
  );
}

function Down({ t, mx, still }) {
  const x = 58, side = 18, y0 = 36, step = 84;
  const ys = t.stations.map((_, i) => y0 + i * step);
  const by = ys[3] + 72;
  return (
    <>
      <path d={`M${mx(x - 18)} ${ys[0]} H${mx(side)} V${by - 13} M${mx(x - 18)} ${ys[1]} H${mx(side)}`} className={styles.branch} />
      <EndNode x={mx(side)} y={by} />
      <text x={mx(x + 32)} y={by + 5} className={styles.sub}>{t.cancelled}</text>
      <line x1={mx(x)} y1={ys[0]} x2={mx(x)} y2={ys[3]} className={styles.main} />
      {ys.map((y, i) => (
        <g key={i}>
          <Station x={mx(x)} y={y} last={i === 3} />
          <text x={mx(x + 32)} y={y - 2} className={styles.name}>{t.stations[i].name}</text>
          <text x={mx(x + 32)} y={y + 18} className={styles.sub}>{t.stations[i].detail}</text>
        </g>
      ))}
      <circle cx={mx(x)} cy={ys[0]} r="8" className={styles.token}>
        {!still && <animate attributeName="cy" values={`${ys[0]};${ys[3]};${ys[3]}`} keyTimes="0;0.8;1" dur="6s" repeatCount="indefinite" />}
      </circle>
    </>
  );
}
