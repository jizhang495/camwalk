import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { coat } from '../regional/homeFinish'
import { lid } from '../regional/forumFrame'
import { elevation, masonry, opening, panel, type Opening } from './botolphMasonry'
import { casementDormer, clipsham, copedGable, iron, roofStrip } from './boundsMasonry'
import type { BuildingDetail } from './types'

// Westminster's north-west range. The stepped garden elevation faces the
// Woolf Institute. The two large gables are on the west, nearest the road.
// https://historicengland.org.uk/listing/the-list/list-entry/1331871
// https://commons.wikimedia.org/wiki/File:1-2_The_Bounds,_Westminster_College,_Cambridge.jpg (7 June 2022)
const brick = coat('brick:#8b5142').tint,
  roof = coat('plain:#664337').tint
const beam = '#312a25',
  frame = '#e8e4da',
  eave = 6.42,
  crest = 10.34

type Light = Opening & { lights: number; wood: boolean }
function light(x: number, sill: number, head: number, lights: number, wood = false): Light {
  return { ...opening(x, 0.54 * lights + 0.1, sill, head, 0.145), lights, wood }
}

function casement(k: Kit, o: Light) {
  const { x, w, sill, head, lights, wood, depth } = o,
    y = (sill + head) / 2,
    h = head - sill
  const f = wood ? frame : clipsham,
    z = -depth
  panel(k, x, y, z, w, h, head > 4 ? 'glass:#495765' : 'glass:#35434b', 1, 0.61)
  for (let i = 0; i <= lights; i++) {
    const u = x - w / 2 + 0.05 + (i * (w - 0.1)) / lights
    k.box(u, y, z / 2 + 0.02, wood ? 0.072 : 0.105, h, depth + 0.085, f)
    if (i < lights) panel(k, u + 0.27, y, z + 0.02, 0.018, h, '#988e7d')
  }
  // Thin leadwork stays on the glass between the stone mullions.
  const n = Math.round(h / 0.28)
  for (let j = 1; j < n; j++) panel(k, x, sill + (j * h) / n, z + 0.024, w - 0.085, 0.017, '#968b79')
  if (wood) k.box(x, head - 0.41, -0.05, w, 0.072, 0.18, f)
  // Let the sill and lintel cover the ends of the reveal lining.
  // Use a short sill on the projecting garden bay to clear the walk.
  k.box(x, sill - 0.053, -0.016, w + 0.19, 0.13, depth < 0.03 ? 0.13 : 0.32, f)
  k.box(x, head + 0.043, -0.04, w + 0.16, 0.11, 0.25, f)
}

function entrance(k: Kit, o: Opening) {
  const { x, w, sill, head } = o,
    h = head - sill
  panel(k, x, sill + h / 2, -0.17, w, h, '#5f4132')
  for (let i = -3; i <= 3; i++) panel(k, x + i * 0.14, sill + h / 2, -0.154, 0.012, h, '#362b24')
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, sill + h / 2, -0.045, 0.16, h, 0.26, clipsham)
    k.box(x, sill + 1.1 + s * 0.71, -0.115, w - 0.15, 0.067, 0.054, iron)
  }
  k.box(x, head + 0.103, 0.008, w + 0.46, 0.23, 0.32, clipsham)
  k.box(x, head + 0.252, 0.04, w + 0.58, 0.065, 0.36, 'stone:#bcae96')
  k.box(x, sill - 0.075, 0.01, w + 0.44, 0.174, 0.48, clipsham)
  k.ball(x + 0.33, sill + 1.08, -0.064, 0.062, 0.062, 0.073, 'metal:#af9760')
}

// Short close-studded link. The two horizontal rails continue around its
// inner corner. Stop the studs at the tall white casements.
function timber(k: Kit, left: number, right: number, lights: Light[]) {
  const w = right - left,
    x = (right + left) / 2
  const upper = lights.filter((o) => o.wood)
  k.at(x, 0, 0.046, 0, () => {
    masonry(
      k,
      w,
      3.1,
      eave,
      'plaster:#efe4cf',
      upper.map((o) => ({ ...o, x: o.x - x, depth: 0.045 }))
    )
    for (const v of [3.13, 4.67, 6.32]) k.box(0, v, 0.036, w, 0.15, 0.14, beam)
    const n = Math.round(w / 0.46)
    for (let i = 0; i <= n; i++) {
      const u = -w / 2 + 0.068 + (i * (w - 0.136)) / n
      const cut = upper.some((o) => Math.abs(x + u - o.x) < o.w / 2 + 0.09)
      const h = cut ? 1.4 : 3.03
      k.box(u, 3.2 + h / 2, 0.02, 0.116, h, 0.124, beam)
    }
  })
}

function frontGable(k: Kit, x: number, half: number, top: number) {
  copedGable(k, x, half, eave, top, brick)
  k.at(x, 0, 0.13, 0, () => casement(k, { ...light(0, 7.05, 8.04, 2), depth: 0.106 }))
  panel(k, x, top - 0.93, 0.019, 0.1, 0.47, '#392a20')
}

function windows(k: Kit, index: number, w: number, base: number, step: (x: number) => number) {
  const lights: Light[] = []
  const pair = (x: number, n: number, m = n, wood = false) => {
    lights.push(light(x, 0.93, 2.69, n), light(x, wood ? 4.78 : 4.24, wood ? 6.19 : 5.79, m, wood))
  }
  let door: Opening | undefined
  const doorAt = (x: number) => {
    const sill = step(x) + 0.095
    door = opening(x, 1.15, sill, sill + 2.25, 0.17)
  }
  switch (index) {
    case 11:
      lights.push(
        light(-4.1, 1.06, 2.8, 3),
        light(-4.1, 4.4, 5.78, 2),
        light(-0.31, 4.4, 5.78, 2),
        light(3.49, 0.97, 2.85, 4),
        light(5.33, 4.4, 5.78, 3)
      )
      k.cyl(0, 3.05, 0.09, 0.062, 0.062, 6.95, iron, 7)
      break
    case 0:
      pair(0.94, 3, 2, true)
      break
    case 1:
      doorAt(-4.39)
      lights.push(
        light(-4.39, 4.78, 6.19, 3, true),
        light(-0.95, 0.82, 2.64, 3, true),
        light(-0.95, 4.78, 6.19, 3, true),
        light(3.2, 4.13, 5.61, 5)
      )
      // Shallow canted bay on the garden. The side lights turn back to the brick.
      k.box(3.2, 1.43, 0.03, 1.78, 3.65, 0.236, brick)
      k.box(3.2, 3.26, 0.063, 2.81, 0.14, 0.31, clipsham)
      k.at(3.2, 0, 0.181, 0, () => casement(k, { ...light(0, 0.75, 2.54, 3), depth: 0.021 }))
      for (const s of [-1, 1])
        k.at(3.2 + s * 1.154, 0, 0.092, s * 0.27, () => {
          k.box(0, 1.43, -0.088, 0.65, 3.65, 0.116, brick)
          casement(k, { ...light(0, 0.75, 2.54, 1), depth: 0.02 })
        })
      break
    case 2:
      pair(0.18, 2)
      break
    case 3:
      lights.push(light(0, 4.24, 5.72, 2))
      break
    case 4:
      pair(-4.48, 3)
      pair(-0.7, 2)
      pair(3.47, 4, 3)
      break
    case 5:
      pair(-2.21, 3, 2)
      pair(1.83, 3)
      break
    case 6:
      pair(-1.55, 2)
      lights.push(light(1.52, 1.39, 2.57, 2))
      break
    case 7:
      doorAt(0.23)
      pair(-2.3, 3)
      pair(2.73, 2)
      lights.push(light(0.23, 4.32, 5.69, 2))
      break
    case 8:
      lights.push(light(0, 3.54, 5.56, 1))
      break
    case 9:
      pair(-3.58, 2)
      pair(0, 2, 3)
      pair(3.34, 3)
      break
    case 10:
      pair(-4.32, 2)
      pair(-1.13, 3, 2)
      pair(3.67, 4, 3)
      // The outer breast is visible above the western return in the DSM.
      k.box(1.15, 4.64, 0.03, 1.23, 9.9, 0.3, brick)
      k.box(1.15, 9.86, -0.15, 1.06, 2.22, 0.87, brick)
      k.box(1.15, 10.92, -0.15, 1.2, 0.14, 0.97, 'brick:#a39b91')
      for (const s of [-1, 1]) k.cyl(1.15 + s * 0.18, 11.13, -0.15, 0.108, 0.133, 0.37, '#a8533c', 7)
      break
  }
  masonry(k, w, base, eave, brick, door ? [...lights, door] : lights)
  if (index === 1)
    timber(
      k,
      -w / 2,
      0.76,
      lights.filter((o) => o.sill > 4)
    )
  if (index === 0) timber(k, -0.68, w / 2, lights)
  if (door) entrance(k, door)
  for (const o of lights) casement(k, o)
  if (index !== 11 && index !== 5) {
    k.box(0, eave - 0.036, 0.028, w, 0.137, 0.29, '#635349')
    k.box(0, eave + 0.007, 0.176, w, 0.105, 0.093, iron)
  }
  if (index === 4 || index === 10 || index === 1 || index === 9) {
    k.cyl(w / 2 - 0.22, (base + eave) / 2, 0.127, 0.057, 0.057, eave - base, iron, 7)
  }
}

// Closed intersecting ranges in the frame of the long garden gable.
// Only the ends visible above adjacent slopes need stone verges.
function range(
  k: Kit,
  x: number,
  z: number,
  width: number,
  run: number,
  height: number,
  ends: 'front' | 'cross' | 'back' | 'both'
) {
  const r = width / 2
  k.at(x, 0, z, ends === 'cross' ? -Math.PI / 2 : 0, () => {
    k.at(-r, 0, 0, -Math.PI / 2, () => roofStrip(k, -run, 0, eave, height, r, roof))
    k.at(r, 0, 0, Math.PI / 2, () => roofStrip(k, 0, run, eave, height, r, roof))
    k.box(0, height, -run / 2, 0.18, 0.14, run + 0.08, '#905641')
    if (ends === 'cross' || ends === 'back') k.tri([-r, eave, 0], [r, eave, 0], [0, height, 0], brick)
    else frontGable(k, 0, r, height)
    k.at(0, 0, -run, Math.PI, () => {
      if (ends === 'cross' || ends === 'front') k.tri([-r, eave, 0], [r, eave, 0], [0, height, 0], brick)
      else copedGable(k, 0, r, eave, height, brick)
    })
  })
}
function roofscape(k: Kit) {
  range(k, 3.56, 0.02, 7.12, 12.58, crest, 'both')
  range(k, 10.68, 0.02, 7.12, 12.53, crest, 'both')
  range(k, 11.676, -10.07, 9.54, 11.71, 10.14, 'cross')
  range(k, 23.2, -5.32, 5.9, 10.1, 9.85, 'front')
  range(k, 24.76, -9.68, 8.93, 13.46, 10.46, 'back')
  k.at(0, 0, -5.31, 0, () => {
    casementDormer(k, 15.58, 7.49, -1.23, 1.22, 1.05, frame)
    casementDormer(k, 18.85, 7.12, -0.77, 1.12, 1.65, frame)
    k.box(20.22, 8.13, -2.08, 0.85, 0.08, 1.3, 'glass:#57606a', 0.664)
  })
  for (const [x, z, w, top] of [
    [13.8, -2.04, 1.15, 10.65],
    [17.4, -10.09, 0.8, 11.96],
    [25.57, -14.15, 0.99, 11.83],
    [3.55, -9.84, 1.05, 11.5],
  ]) {
    k.box(x, (top + 6) / 2, z, w, top - 6, 0.91, brick)
    k.box(x, top - 0.11, z, w + 0.093, 0.155, 0.99, 'brick:#a39b91')
    for (const s of [-1, 1]) k.cyl(x + s * 0.185, top + 0.148, z, 0.109, 0.139, 0.34, '#934f39', 7)
  }
}

export default {
  id: 'w147987668',
  name: 'Westminster College Bounds',
  view: [-450.175, -787.863, -438.694, -783.679, 3.65],
  wall: brick,
  roof,
  eaves: eave,
  roofRise: 4.04,
  mass(k, site) {
    const p = site.points
    lid(k, p, eave - 0.024, '#5e4a3c')
    p.forEach((a, i) => elevation(k, site, a, p[(i + 1) % p.length], (w, b, s) => windows(k, i, w, b, s)))
    k.at(p[11][0], 0, p[11][1], yawOf(p[11], p[0]), () => roofscape(k))
    return true
  },
} satisfies BuildingDetail
