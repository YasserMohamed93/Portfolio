"use client";

import { useSyncExternalStore } from "react";
import styles from "./RobotFloor.module.css";

// A warehouse floor seen from above: storage racks, aisles, a production line along the bottom,
// and robots carrying parts around their routes, the kind of system I build at work.

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
};
// The server renders the still picture; the browser adds motion unless the visitor asked for less.
const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);

const rackColStarts = [60, 200, 340, 480];
const racksRowStarts = [50, 130, 210];
const RACK_W = 100;
const RACK_H = 50;

const RouteLines = [
  "M40 35 H180 V310 H40 Z",
  "M180 115 H320 V310 H180 Z",
  "M320 35 H460 V310 H320 Z",
  "M460 195 H600 V310 H460 Z",
  "M40 275 H600 V310 H40 Z",
];

const ROBOTS = [
  { route: 1, dur: 11, begin: 0 },
  { route: 1, dur: 11, begin: -5.5 },
  { route: 0, dur: 13, begin: -2 },
  { route: 2, dur: 12, begin: -7 },
  { route: 3, dur: 9, begin: -1 },
  { route: 4, dur: 14, begin: -9 },
  { route: 2, dur: 12, begin: -1 },
];

const ConveyorBeltStationsXPositions = [110, 250, 390, 530];

// Which rack slots hold a container: fixed, so server and browser draw the same picture.
const yelloBoxFill = [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1];

export function RobotFloor({ label }) {
  const still = useReducedMotion();

  return (
    <svg className={styles.floor} viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {/* defenittion or declerations */}
      <defs>
        {/* the grid lines */}
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" className={styles.gridLine} />
        </pattern>
        {/* the conveyor belt without the top parts*/}
        <pattern id="belt" width="14" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 0 V26" className={styles.beltLine} />
        </pattern>
        {/* the robot body and shadow */}
        <g id="robot">
          <rect x="-11" y="-11" width="22" height="22" rx="5" className={styles.robotShadow} transform="translate(3 4)" />
          <rect x="-11" y="-11" width="22" height="22" rx="5" className={styles.robotBody} />
          <rect x="-7" y="-7" width="14" height="10" rx="2" className={styles.robotTop} />
          <circle cx="0" cy="7" r="2.5" className={styles.robotLight} />
        </g>
      </defs>

      {/* background color */}
      <rect width="640" height="400" className={styles.ground} />
      
      {/* the grid all over */}
      <rect width="640" height="400" fill="url(#grid)" />

      {/* the AGV routes */}
      {RouteLines.map((d, i) => (
        <path key={d} d={d} className={i === 1 ? styles.routeHot : styles.route} />
      ))}

      {/* The Station or the Rack  */}
      {racksRowStarts.map((y, r) =>
        rackColStarts.map((x, c) => {
          const hasYelloBox = yelloBoxFill[r * rackColStarts.length + c] === 1;
          return (
            <g key={`${x}-${y}`}>
              <rect x={x + 4} y={y + 6} width={RACK_W} height={RACK_H} rx="4" className={styles.rackShadow} />
              <rect x={x} y={y} width={RACK_W} height={RACK_H} rx="4" className={styles.rack} />
              <rect x={x} y={y} width={RACK_W} height="6" rx="3" className={styles.rackEdge} />
              {[1, 2, 3].map((k) => (
                <line key={k} x1={x + k * 25} y1={y + 10} x2={x + k * 25} y2={y + RACK_H - 6} className={styles.bin} />
              ))}
              {hasYelloBox && <rect x={x + 30} y={y + 16} width="16" height="22" rx="2" className={styles.box} />}
              {hasYelloBox && c % 2 === 0 && <rect x={x + 55} y={y + 16} width="16" height="22" rx="2" className={styles.boxAlt} />}
            </g>
          );
        }),
      )}

      <rect x="40" y="332" width="560" height="26" rx="6" className={styles.belt} />
      <rect x="40" y="332" width="560" height="26" rx="6" fill="url(#belt)" />
      {ConveyorBeltStationsXPositions.map((x) => (
        <g key={x}>
          <rect x={x} y="326" width="40" height="38" rx="6" className={styles.station} />
          <rect x={x + 6} y="332" width="28" height="8" rx="2" className={styles.stationTop} />
        </g>
      ))}

      {ROBOTS.map((r, i) =>
        still ? (
          <use key={i} href="#robot" transform={stillPosition(RouteLines[r.route], i)} />
        ) : (
          <use key={i} href="#robot">
            <animateMotion dur={`${r.dur}s`} begin={`${r.begin}s`} repeatCount="indefinite" path={RouteLines[r.route]} />
          </use>
        ),
      )}
    </svg>
  );
}

// Without motion, park each robot at a corner of its route so the picture still shows a working floor.
function stillPosition(route, i) {
  const nums = route.match(/\d+/g).map(Number);
  const [x0, y0, x1, y1, x2] = nums;
  const spots = [`translate(${x1} ${y0})`, `translate(${x1} ${y1})`, `translate(${x2} ${y1})`, `translate(${x0} ${y0})`];
  return spots[i % spots.length];//in case robot is more than positions 
}
