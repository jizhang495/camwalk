import { backFront, pipe, plot, side } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import { fronts, hanging, iron, opening, pane } from '../regional/burleighParts'
import { coat } from '../regional/homeFinish'
import { pitch } from '../regional/magdaleneRiver'
import { timpson, moscarelli } from './burleighDisplays'
import type { BuildingDetail } from './types'

// 5a and 6a Burleigh Street, at the corner of Burleigh Place: dark red brick with
// a row of tall slits for windows under a low roof, and small shop windows that
// stand in the brickwork with their boards over them.
// https://www.geograph.org.uk/photo/7826231 (16 July 2023, both shops)
// https://www.geograph.org.uk/photo/5997109 (28 August 2018, from Fitzroy Street)
// The walls towards Burleigh Place are estimates. Heights follow the 2019 survey.
const brick = coat('brick:#9a5743').tint,
  burgundy = 'enamel:#6b2230',
  dark = 'enamel:#22292b',
  frame = 'enamel:#3a2f2a'
const eaves = 6.35,
  slope = 0.25,
  head = 3.05

const model: BuildingDetail = {
  id: 'w1037936456',
  name: '5a–6a Burleigh Street',
  view: [999.8, -262.9, 1005.2, -268.4, 3.6],
  wall: brick,
  eaves,
  roofRise: 1.3,
  mass(k, site) {
    if (site.points.length !== 6) return false
    plot(k, site, 5, (p) => {
      const { w, ring: r, base, grade } = p
      const roof = new Roof(
        [
          { a: r[0], b: r[1], h: eaves, slope, out: 0.22 },
          { a: r[1], b: r[2], out: 0 },
          { a: r[2], b: r[3], h: 6.6, slope, out: 0.05 },
          { a: r[4], b: r[5], h: 6.2, slope, out: 0.15 },
          { a: r[5], b: r[0], out: 0.15 },
        ],
        'slate:#6f6d6d'
      )
      // The roof stops at a straight line. A small flat piece covers the corner behind it.
      const decks = [{ ring: [r[2], r[3], r[4], [r[4][0] - 2.6, r[4][1] - 2.7], [r[2][0] - 3, r[2][1]]] as typeof r, h: 6.2 }],
        top = cover([roof], decks)
      roof.paint(k, iron, iron)
      pitch(k, decks[0].ring.map(([s, d]) => [s, 6.2, -d]), 'matte:#7d7f80')
      const slit = light({ rows: 2, paint: frame, deep: 0.12, jamb: brick, glass: pane, stile: 0.05 })
      wall(k, r[0], r[1], head, top, brick, [1.05, 2.7, 4.3, 5.95, 7.6, 9.4].map((x) => opening(x, 0.46, 4.4, 6.02, slit)))
      // A course on edge below the slits.
      k.box(w / 2, 4.2, 0.006, w - 0.06, 0.24, 0.03, coat('brick:#8a4c3b').tint)
      fronts(
        k,
        p,
        [
          { l: 1.9, r: 4.75, goods: 'clear', clearDoor: true, trim: burgundy, door: [2.45, 1], board: { low: 2.78, high: 3.75, tint: burgundy, text: 'TIMPSON', ink: '#f4eeea', at: [3.35, 3.35, 2.1, 0.46], font: 'Georgia,serif' }, over: [2, 4.8] },
          { l: 5.2, r: 6.25, goods: 'clear', clearDoor: true, trim: dark, door: [5.72, 1], board: { low: 2.9, high: 3.8, tint: '#2b2f2f' } },
          { l: 6.75, r: 9.85, goods: 'clear', trim: dark, board: { low: 2.85, high: 3.75, tint: '#2b2f2f' }, over: [6.9, 9.7] },
        ],
        head,
        brick
      )
      timpson(k, p)
      moscarelli(k, p)
      hanging(k, 1.5, 4.05, 0.9, 0.66, burgundy)
      for (const x of [5.45, 5.95]) k.box(x, 3.36, 0.125, 0.12, 0.34, 0.01, 'enamel:#dcc64c')
      k.box(9.3, 3.3, 0.125, 0.22, 0.34, 0.01, 'enamel:#dcc64c')
      r.slice(1).forEach((a, i) => wall(k, a, r[(i + 2) % 6], base, top, brick))
      side(k, r[4], r[5], (long) => {
        backFront(k, long, base, 6.1, { paint: frame, every: 3.2, from: 3.4 })
        k.box(3.3, grade(0) + 1.05, 0.03, 1, 2.1, 0.06, burgundy)
        k.box(7.3, grade(0) + 1.05, 0.03, 1, 2.1, 0.06, dark)
        pipe(k, long - 0.3, base, 6)
      })
      pipe(k, 0.2, base, eaves - 0.1)
    })
    return true
  },
}
export default model
