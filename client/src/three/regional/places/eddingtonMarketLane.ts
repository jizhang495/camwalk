import { plane } from '../conduitShell'
import { eaves, marketLane, soffit } from '../eddingtonMarketLane'
import { paintBlockPlan } from '../homeBlockPaint'
import { planBlock } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { glazed, threshold, walls } from '../placeParts'
import { square } from '../streets/w501347175'

// Keep the Market Square grid and the roof over the full outline of 2A.
// Below the first floor the building has a different footprint. See the
// 2021 ground floor plan in eddingtonMarketLane.ts for the open corner.
// Glazed shops and light upper brick facing the square, 6 August 2025.
// https://www.geograph.org.uk/photo/8164134
// Keith Edkins, 9 September 2017, looking west across the square.
// https://www.geograph.org.uk/photo/5530848
// The south face has single slots in flat pale piers above a buff brick
// strip. Estimate ten bays from the first four and the 28.73 m frontage.
const plinth = 5.32
const upper = planBlock(
  [
    'w501347103',
    'cityFlats',
    {
      ...square,
      eaves,
      front: 0,
      walls: {
        0: marketLane ? ['nnnnnnnnnn', '..........'] : ['FPFFPFFPF', 'XXXXDXXXX'],
        1: ['FPPFF', 'XXXLL'],
        3: ['PFFPF', 'XXXXX'],
      },
      sizes: { ...square.sizes, n: [0.94, 2.58, 1] },
      recesses: marketLane ? { 0: { deep: 0.34, sill: 0.26 } } : undefined,
      paths: false,
      solar: 10,
    },
  ],
  []
)
if (marketLane) {
  for (const wall of upper.volumes[0].walls) {
    wall.foot = soffit
    wall.openings = wall.openings.filter((o) => o.floor)
    if (!wall.source.includes(0)) continue
    wall.patches.push({
      x0: 0,
      x1: wall.bays.at(-1)!,
      y0: soffit,
      y1: plinth,
      finish: 'brick:#c4ad8a:#b9a785:0.7',
    })
    // Carry the slots from sill to band. The first row is shorter above
    // the shop fascia. Leave room for the 60 mm sill in the recess.
    for (const light of wall.openings) {
      const [at, height] = square.bands[light.floor - 1]
      light.low = (light.floor === 1 ? plinth : at + height) + 0.06
      light.top = square.bands[light.floor][0] - 0.035
    }
  }
}

export default {
  ribbon(k, _f, index) {
    if (!marketLane || index) return
    // Carry the flags the full width of the overhang. Follow the short
    // return of Market Square w501347148 to the corner of 2B on the west.
    k.convexGround([...marketLane.ceiling.roof, [-2052, -1610.3]], -0.029, 'flags:#c2b9af')
  },
  homes: {
    w501347103(k, site) {
      paintBlockPlan(k, upper)
      if (!marketLane) return
      // Dark inset jambs and a folded head below the projecting concrete.
      // The first three bays show the shadow at a raking angle. Keep the
      // individual glass and blind colours behind it. Depths estimated.
      if (!upper.far) {
        const { x, z, dx, dz } = upper.frame
        const front = upper.volumes[0].walls.find((wall) => wall.source.includes(0))!
        k.at(x, 0, z, Math.atan2(-dz, dx), () => {
          for (const { x: centre, w, top, low, deep } of front.openings) {
            const head = top - 0.09
            const left = centre - w / 2 + 0.024
            const right = centre + w / 2 - 0.024
            const lining = 'enamel:#504b44'
            k.box(centre, top - 0.045, -(deep + 0.04) / 2, w, 0.09, deep - 0.04, lining)
            for (const [u, a, b] of [
              [left, -0.04, -deep],
              [right, -deep, -0.04],
            ]) {
              k.tri([u, head, a], [u, low, a], [u, low, b], lining)
              k.tri([u, head, a], [u, low, b], [u, head, b], lining)
            }
          }
        })
      }
      plane(
        k,
        marketLane.ceiling.roof.map(([x, z]) => [x, soffit, z]),
        'render:#d3c8b3',
        true
      )
      // Estimate the shop mullions and service bays from the floor above.
      // The solid stair end stays closed along the east side of the walk.
      walls(
        k,
        site,
        soffit,
        (face, base, i) => {
          const { w, h } = face
          k.box(0, (base + h) / 2, -0.1, w, h - base, 0.2, square.base)
          if (i === 3) return
          const count = i === 1 ? 5 : 8
          const pitch = w / count
          for (let j = 0; j < count; j++) {
            const x = (j + 0.5 - count / 2) * pitch
            const y = threshold(k, site, face, x)
            if (i === 1 && j >= 3) {
              k.box(x, 1.58, 0.018, pitch - 0.44, 3.16, 0.05, square.panel)
              for (let row = 0; row < 18; row++)
                k.box(x, 0.14 + 0.17 * row, 0.055, pitch - 0.54, 0.036, 0.051, square.frame)
            } else if (i === 2) {
              // The core behind the passage returns around this corner.
              if (j < count - 1) glazed(k, x, 0.76, 1.74, 1.94, { frame: square.frame, sill: square.sill })
            } else {
              const door = i === 0 && j === 3
              const low = y + (door ? 0.03 : 0.14)
              const height = 3.82 - low
              glazed(k, x, low, pitch - 0.36, height, {
                frame: square.frame,
                lights: 2,
                transom: (2.64 - low) / height,
                sill: '',
              })
              if (door)
                for (const hand of [-1, 1])
                  k.box(x + hand * 0.13, y + 1.13, 0.1, 0.038, 0.58, 0.064, square.trim)
            }
          }
        },
        marketLane.solid
      )
    },
  },
} satisfies Place
