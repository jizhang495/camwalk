import type { Kit } from './kit'
import { sashWindow } from './blocks/sashWindow'
import { coat, flat } from './regional/homeFinish'
import { paintWall, type Hole } from './regional/homeFronts'
import { strip } from './regional/millPanels'
import { panel, windowGlass } from './wallPanel'

// w134519874, Tilman2007, 23 May 2026. The two views of 1 King's Parade
// in the site record show separate cleavers above the awnings and the door.
type Side = 'parade' | 'corner' | 'benet'
const white = '#f4f2ea'
const lead = 'metal:#55565a'
const iron = 'enamel:#302e2c'
const frame = '#39271f'
const gold = 'metal:#c49a57'

// The blade and riveted handle hang from a single diagonal strap.
// Keep the broad sides visible when approaching along either street.
function cleaver(k: Kit, x: number) {
  k.at(x, 3.54, 0.17, -Math.PI / 2, () => {
    k.box(0, 0.69, 0, 0.052, 1.47, 0.044, iron)
    k.box(0.55, 1.36, 0, 1.25, 0.046, 0.044, iron)
    k.rod(0, 0.1, 0.044, 1.066, 1.36, 0.044, 0.018, iron)
    k.rod(0, 1.36, 0, 0.273, 1.447, 0, 0.017, iron)
    k.rod(0.273, 1.447, 0, 0.366, 1.36, 0, 0.017, iron)
    k.box(0.278, 0.35, 0, 0.142, 0.79, 0.069, '#281e1a', 0, 0, -0.56)
    k.box(0.756, 0.862, 0, 0.478, 0.612, 0.04, 'metal:#9ba4a9', 0, 0, -0.56)
    k.box(0.947, 0.742, 0, 0.038, 0.61, 0.043, 'metal:#efede4', 0, 0, -0.56)
    for (const s of [-1, 1])
      k.cyl(0.278 + s * 0.085, 0.35 + s * 0.135, 0, 0.021, 0.021, 0.076, lead, 6, Math.PI / 2)
    k.cyl(0.76, 1.116, 0, 0.038, 0.038, 0.046, iron, 8, Math.PI / 2)
  })
}

function dormers(k: Kit, w: number) {
  // The short, steep slate skirt and folded lead cappings show above
  // the parapet. Return the top against the underlying roof.
  k.box(w / 2, 11.17, -0.435, w - 0.58, 0.063, 1.235, 'slate:#999ba0', 1.07)
  k.box(w / 2, 11.681, -0.735, w - 0.56, 0.135, 0.105, lead)
  k.box(w / 2, 11.64, -1.065, w - 0.56, 0.09, 0.71, lead, -0.135)
  for (const x of [0.29, w - 0.29]) {
    k.tri([x, 10.635, -0.145], [x, 11.69, -0.735], [x, 10.635, -1.38], lead)
    k.tri([x, 10.635, -1.38], [x, 11.69, -0.735], [x, 11.589, -1.38], lead)
  }
  for (let i = 0; i < 3; i++) {
    const x = (w * (i + 0.39)) / 3
    k.box(x, 11.215, -1.074, 1.3, 1.65, 1.23, 'render:#cec7b9')
    k.box(x, 11.885, -1.05, 1.46, 0.248, 1.49, lead)
    k.box(x, 12.037, -1.05, 1.52, 0.066, 1.55, iron)
    k.box(x, 11.764, -0.342, 1.42, 0.051, 0.119, white)
    k.box(x, 11.298, -0.378, 1.092, 0.825, 0.179, white)
    k.box(x, 11.688, -0.309, 1.158, 0.037, 0.104, '#78746d')
    for (const s of [-1, 1]) {
      const u = x + s * 0.244
      // Recessed casements sit in the shade of the projecting lead brow.
      panel(k, u, 11.291, -0.282, 0.419, 0.714, s === 1 ? '#384556' : '#293240')
      panel(k, u, 11.291, -0.275, 0.419, 0.714, 'plateGlass:#a5b7c3')
      k.box(u, 11.291, -0.26, 0.023, 0.715, 0.029, white)
    }
  }
}

// The corner curtains have a dark repeating leaf on a pale ground.
// Leave space between the pulled folds for the reflection of the sky.
function curtains(k: Kit, x: number, w: number, low: number, top: number, drawn: boolean) {
  for (const upper of [false, true]) {
    const h = (top - low) / 2 - 0.056
    const y = upper ? (low + top) / 2 : low + 0.053
    const z = upper ? 0.063 : 0.041
    const folds = drawn && !upper ? 9 : 3
    const pitch = (w - 0.114) / 9
    for (let i = 0; i < folds; i++) {
      const u = x - (w - 0.114) / 2 + (i + 0.5) * pitch
      panel(k, u, y + h / 2, z, pitch, h, i % 2 ? '#a8a397' : '#cec8ba')
      for (const v of [y + 0.119, y + 0.593]) {
        k.tri(
          [u, v, z + 0.002],
          [u + pitch * 0.32, v + 0.278, z + 0.002],
          [u - pitch * 0.291, v + 0.186, z + 0.002],
          '#514f46'
        )
      }
    }
  }
}

function serviceDoor(k: Kit, x: number) {
  k.box(x, 1.32, 0.022, 1.36, 3.08, 0.035, '#968c75')
  panel(k, x, 2.54, 0.046, 1.18, 0.544, 'glass:#343432')
  for (const y of [0.673, 1.667]) {
    k.box(x, y, 0.048, 1.08, 0.915, 0.038, '#c4bba8')
    panel(k, x, y, 0.071, 0.91, 0.772, '#b0a997')
  }
  k.box(x, 2.225, 0.08, 1.31, 0.083, 0.144, white)
  k.box(x, 1.923, 0.094, 0.362, 0.122, 0.048, iron)
  k.box(x - 0.422, 1.08, 0.094, 0.058, 0.196, 0.048, gold)
  k.cyl(x - 1.082, 2.61, 0.212, 0.183, 0.164, 0.175, '#ceb36a', 6, Math.PI / 2)
  k.box(x - 1.082, 2.61, 0.303, 0.179, 0.105, 0.018, '#647392')
}

// Use the measured street planes, including the short, oblique return.
// The lower floor over the restaurant door has just one visible sash.
export function chopElevation(k: Kit, w: number, side: Side) {
  const front = side === 'parade'
  const corner = side === 'corner'
  // The 142 mm wall faces meet on the bisector at each turn.
  const start = front ? 0 : corner ? -0.158 : -0.0142
  const end = front ? w + 0.158 : corner ? w + 0.0142 : w
  const width = end - start
  const holes: Hole[] = []
  const axes = front ? [0.251, 0.521, 0.789] : corner ? [0.461] : [0.195, 0.444, 0.709]
  for (const axis of axes) {
    const x = axis * w
    for (const upper of [true, false]) {
      if (!upper && side === 'benet' && axis !== axes[2]) continue
      const span = (front ? 1.113 : corner ? 2.033 : 1.361) + (upper ? 0 : 0.092)
      const low = upper ? 7.046 : 3.634
      const top = upper ? 9.073 : 5.769
      holes.push({ kind: 'window', x: x - start, w: span, low, top, deep: 0.126, lights: 3 })
      sashWindow(k, x, (low + top) / 2, 0.018, span, top - low, 3, white)
      if (corner || (front && (upper || axis === axes[1])))
        curtains(k, x, span, low, top, upper && (corner || axis !== axes[1]))
      // There is a narrow shadow line below each recessed meeting rail.
      panel(k, x, (low + top) / 2 - 0.045, 0.061, span - 0.104, 0.024, '#47484a')
      panel(k, x, top - 0.074, 0.082, span - 0.083, 0.039, '#53504b')
      k.box(x, low - 0.049, 0.136, span + 0.136, 0.096, 0.225, 'honedStone:#e1dcd0')
      panel(k, x, top + 0.116, 0.146, span + 0.116, 0.232, 'render:#e7e3d8')
    }
  }
  const paint = coat('painted:#fcfaf4')
  const wall = (x: number, w: number, base: number, eaves: number, openings: Hole[]) =>
    k.at(x, 0, 0.142, 0, () =>
      paintWall(k, {
        w,
        base,
        tops: [
          [0, eaves],
          [w, eaves],
        ],
        holes: openings,
        paint: () => paint,
        reveal: flat('#eee8df'),
        sills: 'plain',
      })
    )
  wall(start, width, 3.42, 10.65, holes)
  const centre = (start + end) / 2
  k.box(centre, 9.687, 0.143, width, 0.165, 0.078, 'honedStone:#ebe8de')
  k.box(centre, 10.617, 0.05, width, 0.107, 0.332, 'honedStone:#ddd8cb')
  if (corner) return
  cleaver(k, w * (front ? 0.645 : 0.365))
  k.sign(
    front ? w - 0.623 : 1.054,
    front ? 4.566 : 3.625,
    0.16,
    front ? 0.956 : 1.415,
    0.184,
    front ? "KING'S PARADE" : "BENE'T STREET",
    '#332f2c',
    '#f1ebd8',
    0,
    { height: 0.83, pixelsPerMetre: 450 }
  )
  if (front) {
    dormers(k, w)
    k.cyl(0.042, 5.257, 0.184, 0.054, 0.062, 10.51, '#785343', 8)
    for (const y of [3.594, 6.014, 8.667]) k.cyl(0.042, y, 0.184, 0.084, 0.084, 0.067, white, 8)
    return
  }
  const from = w * 0.56
  const door = w - 0.986
  wall(from, w - from, -0.24, 3.42, [
    { kind: 'door', x: door - from, w: 1.346, low: -0.2, top: 2.877, deep: 0.125, lights: 1 },
  ])
  serviceDoor(k, door)
  // The adjoining No. 9 supplies the shared downpipe.
  k.box(w - 0.057, 10.188, 0.206, 0.373, 0.297, 0.257, iron)
  k.box(w - 0.057, 10.334, 0.206, 0.408, 0.035, 0.302, lead)
  k.box((from + w) / 2, 3.429, 0.173, w - from, 0.025, 0.028, iron)
}

// Reuse the shared street reflection for the upper part of the glass.
// Project towards Scott's Building (w164848658, about 18–17 m away)
// and the stepped Taylor Library return (w148880401, about 12–9 m).
function diningLight(k: Kit, side: Side, l: number, r: number, seed: number) {
  const gap = (x: number): [number, number] => {
    if (side === 'parade') return [x + 0.86, 18.13 - 0.116 * x]
    if (side === 'corner') return [x - 3.71, 12.52 - 0.497 * x]
    return [x + 1.05, 10.13 - 0.106 * x]
  }
  const a = gap(l)
  const b = gap(r)
  const tint = side === 'benet' ? 'streetWindow:#b5a47e' : 'streetWindow:#84857b'
  const light = seed % 3 === 1 ? 1 : 0.64
  k.tri([l, 0.8, 0.03], [r, 0.8, 0.03], [r, 2.78, 0.03], tint, [a, b, b], [0.26, 0.44, light])
  k.tri([l, 0.8, 0.03], [r, 2.78, 0.03], [l, 2.78, 0.03], tint, [a, b, a], [0.26, light, 1.13])
}

// Repeated gold scrolls run along the low parade panes beneath the
// reflections. Keep the named lettering on the returning window.
function scrolls(k: Kit, x: number, w: number) {
  const gilt = '#c5a053'
  panel(k, x, 0.716, 0.249, w, 0.023, gilt)
  for (const offset of [-0.375, -0.125, 0.125, 0.375]) {
    const u = x + w * offset
    for (const s of [-1, 1]) {
      strip(k, u, 0.713, u + s * 0.054, 0.842, 0.25, 0.028, gilt)
      strip(k, u + s * 0.054, 0.842, u + s * 0.117, 0.801, 0.25, 0.029, gilt)
    }
    strip(k, u, 0.722, u, 0.924, 0.25, 0.026, gilt)
  }
}

// A shallow dining bay behind the existing oak uprights. Keep the
// middle of the corner dark behind the separate gilded lettering.
export function diningGlass(k: Kit, edges: number[], side: Side) {
  const span = edges[edges.length - 1]
  panel(k, span / 2, 1.59, 0.019, span, 2.48, '#211b19')
  for (let i = 0; i < edges.length - 1; i++) {
    const pitch = edges[i + 1] - edges[i]
    const x = edges[i] + pitch / 2
    if (side === 'corner' && i === 1) {
      windowGlass(k, x, 1.846, 0.025, pitch - 0.114, 1.868, 2, true, 'glass:#39332a')
      continue
    }
    diningLight(k, side, edges[i] + 0.056, edges[i + 1] - 0.056, i)
    k.box(x, 0.585, 0.06, pitch - 0.054, 0.444, 0.079, '#79382b')
    if (side === 'parade' && i < 4) scrolls(k, x, pitch - 0.062)
    if (side === 'benet' && i === 1) {
      // The framed menu is visible from the church. Its text is unreadable.
      k.box(x, 1.15, 0.111, 0.533, 0.731, 0.084, '#a47a45')
      panel(k, x, 1.15, 0.156, 0.45, 0.649, '#363834')
      for (let j = 0; j < 6; j++) panel(k, x, 1.326 - j * 0.072, 0.16, j % 2 ? 0.29 : 0.34, 0.021, '#b8ae94')
    }
    if (i % 2 === 0) {
      k.box(x, 0.846, 0.131, pitch * 0.76, 0.058, 0.191, '#bc9268')
      k.box(x, 0.629, 0.13, 0.088, 0.419, 0.084, frame)
      for (const s of [-1, 1]) {
        const u = x + s * 0.169
        k.cyl(u, 0.923, 0.144, 0.013, 0.01, 0.102, '#baad99', 6)
        k.cyl(u, 1.006, 0.144, 0.043, 0.028, 0.084, 'glass:#cac0b1', 8)
      }
    } else {
      k.box(x, 2.517, 0.135, 0.015, 0.616, 0.015, frame)
      k.cyl(x, 2.172, 0.135, 0.033, 0.102, 0.119, gold, 8)
      k.cyl(x, 2.079, 0.135, 0.062, 0.032, 0.077, '!#f9d994', 8)
    }
  }
  panel(k, span / 2, 1.59, 0.242, span, 2.48, 'plateGlass:#aabac0')
}

export function entranceGlass(k: Kit, width: number) {
  const x = width * 0.4395
  const w = width * 0.117 - 0.096
  for (const [from, to] of [
    [0.275, 0.381],
    [0.498, 0.56],
  ]) {
    const span = width * (to - from)
    const u = (width * (from + to)) / 2
    windowGlass(k, u, 1.567, 0.098, span, 2.428, 2, true, 'glass:#363331')
    k.box(u, 0.626, 0.116, span, 0.574, 0.043, frame)
    k.box(u, 2.339, 0.128, span, 0.071, 0.042, frame)
  }
  k.box(x, 1.547, 0.109, w, 2.478, 0.036, frame)
  windowGlass(k, x, 1.455, 0.132, w - 0.124, 1.672, 0, true, 'glass:#342e2e')
  for (const s of [-1, 1]) k.box(x + (s * w) / 6, 1.455, 0.15, 0.033, 1.692, 0.035, frame)
  for (const y of [1.034, 1.455, 1.876]) k.box(x, y, 0.15, w, 0.034, 0.035, frame)
  panel(k, x, 2.587, 0.134, w - 0.131, 0.379, 'glass:#736d60')
  // Fanlight and short radial glazing bars beneath the entrance fascia.
  for (let i = 0; i < 7; i++) {
    const t = (Math.PI * i) / 6
    const u = x + Math.cos(t) * (w / 2 - 0.054)
    const y = 2.406 + 0.363 * Math.sin(t)
    k.rod(x, 2.398, 0.153, u, y, 0.153, 0.017, frame, 5)
  }
}
