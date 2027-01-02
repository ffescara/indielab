import type { ReactNode } from 'react';
import { Box, Cable, Face, Label, line, onLeft, onTop, project, Scene, Shape, Vending, type Point } from './Isometric';

export type Visual = 'monitoring' | 'vending' | 'prototype' | 'ledger';

const rupiah = (amount: number) => `Rp${amount.toLocaleString('id-ID')}`;

const fees = [
  { type: 'Cash withdrawal', fee: 5_000 },
  { type: 'Bank transfer', fee: 6_500 },
  { type: 'Cash deposit', fee: 5_000 },
  { type: 'Electricity token', fee: 3_000 },
];

const Floor = ({ w, d }: { w: number; d: number }) => <Box x={0} y={0} z={-0.4} w={w} d={d} h={0.4} tone="floor" />;

function CoinStack({ at: [x, y, z], count }: { at: Point; count: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const [cx, cy] = project([x, y, z + i * 0.24]);
        return (
          <g key={i} className="iso-coin">
            <path d={`M${cx - 17} ${cy - 6} v6 a17 9.8 0 0 0 34 0 v-6`} />
            <ellipse cx={cx} cy={cy - 6} rx="17" ry="9.8" />
          </g>
        );
      })}
    </g>
  );
}

/** The agent's counter: the day's fees on a tablet, next to a card reader and the cash. */
function Ledger() {
  return (
    <Scene viewBox="-144 -192 414 434">
      <Floor w={12.4} d={6.4} />
      <Box x={3.5} y={0.5} w={5} d={1.5} h={0.5} tone="light" />
      <Box x={0.5} y={0.8} z={0.5} w={11.4} d={0.4} h={7.9} tone="dark" />
      <Shape className="iso-display" at={onLeft(1.2, 0.7, 0.7, 11, 7.5)} />
      <Face side="left" at={[0.7, 1.2, 8.2]}>
        <text className="iso-text-strong" x="16" y="27">Today’s fees</text>
        {fees.map(({ type, fee }, i) => (
          <g key={type}>
            <text className="iso-text" x="16" y={56 + i * 25}>{type}</text>
            <text className="iso-text-accent" x="248" y={56 + i * 25} textAnchor="end">+{rupiah(fee)}</text>
            <path className="iso-rule" d={`M16 ${63 + i * 25} H248`} />
          </g>
        ))}
        <text className="iso-text" x="16" y="166">Earned</text>
        <text className="iso-text-total" x="248" y="168" textAnchor="end">{rupiah(fees.reduce((sum, { fee }) => sum + fee, 0))}</text>
      </Face>
      <Box x={1.2} y={3.6} w={2.6} d={1.5} h={0.35} tone="money" />
      <Box x={1.2} y={3.6} z={0.35} w={2.6} d={1.5} h={0.35} tone="money" />
      <Shape className="iso-band" at={onTop(0.7, 2.25, 3.6, 0.5, 1.5)} />
      <Shape className="iso-band" at={onLeft(5.1, 2.25, 0, 0.5, 0.7)} />
      <CoinStack at={[5.3, 3.9, 0]} count={5} />
      <CoinStack at={[6.5, 4.6, 0]} count={3} />
      <Box x={8.4} y={3.2} w={1.8} d={2.6} h={0.7} tone="blue" />
      <Shape className="iso-screen" at={onTop(0.7, 8.6, 3.4, 1.4, 0.9)} />
      {[0, 1, 2].map((row) => [0, 1, 2].map((col) => (
        <Shape key={`${row}${col}`} className="iso-paper" at={onTop(0.7, 8.65 + col * 0.47, 4.5 + row * 0.4, 0.34, 0.26)} />
      )))}
    </Scene>
  );
}

/** A motor lying along y: thin discs from back to front, every other one darker for the cooling fins. */
function Motor({ at: [x, y, z] }: { at: Point }) {
  const disc = (dy: number, r: number, className: string) => (
    <Face key={`${dy}-${r}`} side="left" at={[x, y + dy, z]}><circle r={r} className={className} /></Face>
  );
  return (
    <g>
      <Box x={x - 1.1} y={y + 0.5} w={2.2} d={3.4} h={0.5} tone="dark" />
      {Array.from({ length: 45 }, (_, i) => disc(i * 0.1, 30, i % 5 < 2 ? 'iso-fin' : 'iso-fin-dark'))}
      {disc(4.5, 30, 'iso-motor-cap')}
      {disc(4.5, 12, 'iso-ink')}
      {Array.from({ length: 10 }, (_, i) => disc(4.5 + i * 0.1, 6, 'iso-shaft'))}
      {disc(5.5, 6, 'iso-shaft-end')}
    </g>
  );
}

/** A sensor on the motor feeds the wall display; the alert goes out when the limit is crossed. */
function Monitoring() {
  const [sx, sy] = project([4.6, 5.7, 3.4]);
  return (
    <Scene viewBox="-264 -192 430 442">
      <Floor w={7.4} d={12.2} />
      <Box x={0.5} y={0.5} w={0.4} d={11.4} h={8.1} tone="dark" />
      <polygon className="iso-display" points={[[0.9, 0.7, 0.6], [0.9, 11.7, 0.6], [0.9, 11.7, 8.1], [0.9, 0.7, 8.1]].map((p) => project(p as Point).join()).join(' ')} />
      <Face side="right" at={[0.9, 11.7, 8.1]}>
        <text className="iso-text-strong" x="16" y="27">Motor 3 temperature</text>
        <path className="chart-limit" d="M16 66 H248" />
        <text className="iso-text" x="16" y="58">Limit 80 °C</text>
        <path className="iso-rule" d="M16 126 H248" />
        <path className="chart-line" d="M16 116 C36 110 48 118 70 110 S112 104 134 100 168 78 184 66" />
        <path className="chart-line chart-line-after" d="M184 66 C198 54 208 48 218 56 S238 80 248 88" />
        <circle className="chart-point" cx="184" cy="66" r="6" />
        <rect className="iso-alert" x="16" y="137" width="232" height="31" rx="6" />
        <text className="iso-alert-text" x="28" y="158">Alert sent at 09:30</text>
      </Face>
      <Cable path={[[4.6, 5.7, 0], [2.4, 5.7, 0], [2.4, 2, 0], [0.9, 2, 0]]} />
      <Motor at={[4.6, 3.6, 1.7]} />
      <Box x={4.25} y={5.3} z={2.85} w={0.7} d={0.8} h={0.5} tone="card" />
      <g className="iso-wave" transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`}>
        <path d="M-9 -8 A12 12 0 0 1 9 -8" />
        <path d="M-16 -15 A22 22 0 0 1 16 -15" />
      </g>
    </Scene>
  );
}

/** One fleet on one network: the machine that runs low asks for a refill. */
function Fleet() {
  return (
    <Scene viewBox="-112 -156 374 380">
      <Floor w={12.2} d={5} />
      <Cable path={[[1.9, 3, 0], [1.9, 4.1, 0], [10.3, 4.1, 0], [10.3, 3, 0]]} />
      <Cable path={[[6.1, 3, 0], [6.1, 4.1, 0], [12.2, 4.1, 0]]} delay={-1.4} />
      <Vending x={0.5} y={0.6} />
      <Vending x={4.7} y={0.6} low />
      <Vending x={8.9} y={0.6} />
      <Label at={[1.9, 1.8, 5.2]}>Online</Label>
      <Label at={[6.1, 1.8, 5.2]} tone="low">Refill B2</Label>
      <Label at={[10.3, 1.8, 5.2]}>Online</Label>
    </Scene>
  );
}

/** A product taken apart: printed case, custom board, printed lid. */
function Prototype() {
  const corners: Array<[number, number]> = [[6.4, 0], [6.4, 4.6], [0, 4.6]];
  const callout = (at: Point, text: string) => {
    const [x, y] = project(at);
    return (
      <g className="iso-callout">
        <path d={`M${x + 5} ${y} h20`} />
        <text x={x + 31} y={y + 5}>{text}</text>
      </g>
    );
  };
  return (
    <Scene viewBox="-108 -222 374 380">
      <Box x={0} y={0} w={6.4} d={4.6} h={0.3} tone="dark" />
      <Box x={0} y={0} z={0.3} w={6.4} d={0.3} h={1.5} tone="dark" />
      <Box x={0} y={0.3} z={0.3} w={0.3} d={4.3} h={1.5} tone="dark" />
      {[[0.5, 0.5], [5.3, 0.5], [0.5, 3.5], [5.3, 3.5]].map(([x, y]) => <Box key={`${x}${y}`} x={x} y={y} z={0.3} w={0.5} d={0.5} h={0.7} tone="light" />)}
      <Box x={6.1} y={0.3} z={0.3} w={0.3} d={4.3} h={1.5} tone="dark" />
      <Box x={0.3} y={4.3} z={0.3} w={5.8} d={0.3} h={1.5} tone="dark" />
      {[0, 1, 2, 3, 4, 5].map((i) => <Shape key={i} className="iso-slot" at={onLeft(4.6, 1.7 + i * 0.55, 0.5, 0.25, 0.9)} />)}
      {corners.map(([x, y]) => <path key={`a${x}${y}`} className="iso-guide" d={line([[x, y, 1.8], [x, y, 3.6]])} />)}

      <Box x={0.5} y={0.5} z={3.6} w={5.4} d={3.6} h={0.2} tone="board" />
      <path className="iso-trace" d={line([[1.9, 2.1, 3.8], [1, 2.1, 3.8], [1, 3.6, 3.8], [2.4, 3.6, 3.8]]) + line([[3.5, 1.6, 3.8], [4.5, 1.6, 3.8]]) + line([[3.5, 2.5, 3.8], [4.2, 2.5, 3.8], [4.2, 3.5, 3.8]])} />
      <Box x={1.9} y={1.2} z={3.8} w={1.6} d={1.6} h={0.3} tone="dark" />
      <Box x={4.5} y={0.9} z={3.8} w={1} d={1.3} h={0.6} tone="light" />
      <Box x={2.4} y={3.3} z={3.8} w={0.8} d={0.5} h={0.35} tone="card" />
      <Box x={3.9} y={3.2} z={3.8} w={1.2} d={0.6} h={0.45} tone="light" />
      {corners.map(([x, y]) => <path key={`b${x}${y}`} className="iso-guide" d={line([[x, y, 3.8], [x, y, 7.6]])} />)}

      <Box x={0} y={0} z={7.6} w={6.4} d={4.6} h={0.4} tone="blue" />
      {[0, 1, 2, 3].map((i) => <Shape key={i} className="iso-ink" at={onTop(8, 1.6 + i * 0.6, 1.2, 0.28, 2.2)} />)}
      {[[0.4, 0.4], [5.7, 0.4], [0.4, 3.9], [5.7, 3.9]].map(([x, y]) => <Shape key={`${x}${y}`} className="iso-paper" at={onTop(8, x, y, 0.3, 0.3)} />)}

      {callout([6.4, 0, 7.8], 'Printed lid')}
      {callout([5.9, 0.5, 3.7], 'Custom board')}
      {callout([6.4, 0, 0.9], 'Printed case')}
    </Scene>
  );
}

const drawings: Record<Visual, () => ReactNode> = { ledger: Ledger, monitoring: Monitoring, vending: Fleet, prototype: Prototype };

export default function ProjectVisual({ visual }: { visual: Visual }) {
  const Drawing = drawings[visual];
  return (
    <div className="project-visual">
      <Drawing />
      <p className="visual-note">{visual === 'prototype' ? 'Illustration' : 'Illustration with sample data'}</p>
    </div>
  );
}
