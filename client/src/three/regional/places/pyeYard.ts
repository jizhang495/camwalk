import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, pave, type P3 } from '../placeParts'
import { offset } from '../yardPlan'
import { at, face, left, pole, right, timbers } from './plans/pyeYard'

// Pye Building yard, Chris Allen, 23 October 2022.
// https://www.geograph.org.uk/photo/7330149
// Fit the two bends between the door, the gabled workshop w115607111
// and the near edge of the existing 3.6 m wide service road w115607113.
const workshop: Vec2[] = [
  [1795.3, -946.3],
  [1800.6, -944.3],
]
const service: Vec2[] = [
  [1793.1, -933.3],
  [1768.9, -961.8],
]
const road = (s: number, d = 1.8) => offset(service, s, d)
const walk = 'aggregate:#a58c70'
const kerb = 'castConcrete:#88765f'
const mulch = 'looseGravel:#825731'
// About 2 cm per pair of texels, with a slight stretch along the chips.
const chips = ([x, z]: Vec2): Vec2 => [0.116 * x + 0.071 * z, 0.055 * x - 0.09 * z]

function curve(s: number, bend: Vec2, end: number, shift: number) {
  // Ease out of the handrails perpendicular to the wall. The final
  // tangent turns across the service lane before reaching its edge.
  const a = at(s + shift, 3.07)
  const b = at(s + shift, 4.1)
  const c = road(bend[0] - shift, bend[1])
  const d = road(end - shift)
  const line = [at(s + shift, 0)]
  for (let i = 0; i <= 16; i++) {
    const t = i / 16,
      u = 1 - t
    const axis = (j: number) => u ** 3 * a[j] + 3 * t * u ** 2 * b[j] + 3 * t ** 2 * u * c[j] + t ** 3 * d[j]
    line.push([axis(0), axis(1)])
  }
  return line
}

function approach(k: Kit) {
  const workshopEdge = (shift: number) => curve(11.76, [9.39, 4.21], 8.54, shift)
  const poleEdge = (shift: number) => curve(15.5, [6.94, 3.55], 6.34, shift)
  const west = workshopEdge(0),
    outer = workshopEdge(-0.074)
  const east = poleEdge(0),
    inner = poleEdge(0.083)
  const cap = -0.013
  // Share every cut with the two pale kerb strips. The service road
  // continues to supply the walking level at the narrow end.
  terrain(k, () => {
    function lip([x, z]: Vec2, [u, v]: Vec2) {
      k.groundWall([x, cap, z], [x, -0.034, z], [u, -0.034, v], [u, cap, v], 'castConcrete:#70604f')
    }
    for (let i = 1; i < west.length; i++) {
      const j = i - 1
      k.convexGround([west[j], west[i], east[i], east[j]], -0.024, walk)
      k.convexGround([outer[j], outer[i], west[i], west[j]], cap, kerb)
      k.convexGround([east[j], east[i], inner[i], inner[j]], cap, kerb)
      lip(outer[j], outer[i])
      lip(west[i], west[j])
      lip(east[j], east[i])
      lip(inner[i], inner[j])
    }
    const last = west.length - 1
    lip(outer[last], west[last])
    lip(east[last], inner[last])
  })

  // Stop at the gable. Its opposite doors have their own Print Shop landing.
  const heel = offset(workshop, 4.28, 0)
  pave(k, [at(11.44, 0), outer[0], outer[1], heel, workshop[1]], -0.024, walk)
  pave(k, [workshop[0], heel, ...outer.slice(1), road(10.5)], -0.034, mulch, chips)
  // The chipped bed ends in a narrow, worn strip along the drive.
  // Share its two cuts with the bed, clear of the service ribbon.
  const corner = at(21.66, 2.5)
  const end = inner.pop()!
  const byPath = offset([end, inner.at(-1)!], 0.092, 0)
  const byLane = offset([road(2.3), corner], 0.099, 0)
  pave(k, [face[1], corner, byLane, byPath, ...inner.reverse()], -0.034, mulch, chips)
  pave(k, [byLane, road(2.3), end, byPath], -0.023, 'castConcrete:#675746')
  along(k, [offset(workshop, 2.7, 0.076), offset(workshop, 5.4, 0.076)], 0.9, (w) => {
    k.box(0, 0.098, 0, w, 0.32, 0.152, 'stock:#cea67b')
    k.box(0, 0.318, 0, w, 0.12, 0.178, 'paintedStock:#585761')
  })
}

function handrail(k: Kit, line: Vec2[]) {
  const iron = 'enamel:#2c2c30'
  along(k, line, 0.96, (w, _, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) {
      k.cyl(x, 0.48, 0, 0.031, 0.031, 1.08, iron, 8)
      k.cyl(x, 0.002, 0, 0.049, 0.071, 0.07, iron, 8)
      k.cyl(x, 0.988, 0, 0.042, 0.042, 0.032, iron, 8)
    }
    const base = k.ground(-w / 2, 0)
    const rise = k.ground(w / 2, 0) - base
    rigid(k, base, () => {
      for (const y of [0.43, 0.977]) k.rod(-w / 2, y, 0, w / 2, y + rise, 0, 0.022, iron, 7)
    })
  })
}

// Carry the shared oak grain vertically around the rounds. The foot
// colour changes on the same ring, with no buried cap or extra sleeve.
function round(k: Kit, h: number, r: number, tint: string, foot = false) {
  const point = (i: number, y: number): P3 => {
    const angle = (i * Math.PI) / 5
    const radius = r * (1 - ((foot ? 0.24 : 0.04) * y) / h)
    return [radius * Math.cos(angle), y, -radius * Math.sin(angle)]
  }
  const band = (low: number, high: number, finish: string) => {
    for (let i = 0; i < 10; i++) {
      const a = point(i, low),
        b = point(i + 1, low)
      const c = point(i + 1, high),
        d = point(i, high)
      const u = (Math.PI * r * i) / 5,
        v = (Math.PI * r * (i + 1)) / 5
      k.tri(a, b, c, finish, [
        [u, low],
        [v, low],
        [v, high],
      ])
      k.tri(a, c, d, finish, [
        [u, low],
        [v, high],
        [u, high],
      ])
    }
  }
  if (foot) band(-0.08, 0.7, 'weatheredOak:#48372f')
  band(foot ? 0.7 : -0.08, h, 'weatheredOak:' + tint)
  for (let i = 1; i < 9; i++) k.tri(point(0, h), point(i, h), point(i + 1, h), '#8d7055')
}

function yardTimber(k: Kit) {
  const [x, z] = pole
  // The peg ladder is visible above the eaves. The pole top and cable
  // connections are outside the frame, so leave the wires off.
  rigid(k, k.ground(x, z), () => {
    k.at(x, 0, z, 0, () => round(k, 7.1, 0.1, '#867465', true))
    for (let i = 0; i < 11; i++) {
      const side = i % 2 ? -1 : 1
      const y = 3.64 + i * 0.31
      k.rod(x, y, z + side * 0.07, x, y + 0.024, z + side * 0.183, 0.012, 'metal:#706965', 5)
    }
  })
  // Short, uneven rounds just inside the far end of the bark bed.
  along(k, timbers, 0.128, (_, i) => {
    const h = [1.04, 0.94, 0.78, 0.87, 0.56][i]
    rigid(k, k.ground(0, 0), () => round(k, h, 0.063, i % 2 ? '#604538' : '#45332b'))
  })
}

export default {
  *paint(k) {
    approach(k)
    yield
    handrail(k, left)
    handrail(k, right)
    yardTimber(k)
  },
} satisfies Place
