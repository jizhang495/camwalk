import { pipe, stack } from '../regional/gwydirParts'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat, sheet } from '../regional/homeFinish'
import { alongEdge } from '../regional/homeRoof'
import { glassBox, white } from '../regional/robertsFlats'
import type { BuildingDetail } from './types'

// Seven projecting bays across the green from East Road. The last turns
// the bend towards Fazeley House. See Geograph 1162664 and 8220140.
// Street w4678131 supplies the shell, recessed lights, paths and fitted roof.
export default {
  id: 'w886348849',
  name: 'Shenstone House',
  view: [1171, -196, 1219, -187.1, 6.8],
  extra(k, building) {
    const plan = blockPlans.get(building.id)!
    const { frame, volumes } = plan
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      // The end stack and four double bays are visible above the eaves
      // in Ballard's 2008 view. The October 2025 close-up shows low pots.
      const { floors, options } = volumes[0]
      const masonry = coat(options.wall!)
      const crest = options.ridge!
      for (const x of [0.46, 9.24, 18.48, 27.72, 36.96]) {
        stack(k, {
          x,
          z: -options.ridgeAt!,
          wide: x < 1 ? 0.71 : 0.89,
          long: 1.2,
          low: crest - 0.45,
          top: crest + 0.97,
          pots: 2,
          brick: masonry,
          clay: '#79664b',
          tall: 0.09,
        })
        if (x < 29) pipe(k, x < 1 ? 0.13 : x, -0.1, floors[4], 0.073)
      }
      for (const wall of volumes[0].walls) {
        const long = wall.source.includes(19)
        if (!long && !wall.source.includes(0)) continue
        alongEdge(k, wall.p, wall.q, (length) => {
          for (const i of [1, 3]) {
            const y = floors[i] - 0.02
            sheet(k, 0, length, y - 0.22, y, 0.015, white)
          }
          sheet(k, 0, length, floors[2] - 0.06, floors[2], 0.014, '#948978')
          let bay = long ? 0 : 6
          for (const o of wall.openings) {
            if (o.letter === 'w' && o.floor === 2) {
              const blinds = ['#656a60', '#797e76', '#5e615a', '#81877e']
              glassBox(k, o.x, bay, bay === 5 ? undefined : blinds[bay % blinds.length])
              bay++
            }
            if (o.letter === 'F') {
              const y = o.low + 0.47 * (o.top - o.low)
              const side = o.w / 2 - 0.06
              const pane = Math.round(3 * o.x + o.floor)
              if (pane % 5)
                sheet(
                  k,
                  o.x - side,
                  o.x + side,
                  y,
                  o.top - 0.07,
                  0.025 - o.deep,
                  pane % 2 ? '#9da49d' : '#c0bfb1'
                )
              if (pane % 3)
                sheet(
                  k,
                  o.x - side,
                  o.x + side,
                  o.low + 0.07,
                  y,
                  0.024 - o.deep,
                  pane % 2 ? '#717871' : '#747b74'
                )
              for (const sign of [-1, 1])
                k.box(
                  o.x + sign * (side + 0.03),
                  (o.top + o.low) / 2,
                  0.072 - o.deep,
                  0.064,
                  o.top - o.low,
                  0.05,
                  white
                )
              k.box(o.x, y, 0.052 - o.deep, o.w, 0.087, 0.099, white)
            }
          }
        })
      }
    })
  },
} satisfies BuildingDetail
