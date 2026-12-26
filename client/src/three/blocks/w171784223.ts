import type { Vec2 } from '../../geo'
import { gutter, hood, pipe, side, type Look } from '../regional/conistonHouses'
import { casement } from '../regional/homeFronts'
import { glazed, nineA } from '../regional/places/plans/conistonEnd'
import { alongEdge, coat, inPlan, paintRoofs, pitched, placeOn } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// 9a Coniston Road, a detached house behind the end of the street. No photograph was
// found. The outline is mapped. The Environment Agency survey of 11 December 2019 gives
// a hipped roof with its ridge along the house at 7.6 m, eaves at 5.2 m, a shallow hipped
// wing in the middle of the south side and before it a low glazed end with three facets,
// 2.3 m at its edge and 3.2 m in the middle. It is drawn as a conservatory, which is an
// estimate. So are the brick, the tiles, the place of the door and all windows.
const look: Look = {
  brick: coat('brick:#9a6a55'),
  frame: '#ebe9e2',
  gutter: '#35322f',
  cover: 'concrete:#66493d',
  crest: '#5c4236',
}
const [W, D] = [15.6, 9.3]
const eaves = 5.15,
  fall = 0.53
const main = pitched({
  u: [0, W],
  v: [0, D],
  along: 'u',
  eaves,
  ridge: eaves + (fall * D) / 2,
  hips: [fall, fall],
  out: 0.35,
  cover: look.cover,
  crest: look.crest,
})
const [L, R] = [4.8, 10.25]
/** The wing stands this far before the front. */
const fore = -glazed[0][1]
const wing = pitched({
  u: [L, R],
  v: [-fore, 3.2],
  along: 'v',
  eaves,
  ridge: eaves + (fall * (R - L)) / 2,
  hips: [fall],
  out: 0.35,
  cover: look.cover,
  crest: look.crest,
})
const [sill, plate, crown] = [0.55, 2.25, 3.15]

const house: BuildingDetail = {
  id: 'w171784223',
  name: '9a Coniston Road',
  view: [2013.6, 1673.3, 2010.4, 1657.6, 3.2],
  wall: 'brick:#9a6a55',
  roof: 'slate:#66493d',
  mass(k, b) {
    const place = placeOn(k, b, nineA.a, nineA.b)
    inPlan(k, place, () => {
      paintRoofs(k, place, [main, wing], 0.1)
      const wall = (p: Vec2, q: Vec2, gaps?: Parameters<typeof side>[5], over = { top: eaves }) =>
        side(k, place, p, q, look, gaps, over)
      // South side: the garden rooms, the wing and the door beside it.
      wall(
        [0, 0],
        [L, 0],
        [
          ['glazed', 2.35, 2.4, 3],
          ['window', 2.35, 1.8, 3.75, 4.9, 3],
        ]
      )
      wall([L, 0], [L, -fore])
      wall([L, -fore], [R, -fore], [['window', 2.72, 2.4, 3.75, 4.9, 4]])
      wall([R, -fore], [R, 0])
      wall(
        [R, 0],
        [W, 0],
        [
          ['door', 1.35, 1, '#31473d'],
          ['window', 3.65, 1.8, 0.95, 2.25, 3],
          ['window', 1.35, 0.9, 3.85, 4.9, 1],
          ['window', 3.65, 1.8, 3.75, 4.9, 3],
        ]
      )
      alongEdge(k, [R, 0], [W, 0], () => hood(k, 1.35, 2.78, 1.9, look))
      wall(
        [W, 0],
        [W, D],
        [
          ['window', 2.2, 1.2, 1.0, 2.25, 2],
          ['window', 6.6, 0.9, 3.85, 4.9, 1],
        ]
      )
      wall(
        [W, D],
        [0, D],
        [
          ['window', 2.2, 1.8, 0.95, 2.25, 3],
          ['door', 5.2, 0.9, '#e6e4dc'],
          ['window', 7.4, 1.2, 1.05, 2.25, 2],
          ['window', 11.8, 1.8, 0.95, 2.25, 3],
          ['window', 2.2, 1.8, 3.75, 4.9, 3],
          ['window', 6.4, 0.9, 3.85, 4.9, 1],
          ['window', 9, 0.9, 3.85, 4.9, 1],
          ['window', 13, 1.8, 3.75, 4.9, 3],
        ]
      )
      wall([0, D], [0, 0], [['window', 4.6, 0.9, 3.85, 4.9, 1]])
      for (const [p, q, plane] of [
        [[0, 0], [L - 0.35, 0], main.planes[0]],
        [[R + 0.35, 0], [W, 0], main.planes[0]],
        [[W, 0], [W, D], main.planes[3]],
        [[W, D], [0, D], main.planes[1]],
        [[0, D], [0, 0], main.planes[2]],
        [[L, -fore], [R, -fore], wing.planes[2]],
        [[L, 0], [L, -fore], wing.planes[0]],
        [[R, -fore], [R, 0], wing.planes[1]],
      ] satisfies [Vec2, Vec2, [number, number, number]][]) {
        const corner = (c: Vec2) =>
          c[0] === L - 0.35 || c[0] === R + 0.35 || ((c[0] === L || c[0] === R) && !c[1]) ? 0 : 0.35
        gutter(k, p, q, plane, look, 0.35, [corner(p), corner(q)])
      }
      pipe(k, place, [R, 0], [W, 0], 5.2, 4.75, look.gutter)
      pipe(k, place, [0, 0], [L, 0], 0.15, 4.75, look.gutter)

      // Conservatory: dwarf wall, white frames and a pale roof.
      for (let i = 1; i < glazed.length; i++) {
        const [p, q] = [glazed[i - 1], glazed[i]]
        const doors = i === 3
        side(k, place, p, q, look, doors ? [['glazed', 0.76, 1.36, 2]] : [], { top: doors ? plate : sill })
        alongEdge(k, p, q, (w) => {
          if (!doors) {
            const n = Math.max(1, Math.round(w / 0.75))
            casement(k, w / 2, sill, w, plate - sill, -0.09, n, 'top', look.frame, i)
            k.box(w / 2, sill + 0.01, 0.02, w + 0.04, 0.05, 0.2, look.frame)
          }
          k.box(w / 2, plate + 0.03, -0.02, w + 0.06, 0.12, 0.16, look.frame)
        })
      }
      const top = plate + 0.09
      const ridge: Vec2[] = [
        [8, -fore],
        [8, -3.1],
      ]
      const pane = 'glass:#b4c0c2'
      const up = ([u, v]: Vec2, y: number): [number, number, number] => [u, y, -v]
      glazed.slice(1).forEach((q, i) => {
        const p = glazed[i]
        const [near, far] =
          i === 0 ? [ridge[1], ridge[0]] : i === 4 ? [ridge[0], ridge[1]] : [ridge[1], ridge[1]]
        k.tri(up(p, top), up(q, top), up(near, crown), pane)
        if (near !== far) k.tri(up(p, top), up(near, crown), up(far, crown), pane)
        // Bars up each facet.
        const n = i === 0 || i === 4 ? 4 : 2
        for (let j = 0; j <= n; j++) {
          const t = j / n
          const [a, b] = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
          const [c, d] = [far[0] + (near[0] - far[0]) * t, far[1] + (near[1] - far[1]) * t]
          k.rod(a, top + 0.015, -b, c, crown + 0.015, -d, 0.028, look.frame, 4)
        }
      })
      k.rod(8, crown + 0.02, fore, 8, crown + 0.02, 3.1, 0.05, look.frame, 6)
      k.cyl(8, crown + 0.14, 3.1, 0.015, 0.05, 0.26, look.frame, 6)
    })
    return true
  },
}
export default house
