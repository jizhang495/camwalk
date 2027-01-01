import { rigid, terrain } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat, panel } from '../homeFinish'
import { lamp } from '../kerbPosts'
import { busStop } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, hedge, shrub } from '../placeParts'
import { noWaiting } from '../yardParts'
import { at, borders, flags, road, stopLamp } from './plans/causewaysideGarden'

// N Chadwick, 12 January 2014. The two opposing flags on The Fen
// Causeway are still recorded as stops. No shelter at n533791445
// on 9 July 2025. The newer photos give no clear view of the old
// park rail, so leave the park side open.
// https://www.geograph.org.uk/photo/3837622
const east = Math.PI / 2 - Math.atan2(41.6, 182.6)

export default {
  *paint(k) {
    // White-topped brick frames around rough panels of warm cobbles.
    // https://www.greatercambridgeplanning.org/media/sr4babev/fen-causeway.pdf#page=2
    // https://www.geograph.org.uk/photo/3837617 and /photo/5024289
    const cobbles = coat('flint:#786450')
    for (const { wall, hedge: line, height } of borders) {
      hedge(k, line, height, 1.03, '#38552d')
      gardenWall(k, wall, 0.55, 'brick:#995e47', 'stone:#b4ab99', 0.24)
      yield* alongParts(k, wall, 3.18, (w, i) =>
        rigid(k, k.ground(0, 0), () =>
          panel(k, -w / 2 + 0.14, w / 2 - 0.14, 0.056, 0.531, 0.126, cobbles, i * 0.347)
        )
      )
    }
    // Low yellow-green and taller dark shrubs by the entrances. Keep
    // them behind the garden path and off both service approaches.
    for (const [s, r, size] of [
      [9.88, -19.68, 1.32],
      [16.82, -19.69, 1.49],
      [21.31, -19.68, 1.89],
      [33.71, -19.58, 1.86],
      [38.95, -19.55, 1.51],
      [44.44, -19.55, 1.46],
      [50.42, -19.42, 1.65],
      [60.55, -19.76, 1.48],
      [67.06, -20.41, 1.96],
    ])
      shrub(k, ...at(s, r), size, size < 1.5 ? '#344825' : '#89913a')
    // Two dark upright shrubs against the brick strips between bows.
    // https://www.geograph.org.uk/photo/5024288 and /photo/5024289
    for (const [s, r, height] of [
      [25.04, -19.84, 3.13],
      [68.91, -20.92, 3.64],
    ]) {
      const [x, z] = at(s, r)
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, -0.03, z], 1.12, height, foliage('#334322')))
    }
    yield
    rigid(k, k.ground(...stopLamp), () =>
      k.at(stopLamp[0], 0, stopLamp[1], east - Math.PI / 2, () =>
        lamp(k, { side: -1, kind: 'lamp', height: 8.62 })
      )
    )
    terrain(k, () => {
      busStop(k, ...flags[0], east + Math.PI)
      busStop(k, ...flags[1], east)
    })
    for (const side of [-1, 1]) noWaiting(k, road, [0.4, 64.9], 4 * side)
  },
} satisfies Place
