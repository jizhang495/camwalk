import { LatheGeometry, Matrix4, Vector2, type BufferGeometry } from 'three'
import type { Vec2 } from '../geo'
import { stamp, type Kit } from './kit'
import { limestone } from './limestone'
import {
  block,
  curve,
  face,
  glazing,
  punched,
  rect,
  ring,
  soffit,
  spandrel,
  sweep,
} from './regional/judgeParts'
import type { P3 } from './regional/placeParts'
import { pediment, ribbon } from './blocks/peterhouse'
import { windowGlass } from './wallPanel'

// Stephen Wright's East Range, seen across Senate House lawn. The width
// and top of the projecting range come from the footprint and roof survey.
// The courses, bay sections and carving are estimates from Alan Murray-Rust,
// 26 December 2025. https://www.geograph.org.uk/photo/8220986
// The north return, 2021. https://commons.wikimedia.org/?curid=155683986
// https://historicengland.org.uk/listing/the-list/list-entry/1126279
const ashlar = limestone('#cac5b5')
const recess = limestone('#c1bbac', 0.17)
const plinth = limestone('#a9a595', 0.44)
const moulding = 'honedStone:#d1cdbc'
const weathered = 'honedStone:#a8a596'
// The ends are set back 3.6 m between the loggia and adjoining buildings.
// Keep the same Portland courses with a little more staining in shelter.
const front = { ashlar, recess, plinth, moulding, weathered }
const wing = {
  ashlar: limestone('#b7b5ab', 0.32),
  recess: limestone('#a7a699', 0.44),
  plinth: limestone('#959284', 0.5),
  moulding: 'honedStone:#b5b3a7',
  weathered: 'honedStone:#918f84',
}
const tooled = 'honedStone:#989585'
const undercut = 'honedStone:#756f64'
const backing = limestone('#717064')
const foot = limestone('#595750')
const paint = '#e1dfd5'
const sides = [-1, 1]

const spring = 2.64
const arch = 0.99
const impost = 9.93
const bayRadius = 1.73
const parapet = 13.8

// A broken ridge and darker flank give the cut face of the centre arch
// its rough grain. Vary the width and direction within each stone.
function tooling(k: Kit, x: number, y: number, z: number, seed: number) {
  const dx = 0.055 + 0.016 * Math.cos(seed)
  const dy = 0.044 + 0.012 * Math.sin(seed * 2)
  const skew = 0.036 * Math.sin(seed * 1.79)
  const tip = 0.37 * dx * Math.sin(seed * 1.13)
  const a: P3 = [x - dx, y - skew, z + 0.008 + 0.004 * Math.cos(1.35 * seed)]
  const b: P3 = [x + dx, y + skew, z + 0.009]
  // The crest projects beyond both ends so only the upper facet catches light.
  k.tri(a, [x - tip, y - dy, z], b, 'honedStone:#70695b')
  k.tri(a, b, [x + tip, y + dy, z], seed % 3 ? weathered : tooled)
}

// Unlike the courses of the spandrel, the joints above the impost are
// radial. The central bay has a darker, rough-faced arch and jambs.
function voussoirs(k: Kit, x: number, y: number, r: number, width: number, centre = false, stone = front) {
  const n = 11
  const finish = centre ? tooled : stone.moulding
  ring(k, x, y, 0.227, r, r + width - 0.195, undercut, n, Math.PI)
  for (let i = 0; i < n; i++) {
    const key = i === 5
    const a = (i * Math.PI) / n + 0.012
    const b = ((i + 1) * Math.PI) / n - 0.012
    const outer = r + width + (key ? 0.15 : i % 2 ? -0.194 : 0)
    const z = key ? 0.42 : 0.361
    const at = (t: number, d: number): Vec2 => [x + Math.cos(t) * d, y + Math.sin(t) * d]
    const inner = [at(a, r), at(b, r)]
    const rim = [at(a, outer), at(b, outer)]
    ribbon(k, inner, rim, z, centre && key ? weathered : finish)
    soffit(k, [inner[1], inner[0]], z, 0.215, stone.recess)
    // Project alternate stones beyond the wall. Close the exposed
    // returns along both radial cuts, including those of the keystone.
    if (!(i % 2) || key) {
      soffit(k, [inner[0], rim[0]], z, 0.216, stone.weathered)
      soffit(k, [rim[1], inner[1]], z, 0.216, stone.weathered)
    }
    if (centre)
      for (let j = 0; j < 15; j++) {
        const seed = 17 * i + j
        const angle = (a + b) / 2 + 0.073 * ((j % 3) - 1) + 0.016 * Math.sin(seed * 2.17)
        const dist = 0.135 + 0.177 * Math.floor(j / 3) + 0.044 * Math.cos(seed * 1.49)
        const [u, v] = at(angle, r + (outer - r) * dist)
        tooling(k, u, v, z + 0.003, seed)
      }
  }
}

function arcade(k: Kit, x: number, w: number, centre = false) {
  const bounds: Vec2 = [x - w / 2, x + w / 2]
  const opening = { y: -0.25, w: 2 * arch, h: spring + arch + 0.25, rise: arch, steps: 14 }
  punched(k, bounds, [-0.25, 5.18], 0.216, x, [opening], ashlar, 0.18, plinth)
  // The collision shell continues across the loggia. Splay the reveals
  // into the shaded rear face, keeping the visible opening inside the
  // same narrow strip as the old mouldings.
  const rear = arch - 0.166
  const l = x - arch,
    r = x + arch
  // The photograph shows the shaded stone inside the real loggia. Carry
  // the masonry across each recess to make the game's solid limit legible.
  const light = centre ? 0.92 : x > 17 ? 0.37 : 0.72
  k.tri([l, -0.22, 0.031], [r, -0.22, 0.031], [r, 3.71, 0.031], backing, undefined, [
    light,
    light * 0.46,
    0.114,
  ])
  k.tri([l, -0.22, 0.031], [r, 3.71, 0.031], [l, 3.71, 0.031], backing, undefined, [light, 0.114, 0.23])
  block(k, [l, r], [-0.23, 0.344], [0.019, 0.085], foot, 'ft')
  block(k, [l, r], [0.333, 0.385], [0.034, 0.102], backing, 'ft')
  const inner = curve(x, spring, rear, rear, 14)
  const outer = curve(x, spring, arch, arch, 14)
  for (let j = 0; j < 14; j++) {
    face(
      k,
      [
        [...inner[j], 0.035],
        [...inner[j + 1], 0.035],
        [...outer[j + 1], 0.185],
        [...outer[j], 0.185],
      ],
      'honedStone:#70695b'
    )
  }
  for (const s of sides) {
    const edge = x + s * arch
    const jamb = x + s * rear
    face(
      k,
      [
        [jamb, -0.22, 0.035],
        [jamb, spring, 0.035],
        [edge, spring, 0.185],
        [edge, -0.22, 0.185],
      ],
      s < 0 ? 'honedStone:#958977' : 'honedStone:#625f56'
    )
    const end = x + (s * w) / 2
    const pier: Vec2 = s < 0 ? [end, edge] : [edge, end]
    block(k, pier, [-0.22, 0.56], [0.02, 0.274], plinth, 'flrt')
    block(k, pier, [spring - 0.16, spring], [0.04, 0.392], moulding, 'flrtu')
    for (let j = 0; j < 5; j++) {
      const a = edge + s * (j % 2 ? 0.71 : 0.47)
      const y = 0.56 + j * 0.384
      block(
        k,
        s < 0 ? [a, edge] : [edge, a],
        [y + 0.018, y + 0.368],
        [0.21, 0.361],
        centre ? tooled : moulding,
        'flrtu'
      )
      if (centre)
        for (let i = 0; i < 9; i++) {
          const seed = 9 * j + i
          const u = edge + (a - edge) * (0.15 + 0.087 * i)
          tooling(k, u, y + 0.19 + 0.094 * Math.sin(seed * 2.82), 0.365, seed)
        }
    }
  }
  voussoirs(k, x, spring, arch, 0.87, centre)
}

// The fan is divided around an inner half-circle, above a straight
// transom. Side lights finish below the spring, against the impost blocks.
function fan(k: Kit, x: number, y: number, r: number, z: number) {
  const top = curve(x, y, r, r, 12)
  face(k, top.map(([a, b]): [number, number, number] => [a, b, z]).reverse(), 'glass:#697e8d')
  ring(k, x, y, z + 0.016, r - 0.054, r, paint, 12, Math.PI)
  ring(k, x, y, z + 0.022, r * 0.41, r * 0.41 + 0.037, paint, 8, Math.PI)
  for (const s of sides) {
    const a = Math.PI * (0.5 + 0.25 * s)
    const p = (d: number, shift: number): Vec2 => [
      x + d * Math.cos(a) + shift * Math.sin(a),
      y + d * Math.sin(a) - shift * Math.cos(a),
    ]
    ribbon(k, [p(0.41 * r, -0.021), p(r, -0.021)], [p(0.41 * r, 0.021), p(r, 0.021)], z + 0.027, paint)
  }
}

// The upper panes reflect the sky over the court. The rail separates
// that cooler light from the ground and buildings reflected below.
function lights(k: Kit, x: number, half: number, head: number, rows: number) {
  const y = 5.72,
    h = head - y
  const seed = Math.round(x * 13)
  const rail = y + (h * Math.ceil(rows / 2)) / rows
  rect(k, x - half, x + half, y, head, 0.102, paint)
  const panes = 2 * half - 0.108
  windowGlass(k, x, (y + 0.054 + rail) / 2, 0.114, panes, rail - y - 0.054, seed, true, 'glass:#3f505e')
  windowGlass(
    k,
    x,
    (rail + head - 0.054) / 2,
    0.114,
    panes,
    head - rail - 0.054,
    seed,
    false,
    seed % 2 ? 'glass:#647a8b' : 'glass:#566979'
  )
  if (half > 0.35)
    for (const s of sides) {
      const u = x + (s * half) / 3
      rect(k, u - 0.017, u + 0.017, y, head, 0.132, paint)
    }
  for (let j = 1; j < rows; j++) {
    const v = y + (h * j) / rows,
      r = j === Math.ceil(rows / 2) ? 0.031 : 0.017
    rect(k, x - half, x + half, v - r, v + r, 0.138, paint)
  }
}

function venetian(k: Kit, x: number, { moulding, weathered, recess }: typeof front) {
  const y = 5.72
  const r = 0.785
  const head = impost - 0.1
  lights(k, x, r, head, 6)
  fan(k, x, head, r, 0.114)
  ring(k, x, head, 0.228, r, r + 0.15, moulding, 12, Math.PI)
  soffit(k, curve(x, head, r, r, 12), 0.228, 0.11, recess)
  for (const s of sides) {
    const u = x + 1.265 * s
    lights(k, u, 0.236, head - 0.56, 5)
    for (const q of [0.903, 1.579]) {
      const c = x + s * q
      block(k, [c - 0.09, c + 0.09], [y, head - 0.5], [0.07, 0.256], moulding, 'flr')
      block(k, [c - 0.13, c + 0.13], [head - 0.57, head - 0.37], [0.108, 0.303], weathered, 'flru')
    }
    block(k, [u - 0.452, u + 0.452], [head - 0.37, head], [0.109, 0.278], moulding, 'flru')
  }
}

function sashBay(k: Kit, x: number) {
  const head = 9.05
  lights(k, x, 0.63, head, 5)
  for (const s of sides) {
    // The dark strips flanking each sash are the sides of a stone
    // recess. Splay them towards daylight, shaded under the impost.
    const outer = x + s * bayRadius
    const inner = x + s * 0.806
    const a: P3 = [outer, 5.74, 0.195]
    const b: P3 = [inner, 5.74, 0.088]
    const c: P3 = [inner, impost - 0.03, 0.088]
    const d: P3 = [outer, impost - 0.03, 0.195]
    if (s < 0) {
      k.tri(a, b, c, moulding, undefined, [0.92, 0.47, 0.285])
      k.tri(a, c, d, moulding, undefined, [0.92, 0.285, 0.58])
    } else {
      k.tri(c, b, a, moulding, undefined, [0.285, 0.47, 0.92])
      k.tri(d, c, a, moulding, undefined, [0.58, 0.285, 0.92])
    }
    const u = x + 0.723 * s
    block(k, [u - 0.093, u + 0.093], [5.72, head + 0.19], [0.079, 0.228], moulding, 'flr')
    block(k, [u - 0.128, u + 0.128], [head - 0.07, head + 0.186], [0.09, 0.276], weathered, 'flru')
  }
  // The rake climbs above the springing course. Recess the field
  // within it, leaving a projecting lip over the lintel.
  const base = head + 0.59
  block(k, [x - 0.81, x + 0.81], [head, base - 0.11], [0.082, 0.218], undercut, 'flru')
  block(k, [x - 0.86, x + 0.86], [head + 0.134, head + 0.218], [0.188, 0.319], weathered, 'flru')
  pediment(k, x, base, 1.98, 0.477, moulding, 0.411)
  k.tri([x - 0.846, base + 0.032, 0.356], [x + 0.846, base + 0.032, 0.356], [x, base + 0.427, 0.356], undercut)
}

// The parapet can be seen from both sides. The smaller window guards
// face the lawn only, with the unused rear half left out of the mesh.
let spindle: BufferGeometry | undefined
let guardSpindle: BufferGeometry | undefined
let urn: BufferGeometry | undefined
function turning(profile: Vec2[], facets: number, circumference: number, frontOnly = false) {
  const shape = new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    facets,
    frontOnly ? -Math.PI / 2 : 0,
    frontOnly ? Math.PI : Math.PI * 2
  )
  const { position, uv } = shape.attributes
  for (let i = 0; i < uv.count; i++) uv.setXY(i, circumference * uv.getX(i), position.getY(i))
  return shape.toNonIndexed()
}

// Bronze copy on a stone-cased pedestal. The opposed loops sit below
// the lip. The cast foliage is simplified and the panels are unlettered.
// https://historicengland.org.uk/listing/the-list/list-entry/1122675
let bowl: BufferGeometry | undefined
export function warwickVase(k: Kit) {
  const bronze = 'metal:#96ac94'
  k.box(0, 0.044, 0, 1.23, 0.26, 1.23, plinth)
  k.box(0, 0.588, 0, 1.087, 0.83, 1.087, ashlar)
  k.box(0, 1.045, 0, 1.25, 0.113, 1.25, moulding)
  k.box(0, 1.158, 0, 1.012, 0.125, 1.012, weathered)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      rect(k, -0.4, 0.4, 0.259, 0.909, 0.547, weathered)
      block(k, [-0.377, 0.377], [0.286, 0.884], [0.546, 0.567], ashlar, 'flrtu')
    })
  bowl ??= turning(
    [
      [0.346, 1.219],
      [0.348, 1.274],
      [0.177, 1.347],
      [0.184, 1.458],
      [0.369, 1.504],
      [0.568, 1.65],
      [0.65, 1.848],
      [0.641, 1.99],
      [0.661, 2.002],
      [0.659, 2.027],
      [0.639, 2.064],
      [0.712, 2.111],
      [0.708, 2.169],
      [0.665, 2.192],
      [0.593, 2.181],
      [0.575, 2.114],
      [0.557, 1.889],
      [0.012, 1.721],
    ],
    16,
    3.38
  )
  stamp(k, bowl, new Matrix4(), bronze)
  // Low relief follows the taper of the bowl. The high points carry a
  // lighter patina than the channels between the leaves.
  for (let i = 0; i < 16; i++)
    k.at(0, 0, 0, (i * Math.PI) / 8, () => {
      const top = i % 2 ? 1.978 : 1.938
      const rib: [number, number, number] = [0, 1.854, 0.663]
      k.tri([-0.084, 1.837, 0.631], [0, 1.642, 0.568], rib, 'metal:#658169')
      k.tri([0, 1.642, 0.568], [0.093, 1.851, 0.634], rib, bronze)
      k.tri([0.093, 1.851, 0.634], [0.015, top, 0.646], rib, 'metal:#849e82')
      k.tri([0.015, top, 0.646], [-0.084, 1.837, 0.631], rib, bronze)
    })
  for (const s of sides) {
    const grip: Vec2[] = [
      [0.539, 1.649],
      [0.731, 1.749],
      [0.841, 1.976],
      [0.795, 2.078],
      [0.623, 2.018],
    ]
    for (let j = 1; j < grip.length; j++) {
      const [a, b] = grip[j - 1],
        [c, d] = grip[j]
      k.rod(s * a, b, 0, s * c, d, 0, 0.043, bronze, 6)
    }
    k.rod(s * 0.567, 1.792, 0, s * 0.812, 2.067, 0, 0.031, 'metal:#708b74', 6)
  }
}

const spindleShape: Vec2[] = [
  [0.078, 0.073],
  [0.09, 0.314],
  [0.038, 0.681],
  [0.081, 0.831],
]
// The parapet has a swelling lower bulb and a narrow neck, clearly
// silhouetted on the return. Keep the smaller window guards lighter.
const baluster: Vec2[] = [
  [0.096, 0.036],
  [0.125, 0.261],
  [0.066, 0.51],
  [0.046, 0.705],
  [0.113, 0.83],
]
function rail(k: Kit, left: number, right: number, bottom: number, roof: boolean, first = true, stone = front) {
  const centre = (left + right) / 2
  const width = right - left
  const z = roof ? 0.12 : 0.324
  const depth = roof ? 0.42 : 0.235
  const count = Math.round(width / (roof ? 0.389 : 0.264))
  const post = roof ? 0.454 : 0.183
  const finish = roof ? stone.weathered : stone.moulding
  k.box(centre, bottom + 0.042, z, width, 0.112, depth, finish)
  k.box(centre, bottom + 0.88, z, width, 0.126, depth, finish)
  for (const u of first ? [left, right] : [right])
    k.box(u, bottom + 0.44, z, post, 0.94, depth + 0.064, roof ? stone.moulding : finish)
  const place = new Matrix4()
  const shape = roof
    ? (spindle ??= turning(baluster, 4, 0.53))
    : (guardSpindle ??= turning(spindleShape, 2, 0.217, true))
  for (let j = 0; j < count; j++) {
    const x = left + post / 2 + ((j + 0.5) * (width - post)) / count
    stamp(k, shape, place.makeTranslation(x, bottom, z), finish)
  }
}

// Continue the course across the piers and around the projecting range.
function springCourse(k: Kit, l: number, r: number, turn: Vec2 = [0, 0], stone = front) {
  const { weathered, moulding } = stone
  sweep(
    k,
    l - 0.078 * turn[0],
    r + 0.078 * turn[1],
    [
      [0.078, impost - 0.217],
      [0.258, impost - 0.162],
      [0.258, impost - 0.102],
      [0.351, impost - 0.082],
      [0.351, impost],
      [0.081, impost],
    ],
    [weathered, weathered, weathered, moulding, moulding],
    turn
  )
}

// Roll the hood from the shaded inner reveal out to a raised fillet.
// Use the same divisions as the spandrel, including at the crown.
function hood(k: Kit, x: number, stone: typeof front) {
  const arc = curve(0, 0, 1, 1, 14)
  const profile: Vec2[] = [
    [bayRadius - 0.172, 0.077],
    [bayRadius - 0.097, 0.32],
    [bayRadius + 0.004, 0.403],
    [bayRadius + 0.128, 0.403],
    [bayRadius + 0.186, 0.207],
  ]
  const at = (i: number, j: number): P3 => {
    const [r, z] = profile[j]
    return [x + r * arc[i][0], impost + r * arc[i][1], z]
  }
  const profiles = [undercut, stone.weathered, stone.moulding, stone.weathered]
  for (let i = 1; i < arc.length; i++) {
    // The half-round field darkens into the throat behind the rim.
    k.tri([x, impost, 0.077], at(i, 0), at(i - 1, 0), stone.recess, undefined, [1, 0.57, 0.57])
    for (let j = 0; j < profiles.length; j++)
      face(k, [at(i - 1, j), at(i, j), at(i, j + 1), at(i - 1, j + 1)], profiles[j])
  }
}

function windowBay(k: Kit, x: number, w: number, venetianBay: boolean, turn: Vec2 = [0, 0], stone = front) {
  const { ashlar, recess } = stone
  const half = bayRadius
  // The new hood supplies its own soffit. Keep only the visible
  // spandrel and straight sides of the opening behind it.
  const top = impost + half
  rect(k, x - half, x + half, 5.18, 5.74, 0.21, ashlar)
  rect(k, x - half, x + half, top, 12.05, 0.21, ashlar)
  spandrel(k, curve(x, impost, half, half, 14), top, 0.21, ashlar)
  rect(k, x - half, x + half, 5.74, impost, 0.077, recess)
  hood(k, x, stone)
  for (const s of sides) {
    const a = x + s * (venetianBay ? 0.817 : 0.68)
    const b = x + (s * w) / 2
    const edge = x + s * half
    const pier: Vec2 = s < 0 ? [b, edge] : [edge, b]
    rect(k, ...pier, 5.18, 12.05, 0.21, ashlar)
    block(k, pier, [5.74, impost], [0.077, 0.21], recess, s < 0 ? 'r' : 'l')
    springCourse(k, Math.min(a, b), Math.max(a, b), s < 0 ? [turn[0], 0] : [0, turn[1]], stone)
  }
  if (venetianBay) venetian(k, x, stone)
  else sashBay(k, x)
  const guard = venetianBay ? 1.572 : 0.965
  rail(k, x - guard, x + guard, 5.57, false, true, stone)
}

// The clusters hang together in a continuous swag. Roll the broad
// faces out above a narrow undercut, pinching between adjacent leaves.
function festoon(k: Kit, x: number, span: number, stone: typeof front) {
  const drop = curve(x + span / 2, 0, span / 2, 0.334, 8)
  const section = (i: number): P3[] => {
    const [u, v] = drop[i]
    const y = 12.765 - v
    const lobe = i % 2
    const width = 0.055 + 0.13 * v + 0.043 * lobe
    const z = 0.287 + 0.097 * lobe + 0.036 * v
    return [
      [u, y - width, 0.21],
      [u + 0.019, y - width * 0.46, z - 0.01],
      [u - 0.016, y + width * 0.39, z],
      [u, y + width, 0.21],
    ]
  }
  let a = section(0)
  for (let i = 1; i < drop.length; i++) {
    const b = section(i)
    const finishes = [undercut, i % 2 ? stone.weathered : stone.moulding, stone.weathered]
    for (let j = 0; j < 3; j++) {
      k.tri(a[j], b[j], b[j + 1], finishes[j])
      k.tri(a[j], b[j + 1], a[j + 1], finishes[j])
    }
    a = b
  }
}

function pendant(k: Kit, x: number, end: boolean, stone: typeof front) {
  // Round ties between swags. The return also shows hanging leaves
  // at the ends, below the outermost ties.
  const knob: P3 = [x, 12.742, 0.395]
  const rim = (i: number): P3 => {
    const a = (i * Math.PI) / 4
    return [x + 0.148 * Math.cos(a), 12.742 + 0.148 * Math.sin(a), i % 2 ? 0.21 : 0.331]
  }
  for (let i = 0; i < 8; i++) k.tri(rim(i), rim(i + 1), knob, i % 2 ? stone.moulding : stone.weathered)
  if (end)
    for (let i = 0; i < 3; i++) {
      const y = 12.648 - 0.14 * i
      const tip: P3 = [x, y - 0.214, 0.227]
      const bud: P3 = [x, y - 0.072, 0.36]
      k.tri([x - 0.12, y, 0.226], tip, bud, stone.weathered)
      k.tri(tip, [x + 0.12, y, 0.226], bud, stone.moulding)
    }
}

function entablature(k: Kit, w: number, bays: number, vases: boolean, stone = front) {
  const { ashlar, weathered, moulding } = stone
  rect(k, 0, w, 12.05, parapet, 0.211, ashlar)
  sweep(
    k,
    -0.168,
    w + 0.168,
    [
      [0.168, 4.795],
      [0.288, 4.85],
      [0.288, 4.963],
      [0.366, 5.013],
      [0.366, 5.161],
      [0.192, 5.188],
    ],
    moulding,
    [1, 1]
  )
  block(k, [0, w], [6.157, 6.29], [0.1, 0.267], moulding, 'fu')
  sweep(
    k,
    -0.195,
    w + 0.195,
    [
      [0.195, 12.914],
      [0.309, 12.947],
      [0.309, 13.068],
      [0.547, 13.156],
      [0.547, 13.297],
      [0.36, 13.299],
      [0.36, 13.489],
      [0.396, 13.518],
      [0.396, 13.672],
      [0.46, 13.759],
      [0.46, 13.852],
      [0.134, 13.855],
    ],
    [
      weathered,
      undercut,
      undercut,
      moulding,
      weathered,
      weathered,
      undercut,
      undercut,
      weathered,
      weathered,
      moulding,
    ],
    [1, 1]
  )
  const step = (w - 0.333) / bays
  // The middle corbel divides the principal festoons into two sets.
  // The short return has one swag either side of a round tie.
  const count = bays === 1 ? 2 : 3 * bays - (vases ? 1 : 0)
  const span = (w - 0.333) / count
  for (let j = 0; j <= count; j++) {
    const x = 0.166 + j * span
    if (j < count) festoon(k, x, span, stone)
    if (!(vases && 2 * j === count)) pendant(k, x, j === 0 || j === count, stone)
  }
  // Recessed dentils under the lip. Only two planes read from the lawn.
  const teeth = Math.round(w / 0.373)
  for (let j = 0; j < teeth; j++) {
    const x = (w * (j + 0.5)) / teeth
    block(k, [x - 0.082, x + 0.082], [12.988, 13.119], [0.302, 0.41], weathered, 'fu')
  }
  for (let j = 0; j <= bays; j++) {
    const x = 0.166 + j * step
    if (j < bays) rail(k, x, x + step, parapet, true, j === 0, stone)
    if (!vases) continue
    urn ??= turning(
      [
        [0.192, 0],
        [0.107, 0.165],
        [0.29, 0.422],
        [0.324, 0.639],
        [0.222, 0.69],
        [0.351, 0.741],
        [0.335, 0.809],
        [0.072, 0.929],
        [0.114, 0.983],
        [0.014, 1.085],
      ],
      8,
      1.34
    )
    stamp(k, urn, new Matrix4().makeTranslation(x, parapet + 0.928, 0.12), weathered)
  }
}

export function schoolsFront(k: Kit, w: number) {
  const bay = w / 5
  for (let j = 0; j < 5; j++) {
    const x = bay * (j + 0.5)
    arcade(k, x, bay, j === 2)
    windowBay(k, x, bay, j === 2, [j === 0 ? 1 : 0, j === 4 ? 1 : 0])
  }
  block(k, [w / 2 - 0.58, w / 2 + 0.58], [4.53, 4.99], [0.177, 0.421], moulding, 'flru')
  // Return the wall across the gap between the two applied elevations.
  for (const x of [0, w]) block(k, [x - 0.214, x + 0.214], [-0.22, 13.74], [-0.251, 0.204], ashlar, 'flr')
  block(k, [w / 2 - 0.205, w / 2 + 0.205], [11.668, 12.962], [0.173, 0.344], weathered, 'flru')
  block(k, [w / 2 - 0.264, w / 2 + 0.264], [12.55, 12.913], [0.179, 0.398], moulding, 'flru')
  entablature(k, w, 5, true)
}

// Both wings continue the same courses, despite the different survey
// heights of the much deeper ranges behind them. The short return to the
// roof closes the parapet on the north end without changing that roof.
export function schoolsWing(k: Kit, w: number, north: boolean) {
  const { ashlar, recess, plinth, moulding } = wing
  const x = w / 2
  if (north) block(k, [0, w], [9.67, 13.765], [-1.68, 0.024], ashlar, 'lrbt')
  else block(k, [0, w], [13.15, parapet], [-0.27, 0.016], ashlar, 'lrt')
  const r = 1.125
  punched(
    k,
    [x - 2.232, x + 2.232],
    [-0.25, 5.18],
    0.214,
    x,
    [{ y: 0.945, w: 2 * r, h: spring + r - 0.945, rise: r, steps: 12 }],
    ashlar,
    0.145,
    recess
  )
  for (const s of [-1, 0, 1]) {
    const a = x + s * 0.75
    glazing(k, [a - 0.375, a + 0.375], [0.945, spring], 0.074, paint, 'glass:#394651', {
      posts: [0.5],
      rails: [1 / 3, 2 / 3],
      bar: 0.034,
      edge: 0.059,
    })
  }
  fan(k, x, spring, r, 0.096)
  voussoirs(k, x, spring, r, 0.706, false, wing)
  block(k, [x - 1.242, x + 1.242], [0.841, 0.955], [0.046, 0.303], moulding, 'flrtu')
  windowBay(k, x, 4.464, true, [0, 0], wing)
  for (const s of sides) {
    const span: Vec2 = s < 0 ? [0, x - 2.232] : [x + 2.232, w]
    springCourse(k, ...span, [0, 0], wing)
    const a = (span[0] + span[1]) / 2
    const niches = [
      { y: 1.202, w: 0.85, h: 2.015, rise: 0.425 },
      { y: 6.571, w: 1.031, h: 2.661, rise: 0.5155 },
    ]
    punched(k, span, [-0.25, 12.05], 0.212, a, niches, ashlar, 0.107, recess)
    for (const o of niches) rect(k, a - o.w / 2, a + o.w / 2, o.y, o.y + o.h, 0.105, recess)
  }
  block(k, [0, w], [-0.2, 0.735], [0.035, 0.276], plinth, 'flrt')
  for (const edge of [0, w])
    block(k, [edge - 0.072, edge + 0.072], [-0.2, 13.75], [-0.08, 0.202], ashlar, 'flr')
  const end = north ? w : 0
  for (let i = 0; i < 24; i++) {
    const dx = i % 2 ? 0.649 : 0.451
    const y = 0.75 + 0.5 * i
    block(k, end ? [w - dx, w] : [0, dx], [y, y + 0.464], [0.111, 0.27], moulding, 'flru')
  }
  entablature(k, w, 2, false, wing)
}

export function schoolsReturn(k: Kit, w: number) {
  arcade(k, w / 2, w)
  block(k, [0, w], [5.18, 12.05], [-0.013, 0.203], ashlar, 'flr')
  springCourse(k, 0, w, [1, 1])
  entablature(k, w, 1, false)
}
