import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { reveal } from '../regional/batemanParts'
import {
  at,
  footway,
  front,
  halfRound,
  lead,
  planes,
  rect,
  roundRing,
  sash as joinery,
  shopfront,
  slate,
  tileOld,
  type Light,
} from '../regional/bridgeLaneParts'
import { fitzbillies } from '../regional/granbyBakery'
import { oxfam, talkingTs } from '../regional/granbyShops'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 34 to 37 Bridge Street, the last fronts of St John's College before the
// bridge: two low storeys at 37, a carriage arch, three storeys at 36 and the
// taller 34 and 35 beyond a narrow covered passage. All have small-paned
// sashes in brown brick with many red ones. Openings were measured on
// https://www.geograph.org.uk/photo/7807461 (16 July 2023, nos 35 to 37)
// https://www.geograph.org.uk/photo/6958084 (5 October 2020, all four fronts)
// Roofs follow the 2022 lidar surface. The top of 34 and 35 is outside both
// pictures, and the yard side has not been seen: both are estimates.
const brick = 'stock:#efdcc6',
  arch = 'stock:#dcc6ac',
  coping = 'stone:#a9a190',
  teal = 'enamel:#a8c6c4',
  navy = 'enamel:#3b4650',
  pale = 'enamel:#dfe2e2',
  gates = 'enamel:#2d2421',
  iron = 'enamel:#1f2120'
/** Joints between the fronts, in metres from the east end. */
const joint = { arch: 3.6, bakery: 7.15, passage: 13.8, tall: 15.5 }
const tops = { low: 7.55, eave: 7.25, bakery: 9.35, passage: 5.65, tall: 10.9 }
const gate = { x: 5.38, w: 2.65, spring: 2.02, deep: 0.55, through: 4.15 }
const door = { x: 14.55, w: 1.12, spring: 1.75 }

/** Double gates with a railed head, shut as in the photograph. */
function carriageGate(k: Kit, foot: number) {
  const { x, w, spring, deep } = gate,
    r = w / 2,
    z = -deep,
    h = spring - foot - 0.06
  for (const s of [-1, 1]) {
    const c = x + (s * r) / 2
    k.box(c, foot + 0.05 + h / 2, z - 0.03, r - 0.02, h, 0.05, gates)
    for (const u of [-1, 0, 1])
      k.box(c + (u * (r - 0.13)) / 2, foot + 0.05 + h / 2, z + 0.015, u ? 0.12 : 0.09, h, 0.05, gates)
    for (const t of [0.05, 0.35, 0.68, 0.95])
      k.box(c, foot + 0.05 + h * t, z + 0.012, r - 0.05, 0.11, 0.045, gates)
  }
  k.box(x + 0.07, foot + 1.02, z + 0.06, 0.05, 0.16, 0.05, 'metal:#b9b4a6')
  // Two enamelled notices, one pink and one red. Their wording is left out.
  k.box(x - 0.42, spring - 0.27, z + 0.05, 0.34, 0.24, 0.012, '#d58294')
  k.box(x + 0.4, spring - 0.3, z + 0.05, 0.32, 0.22, 0.012, '#c0342c')
  k.box(x, spring, z, w, 0.07, 0.08, gates)
  const n = 19
  for (let i = 1; i < n; i++) {
    const u = -r + (w * i) / n,
      high = Math.sqrt(r * r - u * u)
    k.box(x + u, spring + high / 2, z, i === 9 || i === 10 ? 0.045 : 0.02, high, 0.025, iron)
  }
}

export default {
  id: 'w158913937',
  name: '34–37 Bridge Street',
  aliases: ['Fitzbillies Bridge Street', 'Talking T’s', 'Oxfam Bridge Street'],
  view: [-43.6, -629.3, -49.2, -621.1, 4.4],
  wall: brick,
  roof: slate,
  eaves: 7.2,
  mass(k, site) {
    const p = site.points
    if (p.length !== 11) return false
    const alone = k.scope === 'building',
      base = alone ? -0.12 : -0.75,
      F = axes(p[6], p[7]),
      q = p.map(F.local)
    const foot = (s: number) => (alone ? 0 : terrainHeight(...F.map([s, -0.15])) - foundationLevel(site) + 0.02)
    along(k, p[6], p[7], (L) => {
      /** Paint one wall between two points of the plan, given left to right from outside. */
      const wall = (
        [s, d]: Vec2,
        [t, e]: Vec2,
        top: number | Vec2[],
        { low = base, lights = [] as Light[], tint = brick } = {}
      ) =>
        along(k, [s, -d], [t, -e], (w) => {
          if (typeof top === 'number') front(k, w, low, top, tint, lights, arch)
          else plate(k, [[0, low], [w, low], ...top.map(([x, y]): Vec2 => [x * w, y])], [], tint)
        })
      const flat = (ring: Vec2[], y: number, tint = lead) => {
        const top = ring.map(([s, d]) => at(s, y, d))
        for (let i = 2; i < top.length; i++) k.tri(top[0], top[i - 1], top[i], tint)
      }
      const sash = (x: number, sill: number, h: number, w = 1.1): Light => ({
        x,
        sill,
        w,
        h,
        ledge: 'stone:#8f897c',
      })
      footway(k, L, 5)

      // 37 and the bay over the carriage arch.
      const low37 = foot(1.8),
        archFoot = foot(gate.x)
      front(
        k,
        joint.arch - 0.08,
        base,
        tops.low,
        brick,
        [0.95, 2.35].map((x) => sash(x, 4.2, 1.66, 0.95)),
        arch,
        [rect(0.2, base + 0.1, 3.34, 3)]
      )
      k.at(0.12, 0, 0.03, 0, () =>
        shopfront(
          k,
          0,
          3.3,
          base,
          teal,
          [
            { l: 0.198, r: 1.237, bays: 1, sill: 0.798 },
            { l: 1.291, r: 2.008, bays: 1, door: true },
            { l: 2.078, r: 3.118, bays: 1, sill: 0.798 },
          ],
          { foot: low37, head: 2.622, low: 2.891, high: 3.325, clear: true }
        )
      )
      talkingTs(k, low37, teal)
      k.at(0, 0, -0.03, 0, () => {
        const ring = roundRing(gate.x, base, gate.w, gate.spring),
          over = sash(5.35, 4.45, 1.76, 1.15),
          l = joint.arch - 0.08,
          r = joint.bakery
        const cut = rect(over.x - over.w / 2, over.sill, over.x + over.w / 2, over.sill + over.h)
        plate(k, rect(l, base, r, tops.eave), [ring, cut], brick)
        reveal(k, cut, 0.12, brick)
        joinery(k, over, arch)
        reveal(k, ring, gate.deep + 0.1, brick)
        halfRound(k, gate.x, gate.spring, gate.w / 2, 0.36, arch)
        carriageGate(k, archFoot)
        k.box((l + r) / 2, tops.eave - 0.1, 0.05, r - l, 0.14, 0.12, brick)
        k.box((l + r) / 2, tops.eave + 0.02, 0.11, r - l, 0.1, 0.24, iron)
      })
      // The brick edge where the low front stands a little forward.
      wall([joint.arch - 0.08, 0], [joint.arch - 0.08, 0.3], tops.low)
      k.box(1.76, tops.low + 0.05, -0.12, 3.6, 0.1, 0.36, coping)
      // Way through to the yard behind the gates.
      const { through } = gate,
        [gl, gr] = [gate.x - gate.w / 2 - 0.12, gate.x + gate.w / 2 + 0.12]
      wall([gl, 0.55], [gl, through], 3.5)
      wall([gr, through], [gr, 0.55], 3.5)
      flatCeiling(k, gl, gr, 0.6, through, 3.5)
      k.at(0, 0, -through, 0, () => plate(k, rect(gl, base, 5.19, 3.5), [], brick))

      // 36: three bays over the shop.
      k.at(joint.bakery, 0, 0, 0, () => {
        const w = joint.passage - joint.bakery
        front(
          k,
          w,
          base,
          tops.bakery,
          brick,
          [8.8, 10.75, 12.6].flatMap((s) => [
            sash(s - joint.bakery, 4.2, 1.72),
            sash(s - joint.bakery, 6.8, 1.46),
          ]),
          arch,
          [rect(0.15, base + 0.1, w - 0.22, 3.4)]
        )
        k.at(0.06, 0, 0.03, 0, () =>
          shopfront(
            k,
            0,
            w - 0.18,
            base,
            navy,
            [
              { l: 0.36, r: 1.2, bays: 1, door: true },
              { l: 1.5, r: 2.9, bays: 1, sill: 0.42 },
              { l: 2.98, r: 3.74, bays: 1, door: true },
              { l: 3.82, r: 5.24, bays: 1, sill: 0.42 },
              { l: 5.56, r: 6.16, bays: 1, sill: 0.42 },
            ],
            { foot: foot(10.5), head: 2.98, low: 3.12, high: 3.68, cornice: 0.36, bar: 2.52, clear: true }
          )
        )
        fitzbillies(k, foot(10.5), navy)
        // Pilasters on both sides of each window, as far as the fascia.
        for (const x of [0.22, 1.42, 5.46, 6.4]) k.box(x, 1.5, 0.09, 0.22, 3.25, 0.1, navy)
        k.box(w / 2 - 0.03, 3.85, 0.22, w + 0.02, 0.05, 0.44, 'metal:#7d8488')
        // Lettered so on 16 July 2023. The name also stands there on 5 October 2020.
        const gold = '#d9b45c'
        for (const x of [0.75, w - 0.72])
          k.sign(x, 3.4, 0.166, 0.5, 0.3, '36', 'transparent', gold, 0, {
            border: false,
            weight: 700,
            height: 0.86,
            pixelsPerMetre: 260,
          })
        k.sign(3.259, 3.41, 0.166, 1.353, 0.37, 'Fitzbillies', 'transparent', gold, 0, {
          border: false,
          font: 'Georgia, serif',
          weight: 700,
          height: 0.86,
          pixelsPerMetre: 260,
        })
      })

      // Narrow way between 36 and 35, with a wall above its arch and open sky behind.
      k.at(0, 0, -0.1, 0, () => {
        const ring = roundRing(door.x, base, door.w, door.spring),
          f = foot(door.x)
        plate(k, rect(joint.passage, base, joint.tall, tops.passage), [ring], brick)
        reveal(k, ring, 0.62, brick)
        halfRound(k, door.x, door.spring, door.w / 2, 0.24, arch)
        plate(k, roundRing(door.x, base, door.w + 0.1, door.spring), [], '#181a1a', -0.6)
        k.box(door.x, (f + 1.7) / 2, -0.52, door.w, 1.7 - f, 0.06, 'enamel:#232a2f')
        for (const s of [-1, 0, 1])
          k.box(door.x + s * 0.45, (f + 1.7) / 2, -0.48, 0.1, 1.7 - f, 0.03, 'enamel:#2a3238')
        for (const y of [f + 0.1, f + 0.9, 1.64]) k.box(door.x, y, -0.48, door.w, 0.1, 0.03, 'enamel:#2a3238')
        k.box(
          (joint.passage + joint.tall) / 2,
          tops.passage + 0.04,
          -0.14,
          joint.tall - joint.passage,
          0.08,
          0.34,
          coping
        )
        // The back of that wall.
        k.at((joint.passage + joint.tall) / 2, 0, -0.28, Math.PI, () =>
          plate(k, rect(-0.85, 2.9, 0.85, tops.passage), [], brick)
        )
      })

      // 34 and 35: four bays, three storeys and a high parapet.
      k.at(joint.tall, 0, 0, 0, () => {
        const w = L - joint.tall
        front(
          k,
          w,
          base,
          tops.tall,
          brick,
          [17, 19.25, 21.35, 23.6].flatMap((s) => [
            sash(s - joint.tall, 4.42, 1.78, 1.06),
            sash(s - joint.tall, 7.1, 1.7, 1.06),
          ]),
          arch,
          [rect(0.36, base + 0.1, 8.56, 3.4)]
        )
        k.at(0.26, 0, 0.03, 0, () =>
          shopfront(
            k,
            0,
            8.4,
            base,
            pale,
            [
              { l: 0.3, r: 2.5, bays: 1, sill: 0.42 },
              { l: 2.68, r: 3.56, bays: 1, door: true },
              { l: 4.254, r: 5.175, bays: 1, door: true },
              { l: 5.337, r: 8.101, bays: 1, sill: 0.451 },
            ],
            { foot: foot(20), head: 2.95, low: 3.1, high: 3.78, cornice: 0.2, bar: 2.42, clear: true }
          )
        )
        oxfam(k, foot(20))
        // So lettered on both dates.
        k.sign(1.75, 3.44, 0.166, 1.5, 0.36, 'OXFAM', 'transparent', '#6aa52e', 0, {
          border: false,
          weight: 700,
          height: 0.84,
          pixelsPerMetre: 240,
        })
        k.box(w / 2, tops.tall + 0.05, -0.12, w + 0.04, 0.1, 0.36, coping)
      })

      // Flanks and backs, anticlockwise from the bridge.
      const ridge = 11.75,
        eave = 8.5,
        end = q[8][1]
      wall(
        [L, 0],
        [L, end],
        [
          [1, eave],
          [0.5, ridge],
          [0.06, tops.tall],
          [0, tops.tall],
        ]
      )
      wall(q[8], q[9], eave, { lights: [sash(2.1, 4.4, 1.6), sash(2.1, 1, 1.7)] })
      wall(q[9], q[10], eave, {
        lights: [3, 7.5, 12, 16.5].flatMap((x) => [sash(x, 4.3, 1.5, 0.95), sash(x, 1, 1.6, 0.95)]),
      })
      /** Depth of the rear wall at a point along the street. */
      const rear = (s: number) => q[0][1] + ((s - q[0][0]) * (q[10][1] - q[0][1])) / (q[10][0] - q[0][0])
      const line = (s: number): Vec2 => [s, rear(s)]
      wall(q[10], line(joint.tall), [
        [1, eave],
        [0.5, ridge],
        [0, eave],
      ])
      wall(line(joint.tall), line(joint.passage), 3.1)
      wall(line(joint.passage), q[0], [
        [1, 6.5],
        [0.5, 8.65],
        [0, 6.5],
      ])
      wall(q[0], q[1], 6.5, {
        lights: [2.4, 6.4, 10.6, 14.8].flatMap((x) => [sash(x, 3.9, 1.4, 0.95), sash(x, 0.9, 1.5, 0.95)]),
      })
      wall(q[1], q[2], tops.bakery, { lights: [sash(3.2, 4.2, 1.6), sash(3.2, 6.8, 1.4)] })
      wall(q[2], q[3], 7.3)
      wall(q[2], [joint.bakery, q[2][1]], tops.bakery, { low: 7 })
      wall([joint.bakery, q[2][1]], [joint.bakery, 0], tops.bakery, { low: 6.9 })
      wall(q[3], q[4], 5.9, { lights: [2.2, 5.3, 8.4].map((x) => sash(x, 1, 1.6, 0.95)) })
      wall(q[4], q[5], [
        [1, 7.1],
        [0.6, 8.5],
        [0, 5.9],
      ])
      wall(q[5], q[6], 7.1)
      wall([0, 0.3], [0, 0], tops.low, { low: 7 })
      // Between 36 and 35, above the low roof over the passage.
      wall([joint.passage, 0], [joint.passage, 11], tops.bakery, { low: 2.9 })
      wall([joint.passage, 11], line(joint.passage), 6.5, { low: 2.9 })
      wall(line(joint.tall), [joint.tall, end], eave, { low: 2.9 })
      along(k, [joint.tall, -end], [joint.tall, 0], (w) => {
        const o = { ...sash(w - 1.35, 5.95, 1.25, 0.62), lights: 2 as const },
          cut = rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h)
        plate(
          k,
          [
            [0, 2.9],
            [w, 2.9],
            [w, tops.tall],
            [w * 0.94, tops.tall],
            [w * 0.5, ridge],
            [0, eave],
          ],
          [cut],
          brick
        )
        reveal(k, cut, 0.12, brick)
        joinery(k, o, arch)
        downpipe(k, w - 0.42, 3.1, 10.2)
      })
      flat([[joint.passage, 0.3], [joint.tall, 0.3], line(joint.tall), line(joint.passage)], 3.1)
      // The back of 36 over its lower range.
      wall([joint.passage, 11], [q[1][0], 11], tops.bakery, { low: 6.3 })

      // Roofs. 36 has a flat behind its parapet, the others tiles or slates.
      const g = 9.12
      flat(
        [
          [joint.bakery, 0.2],
          [joint.passage, 0.2],
          [joint.passage, 11],
          [q[1][0], 11],
          q[1],
          q[2],
          [joint.bakery, q[2][1]],
        ],
        g
      )
      const crest = (a: Vec2, b: Vec2, y: number) =>
        along(k, [a[0], -a[1]], [b[0], -b[1]], (w) =>
          k.box(w / 2, y + 0.02, -0.14, w + 0.06, 0.26, 0.34, coping)
        )
      crest([joint.bakery, 0], [joint.passage, 0], tops.bakery - 0.06)
      crest([joint.passage, 0], [joint.passage, 11], tops.bakery - 0.06)
      crest([joint.passage, 11], [q[1][0], 11], tops.bakery - 0.06)
      crest(q[1], q[2], tops.bakery - 0.06)
      crest([joint.bakery, q[2][1]], [joint.bakery, 0], tops.bakery - 0.06)
      stack(k, joint.passage - 0.55, -2.6, 0.9, 1.3, g - 0.1, 10.6, brick, 3)

      const o = 0.16,
        tile: Point[][] = [],
        slates: Point[][] = []
      // 37 with its hipped corner, the arch bay, and the wing behind them.
      tile.push(
        [at(0, 7.1, 0.2), at(joint.arch, 7.1, 0.2), at(joint.arch, 8.5, 3.1), at(2, 8.5, 3.1)],
        [
          at(joint.arch, tops.eave, -0.12),
          at(joint.bakery, tops.eave, -0.12),
          at(joint.bakery, 8.5, 3.1),
          at(joint.arch, 8.5, 3.1),
        ],
        [at(-o, 7, 14.85), at(-o, 7, 0.2), at(2, 8.5, 3.1), at(2, 8.5, 14.85)],
        [at(2, 8.5, 3.1), at(q[2][0], 8.5, 3.1), at(q[2][0], 7.2, 4.3), at(2, 7.2, 4.3)],
        [at(5.3, 5.78, 3.1), at(5.3, 5.78, 14.85), at(2, 8.5, 14.85), at(2, 8.5, 3.1)]
      )
      wall([5.17, 4.16], [3.4, 4.16], 7.32, { low: 5.7 })
      const m = (joint.tall + 20.4) / 2,
        n = (joint.passage + q[0][0]) / 2,
        far = (s: number) => rear(s) + 0.14
      slates.push(
        [at(joint.tall, 10.45, 0.2), at(L, 10.45, 0.2), at(L, ridge, 3.95), at(joint.tall, ridge, 3.95)],
        [
          at(L, eave - 0.05, end + o),
          at(joint.tall, eave - 0.05, end + o),
          at(joint.tall, ridge, 3.95),
          at(L, ridge, 3.95),
        ],
        [
          at(joint.tall - 0.1, eave - 0.05, far(joint.tall)),
          at(joint.tall - 0.1, eave - 0.05, end + o),
          at(m, ridge, 3.95),
          at(m, ridge, far(m)),
        ],
        [
          at(q[9][0] + o, eave - 0.05, end + o),
          at(q[10][0] + o, eave - 0.05, far(q[10][0])),
          at(m, ridge, far(m)),
          at(m, ridge, 3.95),
        ],
        [
          at(joint.passage + 0.1, 6.45, 11),
          at(joint.passage + 0.1, 6.45, far(joint.passage)),
          at(n, 8.65, far(n)),
          at(n, 8.65, 11),
        ],
        [at(q[0][0] - o, 6.42, far(q[0][0])), at(q[0][0] - o, 6.42, 11), at(n, 8.65, 11), at(n, 8.65, far(n))]
      )
      planes(k, tile, tileOld)
      planes(k, slates, slate)
      k.box(4.55, 8.52, -3.1, 5.2, 0.1, 0.2, 'slate:#b98a6e')
      k.box(2, 8.52, -9, 0.2, 0.1, 11.7, 'slate:#b98a6e')
      k.box((joint.tall + L) / 2, ridge + 0.02, -3.95, L - joint.tall, 0.1, 0.2, slate)
      k.box(m, ridge + 0.02, -(4 + far(m)) / 2, 0.2, 0.1, far(m) - 4, slate)
      k.box(n, 8.67, -(11 + far(n)) / 2, 0.2, 0.1, far(n) - 11, slate)
      stack(k, m, -14, 0.8, 1.5, 10.6, 13, brick, 4)
    })
    return true
  },
} satisfies BuildingDetail

function flatCeiling(k: Kit, l: number, r: number, near: number, far: number, y: number) {
  const [a, b, c, d] = [at(l, y, near), at(r, y, near), at(r, y, far), at(l, y, far)]
  k.tri(a, c, b, 'plaster:#cfc8ba')
  k.tri(a, d, c, 'plaster:#cfc8ba')
}
