import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, side } from '../regional/fitzroyParts'
import { apron, cover, light, otherWalls, reveal, Roof, wall, type Hole } from '../regional/fitzroySouthParts'
import type { BuildingDetail } from './types'

// 1 City Road, a small office of pale brick with a slate roof. Three wide
// round-headed windows with white frames stand over an arched door and two more.
// https://www.geograph.org.uk/photo/921355 (14 August 2008, right edge)
// That view shows the plain north gable and the whole front from far off. The
// bay widths are scaled from it. Glazing bars, door panels and everything behind
// are estimates. Heights follow the 2019 survey. The map names a tenant, whom no
// photograph confirms, so the board between the storeys stays blank.
const brick = 'gault:#cdc09c',
  slate = 'slate:#8b8c90',
  white = 'enamel:#f0ede4',
  dark = 'enamel:#33424c'

/** Round-headed opening with its frame and glazing bars. */
function arched(x: number, w: number, b: number, spring: number, door = false): Hole {
  const n = 10,
    half = w / 2,
    t = spring + half
  const ring: Vec2[] = [[x - half, b], [x + half, b]]
  for (let i = 0; i <= n; i++) ring.push([x + half * Math.cos((Math.PI * i) / n), spring + half * Math.sin((Math.PI * i) / n)])
  return {
    l: x - half,
    r: x + half,
    b,
    t,
    ring,
    paint(k: Kit, h: Hole) {
      reveal(k, { ...h, t: spring }, 0.12, brick, 'stone:#d5cbb5')
      k.box(x, (b + t) / 2, -0.13, w + 0.1, t - b + 0.1, 0.03, 'glass:#5d6d78')
      const arc = (rad: number, thick: number, z: number, deep: number, tint: string) => {
        for (let i = 0; i < n; i++) {
          const a = (Math.PI * (i + 0.5)) / n
          k.box(x + rad * Math.cos(a), spring + rad * Math.sin(a), z, thick, (Math.PI * rad) / n + 0.02, deep, tint, 0, 0, a)
        }
      }
      arc(half - 0.04, 0.09, -0.08, 0.09, white)
      if (door) {
        k.box(x, (b + spring) / 2, -0.09, w - 0.1, spring - b, 0.06, dark)
        for (const y of [0.55, 1.45]) k.box(x, b + y, -0.05, w - 0.4, 0.68, 0.03, 'enamel:#3d4f5b')
        k.box(x, spring, -0.05, w, 0.09, 0.1, white)
        k.box(x + w / 2 - 0.2, b + 1, -0.02, 0.05, 0.12, 0.05, 'metal:#c9b27a')
      } else panes(k, x, (b + spring) / 2, -0.105, w - 0.03, spring - b - 0.01, 2, 2, white, { stile: 0.08, bar: 0.035, meet: [1], glass: 'glass:#5d6d78' })
      k.box(x, spring + half * 0.45, -0.09, 0.035, half * 0.9, 0.04, white)
    },
  }
}

const model: BuildingDetail = {
  id: 'w172019942',
  name: '1 City Road',
  tenantUnverified: true,
  view: [949.5, -268, 956.4, -262.6, 4],
  wall: brick,
  roof: slate,
  eaves: 6.3,
  roofRise: 2.45,
  mass(k, site) {
    if (site.points.length !== 4) return false
    // Tarmac in the gap towards the former bank.
    apron(k, 'asphalt:#a5a29c', [[956.7, -264.1], [964.7, -255.7], [969.8, -261.6], [965.9, -265.3], [958.2, -272.5], [957.2, -272.3]])
    plot(k, site, 2, (p) => {
      const { w, ring: r, base, grade } = p
      const roof = new Roof(
        [
          { a: r[0], b: r[1], h: 6.3, slope: 0.74, out: 0.25 },
          { a: r[1], b: r[2], out: 0.1 },
          { a: r[2], b: r[3], h: 5.35, slope: 0.56, out: 0.25 },
          { a: r[3], b: r[0], out: 0.1 },
        ],
        slate
      )
      const top = cover([roof])
      roof.paint(k, white, white, 0.12)
      const y = grade(w / 2),
        bays = [2.2, 4.75, 7.3]
      wall(k, r[0], r[1], base, top, brick, [
        ...bays.map((x) => arched(x, 1.35, 3.75, 4.72)),
        arched(bays[0], 1.1, y + 0.02, 2.35, true),
        ...bays.slice(1).map((x) => arched(x, 1.35, y + 1.1, 2.25)),
      ])
      side(k, r[0], r[1], (q) => {
        k.box(q / 2, (base + y + 0.3) / 2, 0.02, q, y + 0.3 - base, 0.06, 'portland:#c4b99f')
        // The dark sign board between the storeys, left blank.
        k.box((bays[1] + bays[2]) / 2 - 0.3, 3.3, 0.04, 2.5, 0.42, 0.06, 'matte:#3a3f4a')
        for (const x of [0.12, q - 0.12]) pipe(k, x, base, 6.05, 0.1)
      })
      otherWalls(k, p, [0], top, brick, undefined, {
        2: [
          ...[1.6, 4.4].map((x) => ({ l: x - 0.5, r: x + 0.5, b: 3.4, t: 4.7, paint: light({ rows: 2, paint: white, jamb: brick }) })),
          { l: 1.1, r: 2.1, b: y + 0.9, t: y + 2.2, paint: light({ rows: 2, paint: white, jamb: brick }) },
          { l: 3.9, r: 4.85, b: base + 0.35, t: base + 2.4, paint: light({ paint: white, jamb: brick, glass: dark }) },
        ],
      })
    })
    return true
  },
}
export default model
