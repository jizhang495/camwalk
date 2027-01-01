import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { gravelUV, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { at, green, line, number, white } from './plans/millWayBarn'

function post(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 1.338, () => {
      const iron = 'metal:#28342d'
      k.cyl(0, 1.289, 0, 0.049, 0.057, 3.024, iron, 7)
      k.box(0, 2.128, 0.057, 0.317, 0.264, 0.049, '#ede6d7')
      k.sign(0, 2.129, 0.084, 0.279, 0.204, '46', '#ece3ce', '#242424')
      k.box(0, 1.778, 0.057, 0.32, 0.371, 0.048, '#be913f')
      k.sign(0, 1.779, 0.085, 0.277, 0.326, 'H', '#d0a338', '#29291f')
      k.box(-0.283, 2.571, 0.032, 0.714, 0.351, 0.054, iron)
      for (const y of [2.504, 2.621]) k.box(-0.279, y, 0.064, 0.453, 0.02, 0.015, '#928f78')
    })
  )
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(1.773, 10.228),
        at(4.671, 8.198),
        at(7.169, 4.187),
        at(8.196, 0.007),
        at(8.476, -4.986),
        at(12.853, -4.93),
        at(18.476, -6.738),
        at(18.877, -1.216),
        at(15.278, 1.427),
        at(14.692, 4.126),
        at(15.292, 6.776),
        at(10.293, 9.644),
        at(5.819, 14.318),
        at(3.802, 13.286),
      ],
      0.016,
      'gravel:#ac9c8b',
      gravelUV
    )
    post(k, number[0])
    const [x, z] = white[0]
    rigid(k, k.ground(x, z), () => k.box(x, 0.766, z, 0.196, 1.962, 0.213, '#e2ddd2'))
    clippedHedge(k, line, 2.615, 0.849, '#3f5331')
    clippedHedge(k, green, 0.742, 0.861, '#4d6433')
    yield
    for (const [u, v, h] of [
      [0.14, 5.587, 0.657],
      [0.861, 6.511, 0.641],
      [1.248, 7.227, 0.526],
      [17.386, 0.936, 0.734],
      [20.617, 0.404, 1.118],
      [22.863, 0.026, 1.957],
      [25.116, 0.143, 1.379],
    ]) {
      shrub(k, ...at(u, v), h, h < 1 ? '#627541' : '#415432')
      yield
    }
    for (const [u, v, h] of [
      [8.014, 15.853, 2.327],
      [11.839, 13.321, 2.706],
      [16.262, 11.288, 3.258],
      [21.314, 8.95, 3.314],
      [23.123, 8.08, 2.992],
    ]) {
      const [x, z] = at(u, v)
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], 1.107, h, foliage('#415432'), { seed: u }))
      yield
    }
  },
} satisfies Place
