import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { paintedSheet, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { coat } from '../homeFinish'
import { homePlans, type HomePlan } from '../homePlan'
import { gardenWall, hedge, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { openings } from '../suburbanHome'
import { apron, arrow, bed, bollard, bushes, fronts, hump, on, plate, tall } from './plans/hemingfordRoad'

// What the homes of Hemingford Road and Romsey Road carry beside the kit, and the build-out at the
// corner of St Philip's Road. Photographs:
// - planted bed with two trees, bricks along its edge, arrow, bollard and the name on the wall of 50:
//   https://capturingcambridge.org/romsey/hemingford-road/50-hemingford-road/
// - both name plates, iron discs, courses and the low side room of 100:
//   https://capturingcambridge.org/romsey/hemingford-road/100-hemingford-road/
// - letters on the arch of 106:
//   https://capturingcambridge.org/romsey/hemingford-road/106-hemingford-road-ebo-villa/
//   (these three undated, uploaded in 2021)
// - letters on the arch of 77 and in the fanlight of 129, photographs of 2012 in
//   https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.1.-Odd-numbers.-1-129.pdf
// - hump of brick with a white dash: https://www.geograph.org.uk/photo/8248784 (8 February 2026)
// Estimated: the sizes of bed, hump and plates, the plants in the bed, and the gravel in the small
// front gardens of the south half, whose ground no photograph shows.
const ink = '#1d1d1f',
  white = '#f1f0ea',
  steel = 'metal:#8d9292',
  print = { font: 'Arial,sans-serif', weight: 600, height: 0.62, tracking: 0.05, border: false } as const

/** Work on the front of a home: X from its left end, Z out over the pavement. */
function front(k: Kit, id: string, paint: (plan: HomePlan) => void, index = 0) {
  const plan = homePlans.get(id)![index]
  const { frame, datum } = plan
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan)))
}

function buildOut(k: Kit) {
  const [s0, s1] = bed.s,
    [r0, r1] = bed.r
  const ring = [on(s0, r0), on(s0, r1), on(s1, r1), on(s1, r0)]
  terrain(k, () => {
    k.convexGround(ring.slice().reverse(), 0.1, 'soil:#6a5a49')
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 4],
        w = length(a, b),
        n = Math.round(w / 0.44)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) * w) / n, 0.055, 0, w / n - 0.01, 0.17, 0.2, j % 3 ? '#8b8377' : '#7c7468')
      })
    })
  })
  // Loose bushes in two rows, lower between the trees. The one at the south end is darker.
  const greens = ['#6f9440', '#5f8440', '#7f9f4c'].map((tint) => foliage(tint)),
    dark = foliage('#4d6b35')
  for (let i = 0; i < 5; i++)
    for (const j of [0, 1]) {
      const [x, z] = on(s0 + 0.5 + (i * (s1 - s0 - 1)) / 4, r0 - 0.24 - j * 0.38 - (i % 2) * 0.05),
        high = (i < 2 ? 0.95 : i > 3 ? 0.9 : 0.66) - j * 0.05 + ((i * 3 + j) % 4) * 0.05
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.06, z], 0.95, high, i > 3 ? dark : greens[(i + j) % 3], {
          size: 0.26,
          cards: 62,
          seed: i * 2 + j,
        })
      )
    }
}

/** White arrow on a blue plate, for those who turn in from St Philip's Road. */
function signs(k: Kit) {
  const [x, z] = arrow
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(on(8, 0), on(8, 1)), () => {
      k.cyl(0, 1.35, 0, 0.038, 0.038, 2.9, steel, 8)
      k.box(0, 2.5, 0.046, 0.42, 0.62, 0.012, white)
      k.box(0, 2.5, 0.053, 0.39, 0.59, 0.008, 'enamel:#2464a8')
      k.box(0, 2.44, 0.059, 0.07, 0.36, 0.005, white)
      for (const s of [-1, 1]) k.box(s * 0.062, 2.63, 0.059, 0.19, 0.06, 0.005, white, 0, 0, -s * 0.8)
    })
  )
  const [u, v] = bollard
  rigid(k, k.ground(u, v), () => {
    k.cyl(u, 0.45, v, 0.075, 0.09, 1, '#232526', 12)
    k.cyl(u, 0.97, v, 0.05, 0.078, 0.06, '#232526', 12)
    for (const y of [0.72, 0.86]) k.cyl(u, y, v, 0.082, 0.083, 0.055, '#b3322d', 12)
  })
  // Name plate on two posts at the wall of 100.
  const [a, b] = plate,
    mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    w = length(a, b)
  rigid(k, k.ground(...mid), () =>
    k.at(mid[0], 0, mid[1], yawOf(a, b), () => {
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.09), 0.42, 0, 0.055, 1.1, 0.055, ink)
      k.box(0, 0.88, 0.035, w, 0.21, 0.014, white)
      k.sign(0, 0.88, 0.0435, w - 0.03, 0.18, 'ROMSEY ROAD', white, ink, 0, print)
    })
  )
}

function brickHump(k: Kit) {
  const f = region.roads.find((road) => road.id === 'w3959607')!,
    section = roadSection(f, 1),
    { s, r, high } = hump
  const across: [Vec2, Vec2] = [
    [r[0], r[0]],
    [r[1], r[1]],
  ]
  const slope = 0.75
  const piece = (from: number, to: number, a: number, b: number) =>
    strip(
      k,
      section,
      ...across,
      'herringbone:#a39c94',
      [
        [a, b],
        [a, b],
      ],
      from / section.d,
      to / section.d
    )
  piece(s[0], s[0] + slope, 0.002, high)
  piece(s[0] + slope, s[1] - slope, high, high)
  piece(s[1] - slope, s[1], high, 0.002)
  const dash = (from: number, to: number, y: number) =>
    strip(k, section, [0.2, 0.2], [0.31, 0.31], 'marking:#d3d1c8', y, from / section.d, to / section.d)
  dash(s[0] + slope + 0.05, s[1] - slope - 0.05, high + 0.005)
  dash(s[1] + 0.05, s[1] + 0.9, 0.004)
}

/** Letters round a stone arch, both sides of its keystone. */
function archLetters(k: Kit, plan: HomePlan, left: string, right: string) {
  const edge = plan.main.edges.find((e) => e.face === 'front')!
  const door = openings(plan, plan.main, edge).find((o) => o.kind === 'round')!
  const r = door.w / 2,
    out = r + 0.24,
    middle = r + 0.112,
    scale = 420
  const { map, onBeforeRender } = paintedSheet(
    Math.round(2 * out * scale),
    Math.round(out * scale),
    (ctx) => {
      ctx.fillStyle = '#25262a'
      ctx.font = `600 ${0.1 * scale}px Georgia,serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const [word, from, to] of [
        [left, -62, -24],
        [right, 24, 62],
      ] as [string, number, number][])
        for (const [i, letter] of [...word].entries()) {
          const turn = ((from + ((i + 0.5) * (to - from)) / word.length) * Math.PI) / 180
          ctx.save()
          ctx.translate((out + middle * Math.sin(turn)) * scale, (out - middle * Math.cos(turn)) * scale)
          ctx.rotate(turn)
          ctx.fillText(letter, 0, 0)
          ctx.restore()
        }
    },
    { anisotropy: 12 }
  )
  const material = new MeshStandardMaterial({ map, roughness: 0.7, alphaTest: 0.42 })
  material.onBeforeRender = onBeforeRender
  const mesh = new Mesh(new PlaneGeometry(2 * out, out), material)
  mesh.position.set(door.x, door.top - r + out / 2, 0.026)
  k.mountSign(mesh)
}

/** The free gable of 100, seen from Romsey Road: X runs back from the front corner. */
function gable(k: Kit, { wide }: HomePlan) {
  k.at(wide, 0, 0, Math.PI / 2, () => {
    for (const x of [1.5, 2.75, 4.15]) k.cyl(x, 6.3, 0.02, 0.15, 0.15, 0.04, '#4b4e52', 18, Math.PI / 2)
    k.box(0.72, 3.98, 0.012, 0.98, 0.22, 0.02, white)
    k.sign(0.72, 3.98, 0.024, 0.95, 0.19, 'ROMSEY ROAD', white, ink, 0, print)
    // The dark courses of the front turn the corner and stop.
    for (const y of [3.45, 5.86]) k.box(0.11, y + 0.06, 0.004, 0.23, 0.12, 0.02, 'brick:#5e4038')
  })
  // Front of the low side room: glass up to the slope under a broad white board.
  const [l, r, y0, z] = [wide + 0.1, wide + 1.86, 2.28, -2.6]
  const slope = (u: number) => 3.44 - ((u - wide) * 1.15) / 2.05
  k.tri([l, y0, z + 0.025], [r - 0.12, y0, z + 0.025], [l, slope(l) - 0.2, z + 0.025], 'glass:#2c3335')
  k.box((l + r) / 2, y0 - 0.03, z + 0.05, r - l, 0.07, 0.1, white)
  k.box((l + r) / 2, y0 - 0.14, z + 0.03, r - l + 0.2, 0.15, 0.06, '#3d4144')
  k.box(l - 0.02, (y0 + slope(l)) / 2 - 0.08, z + 0.04, 0.07, slope(l) - y0 - 0.1, 0.07, white)
  const [a, b] = [wide + 0.02, wide + 2.16],
    long = Math.hypot(b - a, slope(b) - slope(a))
  k.box(
    (a + b) / 2,
    (slope(a) + slope(b)) / 2 - 0.06,
    z + 0.09,
    long,
    0.2,
    0.05,
    white,
    0,
    0,
    Math.atan2(slope(b) - slope(a), b - a)
  )
}

/** The red-brown brick of the low walls, as in the kit. */
const low = coat('brick:#98715f')
/** Front gardens too narrow for grass: from the wall at the pavement to the house. */
const gravel: [id: string, homes: number][] = [
  ['w134023661', 6],
  ['w134023655', 1],
  ['w430040678', 1],
  ['w430040708', 1],
  ['w430040731', 1],
  ['w430040752', 1],
]
function yards(k: Kit) {
  for (const [id, homes] of gravel)
    for (let i = 0; i < homes; i++) {
      const { frame: f, wide, seed } = homePlans.get(id)![i]
      // The front wall stands 4 m from the mapped line.
      const line = -((f.x - 2160.2) * (729.9 - 595.9) - (f.z - 595.9) * (2108.4 - 2160.2)) / 143.66
      const out = Math.abs(line) - 4.02
      k.at(f.x, 0, f.z, Math.atan2(-f.dz, f.dx), () =>
        k.convexGround(
          [
            [0, 0.02],
            [0, out],
            [wide, out],
            [wide, 0.02],
          ],
          -0.02,
          seed % 3 ? 'aggregate:#b9ab92' : 'asphalt:#c9c3b6'
        )
      )
    }
}

const place: Place = {
  *paint(k) {
    buildOut(k)
    yield
    signs(k)
    terrain(k, () => {
      brickHump(k)
      yards(k)
      k.convexGround(apron, 0.02, 'asphalt:#aaa6a0')
    })
    yield
    for (const [kind, line] of fronts)
      if (kind === 'hedge') hedge(k, line, 1.22, 0.34, '#7d8a45')
      else gardenWall(k, line, 0.66, low.tint, low.tint)
    hedge(k, tall, 2.05, 0.86, '#56793a')
    for (const [s, r, size] of bushes) shrub(k, ...on(s, r), size, size > 0.75 ? '#7b8b46' : '#5a7a41')
    yield
    front(k, 'w134025084', (plan) => archLetters(k, plan, 'BRENT', 'HOUSE'))
    front(k, 'w134023660', (plan) => archLetters(k, plan, 'EBOR', 'VILLA'))
    front(k, 'w134025095', (plan) => {
      const edge = plan.main.edges.find((e) => e.face === 'front')!
      const door = openings(plan, plan.main, edge).find((o) => o.kind === 'door')!
      k.sign(
        door.x,
        door.top - 0.19,
        0.03 - door.deep,
        0.62,
        0.11,
        'MAXON HOUSE',
        'transparent',
        '#e6dcb8',
        0,
        {
          ...print,
          font: 'Georgia,serif',
        }
      )
    })
    front(k, 'w430040916', () => {
      k.box(0.78, 3.62, 0.014, 1.16, 0.2, 0.02, white)
      k.sign(0.78, 3.62, 0.026, 1.13, 0.17, 'HEMINGFORD ROAD', white, ink, 0, print)
    })
    front(k, 'w134023665', (plan) => gable(k, plan))
  },
}
export default place
