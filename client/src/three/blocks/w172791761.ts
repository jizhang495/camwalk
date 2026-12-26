import type { Vec2 } from '../../geo'
import { coat, dim, roof, sheet, type Look } from '../regional/defrevilleParts'
import { face, frontDoor, onEdge, type Pane } from '../regional/gisborneParts'
import { soldiers } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 35 Gisborne Road, a bungalow at the end of a drive between the gardens.
// The Environment Agency survey of 11 December 2019 gives the plan, the eaves at 2.7 m,
// four hips and the short level ridge at 4.2 m. No photograph of it was found, so the
// brick, the tiles, the porch and every window are estimates.
const buff = coat('gault:#bfa57c'),
  white = '#efeeea',
  brown = '#4a3f38'
const look: Look = { brick: buff, red: buff, stone: '#a99a82', frame: white }
const wide = 14.86,
  deep = 10.8,
  eaves = 2.62,
  ridge = 4.25,
  hip = 5
const three = [1 / 3, 2 / 3]

export default {
  id: 'w172791761',
  name: '35 Gisborne Road',
  view: [2217.2, 1420.2, 2225.9, 1426.6, 1.7],
  mass(k, b) {
    onEdge(k, b, 2, () => {
      const window = (x: number, w: number, posts: number[] = [0.5], low = 0.95): Pane => ({
        x,
        w,
        low,
        top: 2.2,
        posts,
      })
      const wall = (a: Vec2, c: Vec2, panes: Pane[], more?: (w: number) => void) =>
        face(k, a, c, eaves, look, panes, {
          more: (w) => {
            for (const p of panes) soldiers(k, p.x, p.top, p.w + 0.22, buff)
            more?.(w)
          },
        })
      const door = 6.5
      wall(
        [0, 0],
        [wide, 0],
        [window(2, 1.7), window(4.6, 1.1), window(9.3, 2.4, three), window(12.8, 1.7)],
        (w) => {
          // Porch in the depth of the wall, drawn as a shaded surround.
          sheet(k, door - 0.95, door + 0.95, -0.1, 2.3, 0.003, dim('#a08a68', 0.75))
          frontDoor(k, door - 0.25, 0.1, '#3f5148')
          k.box(door + 0.55, 1.15, 0.03, 0.42, 2, 0.06, white)
          k.box(door + 0.55, 1.15, 0.055, 0.32, 1.88, 0.02, 'glass:#66727a')
          k.box(door, 2.36, 0.45, 2.3, 0.14, 0.9, white)
          for (const s of [-1, 1]) k.box(door + s * 1.05, 1.1, 0.82, 0.1, 2.4, 0.1, white)
          downpipe(k, 0.15, eaves - 0.2, 0, brown)
          downpipe(k, w - 0.15, eaves - 0.2, 0, brown)
        }
      )
      wall([wide, 0], [wide, deep], [window(3, 1.7), window(7.6, 1.1)])
      wall(
        [wide, deep],
        [0, deep],
        [window(2.2, 1.7), window(6.6, 3, three, 0.08), window(10.2, 1.2), window(13, 1.5)],
        (w) => downpipe(k, w - 0.15, eaves - 0.2, 0, brown)
      )
      wall([0, deep], [0, 0], [window(3.1, 1.2), window(6.4, 0.95, [], 0.08)])

      const over = 0.24
      roof(k, {
        u: [0, wide],
        v: [0, deep],
        along: 'u',
        eaves,
        ridge,
        ends: ['hip', 'hip'],
        hip,
        over,
        cover: coat('concrete:#65554a'),
        board: white,
        gutter: brown,
      })
      const drop = (over * (ridge - eaves)) / (deep / 2)
      for (const v of [-over + 0.02, deep + over - 0.02])
        k.box(wide / 2, eaves - 0.1, -v, wide + 2 * over - 0.04, 0.17, 0.03, white)
      for (const u of [-over + 0.02, wide + over - 0.02])
        k.box(u, eaves - 0.1, -deep / 2, 0.03, 0.17, deep + 2 * over - 0.04, white)
      const tile = '#5c4d43'
      for (const [u, t] of [
        [-over, hip],
        [wide + over, wide - hip],
      ])
        for (const v of [-over, deep + over])
          k.rod(u, eaves - drop + 0.02, -v, t, ridge + 0.02, -deep / 2, 0.075, tile, 6)
      k.rod(hip, ridge + 0.02, -deep / 2, wide - hip, ridge + 0.02, -deep / 2, 0.085, tile, 6)
    })
    return true
  },
} satisfies BuildingDetail
