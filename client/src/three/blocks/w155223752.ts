import type { Kit } from '../kit'
import { diaper, oxblood, russet, terra, tiles, tracery } from '../regional/girtonJoinery'
import { naveLight, sanctuary } from '../regional/girtonSanctuary'
import { sheet, walls, type P3 } from '../regional/placeParts'
import { climber, hole, level, pierced, quad, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// The two differently pitched gables meet above the short square chancel.
// The 2018 interior confirms three stained lights under the single arch.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281926.html
// https://commons.wikimedia.org/wiki/File:Girton_College_Chapel_Window.jpg
const eaves = 7.74,
  ridge = 12.46,
  chancel = 11.51

function buttress(k: Kit, x: number, base: number) {
  k.box(x, (base + 6.36) / 2, 0.164, 0.52, 6.36 - base, 0.412, russet)
  k.box(x, (base + 3.07) / 2, 0.361, 0.58, 3.07 - base, 0.498, diaper)
  k.box(x, 3.13, 0.478, 0.625, 0.178, 0.43, terra, 0.55)
  k.box(x, 6.49, 0.224, 0.583, 0.201, 0.589, terra, 0.69)
  k.box(x, 0.42, 0.324, 0.65, 0.14, 0.711, oxblood)
}

// The short chancel roof runs into the near gable. Only the strip between
// the two slopes is solid masonry above the chancel arch.
function naveRoof(k: Kit, w: number) {
  const b = w / 2
  for (const s of [-1, 1]) {
    const edge = s * 4.9,
      end = s * (b + 0.12)
    sheet(
      k,
      [
        [-end, 7.509, edge],
        [end, 7.509, edge],
        [end, ridge, 0],
        [-end, ridge, 0],
      ],
      tiles
    )
    const verge: P3[] = [
      [b, eaves, s * 4.67],
      [b, eaves, s * 3.69],
      [b, chancel - 0.08, 0],
      [b, ridge, 0],
    ]
    sheet(k, s > 0 ? verge : verge.reverse(), russet)
    for (const x of [-b, b]) k.rod(x, 7.49, edge, x, ridge, 0, 0.111, terra, 6)
    k.box(0, 7.493, edge, w + 0.25, 0.159, 0.139, 'metal:#524b43')
  }
  sheet(
    k,
    [
      [-b, eaves, -4.67],
      [-b, eaves, 4.67],
      [-b, ridge, 0],
    ],
    russet
  )
  k.rod(-b, ridge, 0, b, ridge, 0, 0.093, terra, 8)
  for (let j = 0; j < 30; j++) k.box(((j - 14.5) * w) / 30, ridge + 0.146, 0, 0.095, 0.153, 0.126, terra)
}

function nave(k: Kit, w: number, base: number, count: number) {
  const step = w / count,
    openings: Hole[] = []
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * step
    const g = hole(x, 2.54, 2.68, 3.78, 0.267)
    openings.push(g)
    naveLight(k, g)
    k.box(x, 6.55, 0.024, 2.81, 0.168, 0.195, terra)
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], openings, russet)
  k.at(0, 0, -0.345, Math.PI, () => {
    pierced(k, [-w / 2, w / 2], [0, eaves], openings, 'plaster:#e5d0b1')
    k.box(0, 0.79, 0.043, w, 1.58, 0.138, '#67402d')
    k.box(0, 1.59, 0.139, w, 0.117, 0.132, '#452b23')
  })
  for (let i = 0; i <= count; i++) buttress(k, ((i - count / 2) * (w - 0.64)) / count, base)
  k.box(0, 2.47, 0.041, w, 0.156, 0.2, diaper)
  for (let x = -w / 2 + 0.414; x < w / 2; x += 0.42)
    k.box(x, eaves - 0.294, 0.068, 0.136, 0.192, 0.219, oxblood)
}

function front(k: Kit, w: number, base: number) {
  const half = w / 2,
    b = 1.93,
    shelf = chancel - ((chancel - eaves) * b) / half
  const g = hole(0, 3.55, 3.27, 5.38, 0.314)
  pierced(k, [-b, b], [base, shelf], [g], diaper)
  tracery(k, g, 3, 2.061, 24, diaper)
  k.at(0, 0, -0.451, Math.PI, () => sanctuary(k))
  sheet(
    k,
    [
      [-b, shelf, 0],
      [b, shelf, 0],
      [0, chancel, 0],
    ],
    diaper
  )
  for (const s of [-1, 1]) {
    const l = s < 0 ? -half : b,
      r = s < 0 ? -b : half
    sheet(
      k,
      [
        [l, base, 0],
        [r, base, 0],
        [r, s < 0 ? shelf : eaves, 0],
        [l, s < 0 ? eaves : shelf, 0],
      ],
      diaper
    )
    buttress(k, s * (half - 0.34), base)
    k.box(s * (half - 0.13), 7.04, 0.053, 0.33, 1.54, 0.276, terra)
    const slope = Math.atan2(chancel - eaves, half)
    k.box(
      (s * half) / 2,
      (chancel + eaves) / 2,
      0.089,
      Math.hypot(half, chancel - eaves) + 0.262,
      0.193,
      0.281,
      terra,
      0,
      0,
      -s * slope
    )
    for (const y of [7.69, 8.78, 10.05]) {
      const end = (half * (chancel - y)) / (chancel - eaves),
        start = y > 8.7 ? 0 : 1.92
      k.box((s * (start + end)) / 2, y, 0.019, end - start, 0.193, 0.101, terra)
    }
    sheet(
      k,
      [
        [s * (half + 0.143), eaves - 0.139, -2.218 + s * 2.218],
        [s * (half + 0.143), eaves - 0.139, -2.218 - s * 2.218],
        [0, chancel, -2.218 - s * 2.218],
        [0, chancel, -2.218 + s * 2.218],
      ],
      tiles
    )
  }
  k.cyl(0, 9.489, 0.067, 0.419, 0.419, 0.131, terra, 12, Math.PI / 2)
  k.cyl(0, 9.489, 0.147, 0.321, 0.321, 0.052, 'glass:#303138', 12, Math.PI / 2)
  k.box(0, 9.489, 0.198, 0.066, 0.68, 0.068, terra, 0, 0, 0.71)
  k.box(0, 11.948, 0.07, 0.127, 1.14, 0.136, 'stone:#d9bda3')
  k.box(0, 12.184, 0.07, 0.679, 0.117, 0.142, 'stone:#d9bda3')
  climber(k, [-2.82, 2.68], [base, 3.17], { seed: 752, rooted: true, leaves: 4 })
}

export default {
  id: 'w155223752',
  name: 'Girton College Chapel',
  partOf: 'w155223719',
  view: [-2289.4, -2652.6, -2277.25, -2667.35, 5.55],
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    walls(k, site, eaves, ({ w }, base, i) => {
      if (i === 7) return front(k, w, base)
      if (i === 2) return nave(k, w, base, 3)
      if (i === 4) {
        // The south end of this side shares a wall with Tower Wing.
        quad(k, -w / 2, 0, base, eaves, 0, russet)
        k.at(w / 4, 0, 0, 0, () => nave(k, w / 2, base, 2))
        k.at(0, 0, -4.67, 0, () => naveRoof(k, w))
        return
      }
      quad(k, -w / 2, w / 2, base, eaves, 0, russet)
      if (i === 0 || i === 6) {
        k.box(0, eaves - 0.13, 0.099, w, 0.15, 0.232, 'metal:#564a3c')
        if (i === 0) climber(k, [-w / 2, w / 2], [base, 3.72], { seed: 751, rooted: true, leaves: 4 })
      }
    })
    level(k, site.points, 0.061, 'flags:#aa907b')
    return true
  },
} satisfies BuildingDetail
