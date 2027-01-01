import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { footway, front, gaultArch, planes, sides, slate, type Light } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { mitre, passage, wayWall, yardWall } from '../regional/mitrePlan'
import { basket, dark, gilt, lantern, pilaster, rect, windowBox } from '../regional/mitreParts'
import { mitreLettering, mitreSign, sillGuard } from '../regional/blackmoorSigns'
import { mitreRoom, mitreDoor } from '../regional/blackmoorPubs'
import { downpipe, paveWay } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// The Mitre, 17 and 18 Bridge Street. Grade II: a narrow house of four storeys
// in dark gault brick beside a lower one, joined by a black Victorian pub front.
// The dark opening with two lamps at its left end leads to Blackmoor Head Yard.
// https://www.geograph.org.uk/photo/7513190 (3 April 2023)
// https://www.geograph.org.uk/photo/8247188 (4 February 2026)
// Parapets, stacks and the pitched rear range follow the 2022 lidar surface.
// Rear openings and the bend of the covered way are estimates.
const brick = 'stock:#c1b69f',
  tall = 6.75,
  parapet = 15.15,
  lowTop = 7.35,
  shop = 3.5,
  deep = passage.deep,
  roofTile = 'slate:#9c8069'

const model: BuildingDetail = {
  id: 'w191541100',
  name: 'The Mitre',
  aliases: ['Mitre Tavern'],
  view: [34.6, -531, 43.6, -536.8, 6.5],
  wall: brick,
  roof: slate,
  eaves: parapet,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      F = mitre(),
      w = F.w,
      level = foundationLevel(site),
      ground = (s: number, d: number) => (inStreet ? walkHeight(...F.map([s, d])) - level : 0)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const wall = (a: Vec2, b: Vec2, paint: (v: number) => void) => along(k, F.map(a), F.map(b), paint)
    const { l, r, clear } = passage

    wall([0, 0], [w, 0], () => {
      footway(k, w, 1.6)
      const foot = ground(6.5, -0.4),
        bays = [1.45, 3.45, 5.4]
      const lights = bays.flatMap((x): Light[] => [
        { x, sill: 3.92, w: 1.02, h: 1.9 },
        { x, sill: 6.95, w: 1.02, h: 1.85 },
        { x, sill: 10.35, w: 1, h: 1.6 },
      ])
      front(k, tall, shop, parapet, brick, lights, gaultArch)
      for (const { x, sill, w: span } of lights) sillGuard(k, x, sill, span + 0.18)
      k.box(tall / 2, 9.72, 0.03, tall, 0.1, 0.09, brick)
      k.box(tall / 2, parapet + 0.04, -0.1, tall + 0.06, 0.1, 0.42, 'stone:#a99e88')
      bays.forEach((x, i) => windowBox(k, x, 3.92, 1.05, '#26282a', i))
      for (const x of [0.5, 2.45, 4.45, 6.35]) {
        basket(k, x, 4.65, 0.45)
        lampArm(k, x, 5.75)
      }
      // The lower house has one wide sash over the bar.
      k.at(tall, 0, 0, 0, () => {
        front(
          k,
          w - tall,
          shop,
          lowTop,
          brick,
          [{ x: 2.2, sill: 4.15, w: 1.35, h: 1.75, frame: '#e9e7df' }],
          gaultArch
        )
        k.box((w - tall) / 2, lowTop + 0.04, -0.1, w - tall + 0.02, 0.1, 0.4, 'stone:#a99e88')
        k.box((w - tall) / 2, lowTop - 0.45, 0.02, w - tall, 0.08, 0.08, brick)
        sillGuard(k, 2.2, 4.15, 1.55)
        basket(k, 0.75, 4.7, 0.45)
        basket(k, 4.1, 4.5, 0.45)
      })
      mitreSign(k)

      // Black pub front from end to end, open at its left for the yard.
      const [sill, head] = [foot + 0.72, 2.78]
      const door = { l: 9.55, r: 10.65 }
      plate(
        k,
        rect(0, base, w, shop),
        [rect(l, base + 0.001, r, clear), rect(4, sill, 8.85, head), rect(door.l, foot + 0.02, door.r, head)],
        dark
      )
      mitreRoom(k, foot, sill, head)
      for (let i = 0; i <= 3; i++)
        k.box(4 + (4.85 * i) / 3, (sill + head) / 2, -0.08, 0.13, head - sill, 0.14, dark)
      for (const y of [sill + 0.05, head - 0.05]) k.box(6.42, y, -0.08, 4.85, 0.11, 0.14, dark)
      k.box(6.42, sill - 0.04, 0.05, 5, 0.09, 0.24, dark)
      for (let i = 0; i < 4; i++) k.box(4.62 + i * 1.21, foot + 0.36, 0.015, 1, 0.46, 0.04, 'enamel:#242626')
      const dx = (door.l + door.r) / 2
      mitreDoor(k, dx, foot, head)
      k.box(dx, foot + 0.05, -0.15, 1.1, 0.12, 0.55, 'stone:#a69c89')
      for (const x of [0.18, 3.66, 9.2, 11.2]) pilaster(k, x, foot, 2.72, x < 1 ? 0.3 : 0.36, dark, 0.55)
      k.box(w / 2, 3.08, 0.08, w, 0.42, 0.2, 'enamel:#141616')
      k.box(w / 2, shop - 0.08, 0.2, w + 0.06, 0.12, 0.46, dark)
      k.box(w / 2, shop - 0.17, 0.14, w, 0.08, 0.32, dark)
      k.box(w / 2, 2.84, 0.11, w, 0.06, 0.26, dark)
      k.sign(6.45, 3.08, 0.187, 2.7, 0.34, 'THE MITRE', 'transparent', gilt, 0, {
        border: false,
        weight: 600,
        height: 0.8,
        tracking: 0.08,
        font: 'Georgia, serif',
        pixelsPerMetre: 300,
      })
      mitreLettering(k)
      lantern(k, 0.85, 2.18, 0.12, 0.9)
      lantern(k, 2.85, 2.18, 0.12, 0.9)
      downpipe(k, tall + 0.12, shop + 0.1, lowTop - 0.5, '#232627', 0.08)
    })

    // Covered way: black boards at the front, whitewashed brick inside.
    const lining = 'paintedStock:#c9c4b6'
    const inner = (a: Vec2, b: Vec2) =>
      wall(a, b, (v) => {
        plate(k, rect(0, base, v, clear + 0.02), [], lining)
        k.box(v / 2, base / 2 + 0.55, 0.01, v, 1.1 - base, 0.03, dark)
      })
    inner([l, 0], [l, deep])
    wayWall.slice(1).forEach((b, i) => inner(b, wayWall[i]))
    const roof = [[l, 0], [r, 0], wayWall[1], wayWall[2], [l, deep]] as Vec2[]
    planes(k, [roof.map(([s, d]) => pt(s, clear, d))], 'matte:#8d877b')
    for (const d of [1.6, 3.4, 5.2, 6.8]) {
      const right = d < 5.2 ? r : r - (d - 5.2) * 0.66
      const [x, , z] = pt((l + right) / 2, 0, d)
      k.at(x, 0, z, Math.atan2(F.map([0, 0])[1] - F.map([1, 0])[1], F.map([1, 0])[0] - F.map([0, 0])[0]), () =>
        k.box(0, clear - 0.08, 0, right - l, 0.16, 0.16, 'matte:#3a352e')
      )
    }
    if (inStreet) {
      wall([0, 0], [w, 0], () => paveWay(k, l, r, 5.6, 'setts:#b3aea5', 1.6))
      const yard = (ring: Vec2[]) =>
        terrain(k, () =>
          k.convexGround(
            ring.map((q) => F.map(q)),
            -0.034,
            'asphalt:#8b8c8c'
          )
        )
      yard(
        [
          [r, 5.2],
          [l, 5.2],
          [0, deep + 0.4],
          [0, 16],
          [1.5, 15.6],
          [1.7, deep],
        ].reverse() as Vec2[]
      )
    }

    // Side and rear walls of the tall house.
    const top = 15.5
    const side = (v: number, turned: boolean): Vec2[] => {
      const at = (d: number, h: number): Vec2 => [turned ? v - d : d, h]
      const line = [
        at(0, parapet),
        at(0.35, parapet),
        at(0.35, 14.9),
        at(3.4, top),
        at(5.8, 14.2),
        at(deep, 12),
      ]
      return turned ? line : line.slice().reverse()
    }
    wall([0, deep], [0, 0], (v) => plate(k, [[0, base], [v, base], ...side(v, true)], [], brick))
    wall([tall, 0], [tall, deep], (v) =>
      plate(k, [[0, lowTop - 1], [v, lowTop - 1], ...side(v, false)], [], brick)
    )
    wall([tall, deep], [0, deep], (v) => {
      const open: Vec2[] = rect(v - 1.7, base + 0.001, v - l, clear)
      front(
        k,
        v,
        base,
        12,
        brick,
        [
          { x: 1.7, sill: 8.4, w: 1, h: 1.6 },
          { x: 4.9, sill: 8.4, w: 1, h: 1.6 },
          { x: 5.9, sill: 4.6, w: 0.9, h: 1.5 },
        ],
        gaultArch,
        [open]
      )
      k.box(v - (1.7 + l) / 2, clear + 0.14, 0.02, 1.7 - l + 0.4, 0.26, 0.08, 'matte:#3a352e')
    })
    planes(
      k,
      [
        [pt(0, 14.9, 0.35), pt(tall, 14.9, 0.35), pt(tall, top, 3.4), pt(0, top, 3.4)],
        [pt(tall, 14.2, 5.8), pt(0, 14.2, 5.8), pt(0, top, 3.4), pt(tall, top, 3.4)],
        [
          pt(tall + 0.02, 11.95, deep + 0.05),
          pt(-0.02, 11.95, deep + 0.05),
          pt(0, 14.2, 5.8),
          pt(tall, 14.2, 5.8),
        ],
      ],
      slate
    )
    wall([tall, 0.35], [0, 0.35], (v) => plate(k, rect(0, 14.85, v, parapet), [], brick))
    k.at(...([p[4][0], 0, p[4][1]] as Point), Math.atan2(p[4][1] - p[0][1], p[0][0] - p[4][0]), () => {
      stack(k, 0.5, -3.9, 0.95, 2.7, 7, 16.8, brick, 5)
      // Projecting chimney breast and capped head above the lower range.
      // The June 2025 view shows the stepped shoulders and rainwater pipe.
      const flue = 'stock:#978d7e'
      stack(k, tall - 0.051, -3.023, 1.022, 2.146, 6.946, 17.51, flue, 0)
      stack(k, tall - 0.143, -5.342, 0.842, 1.467, 13.262, 16.97, flue, 0)
      k.box(tall + 0.142, 11.47, -2.961, 0.611, 8.99, 3.316, flue)
      for (const s of [-1, 1])
        for (let i = 0; i < 3; i++) {
          k.box(
            tall + 0.146,
            16.049 + 0.166 * i,
            -3.023 + s * (1.422 - 0.076 * i),
            0.621,
            0.185,
            0.469 - 0.077 * i,
            flue
          )
        }
      downpipe(k, tall + 0.118, 6.95, 14.618, '#515453', -0.677)
      k.box(tall + 0.133, 14.655, -0.678, 0.313, 0.262, 0.302, '#505456')
      stack(k, tall - 1.6, -(deep + 1), 0.7, 1.1, 7, 11.4, brick, 2)
    })

    // Flat roof of the lower house behind its parapet.
    planes(
      k,
      [[pt(tall, 6.95, 0.3), pt(w, 6.95, 0.3), pt(w, 6.95, deep), pt(tall, 6.95, deep)]],
      'matte:#85888a'
    )
    wall([w, 0.3], [tall, 0.3], (v) => plate(k, rect(0, 6.9, v, lowTop), [], brick))
    wall([w, 0], [w, deep], (v) => plate(k, rect(0, base, v, lowTop), [], brick))

    // Long rear range, with its ridge down the yard.
    const back = 23.32,
      crest = 4.7,
      high = 7.95,
      [left, right] = [6.55, 4.75]
    const eave = (s: number) =>
      s < crest
        ? left + ((high - left) * (s - 1.5)) / (crest - 1.5)
        : high - ((high - right) * (s - crest)) / (w - crest)
    const yardLights: Light[] = [2, 5, 7.2].map((x) => ({ x, sill: 1.1, w: 0.95, h: 1.4, ledge: '#a59b88' }))
    ;[...yardWall].reverse().forEach((a, i, list) => {
      const b = list[i + 1]
      if (!b) return
      wall(a, b, (v) => {
        const lights =
          v > 4 ? [...yardLights, ...yardLights.slice(0, 2).map((o) => ({ ...o, sill: 4.1, h: 1.3 }))] : []
        const [h0, h1] = [eave(a[0]), eave(b[0])]
        if (v > 4) front(k, v, base, Math.min(h0, h1), brick, lights)
        else
          plate(
            k,
            [
              [0, base],
              [v, base],
              [v, h1],
              [0, h0],
            ],
            [],
            brick
          )
      })
    })
    wall([0.2, back], [0.2, 16], (v) =>
      front(k, v, base, eave(0.2), brick, [
        { x: 2.4, sill: 1.1, w: 1, h: 1.4 },
        { x: 5, sill: 1.1, w: 1, h: 1.4 },
      ])
    )
    wall([w, deep], [w, back], (v) =>
      front(
        k,
        v,
        base,
        right,
        brick,
        [2.5, 6, 9.5, 13].map((x) => ({ x, sill: 1.2, w: 1, h: 1.4 }))
      )
    )
    wall([w, back], [0.2, back], (v) => {
      plate(
        k,
        [
          [0, base],
          [v, base],
          [v, eave(0.2)],
          [w - crest, high],
          [0, right],
        ],
        [],
        brick
      )
    })
    // Gable of the range where it stands above the flat roof.
    wall([tall, deep], [w, deep], (v) =>
      plate(
        k,
        [
          [0, 6.5],
          [v, 4.6],
          [v, right],
          [0, eave(tall)],
        ],
        [],
        brick
      )
    )
    planes(
      k,
      [
        [
          pt(0.05, eave(0.05), back + 0.1),
          pt(0.05, eave(0.05), 15.95),
          pt(crest, high, 15.95),
          pt(crest, high, back + 0.1),
        ],
        [
          pt(1.35, eave(1.35), 15.95),
          pt(1.35, eave(1.35), deep),
          pt(crest, high, deep),
          pt(crest, high, 15.95),
        ],
        [
          pt(w + 0.15, right - 0.07, deep),
          pt(w + 0.15, right - 0.07, back + 0.1),
          pt(crest, high, back + 0.1),
          pt(crest, high, deep),
        ],
      ],
      roofTile
    )
    wall([0.05, 15.95], [1.5, 15.95], (v) =>
      plate(
        k,
        [
          [0, 5.6],
          [v, 5.6],
          [v, eave(1.5)],
          [0, eave(0.05)],
        ],
        [],
        brick
      )
    )
    return true
  },
}
export default model

/** Small swan-neck lamp over the windows. */
function lampArm(k: Kit, x: number, y: number) {
  k.rod(x, y, 0, x, y + 0.12, 0.3, 0.014, dark, 4)
  k.cyl(x, y + 0.06, 0.34, 0.03, 0.08, 0.1, dark, 8)
}
