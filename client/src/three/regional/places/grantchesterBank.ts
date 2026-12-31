import type { Vec2 } from '../../../geo'
import { fringe } from '../grantchesterFringe'
import type { Place } from '../placePainters'
import { strip, thicket } from '../ruralParts'
import { bend, grove, sallows } from './plans/grantchesterBank'

// Chris, https://www.geograph.org.uk/photo/7565117 (11 August 2023),
// looking south over the bend, and /photo/7565115 looking back. The
// field is grazed short beside FP 11. Across the Cam the taller reeds
// stand in front of the scrub and the water is visible between them.
// Follow the mapped shoreline of w100538566 with dry ground to the right.
const meadow: Vec2[] = [
  [-1193.46, 2296.4],
  [-1194, 2307.3],
  [-1193, 2330.8],
  [-1183.1, 2348.5],
  [-1173.4, 2367.7],
  [-1174.5, 2376.3],
]
const marsh: Vec2[] = [
  [-1164.4, 2385.1],
  [-1162.6, 2360.6],
  [-1173.5, 2342.6],
  [-1178.4, 2327.1],
  [-1178.74, 2296.4],
]

export default {
  // A narrow worn line on FP 11. The surface is grass over much of the
  // northern reach, with more exposed sandy soil beside the footbridge.
  // https://www.geograph.org.uk/photo/1824176 and /photo/7565075
  ribbon(k, way, index, section) {
    // The permissive crossing behind the grid has no surface tag. No
    // paving is visible across the pasture in Geograph 4063225 or 5394741.
    if (way.id === 'w34617657') {
      strip(k, section, -0.54, 0.54, 'grass:#a2ac62', -0.038)
      return
    }
    const grass = way.tags.surface === 'grass'
    const steps = Math.ceil(section.d / 1.4)
    const edge = (t: number, side: number) => {
      const [x, , z] = section.point(t, 0, 0)
      const landing =
        way.id === 'w103994027' && index === way.points.length - 2
          ? (1 - t) * section.d
          : way.id === 'w103994031' && !index
            ? t * section.d
            : Infinity
      const flare = Math.max(0, 1 - landing / 8)
      return side * ((grass ? 0.34 : 0.39) + 0.285 * flare + Math.sin(x * 2.4 + z * 7.8 + side) * 0.095)
    }
    for (let i = 0; i < steps; i++) {
      const t = i / steps,
        u = (i + 1) / steps
      const l: Vec2 = [edge(t, -1), edge(u, -1)]
      const r: Vec2 = [edge(t, 1), edge(u, 1)]
      strip(k, section, l, r, grass ? 'aggregate:#bc9d72' : 'aggregate:#af936f', -0.022, t, u)
      // Exposed sandy patches nibble into the grass, with tufts left in
      // between. Preserve the surrounding field colour at the very edge.
      for (const [a, b] of [l, r]) {
        const side = Math.sign(a)
        const m = (a + b) / 2
        const chip = side * Math.min(section.half, Math.abs(m) + 0.11 + 0.08 * Math.sin(91 * m))
        strip(
          k,
          section,
          [a, m],
          [a + side * 0.02, chip],
          'aggregate:#968060',
          [-0.022, -0.039],
          t,
          (t + u) / 2
        )
        strip(
          k,
          section,
          [m, b],
          [chip, b + side * 0.02],
          'aggregate:#968060',
          [-0.022, -0.039],
          (t + u) / 2,
          u
        )
      }
    }
  },
  *paint(k) {
    yield* fringe(k, meadow, false)
    yield* fringe(k, marsh, true)
    thicket(k, sallows, 3.8, 3.7, { rough: 0.16, sprays: 2.6 })
    yield
    thicket(k, bend, 2.9, 2.1, { sprays: 3, core: ['#506432', '#6d7e3e', '#5e7040'] })
    yield
    thicket(k, grove, 4.1, 3.8, { sprays: 1.45, rough: 0.12 })
  },
} satisfies Place
