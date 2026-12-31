import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { lights, onFront, opening, sill, slope, wall, type Site } from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import { masonry, tile, wallAtDepth, wing } from '../regional/lammasWing'
import type { BuildingDetail } from './types'

// Lammas Court, completed in 1982. Two long gables and a lower link.
// The street elevation is visible from the end of Newnham Croft Street.
// Windows facing the private gardens are estimates from that frontage.
// https://www.greatercambridgeplanning.org/media/qmdhk1wj/south-newnham-evidence-base-for-development-policies.pdf#page=36

function street(k: Kit, s: Site) {
  const p = s.ring
  const front = wallAtDepth(p[37], p[0], p[35][1]),
    back = wallAtDepth(p[37], p[0], p[2][1])
  const { windows, projection } = wing(k, s, p[30], front, back, p[7], -8.538)
  windows(p[30], p[31], true)
  projection(p[31], p[32], p[33], p[34], 'front')
  windows(p[34], p[35], true)
  projection(p[35], p[36], p[37], front, 'entry')
  projection(back, p[0], p[1], p[2])
  windows(p[2], p[3])
  projection(p[3], p[4], p[5], p[6])
  windows(p[6], p[7])
}

function garden(k: Kit, s: Site) {
  const p = s.ring
  const end = wallAtDepth(p[8], p[9], p[11][1])
  const { windows, projection } = wing(k, s, p[17], p[26], end, p[16], -9.185)
  windows(p[17], p[18])
  projection(p[18], p[19], p[20], p[21], 'front')
  windows(p[21], p[22], true)
  projection(p[22], p[23], p[24], p[25], 'front')
  windows(p[25], p[26])
  projection(end, p[9], p[10], p[11])
  windows(p[11], p[12])
  projection(p[12], p[13], p[14], p[15])
  windows(p[15], p[16])
  link(k, s, end)
}

// The crest drops to about 5.5 m at the elbow in the EA composite.
function link(k: Kit, s: Site, end: Vec2) {
  const p = s.ring,
    eaves = 2.621
  const outline = [end, p[26], p[27], p[28], p[29], p[7], p[8]]
  const peak: Point = [20.08, 5.38, -10.16]
  for (const [i, a] of outline.entries()) {
    const b = outline[(i + 1) % outline.length]
    slope(k, s, [[a[0], eaves, a[1]], [b[0], eaves, b[1]], peak], coat(tile), eaves)
  }
  // The gables and the rear projection close the other three sides.
  for (const [a, b] of [
    [p[26], p[27]],
    [p[27], p[28]],
    [p[28], p[29]],
    [p[7], p[8]],
  ]) {
    const w = length(a, b)
    const ops = w > 4 ? [opening(w / 2, 3.136, 0.711, 2.177)] : []
    wall(k, s, a, b, { tops: eaves, bands: masonry, ops }, () => {
      for (const o of ops) {
        lights(k, o, { parts: 4, frame: '#e7e3d9' })
        sill(k, o, '#847660')
      }
      k.box(w / 2, eaves - 0.061, 0.041, w, 0.122, 0.087, '#463936')
    })
  }
}

export default {
  id: 'w174752208',
  name: 'Lammas Court',
  view: [-498.94, 889.42, -484.36, 897.62, 2.876],
  wall: 'stock:#ae9679',
  roof: tile,
  eaves: 5.03,
  roofRise: 2.673,
  mass(k, building) {
    if (building.points.length !== 38) return false
    onFront(k, building, 36, (s) => street(k, s))
    onFront(k, building, 19, (s) => garden(k, s))
    return true
  },
} satisfies BuildingDetail
