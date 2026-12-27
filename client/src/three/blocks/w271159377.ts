import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { courtWall, mews, type CourtWall } from './pymCourtJoinery'
import type { BuildingDetail } from './types'

// 11/0902/REM §§2.6–2.8. The D blocks bend from the open court round to
// the railway. The long side has three lobbies amongst 25 parking spaces.
// https://democracy.cambridge.gov.uk/documents/s8872/171%20-%20211%20Cromwell%20Rd_lores.pdf#page=4
const eaves = 11.2
const floors = [2.77, 5.5, 8.23]

// Positions along the back, from the north end, from eb7 WM03 sheets
// 55–58. Pairs of landing lights sit in the two narrow indents.
// https://www.greatercambridgeplanning.org/media/1lql15qj/cd231-daylight-and-sunlight-report.pdf#page=91
const rear: Record<number, number[]> = {
  12: [4.14],
  15: [1.96, 6.47, 10.05, 17.51, 21.1, 25.57],
  17: [0.67, 2.94],
  19: [1.92, 6.42, 10.12, 13.83, 18.34],
  21: [0.78, 3.44],
  23: [1.98, 6.53, 10.34, 14.16, 18.7],
}

function railway({ light, render, w }: CourtWall, edge: number) {
  const inset = edge === 17 || edge === 21
  if (inset) render(0, w)
  for (const [i, x] of rear[edge].entries()) {
    if ((edge === 15 && (i === 2 || i === 3)) || (edge === 23 && i === 2)) render(x - 0.74, x + 0.74)
    for (const floor of floors) light(x, floor + (inset ? 1.16 : 0.87), 0.86, 1.1)
  }
}

function parking(k: Kit, side: CourtWall, edge: number) {
  const { w, light, door, shutter, render, grade } = side
  const count = edge === 7 ? 19 : edge === 9 ? 3 : edge === 11 ? 4 : 2
  const pitch = w / count
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch
    const stair = edge === 7 ? i === 5 || i === 14 : edge === 9 && i === 1
    const long = edge === 7 ? [1, 3, 7, 10, 12, 16, 18].includes(i) : i === 0
    if (stair || long) render(i * pitch, (i + 1) * pitch, stair ? -1 : 2.67)
    if (stair) {
      door(x, 1.78)
      k.box(x, grade(x) + 2.298, 0.19, 0.46, 0.048, 0.174, '#efe7d3')
    } else {
      shutter(x, pitch - 0.275, 2.21, i % 5 < 2)
    }
    for (const floor of floors) {
      if (stair) light(x, floor + 0.21, 1.41, 2.26, 2)
      else if (long) light(x, floor + 0.16, 1.7, 2.07, 2, 'glass')
      else if (i % 3 === 2) light(x, floor + 0.82, 1.34, 1.41, 2)
      else light(x, floor + 0.32, 1.03, 1.9)
    }
    if (stair || (edge === 7 && i === 9)) {
      const u = x - pitch / 2 + 0.104,
        low = grade(u) - 0.11
      k.cyl(u, (eaves + low) / 2, 0.064, 0.047, 0.047, eaves - low, 'metal:#777e7f', 6)
    }
  }
}

function courtyard(side: CourtWall, edge: number) {
  const { w, light, render, door, grade } = side
  if (edge === 0) {
    render(2.96, 6.9)
    render(10.56, 13.92)
    door(8.71, 1.75)
    for (const x of [1.54, 15.12]) light(x, grade(x) + 0.64, 1.19, 1.62)
    for (const x of [4.82, 12.23]) light(x, grade(x) + 0.21, 2.16, 2.12, 3)
    for (const y of floors) {
      for (const x of [1.54, 15.12]) light(x, y + 0.61, 1.27, 1.56, 2)
      for (const x of [4.82, 12.23]) light(x, y + 0.16, 2.05, 2.08, 2, 'balcony')
      light(8.71, y + 1.14, 1.09, 0.98)
    }
  } else if (edge === 1 || edge === 2) {
    const x = w * 0.69
    render(x - 1.4, x + 1.4)
    if (edge === 2) door(1.97, 1.23, true)
    else light(1.97, grade(1.97) + 0.79, 1.46, 1.43, 2)
    light(x, grade(x) + 0.46, 1.58, 1.73, 2)
    for (const y of floors) {
      light(1.97, y + 0.68, 1.26, 1.45, 2)
      light(x, y + 0.17, 1.76, 2.04, 2, edge === 1 ? 'glass' : undefined)
    }
  } else if (edge === 3) {
    render(3.29, 6.26)
    door(4.79, 1.64)
    door(10.75, 1.45, true)
    for (const x of [1.54, 7.92]) light(x, grade(x) + 1.21, 1.19, 0.78)
    for (const y of floors) {
      light(1.54, y + 0.68, 1.39, 1.51, 2)
      light(4.79, y + 0.28, 1.42, 1.87, 2)
      light(7.92, y + 0.95, 0.85, 1.23)
      light(10.75, y + 0.18, 1.58, 2.02, 2, 'glass')
    }
  } else if (edge === 5) {
    door(w / 2, 1.24, true)
    for (const floor of floors) light(w / 2, floor + 0.97, 0.82, 1.17)
  }
}

// The aerial on page 4 of the May 2021 Coldham's Road brochure shows
// the long staggered photovoltaic array and the little bank on the return.
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2021/05/Coldhams-Road-Brochure.pdf#page=4
function panels(k: Kit, x: number, z: number, rows: number, columns: number) {
  const y = eaves - 0.038
  k.box(
    x + rows * 1.25,
    y - 0.053,
    z + columns * 0.54,
    rows * 2.5 + 0.06,
    0.17,
    columns * 1.08 + 0.056,
    'metal:#afb5b6'
  )
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < columns; j++) {
      const u = x + 2.5 * i,
        v = z + 1.08 * j
      const glass = 'glass:#182b45'
      const top = y + 0.051
      k.tri([u + 0.05, top, v + 0.04], [u + 0.05, top, v + 1.04], [u + 2.45, top, v + 1.04], glass)
      k.tri([u + 0.05, top, v + 0.04], [u + 2.45, top, v + 1.04], [u + 2.45, top, v + 0.04], glass)
    }
}

function deck(k: Kit, ring: Vec2[], height: number) {
  const plan = ring.map((p) => new Vector2(...p))
  for (const tri of ShapeUtils.triangulateShape(plan, [])) {
    const [a, b, c] = tri.map((i): [number, number, number] => [ring[i][0], height - 0.16, ring[i][1]])
    k.tri(a, c, b, '#736f6a')
  }
}

export default {
  id: 'w271159377',
  name: 'Pym Court mews and courtyard',
  view: [2036.8, -218.7, 2023.2, -201.5, 4.75],
  eaves,
  roofRise: 0,
  mass(k, site) {
    const { points } = site
    function wall(a: Vec2, b: Vec2, edge: number, high = eaves) {
      courtWall(k, site, a, b, high, mews, (side) => {
        if (rear[edge]) railway(side, edge)
        else if ([6, 7, 9, 11].includes(edge)) parking(k, side, edge)
        else if (edge < 6) courtyard(side, edge)
        else if (edge === 25 || edge === 26) {
          for (const y of floors) side.light(side.w * (edge === 25 ? 0.72 : 0.49), y + 0.82, 0.89, 1.38)
        }
        const { w } = side
        k.box(w / 2, high - 0.092, -0.1, w, 0.207, 0.236, 'stone:#b4ac9d')
        k.box(w / 2, high + 0.041, -0.105, w + 0.04, 0.072, 0.297, 'metal:#848987')
      })
    }
    for (let i = 0; i < 23; i++) wall(points[i], points[i + 1], i)

    // The outside corner is a one-storey store. The higher wall turns
    // twice behind it, bringing W22 and W23 onto perpendicular faces.
    const at = (along: number, across: number): Vec2 => {
      const origin = points[24]
      const u = along / length(origin, points[23]),
        v = across / length(origin, points[0])
      return [
        origin[0] + u * (points[23][0] - origin[0]) + v * (points[0][0] - origin[0]),
        origin[1] + u * (points[23][1] - origin[1]) + v * (points[0][1] - origin[1]),
      ]
    }
    const a = at(7.21, 0),
      b = at(7.21, 2.45),
      c = at(5.14, 2.45),
      d = at(5.14, 8.13),
      e = at(0, 8.13)
    deck(k, [...points.slice(0, 24), a, b, c, d, e], eaves)
    deck(k, [a, points[24], e, d, c, b], 3.13)
    wall(points[23], a, 23)
    wall(a, b, 24)
    wall(b, c, 24)
    wall(c, d, 25)
    wall(d, e, 26)
    wall(e, points[0], 24)
    wall(a, points[24], 24, 3.13)
    wall(points[24], e, 24, 3.13)
    k.at(points[7][0], 0, points[7][1], yawOf(points[7], points[8]), () => {
      panels(k, 2, -5.59, 8, 4)
      panels(k, 22.2, -5.85, 9, 4)
      panels(k, 44.9, -6.07, 9, 4)
      panels(k, -13.41, 5.46, 2, 5)
    })
    return true
  },
} satisfies BuildingDetail
