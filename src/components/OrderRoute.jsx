"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./OrderRoute.module.css";

// EgyIShop's order statuses drawn as a route: across the page when there is room, down it on a phone.

const STATIONS = [
  { name: "Waiting for payment", detail: "InstaPay proof uploaded" },
  { name: "Confirmed", detail: "Seller checked payment" },
  { name: "Shipped", detail: "On its way to the buyer" },
  { name: "Delivered", detail: "Order complete" },
];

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

export function OrderRoute() {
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

  return (
    <div ref={box} className={styles.fig} style={{ height }}>
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label="Order statuses: waiting for payment, confirmed, shipped, delivered. Before shipping, an order can end as cancelled or rejected.">
          {wide ? <Across width={width} still={still} /> : <Down still={still} />}
        </svg>
      )}
    </div>
  );
}

function Across({ width, still }) {
  const m = 110, y = 138, gap = (width - 2 * m) / 3;
  const xs = STATIONS.map((_, i) => m + i * gap);
  const bx = (xs[0] + xs[1]) / 2, by = 236;
  return (
    <>
      <path d={`M${xs[0]} ${y + 18} V${by} H${bx - 13} M${xs[1]} ${y + 18} V${by} H${bx + 13}`} className={styles.branch} />
      <EndNode x={bx} y={by} />
      <text x={bx} y={by + 38} textAnchor="middle" className={styles.sub}>Cancelled or rejected</text>
      <line x1={xs[0]} y1={y} x2={xs[3]} y2={y} className={styles.main} />
      {xs.map((x, i) => (
        <g key={i}>
          <Station x={x} y={y} last={i === 3} />
          <text x={x} y={y - 58} textAnchor="middle" className={styles.name}>{STATIONS[i].name}</text>
          <text x={x} y={y - 36} textAnchor="middle" className={styles.sub}>{STATIONS[i].detail}</text>
        </g>
      ))}
      <circle cx={xs[0]} cy={y} r="8" className={styles.token}>
        {!still && <animate attributeName="cx" values={`${xs[0]};${xs[3]};${xs[3]}`} keyTimes="0;0.8;1" dur="6s" repeatCount="indefinite" />}
      </circle>
    </>
  );
}

function Down({ still }) {
  const x = 58, side = 18, y0 = 36, step = 84;
  const ys = STATIONS.map((_, i) => y0 + i * step);
  const by = ys[3] + 72;
  return (
    <>
      <path d={`M${x - 18} ${ys[0]} H${side} V${by - 13} M${x - 18} ${ys[1]} H${side}`} className={styles.branch} />
      <EndNode x={side} y={by} />
      <text x={x + 32} y={by + 5} className={styles.sub}>Cancelled or rejected</text>
      <line x1={x} y1={ys[0]} x2={x} y2={ys[3]} className={styles.main} />
      {ys.map((y, i) => (
        <g key={i}>
          <Station x={x} y={y} last={i === 3} />
          <text x={x + 32} y={y - 2} className={styles.name}>{STATIONS[i].name}</text>
          <text x={x + 32} y={y + 18} className={styles.sub}>{STATIONS[i].detail}</text>
        </g>
      ))}
      <circle cx={x} cy={ys[0]} r="8" className={styles.token}>
        {!still && <animate attributeName="cy" values={`${ys[0]};${ys[3]};${ys[3]}`} keyTimes="0;0.8;1" dur="6s" repeatCount="indefinite" />}
      </circle>
    </>
  );
}
