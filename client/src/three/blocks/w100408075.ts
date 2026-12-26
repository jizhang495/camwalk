import type { Kit } from '../kit'
import {
  block,
  bracket,
  curve,
  deck,
  face,
  glazing,
  punched,
  rect,
  soffit,
  spandrel,
} from '../regional/judgeParts'
import { bays, merlons } from '../regional/leysParts'
import type { P3 } from '../regional/placeParts'
import {
  ashlar,
  balustrade,
  burroughBrick,
  burroughTile,
  corniceLevel,
  greyLead,
  ketton,
  mid,
  pale,
  panels,
  reveal,
  ribbon,
  ridgeLevel,
  sash,
  slope,
  surround,
  wall,
} from './peterhouse'
import type { BuildingDetail } from './types'

// The 1709 walk has a fourth arch to First Court, behind the end of Old
// Court's north range. The lower three bays share their imposts and gallery
// levels with the opposite 1711 walk (w100408076).
const spring = 2.15,
  floor = 3.75,
  eaves = 6.2

function arcade(k: Kit, w: number, base: number, west: boolean) {
  const n = west ? 3 : 4,
    pitch = w / n,
    half = pitch / 2 - 0.31
  for (const c of bays(0, w, n)) {
    const head = curve(c, spring, half, half, 10)
    rect(k, c - pitch / 2, c - half, spring, floor, 0, ashlar)
    rect(k, c + half, c + pitch / 2, spring, floor, 0, ashlar)
    spandrel(k, head, floor, 0, ashlar)
    soffit(k, head, 0.04, -0.48, ashlar)
    ribbon(k, head, curve(c, spring, half + 0.11, half + 0.11, 10), 0.05, pale)
    bracket(k, c, 0.18, [spring + half - 0.07, spring + half + 0.22], [0.04, 0.13], pale)
    // The map ends both paths at the walk. A low chain between the piers
    // marks this limit while preserving the view from court to court.
    const chain = curve(c, 0.88, half + 0.06, 0.19, 6)
    for (let i = 1; i < chain.length; i++) {
      const [x, y] = chain[i - 1],
        [u, v] = chain[i]
      k.rod(x, 1.76 - y, -0.066, u, 1.76 - v, -0.066, 0.021, '#3e403c', 5)
    }
    if (west) block(k, [c - half, c + half], [base, 0.09], [-0.49, 0.194], ashlar, 'ft')
    const light = { y: 4.27, w: 1.15, h: 1.42 }
    punched(k, [c - pitch / 2, c + pitch / 2], [floor, eaves], 0, c, [light], pale, 0.15, ashlar)
    glazing(k, [c - 0.575, c + 0.575], [light.y, light.y + light.h], -0.15, ashlar, 'leaded:#404e5b', {
      posts: [0.5],
      edge: 0.025,
      bar: 0.09,
    })
    surround(k, c, light, pale)
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.min(w - 0.2, Math.max(0.2, i * pitch))
    k.box(x, (base + spring) / 2, -0.24, 0.55, spring - base, 0.48, ashlar)
    block(k, [x - 0.344, x + 0.344], [base, 0.78], [-0.54, 0.147], ashlar, 'flrtb')
    rect(k, x - 0.205, x + 0.205, 0.12, 0.67, 0.16, reveal)
    rect(k, x - 0.156, x + 0.156, 0.17, 0.62, 0.175, pale)
    k.box(x, spring - 0.072, -0.21, 0.7, 0.15, 0.62, pale)
    k.cyl(x, 2.12, 0.047, 0.146, 0.183, 2.68, ashlar, 8)
    for (const y of [0.82, 3.47]) k.box(x, y, 0.046, 0.45, 0.14, 0.388, pale)
    bracket(k, x, 0.28, [3.51, floor], [0, 0.27], pale)
  }
  block(k, [0, w], [floor, floor + 0.2], [0, 0.22], pale, 'ftu')
  block(k, [0, w], [5.93, 6.02], [0, 0.1], ashlar, 'ftu')
  if (west) merlons(k, [0, w], eaves, { wall: pale, cap: pale, pitch: 1.35, high: 0.5 })
  else block(k, [0, w], [eaves - 0.08, eaves], [-0.4, 0.12], pale, 'ftu')
}

export default {
  id: 'w100408075',
  name: 'Peterhouse north gallery',
  view: [87.3, 321.1, 68.046, 323.751, 5.1],
  wall: pale,
  roof: greyLead,
  eaves,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 14) return false
    wall(k, site, 7, 3, (w, base) => arcade(k, w, base, true))
    wall(k, site, 2, 0, (w, base) => arcade(k, w, base, false))
    const walk = [p[9], p[0], p[2], p[3]]
    face(
      k,
      walk.map(([x, z]): P3 => [x, floor + 0.032, z]),
      '#cabda0'
    )
    deck(k, walk, eaves, greyLead)

    // The much higher northern end of PET012 belongs visually to
    // Burrough's. Its exposed returns show brickwork over Old Court.
    wall(k, site, 13, 11, (w, base) => {
      rect(k, 0, w, base, corniceLevel, 0, burroughBrick)
      for (const y of [0.73, 4.38]) block(k, [0, w], [y, y + 0.16], [0, 0.09], ashlar, 'ftu')
      balustrade(k, w, false)
    })
    wall(k, site, 11, 9, (w, base) => {
      rect(k, 0, w, base, corniceLevel, 0, burroughBrick)
      balustrade(k, w, true)
    })
    wall(k, site, 9, 0, (w, base) => {
      const door = { y: 0.06, w: 1.25, h: 2.55, rise: 0.56 }
      punched(k, [0, w], [base, eaves], 0, w / 2, [door], ketton, 0.2, reveal)
      panels(k, w / 2, 0.06, 1.25, 2.1, -0.2, 3, '#40372f', '#251e19')
      rect(k, w / 2 - 0.625, w / 2 + 0.625, 2.14, 2.61, -0.212, 'glass:#2e373b')
      for (const c of bays(0, w, 2)) {
        const top = { y: 10.1, w: 1.07, h: 1.59 }
        punched(k, [c - w / 4, c + w / 4], [eaves, corniceLevel], 0, c, [top], burroughBrick)
        surround(k, c, top, ashlar, true)
        sash(k, c, top, -0.16)
      }
      balustrade(k, w, true)
    })
    wall(k, site, 0, 13, (w, base) => rect(k, 0, w, base, corniceLevel, -0.06, burroughBrick))
    const join = mid(p[0], p[13]),
      hip = mid(mid(p[11], p[9]), join)
    slope(k, [p[9], p[0]], [join, hip], corniceLevel, ridgeLevel, burroughTile)
    slope(k, [p[13], p[11]], [hip, join], corniceLevel, ridgeLevel, burroughTile)
    slope(k, [p[11], p[9]], [hip], corniceLevel, ridgeLevel, burroughTile)
    return true
  },
} satisfies BuildingDetail
