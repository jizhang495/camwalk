import { Shape } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  bar,
  box4,
  chimney,
  drawn,
  facade,
  grade,
  iron,
  lights,
  pane,
  slate,
  wall,
  type Opening,
} from '../regional/kingstonTerraces'
import { backBar, bench, millRoom, pendant } from '../regional/millRoadWindowRooms'
import { counter } from './displayJoinery'
import { pave, sheet, type P3 } from '../regional/placeParts'
import { at } from '../regional/places/plans/kingstonStreet'
import { cutFace } from '../regional/stEdmundsChapelStone'
import { swanPaint, whiteSwanCorner } from '../regional/whiteSwanPlan'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// White Swan, 107 to 109 Mill Road, a corner public house.
// Kingston Street side: photograph of September 2021,
// https://capturingcambridge.org/projects/sturton-town/kingston-street/
// The spacing of its openings is measured along that view from the south corner.
// Fresh paint, gold letters, four Mill Road sashes and the swan over the
// rounded entrance: CAMRA, 27 July 2023.
// https://camra.org.uk/pubs/white-swan-cambridge-131322
// Roofs, eaves and the stack on the ridge: Environment Agency 1 m lidar.
// Estimate the turn, the opening sizes, the joinery and rear elevations.
const eaves = 6.5,
  ridge = 8.6,
  low = 5.9,
  lowRidge = 8.1,
  band = 3.3
const { cream, teal, board, trim } = swanPaint
const clear = 'plateGlass:#b0c8c8'
const frame = '#e5e4d9',
  gold = '#e2bd71'

const sash = (x: number, y: number, w: number, h: number, rest: Partial<Opening> = {}): Opening => ({
  x,
  y,
  w,
  h,
  frame,
  sill: trim,
  glass: y < band ? [clear, clear] : ['glass:#35404a', drawn],
  ...rest,
})
const up = ([x, z]: Vec2, y: number): P3 => [x, y, z]
const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

function twoTone(k: Kit, span: Vec2, foot: number, below: Opening[] = [], above: Opening[] = []) {
  facade(k, box4(span, [foot, band]), teal, below)
  facade(k, box4(span, [band, eaves]), cream, above)
}

function sign(k: Kit, x: number, w: number) {
  k.sign(x, 3.39, 0.092, w, 0.45, 'WHITE SWAN', board, gold, 0, {
    font: 'Georgia,serif',
    weight: 600,
    height: 0.72,
    tracking: 0.065,
    border: false,
  })
}

// The no-entry roundel faces the mouth of Kingston Street in the
// corner view. Estimate the brackets over the brick planter.
// https://capturingcambridge.org/mill-road-area/mill-road/109-mill-road-the-white-swan/
function roundel(k: Kit) {
  bar(k, [2.32, 2.46], [2.56, 3.06], [0, 0.026], iron, 'lrtb')
  for (const y of [2.67, 2.95]) k.box(2.39, y, 0.31, 0.04, 0.045, 0.59, iron)
  k.at(2.35, 2.81, 0.58, -Math.PI / 2, () => {
    k.cyl(0, 0, 0, 0.305, 0.305, 0.04, 'metal:#868d8e', 24, Math.PI / 2)
    k.cyl(0, 0, 0.024, 0.293, 0.293, 0.012, 'enamel:#bf2929', 24, Math.PI / 2)
    k.box(0, 0, 0.033, 0.424, 0.11, 0.008, '#f3f1e9')
  })
}

// An original painted swan and a few ripples, drawn in the frame of
// the corner board. Keep the silhouette legible from across Mill Road.
function swan(k: Kit, x: number) {
  k.at(x, 4.24, 0, 0, () => {
    bar(k, [-0.722, 0.722], [-0.49, 1.76], [0, 0.08], trim, 'lrtb')
    bar(k, [-0.674, 0.674], [-0.44, 1.71], [0.08, 0.093], gold, 'lrtb')
    bar(k, [-0.648, 0.648], [-0.412, 1.682], [0.093, 0.1], board, 'lrtb')
    const fill = (shape: Shape, z: number, color: string) =>
      cutFace(
        k,
        shape.getPoints(6).map(({ x, y }): Vec2 => [x, y]),
        [],
        color,
        z
      )
    const bird = new Shape()
    bird.moveTo(-0.42, 1.11)
    bird.bezierCurveTo(-0.41, 1.34, 0.06, 1.39, 0.06, 1.03)
    bird.bezierCurveTo(0.06, 0.79, -0.3, 0.64, -0.25, 0.41)
    bird.bezierCurveTo(-0.07, 0.6, 0.28, 0.32, 0.52, 0.62)
    bird.bezierCurveTo(0.54, 0.43, 0.44, 0.29, 0.35, 0.23)
    bird.lineTo(0.54, 0.29)
    bird.bezierCurveTo(0.39, -0.07, -0.52, -0.13, -0.48, 0.32)
    bird.bezierCurveTo(-0.47, 0.69, 0.02, 0.89, -0.1, 1.1)
    bird.bezierCurveTo(-0.17, 1.19, -0.26, 1.02, -0.42, 1.11)
    fill(bird, 0.108, '#fff9ea')
    const wing = new Shape()
    wing.moveTo(-0.21, 0.31)
    wing.bezierCurveTo(-0.13, 0.52, 0.21, 0.27, 0.43, 0.49)
    wing.bezierCurveTo(0.38, 0.3, 0.12, 0.27, 0.31, 0.28)
    wing.bezierCurveTo(0.19, 0.13, -0.26, 0.1, -0.21, 0.31)
    fill(wing, 0.114, '#cbd7d5')
    cutFace(
      k,
      [
        [-0.415, 1.18],
        [-0.55, 1.05],
        [-0.385, 1.1],
      ],
      [],
      '#e39844',
      0.116
    )
    cutFace(
      k,
      [
        [-0.39, 1.17],
        [-0.365, 1.205],
        [-0.334, 1.176],
        [-0.361, 1.15],
      ],
      [],
      trim,
      0.12
    )
    for (const [u, v, w] of [
      [-0.22, -0.05, 0.53],
      [0.335, -0.05, 0.31],
      [0.04, -0.13, 0.64],
      [-0.2, -0.21, 0.25],
    ])
      bar(k, [u - w / 2, u + w / 2], [v, v + 0.016], [0.1, 0.107], '#abc7c0')
  })
}

/** A pair of glazed doors under a divided fanlight. */
function doors(k: Kit, x: number, y: number, w: number, depth = 0.18) {
  k.at(x, y, -depth, 0, () => {
    const paint = '#345653'
    lights(k, w, 2.7, paint, 2, clear, 2.1)
    bar(k, [-w / 2 + 0.065, w / 2 - 0.065], [0.85, 0.94], [0.01, 0.057], paint, 'tb')
    for (const s of [-1, 1]) {
      const mid = (s * w) / 4,
        l = mid - w / 4,
        r = mid + w / 4
      bar(k, [l + 0.028, r - 0.028], [0.06, 0.85], [0.01, 0.045], paint, 'lrt')
      bar(k, [l + 0.095, r - 0.095], [0.18, 0.745], [0.045, 0.053], trim, 'lrtb')
      bar(k, [l + 0.12, r - 0.12], [0.21, 0.715], [0.053, 0.062], paint, 'lrtb')
      bar(k, [mid - 0.014, mid + 0.014], [2.125, 2.635], [0.02, 0.048], paint, 'lr')
      bar(k, [l + 0.085, r - 0.085], [0.02, 0.108], [0.045, 0.064], 'metal:#ad945e', 'lt')
      bar(k, [s * 0.09 - 0.015, s * 0.09 + 0.015], [0.95, 1.3], [0, 0.1], 'metal:#b9a467', 'lrtb')
    }
  })
  bar(k, [x - w / 2 - 0.09, x + w / 2 + 0.09], [y - 0.3, y], [-depth, 0.14], 'stone:#b9b2a4', 'lrt')
}

// The two arms of the counter face Kingston Street and Mill Road.
// High tables and hand pulls are estimated from the pub descriptions.
// https://pubs.cambridge-camra.org.uk/viewnode.php?id=1754
// https://www.pubsgalore.co.uk/pubs/2750/
const ink = '#272728',
  steel = 'metal:#bac3c2',
  creamLabel = '#fff1d6'
function taps(k: Kit) {
  const brass = 'metal:#c79750'
  k.box(0, 0.024, 0, 0.719, 0.048, 0.277, brass)
  for (let j = -1; j <= 1; j++) {
    const x = j * 0.214
    k.cyl(x, 0.14, -0.043, 0.032, 0.043, 0.186, brass, 8)
    k.box(x, 0.202, 0.021, 0.051, 0.046, 0.129, brass)
    k.cyl(x, 0.166, 0.084, 0.012, 0.012, 0.098, steel, 6)
    k.cyl(x, 0.304, -0.043, 0.036, 0.019, 0.177, ink, 8)
    k.cyl(x, 0.221, 0.102, 0.065, 0.065, 0.021, ['#9c2740', '#20453e', '#cea15e'][j + 1], 8, Math.PI / 2)
    k.box(x, 0.22, 0.116, 0.085, 0.031, 0.008, creamLabel)
  }
}

function sports(k: Kit) {
  k.box(0, 1.9, 0, 1.396, 0.808, 0.076, ink)
  k.box(0, 1.9, 0.041, 1.33, 0.75, 0.008, '!#47764b')
  k.box(0, 1.9, 0.046, 0.011, 0.596, 0.007, frame)
  for (const s of [-1, 1]) {
    k.box(0.559 * s, 1.9, 0.046, 0.012, 0.608, 0.007, frame)
    k.box(0, 1.9 + 0.296 * s, 0.046, 1.116, 0.012, 0.007, frame)
    for (let i = -2; i <= 2; i++)
      k.box(
        s * (0.171 + 0.071 * Math.cos(i + s)),
        1.9 + i * 0.091,
        0.052,
        0.026,
        0.045,
        0.009,
        s === 1 ? '!#ef6046' : frame
      )
  }
  k.box(-0.362, 2.163, 0.056, 0.284, 0.046, 0.008, ink)
}

function taproom(k: Kit, ring: Vec2[], h: number) {
  millRoom(k, ring, [ring.length - 2, ring.length - 1], h, '#928069', '#704b34')
  for (const x of [-3.584, 0.178, 3.736]) k.box(x, h - 0.08, -4.247, 0.174, 0.16, 8.315, '#483128')
  const wood = '#895332'
  k.at(2.084, 0, -3.93, 0, () => {
    counter(k, 4.85, '#274747', wood)
    k.at(-0.868, 0.94, 0, 0, () => taps(k))
  })
  k.at(0, 0, -5.93, -Math.PI / 2, () => {
    counter(k, 3.35, '#274747', wood)
    k.at(-0.592, 0.94, 0, 0, () => taps(k))
  })
  k.at(2.93, 0, -5.994, 0, () => backBar(k, 2.84))
  k.at(1.303, 0, -6.328, -Math.PI / 2, () => backBar(k, 2.354))
  for (const z of [-3.979, -6.254]) {
    k.at(-3.651, 0, z, 0, () => {
      k.cyl(0, 0.47, 0, 0.045, 0.084, 0.94, ink, 8)
      k.box(0, 0.976, 0, 0.82, 0.072, 0.746, wood)
      for (const s of [-1, 1]) {
        k.cyl(s * 0.157, 1.096, 0, 0.055, 0.042, 0.168, s < 0 ? '#a4531a' : '#cc8837', 8)
        k.cyl(s * 0.157, 1.19, 0, 0.057, 0.055, 0.02, creamLabel, 8)
        k.cyl(0, 0.318, s * 0.669, 0.054, 0.131, 0.636, ink, 8)
        k.cyl(0, 0.669, s * 0.669, 0.213, 0.214, 0.066, '#80332f', 10)
      }
      pendant(k, 0, 0, h - 0.16, 'metal:#ac7645')
    })
  }
  k.at(7.133, 0, -2.021, -Math.PI / 2, () => bench(k, 2.55, '#80332f'))
  for (const z of [-1.402, -2.68]) {
    k.cyl(6.292, 0.355, z, 0.057, 0.087, 0.71, ink, 8)
    k.box(6.292, 0.741, z, 0.796, 0.062, 0.8, wood)
    pendant(k, 6.292, z, h, '#335843')
  }
  k.at(-3.333, 0, -8.393, 0, () => sports(k))
  k.at(7.44, 0, -4.696, -Math.PI / 2, () => sports(k))
  for (const x of [0.552, 2.053, 3.33]) pendant(k, x, -3.916, h, '#335843')
}

// Mitred offsets keep both ends of each fascia and soffit together,
// including the short pieces around the double doors.
function project(points: Vec2[], out: number) {
  const n = points.length
  const normals = points.map((a, i): Vec2 => {
    const b = points[(i + 1) % n],
      d = length(a, b)
    return [(a[1] - b[1]) / d, (b[0] - a[0]) / d]
  })
  return points.map(([x, z], i): Vec2 => {
    const a = normals[(i + n - 1) % n],
      b = normals[i]
    const m = out / (1 + a[0] * b[0] + a[1] * b[1])
    return [x + (a[0] + b[0]) * m, z + (a[1] + b[1]) * m]
  })
}

function moulding(
  k: Kit,
  base: Vec2[],
  depth: number,
  bottom: number,
  top: number,
  paint: string,
  count = base.length
) {
  const outer = project(base, depth)
  for (let i = 0; i < count; i++) {
    const j = (i + 1) % base.length
    const [a, b, A, B] = [base[i], base[j], outer[i], outer[j]]
    sheet(k, [up(A, bottom), up(B, bottom), up(B, top), up(A, top)], paint)
    sheet(k, [up(A, top), up(B, top), up(b, top), up(a, top)], paint)
    sheet(k, [up(a, bottom), up(b, bottom), up(B, bottom), up(A, bottom)], paint)
    if (count < base.length) {
      if (!i) sheet(k, [up(a, bottom), up(A, bottom), up(A, top), up(a, top)], paint)
      if (j === count) sheet(k, [up(B, bottom), up(b, bottom), up(b, top), up(B, top)], paint)
    }
  }
}

/** Fan the corner slates out from the hip to the rounded eaves. */
function hipped(k: Kit, p: Vec2[], walls: Vec2[], run: number) {
  const out = 0.45,
    drop = (out * (ridge - eaves)) / (length(p[0], p[1]) / 2)
  const q = project(walls, out)
  const y = eaves - drop
  // p0 to p1 and p2 to p3 are the short ends.
  const [s, n] = [mix(p[0], p[1], 0.5), mix(p[2], p[3], 0.5)],
    long = length(s, n)
  const [S, N] = [up(mix(s, n, run / long), ridge), up(mix(s, n, 1 - run / long), ridge)]
  const side = q.length - 3
  for (let i = 0; i < side; i++) sheet(k, [up(q[i], y), up(q[i + 1], y), S], slate)
  sheet(k, [up(q[side], y), up(q[side + 1], y), N, S], slate)
  sheet(k, [up(q[side + 1], y), up(q[side + 2], y), N], slate)
  sheet(k, [up(q[side + 2], y), up(q[0], y), S, N], slate)
  k.rod(...S, ...N, 0.08, 'matte:#4f5357', 6)
  for (const [a, b] of [
    [q[0], S],
    [q[side / 2], S],
    [q[side / 2 + 1], S],
    [q[side + 1], N],
    [q[side + 2], N],
  ] as [Vec2, P3][])
    k.rod(...up(a, y), ...b, 0.06, 'matte:#4f5357', 6)
  q.forEach((a, i) => {
    const j = (i + 1) % q.length,
      b = q[j]
    sheet(k, [up(a, y - 0.16), up(b, y - 0.16), up(b, y), up(a, y)], '#24282a')
    sheet(k, [up(walls[i], y - 0.16), up(walls[j], y - 0.16), up(b, y - 0.16), up(a, y - 0.16)], '#3a3f40')
  })
  moulding(k, q, 0.11, y - 0.05, y + 0.05, iron)
}

export default {
  id: 'w134949669',
  name: 'White Swan',
  view: [1499.1, 520.1, 1492.3, 518.2, 3.2],
  wall: cream,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site: Feature) {
    const [p0, p1, p2, p3, p4, p5, p6, p7] = site.points
    const { mill, kingston } = whiteSwanCorner(site.points)
    const walls = [p1, ...mill, ...kingston, p3, p4]
    // Mill Road has two aligned pairs of sashes. A single fascia turns
    // over the doors and along Kingston Street.
    wall(k, site, p1, mill[0], (w, foot) => {
      const centres = [w * 0.263, w * 0.716]
      const row = (y: number, wide: number, h: number, head: string) =>
        centres.map((x) => sash(x, y, wide, h, { head, shape: 'flat', depth: 0.13 }))
      twoTone(k, [0, w], foot, row(1.02, 1.39, 1.76, trim), row(4.18, 1.13, 1.67, cream))
      sign(k, w / 2, 4.55)
      bar(k, [0.1, 0.24], [foot, 3.09], [0, 0.046], board, 'lr')
      k.rod(0.17, foot, 0.096, 0.17, eaves - 0.2, 0.096, 0.047, iron, 8)
    })
    for (const turn of [mill, kingston])
      for (let i = 1; i < turn.length; i++)
        wall(k, site, turn[i - 1], turn[i], (w, foot) => twoTone(k, [0, w], foot))
    wall(k, site, mill.at(-1)!, kingston[0], (w, foot) => {
      const mid = w / 2,
        lift = grade(k, site, mid) + 0.07
      const width = 1.46,
        depth = 0.115
      twoTone(k, [0, w], foot, [{ x: mid, y: lift, w: width, h: 2.7, kind: 'open', depth }])
      doors(k, mid, lift, width, depth)
      for (const x of [mid - width / 2, mid + width / 2]) {
        const start = x < mid ? x - 0.105 : x
        bar(k, [start, start + 0.105], [lift, 3.045], [0, 0.05], board, 'lr')
        bar(k, [start - 0.018, start + 0.123], [2.88, 2.96], [0.05, 0.079], trim, 'lrtb')
      }
      swan(k, mid)
    })
    // Join the existing Kingston Street paving over the little triangle
    // inside the surveyed roof corner. The pub itself stays closed.
    if (k.scope !== 'building') pave(k, [p2, ...mill, ...kingston], -0.005, 'flags:#dbd3c5')
    const signEnd = 7.24
    const front = [...walls.slice(0, -2), mix(p2, p3, signEnd / length(p2, p3)), p3, p4]
    const spans = front.length - 3
    moulding(k, front, 0.084, 3.095, 3.68, board, spans)
    moulding(k, front, 0.109, 3.035, 3.095, trim, spans)
    moulding(k, front, 0.128, 3.68, 3.74, trim, spans)
    const face = project(front, 0.084)
    for (const y of [3.121, 3.642]) moulding(k, face, 0.005, y, y + 0.015, gold, spans)

    // Kingston Street side, from the south corner.
    wall(k, site, p2, p3, (w, foot) => {
      const lift = grade(k, site, 5.45) + 0.05
      twoTone(
        k,
        [length(p2, kingston.at(-1)!), w],
        foot,
        [
          sash(3.25, 1.35, 1.25, 1.65),
          { x: 5.45, y: lift, w: 1.1, h: 2.7, kind: 'open', depth: 0.18 },
          { x: 8.15, y: 1.3, w: 1.1, h: 1.75, kind: 'blind', paint: teal, depth: 0.05, sill: trim },
          sash(10.85, 1.3, 1.35, 1.8, { cols: 2 }),
        ],
        [sash(3.5, 4.2, 1.1, 1.75), sash(8.15, 4.35, 1, 1.6), sash(10.75, 4.3, 1.15, 1.7)]
      )
      doors(k, 5.45, lift, 1.1)
      // Express the actual rounded corner in a frame centred on this door.
      const dx = (p3[0] - p2[0]) / w,
        dz = (p3[1] - p2[1]) / w
      const room = walls.map(
        ([x, z]): Vec2 => [dx * (x - p2[0]) + dz * (z - p2[1]) - 5.45, dx * (z - p2[1]) - dz * (x - p2[0])]
      )
      k.at(5.45, lift, 0, 0, () => taproom(k, room, 3.184 - lift))
      sign(k, 4.79, 4.2)
      roundel(k)
      bar(k, [signEnd, w], [3.27, 3.35], [0, 0.04], board, 'tb')
      k.sign(3.29, 3.92, 0.02, 1.56, 0.18, 'KINGSTON STREET', '#e9e6dc', '#26282a', 0, {
        weight: 600,
        height: 0.6,
        border: false,
      })
      // Notice boards, the vents over the bar and the pipe between the halves.
      bar(k, [6.36, 7.21], [1.25, 2.75], [0, 0.05], '#1d5a45', 'lrtb')
      bar(k, [6.46, 7.11], [2.35, 2.6], [0, 0.06], '#d9d3bd', 'b')
      bar(k, [4.2, 4.6], [1.6, 2.2], [0, 0.04], '#e4e1d6', 'lrtb')
      k.rod(9.2, foot, 0.08, 9.2, eaves - 0.25, 0.08, 0.05, trim, 6)
      bar(k, [2.37, 2.62], [5.05, 5.35], [0, 0.12], '#e8e6df', 'lrtb')
    })
    const plain = (
      a: Vec2,
      b: Vec2,
      top: number,
      panes: [number, number, number, number][] = [],
      door?: number
    ) =>
      wall(k, site, a, b, (w, foot) => {
        facade(
          k,
          box4([0, w], [foot, top]),
          cream,
          door === undefined
            ? []
            : [
                {
                  x: door,
                  y: grade(k, site, door) + 0.08,
                  w: 0.95,
                  h: 2.1,
                  leaf: 2.1,
                  kind: 'door',
                  look: 'boards',
                  paint: board,
                },
              ]
        )
        for (const [x, y, wide, high] of panes) pane(k, x, y, wide, high, frame)
      })
    // North end to the yard, then the rear range round to Mill Road.
    plain(
      p3,
      p4,
      eaves,
      [
        [4.6, 4.1, 0.95, 1.5],
        [7.2, 4.1, 0.95, 1.5],
        [6.9, 1, 1.1, 1.4],
      ],
      4.3
    )
    plain(p4, p5, eaves)
    plain(p5, p6, low, [
      [1.4, 3.7, 0.9, 1.4],
      [3.8, 3.7, 0.9, 1.4],
      [2.6, 1, 1, 1.3],
    ])
    wall(k, site, p6, p7, (w, foot) => {
      facade(
        k,
        [
          [0, foot],
          [w, foot],
          [w, low],
          [w / 2, lowRidge],
          [0, low],
        ],
        cream
      )
      pane(k, w * 0.3, 3.7, 0.95, 1.45, frame)
      pane(k, w * 0.7, 3.7, 0.95, 1.45, frame)
      pane(k, w * 0.5, 1, 1.3, 1.3, frame)
    })
    plain(p7, p0, low, [
      [1.5, 3.7, 0.95, 1.45],
      [3.7, 3.7, 0.95, 1.45],
      [2.6, 1, 1.4, 1.3],
    ])
    plain(p0, p1, eaves)

    hipped(k, [p1, p2, p3, p4], walls, 3.9)
    // Rear roof, running into the west slope of the main one.
    const west = 14.4,
      reach = 11
    const slope = (s: number, t: number, a: Vec2, b: Vec2) => {
      const m = s + ((196.4 - s) * (eaves - low)) / (lowRidge - low)
      const p: P3[] = [
        up(a, low),
        up(b, low),
        up(at(m, west), eaves),
        up(at(t, reach), lowRidge),
        up(mix(p6, p7, 0.5), lowRidge),
      ]
      return p
    }
    const north = slope(192.27, 196.3, p6, p5),
      south = slope(200.6, 196.3, p7, p0)
    sheet(k, [north[1], north[0], north[4], north[3]], slate)
    sheet(k, [north[1], north[3], north[2]], slate)
    sheet(k, [south[0], south[1], south[3], south[4]], slate)
    sheet(k, [south[1], south[2], south[3]], slate)
    for (const [a, b] of [
      [p5, p6],
      [p7, p0],
    ])
      k.at(a[0], 0, a[1], yawOf(a, b), () =>
        bar(k, [0, length(a, b)], [low - 0.08, low + 0.03], [0, 0.12], iron, 'tb')
      )
    const stack = (s: number, o: number, from: number, high: number) => {
      const [x, z] = at(s, o)
      k.at(x, from, z, -0.271, () => chimney(k, 0, 0, 0, 2, 'stock:#cfcdc6', high))
    }
    stack(199, 10.1, ridge, 1.35)
    stack(193, 7.7, 7.35, 1.6)
    return true
  },
} satisfies BuildingDetail
