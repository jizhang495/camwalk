import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/lasdunRange'
import { sheet, walls, type P3 } from '../regional/placeParts'
import { clinicalDoor, cream, hip, lights, louvres, pipe, point, rain, wall } from './vetSchoolRanges'
import type { BuildingDetail } from './types'

// Cancer Therapy Unit. Three low pitched roofs and the higher flat east
// end measured independently on the Environment Agency 2022 composite.
const eaves = 3.18,
  bunker = 4.85,
  brick = 'brick:#b97658',
  eastBrick = 'brick:#a55f4a',
  roof = 'slate:#736960'
const at = (x: number, d: number, h = eaves): P3 => [
  -2031.3 + x * 0.98953 + d * 0.14431,
  h,
  -683.1 + x * 0.14431 - d * 0.98953,
]

function roofs(k: Kit, site: Feature) {
  const p = site.points
  flatRoof(k, p, eaves - 0.056, 'metal:#6a6f6c')
  // Split the long walls where the taller flat-roofed extension begins.
  const seam: Vec2 = [p[3][0] + 0.59 * (p[4][0] - p[3][0]), p[3][1] + 0.59 * (p[4][1] - p[3][1])]
  const rear: Vec2 = [p[5][0] + 0.644 * (p[6][0] - p[5][0]), p[5][1] + 0.644 * (p[6][1] - p[5][1])]
  const east = [seam, p[4], p[5], rear]
  walls(
    k,
    site,
    bunker,
    ({ w }) => {
      wall(k, w, eaves, bunker, eastBrick)
      k.box(0, bunker - 0.008, 0.025, w + 0.112, 0.16, 0.236, 'metal:#9f9e96')
      k.box(0, bunker - 0.219, 0.013, w + 0.049, 0.092, 0.131, 'brick:#875141')
    },
    east
  )
  flatRoof(k, east, bunker, 'metal:#757978')

  // The principal ridge is set back eight metres on the broad western
  // half. A lower ridge meets it at the turn into the narrow north link.
  const end: Vec2 = [-2028.956, -699.125]
  const [a, b, c, d, e, g] = [p[3], seam, rear, p[6], p[7], end].map((v) => point(v, eaves))
  const l = at(2.73, 8.21, 6.06),
    r = at(8.56, 8.21, 6.06),
    u = at(12.39, 6.12, 5.31),
    t = at(15.71, 6.12, 5.31),
    j = at(10.46, 0)
  for (const slope of [
    [a, j, r, l],
    [j, b, t, u],
    [j, u, r],
    [b, c, t],
    [c, d, u, t],
    [d, r, u],
    [d, e, r],
    [e, g, l, r],
    [g, a, l],
  ])
    sheet(k, slope, roof)
  for (const [from, to] of [
    [l, r],
    [r, u],
    [u, t],
  ])
    k.rod(...from, ...to, 0.092, roof, 6)
  k.rod(...d, ...r, 0.061, rain, 5)
  hip(k, [p[1], p[2], end, p[16]], eaves, at(-8.92, 12.61, 4.31), at(-0.39, 12.61, 4.31), roof)
  hip(k, p.slice(10, 14), eaves, at(8.55, 20.32, 5.28), at(8.55, 21.78, 5.28), roof)
}

export default {
  id: 'w164365627',
  name: 'Veterinary Cancer Therapy Unit (The Bunker)',
  partOf: 'w129857426',
  view: [-2018.16, -655.555, -2014.491, -680.709, 2.16],
  wall: brick,
  roof,
  eaves,
  roofRise: 6.06 - eaves,
  mass(k, site) {
    if (site.points.length !== 20) return false
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      const west = i === 3 ? -w / 2 : i === 5 ? w / 2 : 0
      const split = i === 3 ? w * 0.59 : i === 5 ? w * 0.356 : w
      const low = i === 3 ? west + split / 2 : i === 5 ? west - split / 2 : 0
      const east = i === 3 ? split / 2 : -split / 2
      if (i === 3 || i === 5) {
        // Butt the two brick colours together without the usual corner allowance.
        const y = (base + eaves) / 2
        k.box(low, y, -0.11, split, eaves - base, 0.22, brick)
        k.box(east, y, -0.11, w - split, eaves - base, 0.22, eastBrick)
      } else wall(k, w, base, eaves, i === 4 ? eastBrick : brick)
      if (i !== 4) {
        k.box(low, eaves - 0.121, 0.061, split + 0.053, 0.207, 0.199, cream)
        k.box(low, eaves - 0.04, 0.139, split + 0.133, 0.109, 0.157, rain)
      }
      if (i === 3) {
        // South approach from Charles Babbage Road. Retain the largely
        // blank end and the step in the roof over the reception range.
        clinicalDoor(k, site, face, west + 7.68, 1.86)
        k.box(west + 7.68, 2.355, 0.325, 3.96, 0.154, 0.874, 'metal:#6b726d')
        for (const u of [1.89, 4.69, 10.73, 14.31, 17.74])
          lights(k, west + u, 0.827, u < 12 ? 1.77 : 2.03, 1.421, 3, 2, Math.floor(u))
        for (const u of [0.44, 12.35, 19.63]) pipe(k, west + u, base, 3.12)
        for (const u of [20.33, 33.67]) pipe(k, west + u, base, bunker - 0.16)
        louvres(k, west + 30.77, 1.04, 1.27, 0.68)
      } else if (i === 1) {
        for (const x of [-3.73, 0.45, 3.65]) lights(k, x, 0.912, 1.86, 1.412, 3, 2, x > 0 ? 1 : 0)
        pipe(k, -1.48, base, 3.12)
      } else if (i === 2) {
        clinicalDoor(k, site, face, -2.15, 1.24)
        lights(k, 1.86, 1.14, 2.11, 1.23, 3, 2, 2)
        pipe(k, 3.95, base, 3.12)
      } else if (i === 4) {
        pipe(k, w / 2 - 0.298, base, bunker - 0.13)
        louvres(k, 2.994, 1.96, 1.73, 0.88)
      } else if (i === 5) {
        clinicalDoor(k, site, face, low + 1.09, 1.797, 'enamel:#636d72')
        lights(k, low - 1.818, 1.467, 1.845, 1.02, 3, 2, 2)
        pipe(k, west - 0.284, base, 3.094)
        louvres(k, -7.1, 2.169, 1.64, 0.891)
      } else if (i === 6 || i === 12) {
        louvres(k, 0, 1.964, 1.226, 0.741)
      } else if (i === 10 || i === 11) {
        for (const x of [-1.86, 1.86]) lights(k, x, 1.346, 1.716, 1.086, 2, 2, i)
        pipe(k, w / 2 - 0.244, base, 3.143)
      } else if (i === 15) {
        for (const x of [-5.64, 1.82, 5.869]) lights(k, x, 1.46, 1.774, 0.927, 2, 2, 1)
        pipe(k, 7.95, base, 3.143)
      } else if (i === 18) clinicalDoor(k, site, face, 0, 1.097)
    })
    roofs(k, site)
    return true
  },
} satisfies BuildingDetail
