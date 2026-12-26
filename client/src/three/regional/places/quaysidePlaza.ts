import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { bin } from '../huntingdonFurniture'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import {
  along,
  bins,
  brickWalk,
  ground,
  hoops,
  hut,
  kiosk,
  panels,
  posts,
  punts,
  quay,
  rail,
  seats,
  setts,
  square,
  squareYaw,
  stage,
  stepRail,
  tables,
  totem,
  trees,
  wall,
} from '../quaysidePlazaPlan'
import { cycleStand } from '../stEdmundsCycles'
import { tiled } from '../stationRoadParts'
import { cityMap } from '../streetIron'
import { telephone } from '../telephoneKiosk'

// Quayside: brick panels between bands of stone before the archway of 1989, dark
// setts with trees and cycles along the river, the low stone wall, and the punts
// moored at the landing stage below it. The photographs stand in quaysidePlazaPlan.ts.
const black = 'enamel:#1f2224',
  brick = 'herringbone:#e2bda6',
  coping = 'stone:#b8b0a0',
  rubble = 'rubble:#b3a894'

/** The part of a convex panel inside another convex outline. */
function inside(ring: Vec2[], frame: Vec2[]): Vec2[] {
  const turn = Math.sign(
    frame.reduce((sum, [x, z], i) => {
      const [u, v] = frame[(i + 1) % frame.length]
      return sum + x * v - z * u
    }, 0)
  )
  return frame.reduce((left, a, i) => {
    const b = frame[(i + 1) % frame.length]
    const side = ([x, z]: Vec2) => turn * ((b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]))
    return left.flatMap((p, j): Vec2[] => {
      const q = left[(j + 1) % left.length],
        [s, t] = [side(p), side(q)],
        cut: Vec2 = [p[0] + ((q[0] - p[0]) * s) / (s - t), p[1] + ((q[1] - p[1]) * s) / (s - t)]
      return s >= 0 ? (t >= 0 ? [p] : [p, cut]) : t >= 0 ? [cut] : []
    })
  }, ring)
}

function treeGuard(k: Kit) {
  const n = 6
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2,
      [u, v] = [Math.cos(a) * 0.3, Math.sin(a) * 0.3]
    k.rod(u, 0, v, u, 1.5, v, 0.012, black, 5)
    k.rod(u, 1.5, v, u * 1.4, 1.72, v * 1.4, 0.012, black, 5)
    const b = ((i + 1) / n) * Math.PI * 2
    for (const y of [0.35, 0.95, 1.45]) k.rod(u, y, v, Math.cos(b) * 0.3, y, Math.sin(b) * 0.3, 0.01, black, 4)
  }
  k.box(0, 0.004, 0, 1.1, 0.012, 1.1, 'metal:#4b4e4d')
}

/** Round table and four light chairs, with a green parasol on its foot. */
function table(k: Kit, open: boolean) {
  const steel = 'metal:#a9aeae',
    seat = 'matte:#7d8f83',
    cloth = 'matte:#5f8a74'
  k.cyl(0, 0.72, 0, 0.36, 0.36, 0.03, 'matte:#cfcabd', 16)
  k.cyl(0, 0.36, 0, 0.035, 0.035, 0.7, steel, 6)
  k.cyl(0, 0.03, 0, 0.22, 0.24, 0.04, steel, 10)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2 + 0.3, () => {
      k.box(0, 0.45, 0.62, 0.4, 0.03, 0.38, seat)
      k.box(0, 0.72, 0.81, 0.4, 0.26, 0.025, seat, -0.12)
      for (const s of [-1, 1]) {
        k.box(s * 0.18, 0.22, 0.46, 0.022, 0.45, 0.022, steel)
        k.box(s * 0.18, 0.42, 0.8, 0.022, 0.84, 0.022, steel)
      }
    })
  k.rod(0, 0, 0, 0, 2.62, 0, 0.022, 'matte:#e6e3da', 6)
  if (!open) return k.cyl(0, 1.82, 0, 0.045, 0.17, 1.35, cloth, 8)
  k.cyl(0, 2.42, 0, 0.05, 1.35, 0.42, cloth, 8)
  k.cyl(0, 2.19, 0, 1.35, 1.35, 0.06, cloth, 8)
}

/** Ribbed clay-red post. */
function ribbed(k: Kit) {
  const paint = 'enamel:#5a3a31'
  k.cyl(0, 0.46, 0, 0.082, 0.09, 1, paint, 12)
  for (let i = 0; i < 9; i++) k.cyl(0, 0.14 + i * 0.095, 0, 0.094, 0.094, 0.03, paint, 12)
  k.cyl(0, 0.985, 0, 0.03, 0.09, 0.07, paint, 12)
}

const wood = ['#6d4229', '#7a4b2e', '#5c3a28', '#814f2c']
const cushions = ['#7fb3c4', '#3c5f8c', '#8a3b34', '#78a9bb']
/** A Cambridge punt, 7.3 m long, with its deck at the end of local -X. */
function punt(k: Kit, tint: number) {
  const hull = 'matte:' + wood[tint % 4],
    floor = 'matte:#a8743f',
    cloth = 'matte:' + cushions[tint % 4]
  k.box(0, 0.03, 0, 5.2, 0.05, 0.84, floor)
  for (const s of [-1, 1]) {
    k.box(0, 0.16, s * 0.44, 5.3, 0.32, 0.045, hull)
    k.box(s * 3.1, 0.23, 0.36, 1.1, 0.16, 0.045, hull, 0, 0.09, s * 0.17)
    k.box(s * 3.1, 0.23, -0.36, 1.1, 0.16, 0.045, hull, 0, -0.09, s * 0.17)
    k.box(s * 3.05, 0.15, 0, 1.25, 0.04, 0.72, hull, 0, 0, s * 0.2)
    k.box(0, 0.33, s * 0.44, 5.35, 0.035, 0.075, 'matte:#9a6a3d')
  }
  k.box(-3.02, 0.33, 0, 1.25, 0.04, 0.78, 'matte:#96633a', 0, 0, -0.05)
  k.box(3.35, 0.36, 0, 0.55, 0.04, 0.74, 'matte:#96633a', 0, 0, 0.05)
  for (const [x, lean] of [
    [-1.55, 0.3],
    [0.1, -0.3],
    [1.85, -0.3],
  ]) {
    k.box(x, 0.3, 0, 0.05, 0.46, 0.8, hull, 0, 0, lean)
    k.box(x + Math.sign(-lean) * -0.09, 0.32, 0, 0.05, 0.36, 0.72, cloth, 0, 0, lean)
    k.box(x + Math.sign(lean) * -0.45, 0.11, 0, 0.72, 0.08, 0.74, cloth)
  }
}

function* paint(k: Kit) {
  tiled(k, ground, -0.017, 'flags:#d8d0c2', along)
  tiled(k, setts, -0.012, 'setts:#a09b95', along)
  tiled(k, brickWalk, -0.012, brick, along)
  yield
  // Brick in the square: a lane to the archway, and a field on each side of two stone tracks.
  for (const [a, b] of [
    [-3, 4.6],
    [6.1, 10.2],
    [11.7, 20],
  ])
    for (const [near, far] of [
      [0.9, 6.6],
      [7.6, 13.3],
      [14.3, 21],
      [22, 30],
    ]) {
      const part = inside([square(a, near), square(b, near), square(b, far), square(a, far)], panels)
      if (part.length > 2) tiled(k, part, -0.011, brick, squareYaw)
    }
  yield
  // River wall down to the water, with a coping that serves as a seat.
  yield* alongParts(k, wall, 2.4, (size) => {
    k.box(0, -0.52, 0.06, size + 0.02, 1.6, 0.42, rubble)
    k.box(0, 0.33, 0, size + 0.02, 0.12, 0.52, coping)
  })
  for (const line of [rail, stepRail])
    yield* alongParts(k, line, 1.75, (size) => {
      for (const s of [-1, 1]) {
        k.cyl((s * size) / 2, 0.8, 0, 0.032, 0.036, 0.95, black, 8)
        k.ball((s * size) / 2, 1.29, 0, 0.055, 0.055, 0.055, black)
      }
      for (const y of [0.78, 1.2]) k.rod(-size / 2, y, 0, size / 2, y, 0, 0.02, black, 6)
    })
  // Name plate on the railing, as on 25 June 2011.
  const [p, q] = [quay(3.5, 0.16), quay(5, 0.16)]
  stand(k, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], along + Math.PI, () => {
    for (const s of [0, 1])
      k.at(0, 0, 0, s * Math.PI, () => {
        k.box(0, 0.98, 0.012, 1.32, 0.23, 0.014, '#e9e8e2')
        k.sign(0, 0.98, 0.021, 1.26, 0.2, 'QUAYSIDE', '#e9e8e2', '#26282a', 0, {
          border: false,
          height: 0.8,
          font: 'Georgia, serif',
          pixelsPerMetre: 500,
        })
      })
  })
  yield
  for (const [i, [x, z]] of trees.entries()) if (i) stand(k, [x, z], along, () => treeGuard(k))
  for (const [i, { at, yaw, bikes }] of hoops.entries()) {
    stand(k, at, yaw, () => cycleStand(k, i * 3 + 1, bikes))
    if (i % 4 === 3) yield
  }
  for (const p of seats)
    stand(k, p, along, () => {
      k.box(0, 0.2, 0, 1.9, 0.46, 0.5, 'stone:#aaa294')
      k.box(0, 0.445, 0, 1.94, 0.04, 0.54, 'stone:#b5ad9e')
    })
  for (const p of bins) stand(k, p, along, () => bin(k, '#1d2022'))
  for (const p of posts) stand(k, p, along, () => ribbed(k))
  cityMap(k, totem.at, totem.yaw)
  stand(k, kiosk.at, kiosk.yaw, () => telephone(k))
  yield
  for (const { at, yaw, open } of tables) stand(k, at, yaw, () => table(k, open))
  yield

  // Landing stage, hut and boats lie on the river, whose surface is level.
  absolute(k, () => {
    const { from, to, level, deep } = stage,
      [x, z] = quay((from + to) / 2, -deep / 2 - 0.05)
    k.at(x, 0, z, along, () => {
      const long = to - from
      k.box(0, level - 0.05, 0, long, 0.1, deep, 'matte:#8b8069')
      k.box(0, level - 0.2, 0, long - 0.1, 0.3, deep - 0.1, 'matte:#4b463c')
      // Inland is local -Z, so the open side of the stage lies at +Z.
      k.box(0, level + 0.006, deep / 2 - 0.09, long, 0.014, 0.1, 'matte:#c9a83e')
      for (let i = 0; i <= 8; i++) {
        const u = (i / 8 - 0.5) * (long - 0.3)
        k.cyl(u, level + 0.3, deep / 2 - 0.02, 0.055, 0.055, 1.3, 'matte:#3a342c', 8)
      }
    })
    // Steps down from the quay.
    for (let i = 0; i < 5; i++) {
      const [sx, sz] = quay(41 - i * 0.62, -0.5)
      k.at(sx, 0, sz, along, () => {
        const top = 1.02 - i * 0.15
        k.box(0, top / 2 - 0.2, 0, 0.64, top + 0.4, 1, 'stone:#a39b8b')
        k.box(-0.285, top + 0.004, 0, 0.07, 0.012, 1, 'matte:#c9a83e')
      })
    }
    const [hx, hz] = quay(hut.s, -0.1 - hut.d / 2)
    k.at(hx, stage.level, hz, along, () => {
      const { w, d } = hut
      const deal = 'matte:#a77d49',
        navy = 'enamel:#1d2744'
      k.box(0, 1.05, 0, w, 2.1, d, deal)
      for (let i = 0; i <= 8; i++) k.box((i / 8 - 0.5) * w, 1.05, 0, 0.03, 2.1, d + 0.03, 'matte:#8c6638')
      k.box(-w * 0.2, 1.35, d / 2 + 0.012, 1.3, 0.8, 0.03, 'plateGlass:#5d686c')
      k.box(-w * 0.2, 0.93, d / 2 + 0.08, 1.45, 0.05, 0.22, navy)
      k.box(w * 0.28, 0.98, d / 2 + 0.012, 0.8, 1.96, 0.03, navy)
      // Low barrel roof with a blue board towards the water and another towards the quay.
      for (let i = 0; i < 6; i++) {
        const a = ((i + 0.5) / 6 - 0.5) * 1.5,
          R = 1.18
        k.box(0, 2.1 + R * Math.cos(a) - R * Math.cos(0.75) + 0.02, R * Math.sin(a), w + 0.3, 0.06, 0.32, 'metal:#3a4046', a)
      }
      for (const s of [-1, 1])
        k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
          k.box(0, 2.1, d / 2 + 0.1, w + 0.2, 0.34, 0.05, navy)
          // Read on the hut in the view of 12 January 2019.
          k.sign(0, 2.1, d / 2 + 0.128, w - 0.4, 0.26, 'SCUDAMORE’S', '#1d2744', '#e9e7df', 0, {
            border: false,
            height: 0.72,
            font: 'Arial, sans-serif',
            pixelsPerMetre: 260,
          })
        })
      for (const s of [-1, 1])
        k.box((s * w) / 2, 2.22, 0, 0.05, 0.3, d, deal)
    })
  })
  yield
  absolute(k, () => {
    for (const { at, yaw, tint } of punts) k.at(at[0], -0.06, at[1], yaw, () => punt(k, tint))
  })
}

export default { paint } satisfies Place
