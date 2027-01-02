import { useState, type ReactNode } from 'react';
import { Box, line, onTop, project, Scene, Shape, type Point } from './Isometric';

/*
 * The parts of a system as isometric layers beside a list; the chosen part lights up and the ones above make room.
 * The idea comes from affectUI's Layer Stack (MIT, see third-party/affectui-LICENSE).
 */
const SIZE = 6.4;
const TOP = 0.5;
/** Distances in the drawing: between resting layers, and the extra room above the chosen one. */
const STEP = 32;
const LIFT = 84;

const nodes: Point[] = [[1.2, 3.2, TOP], [2.8, 1.3, TOP], [2.9, 3.3, TOP], [3, 5.2, TOP], [5.2, 2.2, TOP], [5.2, 4.3, TOP]];
const links = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [2, 5], [3, 5]];

const layers: Array<{ title: string; description: string; art: ReactNode }> = [
  {
    title: 'AI',
    description: 'Machine learning, computer vision, and automation.',
    art: (
      <>
        <path className="stack-line" d={links.map(([a, b]) => line([nodes[a], nodes[b]])).join('')} />
        {nodes.map((node) => {
          const [x, y] = project(node);
          return <ellipse key={node.join()} className="stack-fill" cx={x} cy={y} rx="9" ry="5.2" />;
        })}
      </>
    ),
  },
  {
    title: 'Software',
    description: 'Applications, dashboards, and integrations.',
    art: (
      <>
        <Shape className="stack-fill" at={onTop(TOP, 0.9, 0.9, 4.6, 4.6)} />
        <Shape className="stack-ink" at={onTop(TOP, 0.9, 0.9, 4.6, 0.8)} />
        <Shape className="stack-accent" at={onTop(TOP, 1.3, 2.1, 1.1, 3)} />
        {[2.1, 2.9, 3.7, 4.5].map((y, i) => <Shape key={y} className="stack-muted" at={onTop(TOP, 2.8, y, i % 2 ? 1.6 : 2.3, 0.4)} />)}
      </>
    ),
  },
  {
    title: 'Cloud',
    description: 'Data collected and monitored in real time.',
    art: [0.9, 2.6, 4.3].map((x) => (
      <g key={x}>
        <Box x={x} y={1} z={TOP} w={1.2} d={4.2} h={0.9} tone="light" />
        <Shape className="iso-signal" at={onTop(TOP + 0.9, x + 0.3, 4.4, 0.6, 0.3)} />
        <path className="stack-slot" d={[1.6, 2.2, 2.8, 3.4].map((y) => line([[x + 0.3, y, TOP + 0.9], [x + 0.9, y, TOP + 0.9]])).join('')} />
      </g>
    )),
  },
  {
    title: 'Hardware',
    description: 'Connected devices, electronics, and printed parts.',
    art: (
      <>
        <path className="stack-line" d={line([[2.2, 3, TOP], [1, 3, TOP], [1, 5.2, TOP], [2.4, 5.2, TOP]]) + line([[4, 2.6, TOP], [5, 2.6, TOP], [5, 4.2, TOP]]) + line([[3, 2.2, TOP], [3, 1, TOP], [4.4, 1, TOP]])} />
        <Box x={2.2} y={2.2} z={TOP} w={1.8} d={1.8} h={0.35} tone="dark" />
        <Box x={4.4} y={0.6} z={TOP} w={1.2} d={0.9} h={0.5} tone="light" />
        <Box x={1.9} y={4.9} z={TOP} w={1.2} d={0.7} h={0.4} tone="card" />
        <Box x={4.4} y={4.2} z={TOP} w={1.2} d={1.2} h={0.6} tone="light" />
      </>
    ),
  },
];

export default function SystemStack() {
  const [active, setActive] = useState(layers.length - 1);

  return (
    <div className="system-stack">
      <Scene viewBox="-140 -200 280 364">
        {layers
          .map(({ title, art }, i) => (
            <g
              key={title}
              className={`stack-layer ${i === active ? 'is-active' : ''} ${i < active ? 'is-above' : ''}`}
              style={{ transform: `translateY(${(i - layers.length + 1) * STEP - (i < active ? LIFT : 0)}px)` }}
            >
              <g className="stack-slab"><Box x={0} y={0} w={SIZE} d={SIZE} h={TOP} /></g>
              <g className="stack-art">{art}</g>
            </g>
          ))
          .reverse()}
      </Scene>

      <ul className="stack-list">
        {layers.map(({ title, description }, i) => (
          <li key={title}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(i)} onFocus={() => setActive(i)}>
              <strong>{title}</strong>
              <span>{description}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
