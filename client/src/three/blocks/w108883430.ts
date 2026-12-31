import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { glazedLeaf, kiteGlass } from '../regional/kiteJoinery'
import { basket, windowBox } from '../regional/mitreParts'
import { bay, boards, entrance, origin, porchPosts, pubPoint, yaw } from '../regional/redLionPlan'
import { gables, lime, pubRoofs, straw } from '../regional/redLionRoofs'
import { publicBar } from '../regional/redLionRooms'
import { masonry, opening, panel, sash, type Opening, type Point } from './botolphMasonry'
import { bistro, lining } from './displayJoinery'
import { spray } from './planting'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 33 High Street. The long front faces the lane leading to the meadows.
// https://www.geograph.org.uk/photo/7300907 4 Oct 2022, west gables and porch
// https://www.geograph.org.uk/photo/7549766 19 Jul 2023, baskets and balconies
// https://www.geograph.org.uk/photo/7651644 14 Nov 2023, door, bay and east return
// https://www.redliongrantchester.co.uk/
const white = '#eeeae1'
const wood = 'weatheredOak:#735339'
const iron = 'enamel:#353433'
const petals = ['#e22a5b', '#b81032', '#f44881', '#fff2d8', '#c90946', '#e9be47']
const base = -0.76

function wall(k: Kit, left: number, right: number, bottom: number, top: number, holes: Opening[] = []) {
  const centre = (right + left) / 2
  k.at(centre, 0, 0, 0, () =>
    masonry(
      k,
      right - left,
      bottom,
      top,
      lime,
      holes.map((o) => ({ ...o, x: o.x - centre })),
      '#d4cfc5'
    )
  )
}

// The lower sashes look straight into the room. One transparent sheet
// carries the whole grid, including the broad six-light centre of the bay.
function barLight(k: Kit, { x, w, sill, head, depth }: Opening, columns = 3) {
  const h = head - sill,
    y = sill + h / 2,
    z = -depth
  panel(k, x, y, z, w, h, kiteGlass)
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - 0.064)) / 2, y, z + 0.016, 0.064, h, 0.1, white)
    k.box(x, y + (s * (h - 0.068)) / 2, z + 0.016, w, 0.068, 0.098, white)
  }
  for (let j = 1; j < columns; j++)
    k.box(x + w * (j / columns - 0.5), y, z + 0.021, j === columns / 2 ? 0.062 : 0.027, h - 0.1, 0.042, white)
  for (let j = 1; j < 4; j++)
    k.box(x, sill + (h * j) / 4, z + 0.025, w - 0.1, j === 2 ? 0.063 : 0.025, 0.052, white)
  k.box(x, sill - 0.04, 0.042 - depth / 2, w + 0.08, 0.082, depth + 0.12, 'honedStone:#c9c4b5')
}

// Petals turn around the holder. A pair of folded leaves continues the
// narrow trailing growth below each hanging basket in the summer views.
function flowers(k: Kit, x: number, y: number, z: number, trail: number) {
  for (let i = 0; i < 3; i++) spray(k, x + 0.08 * Math.sin(i * 3 + x), y - (i * trail) / 3, z, 0.28 - i * 0.039)
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4 + x,
      spread = 0.175 + (i % 5) * 0.035
    const u = x + Math.cos(a) * spread,
      v = y + 0.12 + 0.157 * Math.sin(i * 1.57) - (i % 7 === 4 ? trail * 0.37 : 0)
    const d = z + Math.sin(a) * 0.233 + 0.059,
      radius = 0.046 + 0.006 * (i % 4)
    const ink = petals[(i + Math.floor(Math.abs(x))) % petals.length]
    const top: Point = [u, v + radius, d],
      bottom: Point = [u, v - radius, d + 0.026]
    k.tri(top, bottom, [u - radius, v, d - 0.037], ink)
    k.tri(top, bottom, [u + radius, v, d + 0.051], ink)
  }
}

function balcony(k: Kit, x: number, width: number, out: number) {
  k.box(x, 3.12, out / 2, width, 0.17, out, '#727068')
  const sideRail = (w: number) => {
    for (const y of [3.25, 4.07]) k.box(0, y, 0, w, 0.042, 0.043, iron)
    const count = Math.ceil(w / 0.145)
    for (let i = 0; i <= count; i++) k.box(w * (i / count - 0.5), 3.66, 0, 0.024, 0.82, 0.028, iron)
  }
  k.at(x, 0, out - 0.037, 0, () => sideRail(width - 0.08))
  for (const s of [-1, 1]) k.at(x + s * (width / 2 - 0.04), 0, out / 2, Math.PI / 2, () => sideRail(out - 0.08))
  k.at(x, 0, out - 0.09, 0, () => windowBox(k, 0, 3.25, width - 0.18, iron))
  for (let dx = -width / 2 + 0.34; dx < width / 2; dx += 0.67) flowers(k, x + dx, 3.42, out + 0.17, 0.41)
}

function upperFront(k: Kit) {
  let left = 8
  for (const { x, half, spring, top } of gables) {
    const large = half > 2
    const lights = large
      ? [opening(x - 0.94, 1.37, 4.02, 5.69), opening(x + 0.94, 1.37, 4.02, 5.69)]
      : [opening(x, 1.27, 3.21, 5.58)]
    wall(k, left, x - half, 3.03, 4.72)
    if (large) {
      const cut = 5.85
      const edge = (half * (top - cut)) / (top - spring)
      wall(k, x - edge, x + edge, 3.03, cut, lights)
      k.tri([x - edge, cut, 0], [x + edge, cut, 0], [x, top, 0], lime)
      for (const s of [-1, 1]) {
        const a = x + s * edge,
          b = x + s * half
        wall(k, Math.min(a, b), Math.max(a, b), 3.03, spring)
        k.tri([a, spring, 0], [b, spring, 0], [a, cut, 0], lime)
      }
    } else wall(k, x - half, x + half, 3.03, spring, lights)
    for (const o of lights) {
      if (large) sash(k, o, '#485259', false, o.x > x ? 0.35 : 0)
      else {
        sashWindow(k, x, 4.395, -0.157, o.w, o.head - o.sill, 4, white)
        k.box(x, 4.395, -0.104, 0.07, o.head - o.sill, 0.063, white)
      }
    }
    const y = large ? 7.42 : 6.26
    k.rod(x, y, 0, x, y, 0.47, 0.015, iron, 5)
    k.box(x, y - 0.06, 0.45, 0.28, 0.064, 0.26, iron, -0.18)
    k.box(x, y - 0.1, 0.45, 0.23, 0.021, 0.205, 'light:#dbc99c', -0.18)
    left = x + half
  }
  wall(k, left, 22.22, 3.03, 4.72)
  k.cyl(14.93, 6.8, 0.011, 0.272, 0.272, 0.035, white, 18, Math.PI / 2)
  k.cyl(14.93, 6.8, 0.031, 0.224, 0.224, 0.011, 'glass:#46454b', 18, Math.PI / 2)
  for (const turn of [0, Math.PI / 2]) k.box(14.93, 6.8, 0.052, 0.027, 0.46, 0.02, white, 0, 0, turn)
  k.sign(14.93, 3.45, 0.019, 3.54, 0.72, 'The Red Lion', 'transparent', '#655c52', 0, {
    font: '"Segoe Print", cursive',
    weight: 500,
    height: 0.77,
    raised: true,
    border: false,
  })
  balcony(k, 9.83, 2.08, 0.78)
  balcony(k, 19.98, 4.06, 1.04)
}

function taproom(k: Kit) {
  const sashes = [9.29, 11.53, 13.81].map((x) => opening(x, 1.08, 0.84, 2.62))
  const sidelight = opening(15.58, 0.37, 0.84, 2.62)
  wall(k, 8, 17.94, base, 3.03, [...sashes, sidelight, opening(entrance, 1.76, -0.48, 2.89)])
  wall(k, 22, 22.22, base, 3.03)
  for (const o of sashes) barLight(k, o)
  barLight(k, sidelight, 1)
  panel(k, 11.94, -0.22, 0.012, 7.88, 0.76, '#393a36')
  k.box(11.67, 0.45, 0.23, 1.08, 0.56, 0.4, 'enamel:#c3bfb6')
  for (let i = 0; i < 8; i++) panel(k, 11.5, 0.27 + i * 0.052, 0.436, 0.61, 0.025, '#676962')
  for (const x of [11.23, 12.11]) k.box(x, 0.154, 0.2, 0.072, 0.089, 0.42, iron)
  for (const s of [-1, 1]) {
    k.box(entrance + s * 0.878, 1.29, -0.068, 0.168, 3.18, 0.262, wood)
    k.at(entrance + s * 0.841, -0.13, -0.546, (-s * Math.PI) / 2, () =>
      glazedLeaf(k, 0, 0, 0, 0.752, 2.41, wood, 0.54, 0.69, 1.45)
    )
    const x = entrance + s * 0.93
    k.rod(x, 0.86, 0, x, 0.71, 1.04, 0.019, iron, 5)
    k.rod(x, 0.71, 1.04, x, -0.21, 1.04, 0.019, iron, 5)
  }
  k.box(entrance, 2.86, -0.062, 1.93, 0.16, 0.254, wood)
  k.box(entrance, 2.32, -0.099, 1.68, 0.089, 0.098, wood)
  panel(k, entrance, 2.57, -0.121, 1.67, 0.48, kiteGlass)
  // Canted return. Its outer rail carries the eastern dormer's balcony.
  for (let i = 1; i < bay.length; i++) {
    const [a, b] = bay[i - 1],
      [c, d] = bay[i],
      w = Math.hypot(c - a, d - b)
    k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(b - d, c - a), () => {
      const o = opening(0, i === 2 ? 2.15 : 0.71, 0.86, 2.67)
      wall(k, -w / 2, w / 2, base, 3.03, [o])
      barLight(k, o, i === 2 ? 6 : 2)
      windowBox(k, 0, 0.52, o.w - 0.04, iron)
      for (let j = 0; j < (i === 2 ? 3 : 1); j++) flowers(k, i === 2 ? (j - 1) * 0.74 : 0, 0.66, 0.28, 0.45)
      panel(k, 0, -0.22, 0.01, w, 0.76, '#383834')
    })
  }
}

function porch(k: Kit) {
  const westLight = opening(2.69, 1.63, 0.93, 2.32)
  wall(k, 0, 8, base, 2.84, [westLight, opening(5.84, 2.13, 0.1, 2.48)])
  barLight(k, westLight, 6)
  // A second room is visible behind the closed glazed porch doors.
  k.at(4.04, 0.1, -0.18, 0, () => {
    lining(k, 7.65, 2.61, 4.46, '#d4c5ab', '#83654d')
    for (const x of [-1.36, 1.76]) k.at(x, 0, -1.73, 0, () => bistro(k, '#74452e', '#476258'))
  })
  k.box(0.97, 1.03, 0.021, 1.08, 2.48, 0.084, white)
  for (let i = 0; i < 6; ++i) k.box(0.57 + i * 0.16, 1.03, 0.066, 0.012, 2.4, 0.014, '#b0a997')
  k.box(0.97, 2.29, 0.067, 1.27, 0.074, 0.16, wood)
  for (const x of [5.31, 6.37]) glazedLeaf(k, x, 0.1, -0.13, 1.065, 2.38, wood, 0.79, 0.36, 1.86)
  for (const x of porchPosts) {
    k.box(x, 1.13, 1.34, 0.18, 2.94, 0.18, wood)
    k.box(x, 0.04, 1.34, 0.26, 0.38, 0.26, 'stock:#eedbbe')
  }
  k.box(5.84, 2.5, 1.41, 3.52, 0.2, 0.31, wood)
  k.box(5.84, 2.61, 0.73, 3.33, 0.057, 1.48, wood)
}

function returns(k: Kit) {
  const lights = [26.18, 28.75].map((x) => opening(x, 1.52, 0.71, 2.31))
  wall(k, 22.22, 30.89, base, 2.74, lights)
  for (const o of lights) sash(k, o, '#495049')
  k.box(23.87, 0.96, 0.04, 1.61, 2.62, 0.092, '#45382d')
  k.box(23.87, 1.11, 0.096, 0.042, 2.31, 0.036, wood)
  k.box(31.69, 1.11, -3.06, 1.6, 3.63, 6.12, lime)
  k.at(0, 0, -4.15, -Math.PI / 2, () => {
    wall(k, -4.15, 4.15, base, 2.84)
    for (const x of [-0.05, 0.96]) sashWindow(k, x, 4.43, 0.018, 1.01, 1.23, 3, white)
    k.box(0.454, 3.78, 0.07, 2.17, 0.075, 0.177, 'honedStone:#b8b4ab')
    k.box(1.8, 4.72, 0.108, 0.16, 0.24, 0.193, '#c6a049')
  })
  for (const [x, turn, top] of [
    [8, -1, 4.72],
    [22.22, 1, 4.72],
    [30.89, 1, 2.74],
  ]) {
    k.at(x, 0, -4.15, (turn * Math.PI) / 2, () => wall(k, -4.15, 4.15, base, top))
  }
  k.at(0, 0, -8.3, Math.PI, () => {
    for (const [left, right, h] of [
      [0, 8, 2.84],
      [8, 22.22, 4.72],
      [22.22, 30.89, 2.74],
    ]) {
      wall(k, -right, -left, base, h)
      for (let x = left + 1.37; x < right - 0.75; x += 2.54)
        if (x < 8.46 || x > 14.8) sashWindow(k, -x, 1.59, 0.012, 1.16, 1.44, 3, white)
    }
  })
  k.box(11.63, 1.43, -11.875, 6.34, 4.34, 7.15, lime)
  k.at(11.63, 0, -15.45, Math.PI, () => {
    for (const x of [-1.48, 1.48]) sashWindow(k, x, 1.57, 0.01, 1.76, 1.82, 4, white)
    sashWindow(k, 0, 4.81, 0.012, 1.26, 1.28, 3, white)
  })
}

export default {
  id: 'w108883430',
  name: 'The Red Lion, Grantchester',
  aliases: ['Red Lion, Grantchester', '33 High Street, Grantchester'],
  view: [-1507.2, 2642.28, -1499.64, 2634.47, 3.28],
  eaves: 4.72,
  roofRise: 5.12,
  roof: straw,
  wall: lime,
  mass(k, site) {
    if (site.points.length !== 14) return false
    const floor = foundationLevel(site)
    const grade = (x: number, z: number) =>
      k.scope === 'building' ? 0 : terrainHeight(...pubPoint(x, z)) - floor + 0.028
    k.at(origin[0], 0, origin[1], yaw, () => {
      pubRoofs(k)
      returns(k)
      porch(k)
      taproom(k)
      upperFront(k)
      publicBar(k, grade)
      // The narrow apron between the porch and w951685517 follows the lane.
      terrain(k, () => {
        k.convexGround(
          [
            [0, 0],
            [0, 2.21],
            [17.94, 1.47],
            [17.94, 0],
          ],
          0.029,
          'herringbone:#c4a17b'
        )
        k.convexGround(
          [
            [0, 2.21],
            [0, 2.32],
            [17.94, 1.58],
            [17.94, 1.47],
          ],
          0.029,
          'brick:#b96645'
        )
      })
      for (const x of [1.69, 10.43, 12.69, 14.95, 25.02, 27.46]) {
        basket(k, x, 2.12, 0.42)
        flowers(k, x, 2.13, 0.51, x < 2 ? 0.94 : 0.68)
      }
      for (const x of porchPosts) {
        k.at(x, 0, 1.34, 0, () => basket(k, 0, 1.93, 0.31))
        flowers(k, x, 1.93, 1.71, 0.87)
      }
      for (const [x, z] of boards)
        k.at(x, grade(x, z), z, -0.85, () => {
          for (const s of [-1, 1]) {
            k.box(s * 0.312, 0.56, 0, 0.044, 1.12, 0.054, iron)
            k.box(s * 0.312, 0.54, -0.16, 0.044, 1.124, 0.045, iron, 0.29)
          }
          k.box(0, 0.64, 0, 0.61, 0.94, 0.039, '#2b3032')
          k.sign(0, 1.015, 0.023, 0.58, 0.159, 'The Red Lion', white, '#353433', 0, {
            font: 'cursive',
            border: false,
          })
          for (let i = 0; i < 6; i++)
            panel(k, 0, 0.846 - i * 0.099, 0.024, 0.24 + 0.079 * (i % 3), 0.02, '#bdb6a4')
        })
    })
    return true
  },
} satisfies BuildingDetail
