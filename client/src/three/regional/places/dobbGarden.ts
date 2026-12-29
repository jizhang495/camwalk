import { ShapeUtils, Vector2 } from 'three'
import { paintBlockPlan } from '../homeBlockPaint'
import { blockPlans, type Opening, type Wall } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { walls } from '../placeParts'
import { panel, slats, wall } from '../eddingtonElevations'

// Looking north from the Ridgeway. Measured in the two photographs
// against the 85.67 m Dobb Way face, starting at its western end.
// John Sutton, 4 Feb 2026 https://www.geograph.org.uk/photo/8247619
// Hugh Venables, 17 Mar 2026 https://www.geograph.org.uk/photo/8286196
const balconies = [8.25, 15.88, 23.15, 30.58, 37.96, 45.15, 55.63, 66.1]
const narrow = [5.05, 12.75, 20.2, 27.5, 34.85, 42.25, 49.45, 51.55, 59.65, 61.8]
const east = [72.4, 75.4, 78.2, 81.35, 84.1]

// The service doors on the ground floor and the narrow lights above
// are on different grids. Keep the ground plan, then align the recessed
// balconies through the separate fifth storey and frame the pale end.
function streetFace(w: Wall, floors: number[], crown: boolean): Wall {
  if (!w.source.includes(0)) return w
  const start = w.p[0]
  const openings: Opening[] = crown ? [] : w.openings.filter((o) => !o.floor)
  for (let i = crown ? 0 : 1; i < floors.length - 1; i++) {
    const level = floors[i]
    const add = (s: number, width: number, deep: number, lights: number, letter: 'R' | 'n' | 'F') => {
      const x = s - start
      openings.push({
        x,
        w: width,
        deep,
        lights,
        letter,
        level,
        floor: crown ? 4 : i,
        low: level + (crown ? 0.49 : 0.22),
        top: level + 2.6,
        cell: [x - width / 2, x + width / 2],
      })
    }
    for (const s of balconies) add(s, 3.4, 1.48, 3, 'R')
    for (const s of narrow) add(s, 0.91, 0.23, 1, 'n')
    for (const s of east) add(s, 1.65, 0.28, 2, 'F')
  }
  const end = 70.6 - start
  const patches = w.patches
    .filter((p) => !crown && p.y0 < 1 && p.x0 < end)
    .map((p) => ({ ...p, x1: Math.min(p.x1, end), y1: Math.min(p.y1, floors[1] - 0.12) }))
  patches.push({
    x0: end,
    x1: w.q[0] - start,
    y0: floors[0] + (crown ? 0.45 : 0.15),
    y1: w.stretches[0].y0 - 0.02,
    finish: 'render:#e9e7df',
  })
  return { ...w, openings, patches, recess: { deep: 0.23, sill: 0.035 } }
}

// The car park podium inside S2 is one mapped storey. Its surface is a
// first floor garden, not a ground-level shortcut through the four blocks.
// JDCC, 17 Aug 2022, landscape strategy and podium access.
// https://democracy.cambridge.gov.uk/documents/s60021/21.04036.REM-EddingtonS1S2-JDCC-Report.pdf
// Estimate the deck level from the windows, garden beds and gravel margins
// from the shape of the court. The stair to the east stops outside the wall.
export default {
  homes: {
    w1302322198(k, site) {
      const plan = blockPlans.get(site.id)!
      const volumes = plan.volumes.map((v, i) => ({
        ...v,
        walls: v.walls.map((w) => streetFace(w, v.floors, i === 1)),
      }))
      paintBlockPlan(k, { ...plan, volumes })
    },
    w1463230883(k, site) {
      const deck = 3.09
      walls(k, site, deck, ({ w }, base, edge) => {
        wall(k, -w / 2, 0, w / 2, 0, base, deck, 'brick:#b5a58a')
        if (edge !== 2 && edge !== 10) return
        // The two short returns that are not up against the housing.
        panel(k, 0, 1.56, 0.02, w - 0.5, 2.48, '#37342e')
        const bays = Math.round(w / 1.4)
        const d = (w - 0.5) / bays
        for (let i = 0; i < bays; i++) {
          const a = -w / 2 + 0.25 + i * d,
            b = a + d - 0.054
          slats(k, [a, 0.32, 0.04], [b, 0.32, 0.04], [b, 2.8, 0.04], [a, 2.8, 0.04], 11, '#937c5e')
        }
        k.box(0, deck, 0, w, 0.14, 0.3, 'portland:#d1c6b0')
      })
      const ring = site.points.map(([x, z]) => new Vector2(x, z))
      for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) {
        const at = (i: number): [number, number, number] => [ring[i].x, deck, ring[i].y]
        k.tri(at(a), at(c), at(b), 'aggregate:#d7c7ae')
      }
      function bed(x: number, z: number, wide: number, deep: number, angle: number) {
        k.at(x, deck, z, angle, () => {
          k.box(0, 0.12, 0, wide, 0.25, deep, 'matte:#8c7155')
          k.box(0, 0.255, 0, wide - 0.23, 0.04, deep - 0.23, 'grass:#879258')
          for (const s of [-1, 1]) {
            k.box(s * (wide / 2 - 1.05), 0.52, 0, 1.25, 0.53, deep - 1.8, 'foliage:#6f8145')
          }
        })
      }
      bed(-2210, -2036, 20, 21, 0.02)
      bed(-2189, -2041, 13, 16, -0.65)
      bed(-2173, -2060, 16, 19, -0.65)
      bed(-2205, -2020, 18, 5, 0.29)
    },
  },
} satisfies Place
