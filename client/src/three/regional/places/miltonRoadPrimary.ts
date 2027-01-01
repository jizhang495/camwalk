import type { Feature, Vec2 } from '../../../geo'
import { opening, panel, type Opening } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { buff, chalk, classroom, schoolPitch, timber } from '../countySchoolParts'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet } from '../placeParts'
import { deck, face, fronted } from '../trumpingtonRowParts'
import { even, ranks } from '../unionRoadParts'
import {
  apron,
  bars,
  gate,
  gateYaw,
  lamp,
  leaves,
  piers,
  privet,
  screen,
  school,
  walk,
} from './plans/miltonRoadPrimary'

// r2211839, Ascham Road, D12 B245-S3. The 31 May 2006 Cambridge 2000
// photograph P53117474 locates the yellow and blue classroom panels.
// The 2003 application C/03/0429/CC describes the single-storey court.
// Follow the built roof profiles in the EA TL4555 and TL4560 samples.
const eaves = 3.41
const rain = 'enamel:#98a7ac'
const blue = 'enamel:#5382a4'
const lime = 'enamel:#c0c95c'
const iron = 'enamel:#2e343a'
const asphalt = 'asphalt:#8d8d88'

function teaching(k: Kit, w: number) {
  const holes: Opening[] = []
  const bays = [
    [2.55, 3.15, 0.83],
    [6.35, 1.68, 0.065],
    [9.95, 1.68, 0.065],
    [13.82, 1.77, 0.85],
    [16.78, 1.61, 0.08],
    [19.78, 3.03, 0.81],
    [24.12, 1.68, 0.07],
    [27.24, 1.24, 0.99],
  ]
  for (const [x, span, sill] of bays) holes.push(opening(x, span, sill, 2.46))
  classroom(k, w, eaves, holes)
  for (const [x, colour] of [
    [4.86, blue],
    [8.32, blue],
    [15.31, lime],
    [22.37, lime],
  ] as const)
    k.box(x, 1.5, 0.024, 1.12, 2.96, 0.096, colour)
  for (const { x } of holes.slice(1)) k.box(x, 2.74, 0.05, x === 19.78 ? 3.12 : 1.86, 0.51, 0.16, '#deddd3')
  for (const x of [0.18, 12.18, w - 0.16]) k.box(x, 1.71, 0.065, 0.084, 3.55, 0.127, rain)
}

function primary(k: Kit, site: Feature) {
  fronted(k, site, 6, (p) => {
    // Keep the footprint's open quadrangle, including the slight skew
    // of the two corridor walls. The court is enclosed by classrooms.
    const [a, b, c, d] = site.holes![0].map(([x, z]): Vec2 => {
      const [ox, oz] = site.points[6]
      const r = Math.hypot(7.8, 0.3)
      return [((x - ox) * 7.8 - (z - oz) * 0.3) / r, ((x - ox) * 0.3 + (z - oz) * 7.8) / r]
    })
    const edge = (u: Vec2, v: Vec2, i: number) =>
      face(k, u, v, (w) => {
        if (i === 7) return teaching(k, w)
        const windows = (n: number) =>
          ranks(even(0.4, w - 0.4, n), Math.min(3.15, (w - 0.8) / n - 0.73), [[0.78, 2.47]])
        if (i === 8) {
          // The end of the classroom is lit by the recessed side door
          // below the return's lower red roof.
          classroom(k, w, eaves, [opening(4.87, 2.93, 0.06, 2.51)])
          k.box(4.87, 2.68, 0.081, 3.09, 0.34, 0.21, chalk)
          k.box(3.22, 2.13, 0.144, 0.19, 0.26, 0.16, iron)
          return
        }
        if (i === 10) {
          // Recessed entrance facing the end of the service drive. The
          // shallow canopy stays above the open walk to the closed screen.
          classroom(
            k,
            w,
            eaves,
            [opening(2.04, 2.79, 0.56, 2.66), opening(6.6, 4.9, 0.08, 2.7), opening(11.78, 3.1, 0.48, 2.66)],
            buff,
            '#47627a'
          )
          k.box(6.6, 2.92, 1.17, 6.63, 0.16, 2.46, blue)
          k.sign(6.6, 3.1, 2.4, 5.86, 0.36, 'MILTON ROAD PRIMARY SCHOOL', '#504064', '#fcfcf9', 0, {
            border: false,
            weight: 700,
          })
          return
        }
        const n = w > 4.8 ? Math.max(1, Math.round(w / 4.38)) : 0
        const holes = n ? windows(n) : []
        if (n >= 5) holes[1] = opening(holes[1].x, 1.78, 0.06, 2.47)
        classroom(k, w, eaves, holes, i === 9 ? 'render:#f0eddf' : buff)
        if (n >= 3) for (const x of [0.22, w - 0.22]) k.box(x, 1.73, 0.055, 0.089, 3.55, 0.12, rain)
      })
    p.forEach((u, i) => edge(u, p[(i + 1) % p.length], i))
    const inner = [a, b, c, d]
    inner.forEach((u, i) => edge(u, inner[(i + 1) % inner.length], -1))

    // Sloping teaching ranges on three sides of the courtyard, with
    // separate flat corridors between their high sides and the glass.
    const ne: Vec2 = [-10, 0],
      se: Vec2 = [-10, 34.2],
      sw: Vec2 = [-41.5, 33.53],
      nw: Vec2 = [-41.5, -1.08]
    schoolPitch(k, [p[15], p[0], sw, nw], eaves, 5.91, 0.36)
    schoolPitch(k, [p[2], p[3], p[4], p[1]], eaves, 5.94, 0.39)
    schoolPitch(k, [p[5], p[6], ne, se], eaves, 5.89, 0.32)
    for (const part of [
      [nw, sw, c, d],
      [p[1], p[4], se, b, c, sw],
      [se, ne, a, b],
      [nw, d, a, ne],
    ])
      deck(k, part, eaves)

    // The window wall turns the corner. Its exposed rafter ends run
    // outside the footprint. Piers and the low fence share the plan.
    const tip: Vec2 = [-0.27, -29.39],
      leg: Vec2 = [-0.26, 0],
      join: Vec2 = [-0.27, -24.75]
    schoolPitch(k, [p[7], p[8], tip, leg], eaves, 6.02, 1.72, buff, undefined, 3.87)
    // TL4560 shows the lower roof turning round the short return.
    // The external eave projects 2.36 m beyond the wall over the door.
    const g: Vec2 = [-3.12, -34.19],
      h: Vec2 = [-3.12, -29.4]
    schoolPitch(k, [p[9], p[10], g, h], eaves, 5.02, 2.36, buff, undefined, 4.01)
    schoolPitch(k, [[-9.4, -34.2], [-9.4, -29.4], h, g], eaves, 5.02, 0.22, buff)
    deck(k, [p[9], p[10], p[11], p[12], join], eaves)
    // A pair of high roofs fall to the valley along the centre line of
    // the hall. The east clerestory is visible above the colonnade.
    const valley: Vec2 = [-25.6, -0.51],
      north: Vec2 = [-25.6, -17.66]
    const east: Vec2 = [-9.12, -0.11],
      west: Vec2 = [-41.5, -1.08]
    const re: Vec2 = [-9.12, -17.66],
      rw: Vec2 = [-41.5, -17.66]
    const panelled = 'enamel:#d2d9d7'
    schoolPitch(k, [valley, north, rw, west], eaves, 8.47, 0, panelled, 'metal:#a0adae', 5.18)
    schoolPitch(k, [north, valley, east, re], eaves, 8.56, 0, panelled, 'metal:#a0adae', 5.18)
    face(k, east, re, (w) => {
      k.box(w / 2, 8.28, 0.036, w, 0.29, 0.18, chalk)
      panel(k, w / 2, 7.33, 0.02, w - 0.27, 1.41, 'glass:#8ca0a6')
      for (const x of even(0, w, 10)) k.box(x, 7.33, 0.067, 0.077, 1.45, 0.084, chalk)
    })
    deck(k, [p[14], p[13], p[12], join, leg, east, re, rw, west], eaves)
  })
}

// Smb1001, 31 October 2021. Dark iron leaves with crossed wave rails,
// a roundel on the left and a plum board above the fixed fence.
function entrance(k: Kit) {
  const [x, z] = gate(8.49, -3.49)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, gateYaw - Math.PI / 2, () => {
      for (const side of [-1, 1]) k.box(side * 0.3, 1.04, 0, 0.047, 2.25, 0.05, iron)
      const plum = '#482650'
      k.box(0, 2.45, 0, 0.806, 1.01, 0.061, chalk)
      panel(k, 0, 2.49, 0.037, 0.755, 0.862, plum)
      const ink = '#f3f1e8'
      for (const [dx, dy, r] of [
        [-0.136, 2.75, 0.075],
        [0.172, 2.62, 0.05],
      ])
        k.cyl(dx, dy, 0.044, r, r, 0.009, ink, 14, Math.PI / 2)
      const wave = [
        [-0.3, 2.321, 2.302],
        [-0.257, 2.481, 2.357],
        [-0.184, 2.594, 2.431],
        [-0.136, 2.627, 2.454],
        [-0.085, 2.597, 2.452],
        [0.023, 2.457, 2.404],
        [0.062, 2.391, 2.37],
        [0.096, 2.43, 2.396],
        [0.148, 2.507, 2.427],
        [0.183, 2.518, 2.437],
        [0.226, 2.497, 2.417],
        [0.291, 2.339, 2.333],
      ]
      for (let i = 1; i < wave.length; i++) {
        const [l, a, b] = wave[i - 1],
          [r, c, d] = wave[i]
        sheet(
          k,
          [
            [l, a, 0.044],
            [r, c, 0.044],
            [r, d, 0.044],
            [l, b, 0.044],
          ],
          ink
        )
      }
      const label = { border: false, weight: 600, font: 'Arial,sans-serif', height: 1.07 }
      k.sign(0, 2.238, 0.046, 0.637, 0.127, 'Milton Road', plum, ink, 0, label)
      k.sign(0, 2.127, 0.046, 0.41, 0.049, 'PRIMARY SCHOOL', plum, ink, 0, label)
      k.box(-0.12, 1.35, 0.16, 0.356, 0.418, 0.22, iron)
      k.box(-0.12, 1.531, 0.23, 0.38, 0.063, 0.201, iron, 0.24)
      k.sign(-0.12, 1.32, 0.279, 0.25, 0.152, 'Post Box', '#ededeb', '#434239', 0, label)
      k.box(-0.12, 1.124, 0.16, 0.36, 0.046, 0.226, '#24282b')
      for (const x of [-0.26, -0.15, -0.04]) {
        sheet(
          k,
          [
            [x, 1.146, 0.28],
            [x + 0.055, 1.146, 0.28],
            [x + 0.082, 1.102, 0.28],
            [x + 0.026, 1.102, 0.28],
          ],
          '#f0d460'
        )
      }
      k.box(0.688, 1.75, 0.119, 0.121, 0.136, 0.075, 'metal:#9b988b')
    })
  )
  // The entrance photograph shows the leaves shut. Return them down
  // the two margins of the drive so the mapped route stays open.
  for (const [i, [a, b]] of leaves.entries()) {
    const [u, v] = a
    rigid(k, k.ground(u, v), () =>
      face(k, a, b, (w) => {
        for (const q of [0, w]) k.box(q, 1.02, 0, 0.089, 2.18, 0.1, iron)
        const arc = (t: number) => 0.43 * t * t - 0.093 * Math.sin(t * 2 * Math.PI)
        const high = (t: number) => 1.93 + Math.abs(arc(t))
        for (let j = 0; j < 14; j++) {
          const l = j / 14,
            r = (j + 1) / 14
          for (const side of [-1, 1])
            k.rod(l * w, 1.93 + side * arc(l), 0, r * w, 1.93 + side * arc(r), 0, 0.014, iron, 4)
        }
        for (const y of [0.115, 1.01, 1.116]) k.box(w / 2, y, 0, w, 0.029, 0.038, iron)
        for (const q of even(0.025, w - 0.025, 22)) {
          const h = high(q / w)
          k.box(q, (h + 0.11) / 2, 0, 0.021, h - 0.11, 0.021, iron)
        }
        if (!i) k.sign(1.95, 1.34, 0.044, 0.26, 0.287, '5 MPH', '#eeeae5', '#73363a', 0, { border: true })
      })
    )
  }
}

// Paired lines of small iron circles are clearest on the fixed gate leaf.
function roundels(k: Kit, w: number) {
  const n = Math.floor(w / 0.119)
  for (const x of even(-w / 2, w / 2, n)) {
    const edge = (j: number, r: number): [number, number, number] => [
      x + Math.sin((j * Math.PI) / 5) * r,
      1.055 + Math.cos((j * Math.PI) / 5) * r,
      0.019,
    ]
    for (let j = 0; j < 10; j++) {
      sheet(k, [edge(j, 0.056), edge(j + 1, 0.056), edge(j + 1, 0.046), edge(j, 0.046)], iron)
    }
  }
}

function* grounds(k: Kit) {
  pave(k, apron, -0.031, asphalt)
  pave(k, walk, -0.033, asphalt)
  // Match the angled play fence to the bend in the service drive.
  // The pale kerb stays flush beside the pedestrian gap.
  pave(
    k,
    [
      school(4.2, 2.73),
      school(25.68, 2.73),
      school(28.15, 7.21),
      school(24.12, 9.95),
      school(17.19, 6.05),
      school(4.21, 6.05),
    ],
    -0.027,
    'grass:#819249'
  )
  pave(
    k,
    [school(28.31, 2.22), school(30.47, 2.2), school(30.51, 5.18), school(29.96, 5.88)],
    -0.026,
    'matte:#5d99b4'
  )
  pave(k, [school(0.06, 0), school(29.37, 0), school(29.37, 2.66), school(0.06, 2.66)], -0.024, 'flags:#bcb9af')
  pave(
    k,
    [school(23.56, 11.31), school(36.76, 0.98), school(36.88, 1.13), school(23.68, 11.47)],
    -0.019,
    'flags:#d9d5ca'
  )
  yield
  entrance(k)
  const [a, b] = lamp
  rigid(k, k.ground(a, b), () => {
    k.cyl(a, 2.37, b, 0.061, 0.076, 5.03, 'metal:#acaeaf', 9)
    k.cyl(a, 4.81, b, 0.39, 0.19, 0.17, 'enamel:#c5cac3', 12)
    k.cyl(a, 4.92, b, 0.16, 0.417, 0.08, iron, 12)
  })
  yield
  for (const line of bars)
    yield* alongParts(k, line, 2.4, (w, _, last) => {
      for (const side of last ? [-1, 1] : [-1]) k.box((side * w) / 2, 0.96, 0, 0.086, 2.09, 0.1, iron)
      for (const y of [0.095, 0.994, 1.116, 1.94]) k.box(0, y, 0, w, 0.028, 0.041, iron)
      if (line === bars[0] && last) roundels(k, w)
      for (const x of even(-w / 2, w / 2, Math.round(w / 0.121))) {
        k.box(x, 1.52, 0, 0.019, 0.82, 0.021, iron)
        k.box(x, 0.55, 0, 0.021, 0.916, 0.023, iron)
      }
    })
  for (const line of screen)
    yield* alongParts(k, line, 2.39, (w, _, last) => {
      const mesh = 'enamel:#485f50'
      for (const side of last ? [-1, 1] : [-1]) k.box((side * w) / 2, 0.54, 0, 0.062, 1.27, 0.085, mesh)
      for (const h of [0.06, 0.67, 1.13]) k.box(0, h, 0, w, 0.017, 0.018, mesh)
      for (const x of even(-w / 2, w / 2, Math.round(w / 0.155))) k.box(x, 0.58, 0, 0.01, 1.12, 0.01, mesh)
    })
  for (const [x, z] of piers)
    rigid(k, k.ground(x, z), () => {
      k.box(x, 1.5, z, 0.145, 3.33, 0.145, timber)
      k.box(x, 0.24, z, 0.14, 0.51, 0.14, 'enamel:#abc0a1')
    })
  yield
  for (const line of privet) {
    clippedHedge(k, line, 1.31, 0.74, '#82964b')
    yield
  }
}

export default { paint: grounds, homes: { r2211839: primary } } satisfies Place
