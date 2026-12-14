import { color, ink, platform, shade } from './primitives'

/*
  The isometric workshop: one object per discipline, each a link to its service.
  Objects drop in once on load and lift on hover or keyboard focus.
*/

const css = `
@keyframes iso-drop { from { transform: translateY(-40px); opacity: 0 } to { transform: none; opacity: 1 } }
.iso-drop { animation: iso-drop .7s cubic-bezier(.2,.9,.3,1.2) both }
.iso-lift { transition: transform .2s ease }
.iso-obj { cursor: pointer; outline: none }
.iso-obj:hover .iso-lift, .iso-obj:focus-visible .iso-lift { transform: translateY(-8px) }
.iso-obj:focus-visible polygon { stroke: #1D2140; stroke-width: 2 }
.iso-label { cursor: pointer }
@media (prefers-reduced-motion: reduce) { .iso-drop { animation: none } .iso-lift { transition: none } }
`

const S = 44
const OX = 435
const OY = 150
const pt = (x: number, y: number, z: number) => `${(OX + (x - y) * S * 0.866).toFixed(1)},${(OY + (x + y) * S * 0.5 - z * S).toFixed(1)}`
const xy = (x: number, y: number, z: number) => pt(x, y, z).split(',').map(Number) as [number, number]

type Box = { x: number; y: number; z: number; w: number; d: number; h: number; c: string }

function IsoBox({ x, y, z, w, d, h, c }: Box) {
  return (
    <g stroke={shade(c, -0.35)} strokeWidth="0.8" strokeLinejoin="round">
      <polygon points={[pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(' ')} fill={c} />
      <polygon points={[pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x + w, y, z + h)].join(' ')} fill={shade(c, -0.18)} />
      <polygon points={[pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(' ')} fill={shade(c, 0.35)} />
    </g>
  )
}

const T = 0.6 // platform top
const dark = '#3B3F5C'

// Listed back to front so nearer objects are painted last.
const objects: { id: string; href: string; label: string; anchor?: number; len?: number; boxes: Box[] }[] = [
  {
    id: 'hardware',
    href: '#hardware',
    label: 'Hardware & IoT',
    anchor: 1,
    len: 16,
    boxes: [
      { x: 2.6, y: 0.3, z: T, w: 3.2, d: 2.4, h: 0.25, c: color.hardware },
      { x: 3.4, y: 1.0, z: T + 0.25, w: 1.1, d: 1.1, h: 0.35, c: dark },
      { x: 5.3, y: 0.6, z: T + 0.25, w: 0.18, d: 0.18, h: 1.3, c: dark },
    ],
  },
  {
    id: 'server',
    href: '#web',
    label: 'Cloud',
    boxes: [0, 1, 2].map((i) => ({ x: 1.6, y: 3.4, z: T + i * 0.95, w: 1.8, d: 1.8, h: 0.8, c: color.web })),
  },
  {
    id: 'print',
    href: '#3d',
    label: '3D printing',
    len: 52,
    boxes: [
      { x: 7.3, y: 0.7, z: T, w: 2.6, d: 2.6, h: 0.4, c: color.print },
      { x: 7.3, y: 0.7, z: T + 0.4, w: 0.3, d: 0.3, h: 2.8, c: color.print },
      { x: 9.6, y: 0.7, z: T + 0.4, w: 0.3, d: 0.3, h: 2.8, c: color.print },
      { x: 7.3, y: 0.7, z: T + 3.2, w: 2.6, d: 0.4, h: 0.35, c: color.print },
      { x: 8.2, y: 1.8, z: T + 0.4, w: 0.8, d: 0.8, h: 1.1, c: color.chain },
    ],
  },
  {
    id: 'screen',
    href: '#web',
    label: 'Web apps',
    boxes: [
      { x: 1.7, y: 7.8, z: T, w: 1.4, d: 0.9, h: 0.15, c: dark },
      { x: 2.25, y: 8.05, z: T + 0.15, w: 0.3, d: 0.3, h: 0.7, c: dark },
      { x: 0.6, y: 8.4, z: T + 0.85, w: 3.6, d: 0.25, h: 2.1, c: color.web },
    ],
  },
  {
    id: 'chain',
    href: '#blockchain',
    label: 'Blockchain',
    boxes: [0, 1, 2].flatMap((i) => [
      { x: 9.6, y: 4.8 + i * 1.3, z: T, w: 0.9, d: 0.9, h: 0.9, c: color.chain },
      ...(i < 2 ? [{ x: 9.9, y: 5.7 + i * 1.3, z: T + 0.3, w: 0.3, d: 0.4, h: 0.3, c: shade(color.chain, -0.2) }] : []),
    ]),
  },
  {
    id: 'ai',
    href: '#ai',
    label: 'AI',
    boxes: [{ x: 7.25, y: 7.75, z: T + 1.5, w: 1.5, d: 1.5, h: 1.5, c: color.ai }],
  },
]

function labelAnchor(boxes: Box[], index?: number) {
  const top = index !== undefined ? boxes[index] : boxes.reduce((a, b) => (b.z + b.h > a.z + a.h ? b : a))
  return xy(top.x + top.w / 2, top.y + top.d / 2, top.z + top.h)
}

export function Workshop() {
  const [sx, sy] = xy(8, 8.5, T)
  return (
    <svg viewBox="0 0 900 640" className="w-full" role="group" aria-label="Workshop: pick an object to read about that service">
      <style>{css}</style>
      <IsoBox x={0} y={0} z={0} w={11} d={10.2} h={T} c={platform} />
      <ellipse cx={sx} cy={sy} rx="50" ry="25" fill={ink} opacity=".1" />
      {objects.map((o, i) => (
        <a key={o.id} href={o.href} className="iso-obj" aria-label={o.label}>
          <g className="iso-drop" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
            <g className="iso-lift">
              {o.boxes.map((b, j) => (
                <IsoBox key={j} {...b} />
              ))}
            </g>
          </g>
        </a>
      ))}
      {objects.map((o) => {
        const [ax, ay] = labelAnchor(o.boxes, o.anchor)
        const len = o.len ?? 34
        return (
          <a key={o.id + '-label'} href={o.href} tabIndex={-1} aria-hidden className="iso-label max-sm:hidden">
            <line x1={ax} y1={ay} x2={ax} y2={ay - len} stroke={ink} strokeWidth="1.2" />
            <circle cx={ax} cy={ay} r="3.5" fill={ink} />
            <rect x={ax - o.label.length * 5.4 - 10} y={ay - len - 28} width={o.label.length * 10.8 + 20} height="26" rx="13" fill="#fff" stroke={ink} strokeWidth="1.2" />
            <text x={ax} y={ay - len - 10} textAnchor="middle" fontSize="16" fontWeight="600" fill={ink}>
              {o.label}
            </text>
          </a>
        )
      })}
    </svg>
  )
}
