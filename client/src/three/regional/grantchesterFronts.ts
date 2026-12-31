import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archRing,
  door,
  lintel,
  opening,
  pipe,
  room,
  sash,
  sill,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, sheet } from './homeFinish'
import { cantedBay } from './newnhamBays'
import { bays, gable, runs } from './places/plans/grantchesterWest'

// From the long summer and winter views up and down the street. The
// coloured cottages stand directly on the pavement. The last two have
// just one upper sash each, and a dark plinth under the pale paint.
// https://www.geograph.org.uk/photo/5054749
// https://www.geograph.org.uk/photo/7353944
const white = '#f6f4eb',
  iron = '#2a2829'
const stock = coat('gault:#bda681:#aa9678:.74')
export const northPaint = '#82a5c7'
type Front = [end: number, gate: number, pane: number, second: number, finish: string, paint: string]
const cottages: Front[] = [
  [3.746, 2.732, 1.148, 2.647, '', '#564438'],
  [8.943, 4.866, 7.615, 5.187, '#b7667a', '#3e4959'],
  [14.304, 13.483, 11.042, 13.329, '#e8f2f1', '#2e4953'],
  [18.589, 15.111, 17.22, 15.297, '#eaf4f5', '#313539'],
  [23.85, 19.41, 21.837, 19.628, '#82b18e', '#1a312a'],
  [28.41, 24.63, 27.052, 24.831, '#f4f1e9', '#e5ebeb'],
  [32.872, 29.378, 31.451, 29.526, '#ede7d5', '#eee6cc'],
  [37.28, 33.842, 35.942, 0, '#f8f7eb', '#304555'],
  [41.246, 38.093, 39.713, 0, northPaint, '#eceee3'],
]
export const cottageRoofs = [
  [0, 14.304, 5.86, 8.16],
  [14.304, 23.85, 5.81, 7.812],
  [23.85, 41.246, 5.57, 7.331],
]

export function paintedRow(k: Kit, s: Site, base: number) {
  for (const [i, [r, x, pane, second, finish, paint]] of cottages.entries()) {
    const l = i ? cottages[i - 1][0] : 0
    const y = s.grade(x, 0.1)
    const eaves = base + cottageRoofs.find((section) => r <= section[1])![2]
    const arch = i < 2
    const gate = opening(
      x - l,
      arch ? 1.042 : 0.953,
      y + 0.096,
      y + (arch ? 2.832 : 2.382),
      arch ? 0.224 : 0.132
    )
    gate.round = arch
    const top = eaves - 0.367
    const glazing = [
      opening(pane - l, 1.083, y + 0.659, y + 2.381, 0.119),
      opening(pane - l, 1.006, top - 1.528, top, 0.119),
    ]
    if (second) glazing.push(opening(second - l, 0.949, top - 1.528, top, 0.119))
    const bands: Bands = [
      [y + 0.17, coat('painted:' + iron)],
      [9, finish ? coat('painted:' + finish) : stock],
    ]
    wall(k, s, [l, 0], [r, 0], { tops: eaves, phase: l, bands, ops: [gate, ...glazing] }, () => {
      door(k, gate, { paint, over: arch ? 0.623 : 0.344, glass: room(5 + i) })
      if (arch) archRing(k, gate, i === 1 ? white : '#a38357', 0.185, 0.114, 0.033)
      for (const [j, o] of glazing.entries()) {
        sash(k, o, {
          glass: room(i * 3 + j),
          frame: white,
          blind: (i === 1 || i === 4) && j === 2 ? 0.446 : undefined,
        })
        sill(k, o, i === 0 ? '#baac95' : white, 0.086, 0.089, 0.063)
        if (i < 2 || i >= 7) lintel(k, o, i === 0 ? '#bb9f71' : white, 0.179, 0.055, 0.047, 0.014)
      }
      if ([0, 1, 3, 4, 6, 8].includes(i)) pipe(k, r - l - 0.064, y + 0.007, eaves - 0.158, 0.067, iron, 0.038)
      if (i >= 2 && i <= 4) {
        // The double row of teeth is easiest to see on the summer view.
        sheet(k, 0, r - l, eaves - 0.335, eaves - 0.303, 0.028, '#838680')
        const n = Math.round((r - l) / 0.248)
        for (let j = 0; j < n; j++)
          k.box(((r - l) * (j + 0.5)) / n, eaves - 0.244, 0.042, 0.111, 0.117, 0.097, finish)
      }
      if (i === 8) k.box(pane - l, y + 0.538, 0.133, 0.902, 0.113, 0.226, '#404035')
    })
  }
}

// No. 31 on the bend into Merton Street. A tall, slender sash occupies
// the centre of the cross-gable. The entrance is in the recessed wing.
// https://www.geograph.org.uk/photo/6458193
export function gothic(k: Kit, s: Site, y: number) {
  const { width: w, front: z } = gable
  const tops: Vec2[] = [
    [0, y + 6.84],
    [w / 2, y + 9.28],
    [w, y + 6.84],
  ]
  const bands: Bands = [[11, stock]]
  const lower = opening(w / 2, 1.608, y + 0.692, y + 2.891, 0.177)
  const upper = opening(w / 2, 1.205, y + 3.923, y + 6.224, 0.158)
  wall(k, s, [0, z], [w, z], { tops, bands, ops: [lower, upper] }, () => {
    for (const o of [lower, upper]) {
      sash(k, o, { frame: white, glass: room(o === upper ? 11 : 6) })
      sill(k, o, '#c5af8d', 0.104, 0.119, 0.159)
      lintel(k, o, '#c1a680', 0.189, 0.046, 0.102)
    }
    verge(k, tops, 0.068, '#514b45', 0.111, 0.082)
    pipe(k, w - 0.079, y, y + 6.771)
  })
  const [l, r, t, h] = runs[0]
  const gate = opening(6.539 - l, 1.054, y + 0.129, y + 2.927, 0.225)
  const window = opening(3.585, 1.116, y + 3.691, y + 5.8)
  const parlour = opening(3.585, 1.281, y + 0.667, y + 2.724)
  wall(k, s, [l, t], [r, t], { tops: y + h, bands, ops: [gate, window, parlour] }, () => {
    door(k, gate, { paint: '#263731', over: 0.553 })
    for (const o of [window, parlour]) {
      sash(k, o)
      sill(k, o, white)
    }
  })
}

// Window centres taken from the paired views. Two downpipes divide
// seven upper openings into groups of two, two and three. The low bay
// to the north projects beyond the line of the tall houses.
const fronts: [l: number, r: number, gate: number, windows: number[], paint: string][] = [
  [10.57, 15.911, 14.917, [11.878, 14.591], '#334638'],
  [15.911, 21.221, 16.916, [17.193, 19.884], '#384f5a'],
  [21.221, 26.54, 25.523, [22.117, 23.886, 25.601], '#36473d'],
  [26.54, 31.62, 27.498, [27.709, 30.066], '#62534c'],
  [31.62, 36.545, 35.557, [33.118, 35.269], '#42342c'],
]
export function terrace(k: Kit, s: Site, y: number) {
  for (const [i, [l, r, x, windows, paint]] of fronts.entries()) {
    const tall = i < 3
    const [, , z, h] = runs[tall ? 1 : i - 1]
    const ground = s.grade(x, z + 0.126),
      eaves = y + h
    const gate = opening(x - l, 1.015, ground + 0.122, ground + 2.663, 0.194)
    const panes: Opening[] = []
    if (i === 4) panes.push(opening(1.514, 1.232, ground + 0.634, ground + 2.527))
    for (const u of windows) {
      panes.push(opening(u - l, i === 2 ? 0.974 : 1.078, y + 3.462, y + 5.227, 0.134))
      if (tall) panes.push(opening(u - l, i === 2 ? 0.916 : 1.033, y + 6.348, eaves - 0.378, 0.131))
    }
    const tint = tall ? white : '#d6c5a8'
    const brick = i === 2 ? coat('gault:#b39f80:#9c866f:.76') : stock
    wall(k, s, [l, z], [r, z], { tops: eaves, bands: [[11, brick]], phase: l, ops: [gate, ...panes] }, () => {
      door(k, gate, { paint, over: 0.401, glass: room(14 + i) })
      lintel(k, gate, tint, 0.207, 0.092, 0.058)
      for (const [j, o] of panes.entries()) {
        sash(k, o, { glass: room(i * 5 + j), blind: (i + j) % 7 === 4 ? 0.385 : undefined })
        sill(k, o, tint, 0.08, 0.089, 0.064)
        lintel(k, o, tint, 0.215, 0.061, 0.074)
      }
      pipe(k, r - l - 0.065, ground, eaves - 0.131, 0.061, iron, 0.041)
      if (i === 1) {
        // The plaque is recorded by both street appraisals. Placement
        // and lettering size are estimated from the central brick pier.
        k.box(2.638, y + 4.614, 0.025, 1.228, 0.376, 0.051, '#c6b18f')
        k.sign(2.638, y + 4.614, 0.053, 1.168, 0.321, 'GRANTCHESTER TERRACE 1874', '#d2be98', '#4b4439', 0, {
          height: 0.36,
          pixelsPerMetre: 374,
        })
      }
    })
    if (i < 4)
      cantedBay(k, s, bays[i].line, {
        stone: i === 3 ? '#e2d5b9' : white,
        brick: 'gault:#b6a07a',
        parapet: true,
        rise: 0,
        head: ground + 2.673,
        windows: [[ground + 0.713, ground + 2.534]],
        seed: 18 + i * 5,
      })
  }
}
