// The hero network, drawn for the light theme: thin ink lines, accent nodes.
// Server-rendered and static; the intro's "network" variant reuses LAYERS/nodes geometry.
export const LAYERS = [4, 6, 6, 3];
export const W = 520;
export const H = 420;

export const layout = (layers: number[]) =>
  layers.map((n, l) =>
    Array.from({ length: n }, (_, i) => ({ x: 40 + (l * (W - 80)) / (layers.length - 1), y: ((i + 1) * H) / (n + 1) })),
  );
const nodes = layout(LAYERS);
// One lit path through the network, so the frame reads as "a forward pass".
const LIT = [1, 2, 4, 1];

export default function StaticNetwork({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} style={style} aria-hidden="true">
      {nodes.slice(0, -1).map((layer, l) =>
        layer.map((a, i) =>
          nodes[l + 1].map((b, j) => {
            const lit = LIT[l] === i && LIT[l + 1] === j;
            return (
              <line
                key={`${l}-${i}-${j}`}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                className={lit ? "stroke-accent" : "stroke-fg"}
                strokeOpacity={lit ? 0.9 : 0.13}
                strokeWidth={lit ? 1.6 : 0.8}
              />
            );
          }),
        ),
      )}
      {nodes.map((layer, l) =>
        layer.map((p, i) => {
          const lit = LIT[l] === i;
          return (
            <circle
              key={`${l}-${i}`}
              cx={p.x} cy={p.y} r={lit ? 7 : 5}
              className={lit ? "fill-accent stroke-accent" : "fill-paper stroke-accent"}
              strokeOpacity={lit ? 1 : 0.55}
              strokeWidth={1.2}
            />
          );
        }),
      )}
    </svg>
  );
}
