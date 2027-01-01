import type { Vec2 } from '../../geo'
import { walls } from '../regional/placeParts'
import { buff } from '../regional/wolfsonCourtEastParts'
import { bend, eaves as h, fieldWall, passage } from '../regional/wolfsonFieldParts'
import { cap, deck, from, lead, metal, range, rect, shell } from '../regional/wolfsonParts'
import type { BuildingDetail } from './types'

// R Block, on the north side of the Western Field, Wolfson College.
// Two paths to the service drive pass below the accommodation and are gated.
// The student guide distinguishes R East and R West. S adjoins R West.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-students
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=16
// https://www.cambridge-colleges.co.uk/wolfson-college/
// December 2019 Environment Agency lidar. The main ridge is about 10.3 m
// above ground, with a shorter rise to 11.6 m above the north return.
// Estimated gate fittings, room views, returns and north side.
const mid = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [(x + u) / 2, (z + v) / 2]

const model: BuildingDetail = {
  id: 'w137260099',
  name: 'R Block, Wolfson College',
  partOf: 'w24620505',
  view: [-1201.5, 586.5, -1203.5, 570.3, 4.5],
  wall: buff,
  roof: metal,
  eaves: h,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 18) return false
    // The two paths w117300010 and w137260131 end at opposite corners.
    const knuckle = [...p.slice(6), ...p.slice(0, 3)]
    walls(
      k,
      site,
      h,
      ({ w }, base, i) => {
        if (i === knuckle.length - 1) return
        if (i === 7 || i === 13) return bend(k, w)
        k.box(0, (h - 0.3 + base) / 2, -0.1, w + 0.02, h - 0.3 - base, 0.2, buff)
        k.box(0, h - 0.36, -0.06, w + 0.2, 0.72, 0.34, lead)
        if (w > 3.5)
          k.at(-w / 2, 0, 0, 0, () => range(k, w, w > 3.8 ? 'w' : 'n', { h, storey: 2.7, bare: true }))
      },
      knuckle
    )
    deck(k, knuckle, h, metal)
    const [x, z] = mid(p[1], p[2]),
      [u, v] = mid(p[13], p[14])
    k.at(x, 0, z, Math.atan2(x - u, z - v), () => passage(k, 1.612, Math.hypot(u - x, v - z), 'S'))
    from(k, p[2], p[3], (w) => {
      shell(k, rect(0, w, -13.3, 0), [-0.35, h], buff, [
        null,
        (d) => range(k, d, 'w..w', { h, storey: 2.7 }),
        null,
        null,
      ])
      // w117300026 and w137260117 meet the second opening.
      const gateAt = 19.942
      fieldWall(k, w, 5, { count: 11, bays: [1], gateAt, studies: [3, 5, 8], pipes: [3, 5, 9] })
      k.at(w, 0, -13.3, Math.PI, () =>
        fieldWall(k, w, 1, { count: 11, bays: [9], gateAt: w - gateAt, studies: [], pipes: [1, 6] })
      )
      k.at(gateAt, 0, 0, 0, () => passage(k, 2.036, 13.3, 'R'))

      // The end stands out behind the knuckle.
      k.box(-0.15, (h - 0.35) / 2, -12.1, 0.3, h + 0.35, 2.4, buff)
      from(k, [-0.3, -13.3], [-0.3, -10.9], (d) => range(k, d, '.', { h, bare: true }))
      cap(k, [-0.3, w, -13.3, 0], 'x', {
        eaves: h + 0.02,
        ridge: 10.435,
        finish: metal,
        wall: lead,
        hips: [5, 5],
        over: 0.16,
        trim: lead,
      })
      // The second ridge ends on the north wall. Its line is visible
      // across nine consecutive rows in the one-metre surface model.
      cap(k, [12.94, 18.374, -13.3, -3.575], 'z', {
        eaves: 9.158,
        ridge: 11.435,
        finish: metal,
        wall: buff,
        hips: [0, 3.373],
        over: 0.11,
        trim: lead,
      })
    })
    return true
  },
}
export default model
