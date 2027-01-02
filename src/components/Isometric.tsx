import type { ReactNode } from 'react';

/**
 * Isometric drawings. One unit is 24px; x runs down to the right, y down to the left, z up.
 * Draw from back to front: a larger x + y is closer to the viewer.
 */
const UNIT = 24;
const COS = Math.cos(Math.PI / 6);

export type Point = [x: number, y: number, z: number];
type Tone = 'light' | 'blue' | 'dark' | 'card' | 'floor' | 'board' | 'money';
type At = { x: number; y: number };

export const project = ([x, y, z]: Point) => [(x - y) * COS * UNIT, ((x + y) / 2 - z) * UNIT] as const;
export const points = (list: Point[]) => list.map((point) => project(point).map((n) => n.toFixed(1)).join()).join(' ');
export const line = (list: Point[]) => `M${points(list).replaceAll(' ', 'L')}`;

export const Shape = ({ at, className }: { at: Point[]; className: string }) => <polygon points={points(at)} className={className} />;

/** Flat shapes: on the top, on the side facing left (fixed y) and on the side facing right (fixed x). */
export const onTop = (z: number, x: number, y: number, w: number, d: number): Point[] => [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]];
export const onLeft = (y: number, x: number, z: number, w: number, h: number): Point[] => [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]];
export const onRight = (x: number, y: number, z: number, d: number, h: number): Point[] => [[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]];

export function Box({ x, y, z = 0, w, d, h, tone = 'light' }: At & { z?: number; w: number; d: number; h: number; tone?: Tone }) {
  return (
    <g className={`iso-${tone}`}>
      <Shape className="iso-top" at={onTop(z + h, x, y, w, d)} />
      <Shape className="iso-left" at={onLeft(y + d, x, z, w, h)} />
      <Shape className="iso-right" at={onRight(x + w, y, z, d, h)} />
    </g>
  );
}

export function Vending({ x, y, low = false }: At & { low?: boolean }) {
  const front = y + 2.4;
  return (
    <g>
      <Box x={x} y={y} w={2.8} d={2.4} h={5.2} tone="blue" />
      <Shape className="iso-glass" at={onLeft(front, x + 0.25, 1.5, 1.6, 3.35)} />
      {[1.65, 2.75, 3.85].map((z, row) => (
        <g key={z}>
          {[0, 1, 2].map((col) => (
            <Shape key={col} className={low && row === 1 && col === 1 ? 'iso-empty' : (row + col) % 3 === 0 ? 'iso-warm' : (row + col) % 3 === 1 ? 'iso-ink' : 'iso-accent'} at={onLeft(front, x + 0.38 + col * 0.48, z, 0.34, 0.68)} />
          ))}
          <path className="iso-shelf" d={line([[x + 0.25, front, z - 0.05], [x + 1.85, front, z - 0.05]])} />
        </g>
      ))}
      <Shape className="iso-ink" at={onLeft(front, x + 0.35, 0.45, 1.4, 0.6)} />
      <Shape className="iso-paper" at={onLeft(front, x + 2.05, 3.1, 0.55, 0.75)} />
      <Shape className="iso-ink" at={onLeft(front, x + 2.17, 3.3, 0.3, 0.35)} />
      <Shape className="iso-ink" at={onLeft(front, x + 2.15, 2.5, 0.35, 0.18)} />
    </g>
  );
}

function Server({ x, y }: At) {
  const right = x + 3;
  return (
    <g>
      <Box x={x} y={y} w={3} d={3} h={4.8} tone="dark" />
      {[0.5, 1.45, 2.4, 3.35].map((z, row) => (
        <g key={z}>
          <Shape className="iso-slot" at={onLeft(y + 3, x + 0.3, z, 2.4, 0.7)} />
          <Shape className={row === 2 ? 'iso-warm' : 'iso-signal'} at={onLeft(y + 3, x + 0.5, z + 0.26, 0.2, 0.2)} />
          <Shape className="iso-signal" at={onLeft(y + 3, x + 0.85, z + 0.26, 0.2, 0.2)} />
        </g>
      ))}
      <Shape className="iso-screen" at={onRight(right, y + 0.3, 1.9, 2.4, 2.3)} />
      <path className="iso-chart" d={line([[right, y + 2.5, 2.4], [right, y + 2.05, 2.8], [right, y + 1.6, 2.6], [right, y + 1.1, 3.4], [right, y + 0.5, 3.75]])} />
      <Shape className="iso-slot" at={onRight(right, y + 0.3, 0.5, 2.4, 0.9)} />
    </g>
  );
}

function Printer({ x, y }: At) {
  return (
    <g>
      <Box x={x} y={y} w={3.2} d={3.2} h={0.6} tone="dark" />
      <Shape className="iso-bed" at={onTop(0.6, x + 0.4, y + 0.4, 2.4, 2.4)} />
      <Box x={x} y={y + 1.4} z={0.6} w={0.3} d={0.4} h={3.7} tone="dark" />
      <Box x={x + 0.95} y={y + 0.95} z={0.6} w={1.3} d={1.3} h={0.5} tone="blue" />
      <Box x={x + 1.1} y={y + 1.1} z={1.1} w={1} d={1} h={0.5} tone="blue" />
      <Box x={x + 1.25} y={y + 1.25} z={1.6} w={0.7} d={0.7} h={0.4} tone="blue" />
      <Box x={x + 1.5} y={y + 1.5} z={2.02} w={0.2} d={0.2} h={0.4} tone="card" />
      <Box x={x + 0.3} y={y + 1.5} z={2.6} w={2.6} d={0.2} h={0.25} tone="light" />
      <Box x={x + 1.2} y={y + 1.35} z={2.35} w={0.8} d={0.6} h={0.8} tone="light" />
      <Box x={x + 2.9} y={y + 1.4} z={0.6} w={0.3} d={0.4} h={3.7} tone="dark" />
      <Box x={x} y={y + 1.4} z={4.3} w={3.2} d={0.4} h={0.35} tone="dark" />
      <Shape className="iso-signal" at={onLeft(y + 3.2, x + 0.3, 0.2, 0.5, 0.2)} />
    </g>
  );
}

/** A conveyor whose camera gate checks each parcel. */
function Conveyor({ x, y }: At) {
  return (
    <g>
      <Box x={x + 0.3} y={y + 0.3} w={0.5} d={1.4} h={0.6} tone="light" />
      <Box x={x + 4.2} y={y + 0.3} w={0.5} d={1.4} h={0.6} tone="light" />
      <Box x={x} y={y} z={0.6} w={5} d={2} h={0.4} tone="dark" />
      <Box x={x + 0.35} y={y + 0.5} z={1} w={1} d={1} h={0.9} tone="card" />
      <Box x={x + 2.3} y={y - 0.35} w={0.3} d={0.3} h={3} tone="light" />
      <Box x={x + 2.3} y={y + 2.05} w={0.3} d={0.3} h={3} tone="light" />
      <Box x={x + 2.3} y={y - 0.35} z={3} w={0.3} d={2.7} h={0.35} tone="light" />
      <polygon className="iso-beam" points={points([[x + 2.6, y + 1, 2.9], [x + 4.5, y + 0.4, 1], [x + 4.5, y + 1.6, 1], [x + 3.1, y + 1.6, 1]])} />
      <Box x={x + 2.55} y={y + 0.7} z={2.65} w={0.45} d={0.6} h={0.5} tone="blue" />
      <Box x={x + 3.3} y={y + 0.5} z={1} w={1} d={1} h={0.9} tone="card" />
      <polygon className="iso-target" points={points([[x + 3.15, y + 0.35, 2.05], [x + 4.45, y + 0.35, 2.05], [x + 4.45, y + 0.35, 0.85], [x + 4.45, y + 1.65, 0.85], [x + 3.15, y + 1.65, 0.85], [x + 3.15, y + 1.65, 2.05]])} />
    </g>
  );
}

/** A flat drawing laid on an upright side; one unit inside is one pixel and y points down from the top-left corner. */
export function Face({ at, side, children }: { at: Point; side: 'left' | 'right'; children: ReactNode }) {
  const [x, y] = project(at);
  return <g transform={`matrix(${COS.toFixed(4)} ${side === 'left' ? 0.5 : -0.5} 0 1 ${x.toFixed(1)} ${y.toFixed(1)})`}>{children}</g>;
}

/** A cable on the floor with a pulse of data travelling along it. */
export const Cable = ({ path, delay = 0 }: { path: Point[]; delay?: number }) => (
  <g>
    <path className="iso-cable" d={line(path)} />
    <path className="iso-pulse" d={line(path)} pathLength={100} style={{ animationDelay: `${delay}s` }} />
  </g>
);

export function Label({ at, children, tone }: { at: Point; children: string; tone?: 'low' }) {
  const [x, y] = project(at);
  const width = children.length * 8 + 26;
  return (
    <g className={`iso-label ${tone ? `is-${tone}` : ''}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <path d="M0 -36 V0" />
      <rect x={-width / 2} y="-66" width={width} height="30" rx="15" />
      <text y="-46" textAnchor="middle">{children}</text>
    </g>
  );
}

export function Scene({ viewBox, label, children }: { viewBox: string; label?: string; children: ReactNode }) {
  return <svg className="iso" viewBox={viewBox} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>{children}</svg>;
}

export function HeroIsometric() {
  return (
    <Scene viewBox="-290 -134 580 466" label="A workshop where a vending machine, a 3D printer, and a conveyor with a camera are all connected to one server">
      <Box x={0} y={0} z={-0.5} w={13} d={13} h={0.5} tone="floor" />
      <path className="iso-grid" d={Array.from({ length: 12 }, (_, i) => line([[i + 1, 0, 0], [i + 1, 13, 0]]) + line([[0, i + 1, 0], [13, i + 1, 0]])).join('')} />
      <Cable path={[[8.5, 2.5, 0], [4, 2.5, 0]]} />
      <Cable path={[[2.5, 8.5, 0], [2.5, 4, 0]]} delay={-1.1} />
      <Cable path={[[7.5, 9.5, 0], [6, 9.5, 0], [6, 3.5, 0], [4, 3.5, 0]]} delay={-2} />
      <Server x={1} y={1} />
      <Vending x={8.5} y={1.2} />
      <Printer x={1} y={8.5} />
      <Conveyor x={7} y={8.5} />
      <Label at={[2.5, 2.5, 5]}>Intelligence</Label>
      <Label at={[9.9, 2.4, 5.4]}>Connectivity</Label>
      <Label at={[2.6, 10.1, 4.3]}>Creation</Label>
    </Scene>
  );
}

export const ServiceIsometric = {
  ai: () => (
    <Scene viewBox="-62 -66 178 166">
      <Conveyor x={0} y={0} />
    </Scene>
  ),
  iot: () => (
    <Scene viewBox="-74 -126 256 272">
      <Cable path={[[6, 1.5, 0], [3, 1.5, 0]]} />
      <Server x={0} y={0} />
      <Vending x={5.6} y={0.3} />
    </Scene>
  ),
  printing: () => (
    <Scene viewBox="-100 -100 200 204">
      <Box x={-0.6} y={-0.6} z={-0.3} w={4.4} d={4.4} h={0.3} tone="floor" />
      <Printer x={0} y={0} />
    </Scene>
  ),
};
