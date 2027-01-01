import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { charcoal, silver } from './scienceParkOfficeParts'
import { panel } from '../wallPanel'
import { along } from './trinityCentreParts'

const membrane = 'matte:#d5d6ce',
  belt = 'ribbedMetal:#355b86',
  wall = 'ribbedMetal:#d9dcdb'

// Fit the four corners to the TL4560 surface samples. Linear interpolation
// along opposite edges gives the saddle between the two high points.
const edge: P3[] = [
  [-1.932, 5.757, -13.173],
  [22.138, 13.387, -13.176],
  [22.148, 5.956, -36.332],
  [-1.736, 13.928, -36.431],
]
function roof(k: Kit) {
  const point = (i: number, j: number): P3 => {
    const u = i / 10,
      v = j / 10
    const axis = (n: number) => {
      const [a, b, c, d] = edge.map((q) => q[n])
      return (1 - v) * (a + u * (b - a)) + v * (d + u * (c - d))
    }
    return [axis(0), axis(1), axis(2)]
  }
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 10; j++)
      sheet(k, [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)], membrane)
}

// Pale corrugated panels and a continuous band across the corner.
// The dark girder steps down below the edge of the membrane.
function panels(k: Kit, w: number, left: number, right: number) {
  const rail = Math.min(5.916, left - 0.15, right - 0.15)
  k.box(w / 2, 1.491, -0.074, w, 3.436, 0.148, wall)
  k.box(w / 2, (3.209 + rail) / 2, -0.074, w, rail - 3.209, 0.148, belt)
  k.box(w / 2, 0.05, 0.014, w, 0.271, 0.076, 'castConcrete:#93938d')
  sheet(
    k,
    [
      [0, rail, 0],
      [w, rail, 0],
      [w, right, 0],
      [0, left, 0],
    ],
    wall
  )
  k.rod(0, left, 0.023, w, right, 0.023, 0.106, charcoal, 6)
  for (const [x, h] of [
    [0.032, left],
    [w - 0.032, right],
  ])
    k.box(x, h / 2, 0.042, 0.11, h, 0.095, silver)
}

// The west side has a short, lower range with two rows of red windows.
// The membrane continues above it to shelter the service door.
function service(k: Kit, start: number, w: number) {
  const trim = 'metal:#7e2f31'
  k.at(start, 0, 0, 0, () => {
    k.box(w / 2, 2.611, -0.127, w, 6.092, 0.254, 'ribbedMetal:#b3b6b6')
    k.box(w / 2, 5.635, -0.88, w + 0.108, 0.204, 2.099, charcoal)
    for (const y of [1.799, 4.703])
      for (const x of [2.994, 6.114, w - 1.808]) {
        k.box(x, y, 0.023, 2.345, 0.638, 0.146, trim)
        panel(k, x, y, 0.101, 2.167, 0.453, 'glass:#443e42')
        k.box(x - 0.571, y, 0.104, 0.043, 0.481, 0.038, trim)
      }
    for (const x of [0.103, 4.485, w - 0.106]) k.box(x, 2.847, 0.113, 0.168, 5.613, 0.187, silver)
    k.box(0.769, 1.208, 0.021, 1.168, 2.454, 0.125, 'metal:#4c5660')
    k.box(0.409, 1.127, 0.098, 0.153, 0.046, 0.047, silver)
    k.box(4.494, 3.719, 0.166, 0.224, 0.338, 0.214, 'light:#c5c9c3')
  })
}

export function hall(k: Kit) {
  roof(k)
  // The classroom-side post emerges through the low link roof.
  for (const i of [1, 3]) {
    const [x, h, z] = edge[i],
      s = i === 1 ? 1 : -1,
      tip = h + (i === 1 ? 0.762 : 0.341)
    const u = x + s * 1.387,
      v = z + s * 1.476
    k.rod(x, h - 0.052, z, u, tip, v, 0.122, silver, 7)
    k.rod(x, i === 1 ? 6.159 : 8.732, z, u, tip + 0.106, v, 0.136, 'metal:#a3acb3', 8)
  }
  edge.forEach(([x, h, z], i) => {
    const [u, y, v] = edge[(i + 1) % 4]
    along(k, [x, z], [u, v], (w) => {
      if (i === 3) {
        const turn = 11.347
        panels(k, turn, 12.432, 9.006)
        // A high opening runs between the service wing and the roof.
        k.box(turn - 0.278, 7.252, -3.978, 0.116, 3.533, 7.955, wall)
        service(k, turn, w - turn)
      } else if (i === 2) panels(k, w, h - 0.198, y - 1.494)
      else
        sheet(
          k,
          [
            [0, -0.213, 0],
            [w, -0.213, 0],
            [w, y, 0],
            [0, h, 0],
          ],
          wall
        )
      if (i >= 2) {
        const a = i === 3 ? 1.494 : 0.198,
          b = i === 3 ? 0.298 : 1.494
        sheet(
          k,
          [
            [0, h - a, -0.088],
            [w, y - b, -0.088],
            [w, y, -0.088],
            [0, h, -0.088],
          ],
          'metal:#85827c'
        )
        sheet(
          k,
          [
            [0, h, 0.437],
            [w, y, 0.437],
            [w, y, 0],
            [0, h, 0],
          ],
          membrane
        )
        k.rod(0, h, 0.435, w, y, 0.435, 0.087, silver, 7)
        k.box(i === 3 ? 0.079 : w - 0.079, 6.148, 0.027, 0.234, 12.426, 0.229, charcoal)
      }
    })
  })
}
