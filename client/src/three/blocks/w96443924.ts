import type { Kit } from '../kit'
import { cornerRoom, pendant } from '../regional/hillsDisplay'
import { onSite } from '../regional/hillsVillas'
import { blockPlans, type Wall } from '../regional/homeBlockPlan'
import { casement, type Hole } from '../regional/homeFronts'
import { between } from '../regional/homeModern'
import { lattice } from '../regional/regentShopParts'
import { opening, panel } from './botolphMasonry'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// Cambridge Manor, 33 Milton Road. The entrance and reception turn the
// corner while the upper windows and private ground floor rooms stay shut.
// https://www.geograph.org.uk/photo/3104745
// https://www.tlccare.co.uk/wp-content/uploads/2020/08/20220913_125626-2.jpg
const metal = '#3e3d43'
const ivory = '#edece4'
const buff = '#d5c49f'
const glass = 'plateGlass:#9aaeb1'
const floor = 0.248
const head = 2.782

function boards(k: Kit, wall: Wall) {
  // Keep the dark laps out of the window reveals, including the corner
  // lights which have a lower sill. The panels are on the surveyed wall.
  const windows = wall.openings.filter((o) => o.floor > 0).map((o): Hole => ({ ...o, kind: 'window' }))
  for (const { x0, x1, y0, y1, finish } of wall.patches) {
    if (!finish.startsWith('board:')) continue
    for (let y = y0 + 0.156; y < y1; y += 0.156)
      for (const [l, r] of between(x0, x1, y - 0.005, y + 0.005, windows))
        panel(k, (l + r) / 2, y, 0.025, r - l, 0.011, '#373338')
  }
}

// Use the study's sill and bay widths for ordinary closed casements.
// Only the four wide ground-floor lights look into the reception.
function lower(k: Kit, wall: Wall, front: boolean) {
  for (const o of wall.openings) {
    if (o.floor) continue
    const { x, w, low, top } = o
    if (o.letter !== 'W') {
      casement(k, x, low, w, top - low, -0.064, 2, 'top', ivory, Math.floor(x))
      k.box(x, low - 0.028, 0.023, w + 0.096, 0.058, 0.162, ivory)
      continue
    }
    const door = front && x < 40
    const depth = door ? 1.273 : 0.043
    lattice(k, opening(x, w, floor, head, depth), door ? 3 : Math.round(w / 1.187), 1, ivory, glass)
    if (door) {
      for (const [i, name] of ['Cambridge', 'Manor'].entries())
        k.sign(
          x - w / 2 + 0.024,
          2.211 - i * 0.253,
          -0.697,
          i === 0 ? 1.227 : 0.803,
          0.208,
          name,
          'transparent',
          '#382924',
          Math.PI / 2,
          { border: false, font: 'Georgia, serif' }
        )
      k.box(x, floor - 0.032, -0.613, w, 0.064, 1.458, '#aaa49a')
      k.box(x, head + 0.011, -0.633, w, 0.071, 1.412, '#b9b099')
      for (const side of [-1, 1]) {
        k.box(x + side * (w / 2 + 0.013), 1.49, -0.648, 0.046, 2.628, 1.293, buff)
        k.box(x + side * 0.417, 1.379, -1.167, 0.031, 0.643, 0.038, metal)
      }
    }
  }
}

function entrance(k: Kit) {
  for (const x of [22.611, 28.737, 36.83, 38.515, 41.128]) {
    k.cyl(x, 3.064, 0.117, 0.079, 0.079, 0.329, metal, 8)
    k.cyl(x, 2.897, 0.117, 0.066, 0.066, 0.018, '#f1e0b8', 8)
  }

  k.at(0, floor, 0, 0, () => {
    cornerRoom(
      k,
      [
        [36.312, 0],
        [42.132, 0],
        [42.088, -7.689],
        [36.312, -7.689],
      ],
      2,
      2.584,
      '#e5daca',
      '#b5ac99'
    )
    // A desk facing the vestibule and a small seating area behind
    // the clear corner. An opaque partition closes the private corridor.
    k.at(38.624, 0, -5.327, 0, () => counter(k, 2.713, '#856349', buff))
    for (const x of [37.482, 38.537, 39.594]) {
      panel(k, x, 1.655, -7.673, 0.879, 1.623, '#796143')
      panel(k, x, 1.655, -7.666, 0.813, 1.555, '#9c8967')
      pendant(k, x, -5.341, 2.578, '#bc915c')
    }
    for (const z of [-1.023, -3.116]) {
      k.box(40.983, 0.289, z, 0.863, 0.462, 0.781, '#60544a')
      k.box(40.983, 0.628, z + (z < -2 ? -0.338 : 0.338), 0.861, 0.493, 0.174, '#706456')
    }
    k.cyl(40.983, 0.439, -2.083, 0.418, 0.418, 0.064, '#896b48', 12)
    k.cyl(40.983, 0.226, -2.083, 0.046, 0.069, 0.439, metal, 8)
  })
}

const manor: BuildingDetail = {
  id: 'w96443924',
  name: 'Cambridge Manor Care Home',
  aliases: ['Cambridge Manor', '33 Milton Road'],
  view: [581.3, -1358.27, 573.98, -1359.63, 2.07],
  extra(k, b) {
    const plan = blockPlans.get(b.id)!
    if (plan.far) return
    for (const i of [6, 7]) {
      const wall = plan.volumes[0].walls.find((w) => w.source[0] === i)!
      onSite(k, b.points[i], b.points[i + 1], () => {
        boards(k, wall)
        for (const { x, w, low, top, letter } of wall.openings) {
          if (letter !== 'F') continue
          const corner = i === 6 ? wall.bays.at(-1)! : 0
          const edge = x + ((i === 6 ? 1 : -1) * w) / 2
          k.box(
            (edge + corner) / 2,
            (low + top) / 2,
            0.021,
            Math.abs(edge - corner) + 0.013,
            top - low,
            0.034,
            ivory
          )
        }
        lower(k, wall, i === 6)
        if (i === 6) entrance(k)
      })
    }
  },
}
export default manor
