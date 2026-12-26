import type { Feature, Vec2 } from '../../geo'
import { sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { prism } from './wesleyCourt'
import { both, doorHole, gableFace, mullioned } from './wesleyRanges'
import {
  ashlar,
  brick,
  chimney,
  flat,
  inCollege,
  light,
  oakDoor,
  pitched,
  tiles,
  wall,
  worn,
} from './westminsterParts'
import { rearButtresses } from './westminsterPlan'

// Behind the south front of Westminster College: the north-west range with its
// tall bay, the kitchen court and the chapel of 1921. An aerial view in the
// sale listing of School House of 14 August 2025 shows roofs, gables, the
// small dome and the bay. Windows of the inner courts and the sides of the
// chapel have no photograph and are an estimate.
// https://www.rightmove.co.uk/properties/165765914
// https://www.geograph.org.uk/photo/4434751 (18 April 2015)
const plain = (x: number, sill: number, head: number, lights = 2) =>
  light(x, sill, head, lights, { bars: [], tooth: false })

export function westminsterRear(k: Kit, site: Feature) {
  northWest(k, site)
  kitchens(k, site)
  chapel(k, site)
}

function northWest(k: Kit, site: Feature) {
  const tall = (x: number) => light(x, 1.7, 4.7, 3, { wide: 0.58, bars: [2.8, 3.8] })
  const buttress = (x: number) => {
    k.box(x, 1.9, 0.26, 0.5, 4.2, 0.56, brick)
    k.box(x, 4.05, 0.24, 0.56, 0.16, 0.6, ashlar, 0.5)
  }
  wall(k, site, [-1.3, -19.2], [-12.9, -19.6], 6, {
    windows: [tall(2.2), tall(5.6), tall(9)],
    strings: [5.2],
    paint: () => rearButtresses.north.forEach((x) => buttress(x)),
  })
  wall(k, site, [-16.3, -19.65], [-17, -19.7], 6)
  wall(k, site, [-17, -19.7], [-17.2, -9.3], 6, {
    windows: [tall(3.2), tall(7.2)],
    strings: [5.2],
    paint: () => rearButtresses.west.forEach((x) => buttress(x)),
  })
  wall(k, site, [-17.2, -9.3], [-15.2, -9.4], 5.6)
  wall(k, site, [-15.2, -9.4], [-15.2, -0.2], 5.6, {
    finish: 'eaves',
    windows: [2.2, 6.6].flatMap((x) => [plain(x, 1.2, 2.7), plain(x, 3.9, 5.1)]),
  })
  inCollege(k, site, () => {
    // Bay window with four tiers of lights, five sides of an octagon.
    const plan: Vec2[] = [
      [-12.9, -19.6],
      [-13, -20.3],
      [-14, -21.1],
      [-15.4, -21.2],
      [-16.3, -20.3],
      [-16.3, -19.6],
    ]
    prism(k, plan, -0.3, 1.2, brick)
    prism(k, plan, 1.2, 1.36, ashlar)
    prism(k, plan, 5.5, 6.5, brick)
    prism(k, plan, 5.32, 5.5, worn)
    prism(k, plan, 6.5, 6.66, ashlar, true)
    for (let i = 1; i < 4; i++) {
      const [a, b] = [plan[i], plan[i + 1]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
        mullioned(
          k,
          { x: w / 2, sill: 1.4, head: 5.3, lights: 2, wide: (w - 0.3) / 2, bars: [2.4, 3.4, 4.4], bare: true },
          ashlar
        )
      )
    }
    for (const i of [0, 4]) {
      const [a, b] = [plan[i], plan[i + 1]]
      sheet(k, [a[0], 1.36, a[1]], [b[0], 1.36, b[1]], [b[0], 5.32, b[1]], [a[0], 5.32, a[1]], ashlar)
    }
    for (const [u, v] of plan) k.cyl(u, 3.35, v + 0.05, 0.12, 0.12, 4, ashlar, 8)
    // The range has a hipped west end. The lower ridge behind it meets the tower.
    const l = -16.9,
      hip = -12.6
    pitched(k, 'u', -14.5, [4.9, 4.9], [5.75, 6.7], 8.8, hip, -0.9)
    tiles(k, [l, 5.75, -19.4], [l, 5.75, -9.5], [hip, 8.8, -14.5])
    tiles(k, [l, 5.75, -19.4], [hip, 5.75, -19.4], [hip, 8.8, -14.5])
    tiles(k, [l, 5.75, -9.5], [hip, 6.7, -9.6], [hip, 8.8, -14.5])
    pitched(k, 'u', -5.2, [4.4, 5.3], [6.7, 5.4], 9.4, -12, -2)
    tiles(k, [-15.5, 5.5, -9.6], [-15.5, 5.5, 0.1], [-12, 9.4, -5.2])
    tiles(k, [-15.5, 5.5, -9.6], [-12, 6.7, -9.6], [-12, 9.4, -5.2])
    tiles(k, [-15.5, 5.5, 0.1], [-12, 5.4, 0.1], [-12, 9.4, -5.2])
    // East end above the flat link.
    gableEnd(k, -0.9, -14.5, 4.9, [5.7, 6.7], 8.85)
    // Small leaded dome on a drum, just west of the tower.
    k.at(-8.6, 0, -11.4, 0, () => {
      k.cyl(0, 7.9, 0, 1.12, 1.12, 1.9, '#e2ded2', 12)
      for (let i = 0; i < 12; i++) {
        const a = ((i + 0.5) / 12) * 2 * Math.PI
        k.box(1.09 * Math.sin(a), 8.35, 1.09 * Math.cos(a), 0.4, 0.62, 0.06, 'glass:#39434c', 0, a)
      }
      k.cyl(0, 8.86, 0, 1.3, 1.3, 0.14, '#7d878c', 12)
      k.cyl(0, 9.1, 0, 0.95, 1.24, 0.36, '#8f9a9f', 12)
      k.cyl(0, 9.42, 0, 0.45, 0.95, 0.3, '#97a2a6', 12)
      k.cyl(0, 9.72, 0, 0.03, 0.45, 0.3, '#8f9a9f', 12)
      k.cyl(0, 10.1, 0, 0.012, 0.05, 0.6, '#8f9a9f', 6)
    })
  })
}
/** Brick triangle at the end of a ridge along U, facing east. */
function gableEnd(k: Kit, u: number, v: number, half: number, [low, high]: Vec2, top: number) {
  const p: Point[] = [
    [u, 3, v + half],
    [u, 3, v - half],
    [u, low, v - half],
    [u, top, v],
    [u, high, v + half],
  ]
  for (let i = 2; i < p.length; i++) k.tri(p[0], p[i - 1], p[i], brick)
  for (const [y, z] of [
    [low, v - half],
    [high, v + half],
  ])
    k.rod(u, y + 0.1, z, u, top + 0.1, v, 0.12, ashlar, 6)
}

function kitchens(k: Kit, site: Feature) {
  // The ground climbs by a metre towards Pound Hill.
  wall(k, site, [-1.3, -35.2], [-1.3, -19.2], 4.5, {
    finish: 'eaves',
    windows: [plain(3, 1.9, 3.3), plain(7, 1.7, 3.2, 3), plain(11.5, 1.6, 3.2, 3)],
  })
  wall(k, site, [15.4, -35], [-1.3, -35.2], 4.1, {
    windows: [plain(3.4, 2.3, 3.4), plain(7, 2.3, 3.4)],
    gables: [{ x: 13, half: 3.65, shoulder: 4.5, shelf: 0.3, apex: 7.5 }],
    paint: () => {
      for (const x of [11.8, 14.2])
        k.at(0, 0, 0.17, 0, () =>
          mullioned(k, { x, sill: 4.55, head: 5.45, lights: 2, wide: 0.42, tooth: false }, ashlar)
        )
    },
  })
  wall(k, site, [15.5, -10.7], [15.4, -35], 4.1, {
    windows: [3.5, 7.4, 17.5, 21].map((x) => plain(x, 1.9, 3.2)),
    holes: [doorHole({ x: 10.4, step: 0.45, half: 0.5, spring: 1.65 })],
    gables: [
      {
        x: 13.4,
        half: 2.95,
        shoulder: 4.15,
        shelf: 0.3,
        apex: 6.8,
        attic: light(13.4, 4.7, 5.5, 2, { wide: 0.42, bars: [] }),
      },
    ],
    paint: () => oakDoor(k, { x: 10.4, step: 0.45, half: 0.5, spring: 1.65 }),
  })
  inCollege(k, site, () => {
    pitched(k, 'v', 2.4, [3.95, 3.7], [4.4, 4.4], 7.2, -34.9, -19)
    pitched(k, 'u', -24.1, 2.95, 4.2, 6.6, 15.1, 2.4, 5.5)
    flat(k, -1.2, 15.4, -35, -10.7, 3.55)
    chimney(k, 13.6, -24.1, 1, 1, 5.5, 11.2)
    // Kitchen plant in white casing.
    k.box(9.4, 4.15, -30.2, 4.6, 1.2, 2.2, '#dfe1de')
    k.box(12.6, 3.95, -28.6, 1.1, 0.8, 1.1, '#cfd2cf')
    for (const u of [7.9, 9.4, 10.9]) k.cyl(u, 4.8, -30.2, 0.45, 0.45, 0.12, '#50565a', 12)
  })
}

function chapel(k: Kit, site: Feature) {
  const eave = 5.1,
    top = 8.6
  const lancet = (x: number) => light(x, 2.9, 4.45, 2, { wide: 0.42, bars: [], cusped: true, tooth: false })
  const slit = (x: number) => light(x, 2.9, 4.4, 1, { wide: 0.4, bars: [], cusped: true })
  const buttress = (x: number) => {
    k.box(x, 1.8, 0.2, 0.5, 4.2, 0.44, brick)
    k.box(x, 3.95, 0.19, 0.56, 0.16, 0.5, ashlar, 0.5)
  }
  wall(k, site, [20.5, -32.3], [20.1, -14.8], eave, {
    finish: 'eaves',
    windows: [3, 6.6, 10.2, 13.8].map(lancet),
    paint: () => rearButtresses.court.forEach((x) => buttress(x)),
  })
  wall(k, site, [27.7, -16.9], [27.8, -32.2], eave, {
    finish: 'eaves',
    windows: [2.6, 6.2, 9.8, 13.2].map(lancet),
    paint: () => rearButtresses.chapel.forEach((x) => buttress(x)),
  })
  // Lobby towards the hall range and a small vestry.
  wall(k, site, [20.1, -14.8], [20, -10.7], 3.4, { windows: [plain(2, 1.3, 2.5)] })
  wall(k, site, [25.6, -10.7], [25.8, -14.5], 3.4, {
    holes: [doorHole({ x: 1.9, step: 0.35 })],
    paint: () => oakDoor(k, { x: 1.9, step: 0.35 }),
  })
  wall(k, site, [25.8, -14.5], [28.9, -14.4], 3.4, { windows: [plain(1.6, 1.5, 2.5)] })
  wall(k, site, [28.9, -14.4], [28.9, -16.9], 3.4, { windows: [plain(1.25, 1.5, 2.5)] })
  wall(k, site, [28.9, -16.9], [27.7, -16.9], 3.4)
  // South gable above the lobby.
  wall(k, site, [20.1, -14.8], [27.7, -14.8], eave, {
    from: 3.2,
    gables: [{ x: 3.8, half: 3.8, shoulder: eave + 0.05, shelf: 0.25, apex: top + 0.35 }],
  })
  // The round end has narrow single lights high in the wall.
  const apse: Vec2[] = [
    [27.8, -32.2],
    [26.9, -34.8],
    [24.9, -36.1],
    [22.4, -35.9],
    [20.6, -33.6],
    [20.5, -32.3],
  ]
  apse.slice(1).forEach((b, i) => {
    const a = apse[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    wall(k, site, a, b, eave, { finish: 'eaves', windows: w > 2 ? [slit(w / 2)] : [] })
  })
  inCollege(k, site, () => {
    const mid = 24
    pitched(k, 'v', mid, [4.2, 4.1], 4.95, top, -31.9, -15)
    flat(k, 20.1, 25.7, -14.8, -10.7, 3.35)
    flat(k, 25.7, 28.9, -16.9, -14.4, 3.35)
    // A small brick gable parts the two roofs.
    const v = -31.9
    k.tri([mid + 3.9, eave, v], [mid - 3.9, eave, v], [mid, top + 0.15, v], brick)
    for (const s of both) k.rod(mid + s * 4.1, eave, v, mid, top + 0.22, v, 0.13, ashlar, 6)
    // Half cone over the apse, with overhanging tiles.
    const out = apse.map(([u, w]): Point => [mid + (u - mid) * 1.09, 4.95, -31.9 + (w + 31.9) * 1.09])
    for (let i = 1; i < out.length; i++) tiles(k, out[i - 1], out[i], [mid, 7.6, -32])
  })
}
