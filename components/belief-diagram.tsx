// Registro → Evidência → Evolução as one picture: scattered commits on branches become a connected set of
// evidence, which becomes a rising line. Product colors mark each stage. Deterministic, server-rendered.

const BRANCHES = [96, 150, 204];
// [x, branch index, filled]
const COMMITS: Array<[number, number, boolean]> = [
  [60, 1, true], [104, 0, false], [138, 2, true], [176, 1, false], [214, 0, true], [242, 2, false],
  [270, 1, true], [300, 0, false], [326, 2, true], [352, 1, false],
];
// Evidence nodes [x, y, highlighted]
const NODES: Array<[number, number, boolean]> = [
  [470, 112, true], [520, 188, false], [560, 92, false], [600, 150, true], [650, 206, false],
  [680, 108, true], [722, 168, false], [760, 128, true],
];
const EDGES: Array<[number, number]> = [
  [0, 2], [0, 3], [1, 3], [2, 3], [3, 5], [3, 4], [4, 6], [5, 6], [5, 7], [6, 7],
];
const RISE = 'M840 232 L880 214 L916 216 L948 190 L978 196 L1004 170 L1040 132 L1068 138 L1096 104 L1130 84 L1160 60';

export function BeliefDiagram({ label }: { label: string }) {
  return (
    <svg className="belief-diagram" viewBox="0 0 1200 280" role="img" aria-label={label}>
      {/* Registro: branches with commits */}
      {BRANCHES.map((y) => (
        <line key={y} className="dg-base" x1={40} y1={y} x2={380} y2={y} />
      ))}
      <path className="dg-base" d="M380 96 C410 96 420 150 440 150 M380 204 C410 204 420 150 440 150 M380 150 L440 150" />
      {COMMITS.map(([x, b, filled]) => (
        <circle key={x} className={filled ? 'dg-club dg-fill' : 'dg-club'} cx={x} cy={BRANCHES[b]} r={6} />
      ))}

      {/* Evidência: connected, some highlighted */}
      {EDGES.map(([a, b]) => (
        <line key={`${a}-${b}`} className="dg-edge" x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
      ))}
      {NODES.map(([x, y, hi]) => (
        <g key={`${x}-${y}`}>
          {hi ? <circle className="dg-education dg-halo" cx={x} cy={y} r={14} /> : null}
          <circle className={hi ? 'dg-education dg-fill' : 'dg-education'} cx={x} cy={y} r={6} />
        </g>
      ))}
      <path className="dg-base" d="M760 128 C800 128 806 232 840 232" />

      {/* Evolução: a rising line that plateaus and dips */}
      <path className="dg-enterprise dg-rise" d={RISE} />
      <circle className="dg-enterprise dg-fill" cx={1160} cy={60} r={8} />
    </svg>
  );
}
