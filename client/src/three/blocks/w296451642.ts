import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { boardedDoor, riverPaint, stroke } from './lidoEast'
import type { BuildingDetail } from './types'

// East range between the office and rotunda. The towpath runs along edge 6.
// https://www.geograph.org.uk/photo/5916998 (28 August 2018, opposite range)
// https://www.cambridge.gov.uk/media/kechacgr/cambridge-matters-spring-2026.pdf#page=3
const timber = 'matte:#473931',
  edge = '#9fa7a8',
  low = 2.46
const height = ([x, z]: Vec2) => low - 0.13 * ((x - 396.6) * 0.207 + (z + 1010.2) * 0.978)

// The shallow pitch continues over the recessed bay at the pool entrance.
function roof(k: Kit, p: Vec2[]) {
  const plan: Vec2[] = [
    [p[0][0] - 0.12, p[0][1] + 0.22],
    [p[5][0] + 0.2, p[5][1] + 0.14],
    [p[6][0] + 0.13, p[6][1] - 0.13],
    [p[7][0] - 0.17, p[7][1] - 0.08],
  ]
  const upper = plan.map((q): P3 => [q[0], height(q) + 0.08, q[1]])
  const under = upper.map(([x, y, z]): P3 => [x, y - 0.13, z])
  sheet(k, upper, 'metal:#6d7575')
  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4
    sheet(k, [under[i], under[next], upper[next], upper[i]], edge)
  }
  sheet(k, under.reverse(), '#d7d5c9')
}

function paintedBoards(k: Kit, w: number, base: number) {
  riverPaint(k, w, 0, 0.89, 3.01)
  for (const x of [-12.4, -7.2, -1.6, 4.5]) stroke(k, x, x < -6 ? '#a3c67f' : '#e5e7c8')
  // The lettering is confined to one bay near the office end.
  k.sign(10.3, 2.58, 0.026, 5.96, 0.81, 'JESUS GREEN LIDO', '#233e56', '#f4f3db', 0, {
    font: 'Arial Narrow,Arial,sans-serif',
    height: 1.06,
    border: false,
  })
  k.box(0, 0.86, 0.023, w, 0.125, 0.091, '#362c29')
  for (let i = 1; i < 94; i++) {
    const x = w * (i / 94 - 0.5)
    k.box(x, (base + 0.81) / 2, 0.014, 0.021, 0.81 - base, 0.046, '#332c28')
    // Board joints continue through the painted area.
    const end = Math.abs(x - 10.3) < 3.02 ? 2.14 : 3
    k.box(x, (end + 0.92) / 2, 0.044, 0.01, end - 0.92, 0.018, '#2b4045')
  }
}

export default {
  id: 'w296451642',
  name: 'Jesus Green Lido',
  aliases: ['Jesus Green Swimming Pool'],
  view: [396.3, -1019.6, 400.7, -1015.7, 1.65],
  eaves: low,
  roofRise: 0.6,
  wall: timber,
  roof: 'metal:#6d7575',
  mass(k, site) {
    roof(k, site.points)
    walls(k, site, low, (face, base, i) => {
      const { a, b, w } = face
      const l = height(a),
        r = height(b)
      const top = (x: number) => l + (r - l) * (x / w + 0.5)
      const wall = (x: number, u: number, y = base) =>
        sheet(
          k,
          [
            [x, y, 0],
            [u, y, 0],
            [u, top(u), 0],
            [x, top(x), 0],
          ],
          timber
        )
      // The mapped customer path w974795986 meets edges 0 and 5.
      const entry = i === 0 || i === 5
      const doorX = i === 0 ? -0.08 : 0.5
      const doorWidth = i === 0 ? 1.34 : 1.07
      const flank = (x: number) => Math.abs(x - doorX) > doorWidth / 2 + 0.08
      if (entry) {
        const start = doorX - doorWidth / 2,
          end = doorX + doorWidth / 2
        const sill = threshold(k, site, face, doorX)
        wall(-w / 2, start)
        wall(end, w / 2)
        wall(start, end, 2.22)
        k.box(doorX, (sill + base) / 2, -0.045, doorWidth, sill - base, 0.095, 'stone:#afa89d')
        boardedDoor(k, doorX, doorWidth, sill, 2.22, '#387460')
      } else wall(-w / 2, w / 2)
      if (i === 6) {
        paintedBoards(k, w, base)
        return
      }
      const count = Math.ceil(w / 0.32)
      for (let n = 0; n < count; n++) {
        const x = w * ((n + 0.5) / count - 0.5)
        if (entry && !flank(x)) continue
        const h = top(x) - 0.05
        k.box(x, (h + base) / 2, 0.01, 0.027, h - base, 0.037, n % 4 ? '#362e29' : '#514239')
      }
      if (i === 4) {
        // A high ventilating strip over the boarded pool-side screen.
        k.box(0, 2.097, 0.04, w - 0.11, 0.35, 0.052, '#211e1b')
        for (const y of [1.91, 2.28]) k.box(0, y, 0.059, w, 0.084, 0.096, '#625247')
        for (let n = 0; n <= 14; n++) {
          const x = (w - 0.15) * (n / 14 - 0.5)
          k.box(x, 2.09, 0.07, 0.095, 0.32, 0.075, '#745f52')
          if (n % 2 === 0) k.box(x, 0.98, 0.046, 0.094, 1.86, 0.087, '#5d4a3e')
        }
        for (const x of [-w / 2 + 0.42, w / 2 - 0.42]) {
          k.cyl(x, (base + 2.29) / 2, 0.149, 0.048, 0.048, 2.29 - base, 'metal:#454745', 7)
          k.rod(x, 2.25, 0.149, x, 2.37, 0.239, 0.048, 'metal:#454745', 7)
        }
        k.box(0, 2.36, 0.231, w + 0.16, 0.115, 0.105, 'metal:#525754')
      }
      if (!entry) k.box(0, 0.122, 0.034, w, 0.17, 0.079, '#342e2a')
      else
        for (const s of [-1, 1]) {
          const x = s * (w / 2 - 0.044)
          const h = top(x) - 0.052
          k.box(x, (h + base) / 2, 0.027, 0.081, h - base, 0.091, edge)
        }
    })
    return true
  },
} satisfies BuildingDetail
