import type { Feature, Vec2 } from '../../../geo'
import { at, mix, opening, panel, type Opening } from '../../blocks/botolphMasonry'
import type { Kit } from '../../kit'
import { chestertonLobby } from '../chestertonLobby'
import type { Place } from '../placePainters'
import { pave, sheet } from '../placeParts'
import { deck, face, fronted, wall } from '../trumpingtonRowParts'
import { even, light, like } from '../unionRoadParts'

// w148825581, Chesterton Sports Centre. See the site record for the
// 12 March 2005 car park photograph and the centre's 2012 swim appeal.
// The sign now uses the operator's ELA Active identity. Roof profiles are
// sampled from the EA 1 m last-return composite in the frame of edge 5.
const brick = like('gault:#c9ae78:#d3c2a1:0.26')
const grey = 'enamel:#e1e6e8'
const blue = 'enamel:#496483'
const frame = 'enamel:#f6f8f3'
const glass = 'glass:#475860'
const base = 3.32

// Span between front and back. The central high hall has its crown
// slightly to the left. Each low end bay falls toward the middle.
function bow(
  k: Kit,
  [a, b, c, d]: Vec2[],
  foot: number,
  left: number,
  right: number,
  rise: number,
  steps: number,
  sideFoot = foot
) {
  const crown = (t: number) => left + t * (right - left) + rise * 4 * t * (1 - t)
  for (let i = 0; i < steps; i++) {
    const l = i / steps,
      r = (i + 1) / steps,
      front = mix(a, b, l),
      next = mix(a, b, r),
      back = mix(d, c, l),
      far = mix(d, c, r)
    const h = crown(l),
      j = crown(r)
    sheet(k, [at(front, h), at(next, j), at(far, j), at(back, h)], 'metal:#8f979e')
    for (const [p, q] of [
      [front, next],
      [back, far],
    ]) {
      sheet(k, [at(p, foot), at(q, foot), at(q, j), at(p, h)], grey)
      k.rod(...at(p, h), ...at(q, j), 0.081, blue, 6)
      if (i) k.rod(...at(p, foot), ...at(p, h - 0.07), 0.009, 'enamel:#acb6be', 4)
    }
  }
  for (const [p, q, height] of [
    [a, d, left],
    [b, c, right],
  ] as const) {
    sheet(k, [at(p, sideFoot), at(q, sideFoot), at(q, height), at(p, height)], grey)
    k.rod(...at(p, height), ...at(q, height), 0.072, blue, 6)
  }
}

// Carry the brickwork out to the circular reveal. A white collar sits
// back from the wall and a single transom crosses the dark pane.
function porthole(k: Kit, x: number) {
  const y = 1.88,
    r = 0.717
  const rim = (i: number, edge: boolean, z: number): [number, number, number] => {
    const a = (Math.PI * i) / 12,
      u = Math.cos(a),
      v = Math.sin(a),
      d = edge ? r / Math.max(Math.abs(u), Math.abs(v)) : r
    return [x + d * u, y + d * v, z]
  }
  for (let i = 0; i < 24; i++) {
    const a = rim(i, false, 0),
      b = rim(i + 1, false, 0)
    sheet(k, [a, b, rim(i + 1, true, 0), rim(i, true, 0)], brick)
    sheet(k, [a, b, rim(i + 1, false, -0.128), rim(i, false, -0.128)], '#766044')
  }
  k.cyl(x, y, -0.124, r, r, 0.038, frame, 24, Math.PI / 2)
  k.cyl(x, y, -0.099, r - 0.083, r - 0.083, 0.013, glass, 24, Math.PI / 2)
  panel(k, x, y, -0.083, 1.27, 0.031, '#86919a')
}

function casement(k: Kit, cut: Opening, across: number) {
  light(k, cut, { across, bars: [0.3, 0.78], glass, frame, sill: 'stone:#d9ddd6' })
  // The painted casing also wraps the corner post.
  for (const side of [-1, 1]) panel(k, cut.x + (side * cut.w) / 2, 2.08, 0.008, 0.14, 2.46, frame)
}

function courtFront(k: Kit, w: number) {
  const panes = [opening(1.66, 3.18, 0.85, 3.3), opening(w - 1.66, 3.18, 0.85, 3.3)]
  const eyes = [5.91, 16.15]
  wall(k, [0, 8.14], [-0.64, base], brick, [panes[0], opening(eyes[0], 1.434, 1.163, 2.597, 0.13)])
  wall(k, [13.8, w], [-0.64, base], brick, [panes[1], opening(eyes[1], 1.434, 1.163, 2.597, 0.13)])
  for (const side of panes) casement(k, side, 4)
  for (const x of eyes) porthole(k, x)
  const centre = opening(10.97, 4.57, 0.86, 3.96)
  wall(k, [8.14, 13.8], [-0.64, 4.01], brick, [centre])
  light(k, centre, { across: 6, frame, glass, bars: [0.2, 0.63, 0.78], sill: 'stone:#d9ddd6' })
  for (const x of [8.67, 13.27]) panel(k, x, 2.41, 0.008, 0.16, 3.1, frame)
  for (const x of [8.36, 13.58]) k.box(x, 2.82, 0.041, 0.44, 6.06, 0.19, brick)
  for (const x of [0.97, w - 0.97, 7.71]) {
    const y = x === 7.71 ? 0.89 : 4.49
    k.box(x, y, 0.033, 0.66, 0.62, 0.061, blue)
    for (const dy of even(-0.281, 0.281, 7)) panel(k, x, y + dy, 0.073, 0.6, 0.024, 'metal:#88949a')
  }
  for (const x of [8.08, 13.86]) k.box(x, 2.24, 0.053, 0.076, 4.81, 0.14, blue)
  k.cyl(14.28, 2.99, 0.062, 0.156, 0.156, 0.11, blue, 12, Math.PI / 2)
  k.cyl(14.28, 2.99, 0.121, 0.117, 0.117, 0.016, '#e6e6dc', 12, Math.PI / 2)
  // The small wall grille beyond the round light faces the accessible bay.
  k.box(17.34, 1.53, 0.016, 0.36, 0.28, 0.042, '#d3cbb7')
  for (const y of [1.46, 1.53, 1.6]) panel(k, 17.34, y, 0.046, 0.28, 0.028, '#6d7470')
  // Proportions of the present operator's stacked identity. Its precise
  // installation on the earlier sign bay is an estimate.
  const label = { border: false, font: 'Arial,sans-serif', weight: 800, height: 0.96 }
  k.box(10.97, 4.91, 0.047, 3.54, 1.24, 0.088, '#ecefea')
  k.sign(10.97, 5.09, 0.103, 3.38, 0.77, 'ELA ACTIVE', '#ecefea', '#222b44', 0, label)
  k.sign(10.97, 4.53, 0.104, 3.38, 0.33, 'C H E S T E R T O N', '#ecefea', '#a54779', 0, label)
}

// Recessed entrance in the north return. The school pool backs directly
// on the long service wall. Keep its connecting doors out of the forecourt.
function sports(k: Kit, site: Feature) {
  fronted(k, site, 5, (p, grade) => {
    const a: Vec2 = [17.72, p[3][1]],
      b: Vec2 = [17.72, p[2][1]],
      c: Vec2 = [17.72, p[9][1]],
      d: Vec2 = [17.72, -59.37]
    const width = p[6][0]
    courtFront(k, width)
    for (const side of [4, 6])
      face(k, p[side], p[side + 1], (w) => {
        const hole = opening(side === 4 ? w - 1.16 : 1.16, 2.18, 0.85, 3.3)
        wall(k, [0, w], [-0.64, base], brick, [hole])
        casement(k, hole, 3)
        k.cyl(side === 4 ? 1.3 : 3.36, 3.02, 0.073, 0.125, 0.125, 0.105, '#e5e8de', 12, Math.PI / 2)
      })
    const sill = grade(26.7, -6.05) + 0.035
    face(k, p[7], p[8], (w) => {
      const pane = opening(1.5, 2.17, sill + 1.06, sill + 2.67)
      const lobby = opening(5.14, 3.69, sill, sill + 2.82, 0.11)
      wall(k, [0, w], [-0.64, 3.85], brick, [pane, lobby])
      k.box(w / 2, 3.52, 0.038, w, 0.41, 0.108, grey)
      light(k, pane, { across: 3, bars: [0.42, 0.77], frame, glass, sill: '#efece5' })
      chestertonLobby(k, lobby, 'sports')
      k.box(w / 2, 3.77, -0.06, w + 0.1, 0.21, 0.37, grey)
      k.box(w / 2, 3.26, 0.89, w, 0.18, 1.94, grey)
      k.box(w / 2, 3.29, 1.86, w, 0.086, 0.1, blue)
      for (const x of [0.18, w - 0.23]) k.rod(x, 2.88, 0.08, x, 3.19, 1.71, 0.042, grey, 6)
      k.box(2.92, 1.7, 0.038, 0.63, 1.51, 0.055, '#eeeeea')
      for (const [i, text] of ['SPORTS HALL', 'FITNESS', 'POOL', 'COURTS'].entries())
        k.sign(2.92, 2.18 - i * 0.29, 0.074, 0.57, 0.113, text, '#eeeeea', '#293851', 0, {
          border: false,
          font: 'Arial,sans-serif',
          weight: 700,
        })
    })
    face(k, p[8], p[9], (w) => {
      const panes = [opening(2.03, 2.72, 1.32, 2.98), opening(5.35, 2.72, 1.32, 2.98)]
      wall(k, [0, w], [-0.64, 3.85], brick, panes)
      for (const hole of panes) light(k, hole, { across: 3, bars: [0.75], frame, glass })
      k.box(w / 2, 3.77, -0.06, w, 0.21, 0.31, grey)
    })
    face(k, p[9], p[10], (w) => wall(k, [0, w], [-0.64, 3.85], brick))
    // Three lower bows and separate rear barrel. The actual hall occupies
    // the left 20 m of the site. The remaining roofs step down to the pool.
    const q: Vec2 = [8.14, 0],
      r: Vec2 = [13.8, 0],
      s: Vec2 = [8.14, -9.55],
      t: Vec2 = [13.8, -9.55],
      u: Vec2 = [width, -9.55]
    bow(k, [p[5], q, s, p[4]], base, 6.02, 4.56, 0.19, 8)
    bow(k, [q, r, t, s], 4.01, 5.79, 5.79, 0.22, 6, 4.56)
    bow(k, [r, p[6], [21.9, -9.55], t], base, 4.56, 5.96, 0.19, 8)
    deck(k, [a, u, p[7], p[8], p[9], c], 3.85, '#666867')
    // The link below the two roof levels closes the corner behind the lobby.
    face(k, p[7], u, (w) => wall(k, [0, w], [-0.64, base], brick))
    face(k, u, a, (w) => wall(k, [0, w], [-0.64, base], brick))
    face(k, p[3], a, (w) => wall(k, [0, w], [-0.64, 7.16], brick))
    face(k, b, p[2], (w) => wall(k, [0, w], [-0.64, 7.16], brick))
    face(k, a, b, (w) => wall(k, [0, w], [-0.64, 7.16], brick))
    face(k, p[2], p[3], (w) => {
      wall(k, [0, w], [-0.64, 7.16], brick)
      for (const x of even(0, w, 7)) {
        k.box(x, 3.58, 0.11, 0.38, 7.82, 0.28, 'stone:#c9b798')
        for (const y of [6.18, 6.94, 7.72]) k.box(x, y, 0.31, 0.24, 0.19, 0.88, '#9f613b', -0.15)
      }
    })
    bow(k, [p[3], a, b, p[2]], 7.16, 8.82, 8.03, 1.59, 16)
    deck(k, [c, p[10], p[11], d], 6.43, 'metal:#868f94')
    face(k, c, p[10], (w) => wall(k, [0, w], [3.85, 6.43], brick))
    face(k, p[10], p[11], (w) => wall(k, [0, w], [-0.64, 6.43], brick))
    face(k, p[11], d, (w) => wall(k, [0, w], [-0.64, 6.43], brick))
    face(k, d, b, (w) => wall(k, [0, w], [-0.64, 6.43], brick))
    face(k, p[0], p[1], (w) => wall(k, [0, w], [-0.64, 3.1], brick))
    face(k, d, p[0], (w) => wall(k, [0, w], [-0.64, 3.1], brick))
    bow(k, [p[1], b, d, p[0]], 3.1, 3.22, 4.63, 0.14, 6)
  })
}

// Parking area w4072452 and the apron beside the old courts. Both
// parking aisles and the service lane keep their original ribbons.
const parking: Vec2[] = [
  [295.32, -1538.19],
  [319.68, -1513.71],
  [325.45, -1520.21],
  [352.87, -1495.16],
  [358.92, -1489.38],
  [383.04, -1510.12],
  [376.2, -1516.55],
  [370.02, -1522.46],
  [356.31, -1535.57],
  [344.62, -1546.76],
  [338.94, -1552.19],
  [331.83, -1558.99],
  [325.72, -1564.83],
  [322.54, -1568],
]
const bay = (x: number, z: number): Vec2 => [
  312.7 - x * 0.733929 + z * 0.679226,
  -1514.1 - x * 0.679226 - z * 0.733929,
]
const kerb = 'flags:#bcb9ad'
const paint = 'marking:#ddd6bd'

function* grounds(k: Kit) {
  pave(k, parking, -0.031, 'asphalt:#89867f')
  yield
  pave(
    k,
    [
      [286.5, -1529.6],
      [292.3, -1524.3],
      [296.6, -1529],
      [312.7, -1514.1],
      [306.2, -1507.1],
      bay(-2.24, -9.55),
      bay(-2.38, 0),
      parking[1],
      parking[0],
    ],
    -0.029,
    'herringbone:#d4c7ba'
  )
  pave(k, [bay(21.94, -6.33), bay(29.7, -6.38), bay(29.56, -4.66), bay(21.94, -4.66)], -0.024, kerb)
  yield
  const band = (l: number, r: number, z: number, end: number, finish = paint) =>
    pave(k, [bay(l, z), bay(r, z), bay(r, end), bay(l, end)], -0.017, finish)
  band(4.56, 16.43, 5.61, 5.78, kerb)
  band(23.1, 29.09, 5.82, 5.98, kerb)
  band(28.71, 28.9, 5.98, 35.02, kerb)
  // Faded lining on either side of w4072383 and w4072465. The
  // count beyond the first accessible space is an estimate.
  for (const x of [5.24, 10.64]) {
    for (let j = 0; j <= 10; j++) band(x, x + 5.04, 9.88 + 2.52 * j, 9.96 + 2.52 * j)
    yield
  }
  for (let j = 0; j <= 10; j++) band(23.38, 28.55, 9.74 + 2.52 * j, 9.82 + 2.52 * j)
  band(23.38, 28.55, 6.18, 6.26)
  band(28.55, 28.63, 6.18, 35.02)
  yield
  // White wheelchair inset in the wider bay next to the entrance.
  const stroke = (x: number, z: number, u: number, v: number) => {
    const d = 0.044 / Math.hypot(u - x, v - z)
    const a = (v - z) * d,
      b = (x - u) * d
    pave(k, [bay(x + a, z + b), bay(x - a, z - b), bay(u - a, v - b), bay(u + a, v + b)], -0.015, paint)
  }
  for (let i = 0; i < 12; i++) {
    const t = -0.62 + i * 0.37
    stroke(
      26.42 + 0.39 * Math.cos(t),
      7.94 + 0.39 * Math.sin(t),
      26.42 + 0.39 * Math.cos(t + 0.37),
      7.94 + 0.39 * Math.sin(t + 0.37)
    )
  }
  stroke(26.96, 8.03, 26.42, 8.03)
  stroke(26.42, 8.03, 26.42, 7.6)
  stroke(26.42, 7.6, 26.14, 7.51)
  band(27, 27.18, 7.95, 8.13)
}

export default {
  paint: grounds,
  homes: { w148825581: sports },
} satisfies Place
