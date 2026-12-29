import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { atHome } from '../lichfieldFronts'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { kerb, verge, verges, type Verge } from '../vergePlan'
import { climber } from '../wychfieldParts'
import { offset } from '../yardPlan'
import { noWaiting, yellow } from '../yardParts'

// John Sutton, 28 August 2025, https://www.geograph.org.uk/photo/8136031.
// The hanging tips of the birches frame the junction. Add the denser inner
// summer leaves to those same forks, leaving the road clear underneath.
function leaves(k: Kit, { birch, side }: Verge) {
  if (!birch) return
  const {
    at: [x, z],
    height: h,
  } = birch
  const rand = rng(Math.round(x * 97 + z * 53))
  const colours = ['#dfec94', '#d2e88b', '#f2f5b4', '#c5de92']
  const n = Math.round(9 + h * 1.5)
  const low = 1.55 + h * 0.15
  rigid(k, k.ground(x, z), () => {
    // Follow the spiral of boughs in birchVerges. Small joined sprays
    // drape from their outer halves, with open sky between them.
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n
      const a = i * 2.39996 + 0.35
      const wide = h * 0.35 * Math.sqrt(Math.max(0.06, 1 - ((f - 0.34) / 0.72) ** 2))
      const tip = low + 0.5 + (h - low - 0.55) * f ** 0.92
      for (let j = 0; j < 24; j++) {
        const t = 0.18 + 0.85 * rand()
        const spread = wide * t
        const turn = a + rand(0.58) - 0.29
        let u = x + Math.cos(turn) * spread + (side > 0 ? 0.32 : -0.14)
        let v = z + Math.sin(turn) * spread
        let y = tip - (1 - t) * wide * 0.63 + rand(0.8)
        for (let m = 0; m < 4 && y > 2.94; m++) {
          const arm = turn + rand(1.88) - 0.94
          const length = 0.4 + rand(0.22)
          const out = length * (0.8 - m * 0.2)
          const drop = length * (0.48 + m * 0.16)
          const c = Math.cos(arm),
            s = Math.sin(arm)
          const light = 0.8 + 0.28 * f + rand(0.29)
          leafCard(
            k,
            (p, q) => [u + c * out * q - s * p * 0.11, y - drop * q, v + s * out * q + c * p * 0.11],
            colours[Math.floor(rand(colours.length))],
            [light * 0.77, light]
          )
          u += c * out * 0.8
          v += s * out * 0.8
          y -= drop * 0.8
        }
      }
    }
  })
}

// Short straw-coloured tufts through the grass, keeping driveways open.
function tufts(k: Kit, { at, from, to, footway }: Verge) {
  const rand = rng(Math.round(10 * from))
  const { near, far } = verge(footway)
  absolute(k, () => {
    for (let i = 0; i < (to - from) * 8; i++) {
      const d = near + 0.1 + rand(far - near - 0.2)
      const [x, z] = at(from + 0.4 + rand(to - from - 0.8), d)
      const y = k.ground(x, z) + 0.036 + (d * 0.036) / footway
      for (let j = 0; j < 4; j++) {
        const a = j * 1.57 + rand(1.4)
        const u = Math.cos(a),
          v = Math.sin(a)
        const reach = 0.018 + rand(0.032)
        k.tri(
          [x - v * 0.005, y, z + u * 0.005],
          [x + v * 0.005, y, z - u * 0.005],
          [x + u * reach, y + 0.03 + rand(0.028), z + v * reach],
          i % 3 ? '#dec68c' : '#b9bc6f'
        )
      }
    }
  })
}

// The two dropped pavements leave a gap from 4.6 m before the end of
// Lichfield Road to the north lip of Cherry Hinton Road. Round off those
// corners flush with the crossing, including the continuation of the paint.
function corner(k: Kit, line: Vec2[], half: number, side: number) {
  const end = Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1]) - 4.6
  const across = side > 0 ? 4.83 : 4.67
  noWaiting(k, line, [213.8, end], side * half)
  terrain(k, () => {
    const at = (s: number, r: number, y: number): P3 => {
      const [x, z] = offset(line, end + s, side * r)
      return [x, y, z]
    }
    const point = (a: number, inset: number, y: number) =>
      at((1.55 - inset) * Math.sin(a), across - (across - half - inset) * Math.cos(a), y)
    const tri = (a: P3, b: P3, c: P3, colour: string) =>
      side > 0 ? k.tri(a, b, c, colour) : k.tri(a, c, b, colour)
    const middle = at(0, across, 0.004)
    for (let i = 0; i < 9; i++) {
      const a = (Math.PI * i) / 18
      const b = (Math.PI * (i + 1)) / 18
      const strip = (r: number, w: number, y: number, finish: string) => {
        const p = point(a, r, y),
          q = point(b, r + w, y)
        tri(p, point(a, r + w, y), q, finish)
        tri(p, q, point(b, r, y), finish)
      }
      strip(0, 0.17, 0.004, 'stone:#b2ada3')
      tri(point(a, 0.17, 0.004), middle, point(b, 0.17, 0.004), 'asphalt:#aaa6a0')
      for (const inset of [0.2, 0.38]) strip(-inset - 0.0375, 0.075, -0.003, yellow)
    }
  })
}

export default {
  *paint(k) {
    const road = region.roads.find((way) => way.id === 'w23911352')!
    // The lines finish before the parked cars. Their extent on the west
    // side is estimated from the visible pair on the east.
    for (const side of [-1, 1]) corner(k, road.points.slice(2), kerb(road), side)
    yield
    for (const island of verges) {
      if (island.way !== road.id || island.segment !== 2 || island.from < 193) continue
      leaves(k, island)
      tufts(k, island)
      yield
    }
    // The short white downpipe from the hip stops at the kitchen roof.
    atHome(k, 'w171775696', () => {
      const pipe = '#e2e1db'
      k.rod(10.04, 3.6, -12.27, 10.04, 5.1, -12.27, 0.044, pipe, 7)
      k.rod(10.04, 5.08, -12.27, 10.12, 5.35, -12.27, 0.044, pipe, 7)
      k.rod(10.04, 3.65, -12.27, 10.04, 3.65, -12.57, 0.044, pipe, 7)
      // Dark vent just under the low fascia.
      k.rod(9.94, 2.79, -13.28, 10.12, 2.79, -13.28, 0.056, '#393631', 7)
    })
    // Overhang on the tall buff wall. Stop short of the gate beside the garage.
    atHome(k, 'w172664180', ({ datum }) => {
      const top = k.ground(6.1, 7.87) - datum + 1.85
      const green = foliage('#99bb4f')
      k.at(0, top, 7.87, 0, () => {
        climber(k, [3.4, 7.7], [-0.68, 0.39], { seed: 295, thick: 0.17, size: 0.32, leaves: 24 })
        for (let i = 0; i < 7; i++)
          leafyShrub(k, [3.7 + i * 0.63, -0.07, -0.14], 1.04, i % 3 ? 0.64 : 0.78, green, {
            cards: 34,
            seed: i,
          })
      })
    })
  },
} satisfies Place
