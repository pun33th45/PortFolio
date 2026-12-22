// A frozen frame of the hero network. Rendered on the server; it is also the fallback
// for mobile, low-power devices and prefers-reduced-motion once the live canvas lands.
const LAYERS = [4, 6, 6, 3];
const W = 520;
const H = 420;

const nodes = LAYERS.map((n, l) =>
  Array.from({ length: n }, (_, i) => ({ x: 40 + (l * (W - 80)) / (LAYERS.length - 1), y: ((i + 1) * H) / (n + 1) })),
);
// One lit path through the network, so the frame reads as "a forward pass".
const LIT = [1, 2, 4, 1];

export default function StaticNetwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true">
      {nodes.slice(0, -1).map((layer, l) =>
        layer.map((a, i) =>
          nodes[l + 1].map((b, j) => {
            const lit = LIT[l] === i && LIT[l + 1] === j;
            return (
              <line
                key={`${l}-${i}-${j}`}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={lit ? "#22D3EE" : "#8B98A7"}
                strokeOpacity={lit ? 0.9 : 0.12}
                strokeWidth={lit ? 1.5 : 1}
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
              fill={lit ? "#22D3EE" : "#121821"}
              stroke={lit ? "#22D3EE" : "#8B98A7"}
              strokeOpacity={lit ? 1 : 0.4}
            />
          );
        }),
      )}
    </svg>
  );
}
