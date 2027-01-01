import type { Kit } from '../kit'
import { lights, onEdge, opening, sill, wall, type Site } from '../regional/gwydirParts'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat, panel } from '../regional/homeFinish'
import { aluminium, facultyBlock } from './aruCampus'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

const stone = '#c9bdab'
const conduit = 'metal:#252528'

// First room above the covered bay. The strip light and the bright
// transom are visible across the passage in the fabricator's photograph.
// https://otherfabrications.com/annie-cattrell-transformation/
function room(k: Kit, x: number, floor: number) {
  const y = floor + 1.38
  k.box(x, y, -3.97, 3.227, 2.837, 0.104, '#8c857e')
  for (const dx of [-1.588, 1.588]) k.box(x + dx, y, -2.014, 0.092, 2.837, 3.951, '#acaba2')
  for (const h of [floor, floor + 2.788]) k.box(x, h, -2.014, 3.176, 0.078, 3.941, '#b6ae9e')
  k.box(x, floor + 2.707, -1.521, 1.335, 0.063, 0.341, 'light:#f4efda')
  k.box(x, floor + 0.787, -1.082, 2.107, 0.066, 0.944, '#a08970')
  k.box(x, floor + 0.387, -1.157, 1.616, 0.774, 0.343, '#4d4941')
  k.box(x + 0.583, floor + 1.129, -1.072, 0.637, 0.361, 0.064, aluminium)
  k.box(x + 0.583, floor + 0.925, -1.032, 0.072, 0.216, 0.061, aluminium)
}

function arcade(k: Kit, s: Site) {
  const face = blockPlans.get(s.site.id)!.volumes[0].walls.find((w) => w.source.includes(4))!
  // This opening also cuts the collision floor and locates its post.
  const bay = face.openings.find((o) => o.letter === 'U')!
  const foot = s.foot(s.ring[4], s.ring[5])
  const gap = opening(bay.x, bay.w, foot, bay.top, bay.deep, stone)
  const panes = face.openings.filter((o) => o.letter === 'W')
  const ops = panes.map((o) => opening(o.x, o.w, o.low, o.top, 0.179))
  const bond = coat('brick:#95533b')
  wall(
    k,
    s,
    s.ring[4],
    s.ring[5],
    {
      tops: 9.19,
      bands: [
        [2.471, coat('brick:#854930')],
        [2.742, coat('render:#c6b19b')],
        [9.19, bond],
      ],
      ops: [gap, ...ops],
    },
    (w) => {
      const { x, top, deep } = gap
      panel(k, x - gap.w / 2, x + gap.w / 2, foot, top, -deep, bond, 0, 0.53, 0.81)
      k.box(x, (foot + top) / 2, -0.18, 0.196, top - foot, 0.217, stone)
      k.box(x, (foot + 0.128) / 2, -0.18, 0.212, 0.128 - foot, 0.234, conduit)
      k.box(w / 2, 2.52, 0.021, w, 0.103, 0.072, stone)
      k.box(w / 2, 8.78, 0.014, w, 0.077, 0.054, '#6c4636')
      k.box(w / 2, 9.19, -0.042, w + 0.093, 0.073, 0.216, aluminium)
      const pipe = x - 0.255
      k.cyl(pipe, 5.577, 0.099, 0.071, 0.071, 6.118, conduit, 7)
      k.box(pipe, 8.557, 0.092, 0.346, 0.281, 0.221, stone)
      k.box(pipe, 8.494, 0.127, 0.211, 0.235, 0.216, conduit)
      k.rod(pipe, 2.53, 0.099, x, 2.337, 0.042, 0.071, conduit, 7)
      k.cyl(x, (foot + 2.351) / 2, 0.044, 0.071, 0.071, 2.351 - foot, conduit, 7)
      for (const [i, o] of ops.entries()) {
        const teaching = o.x < 7.34
        if (teaching) room(k, o.x, panes[i].level)
        lights(k, o, {
          frame: stone,
          parts: 2,
          transom: o.top - 0.434,
          glass: teaching ? clearPane : undefined,
        })
        sill(k, o, '#796457', 0.067, 0.069)
        k.box(o.x, o.top + 0.047, -0.058, o.w + 0.024, 0.094, 0.166, stone)
      }
      k.box(4.882, 5.532, 0.119, 0.312, 0.139, 0.258, stone)
      k.box(4.882, 5.447, 0.123, 0.262, 0.055, 0.226, 'light:#dfd5b5')
    }
  )
  onEdge(k, s.ring[3], s.ring[4], (w) => k.box(w / 2, 2.604, 0.014, w, 0.269, 0.087, stone))
}

export default {
  id: 'w1211304443',
  name: 'Mumford Building',
  view: [1186.585, 46.241, 1194.442, 55.472, 5.3688],
  mass(k, site) {
    return facultyBlock(k, site, 4, [4], (s) => arcade(k, s))
  },
} satisfies BuildingDetail
