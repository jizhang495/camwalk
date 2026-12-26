import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { doubleYellows } from '../residentialLines'
import { thicket } from '../ruralParts'
import plan, { hallBay } from './plans/stAndrewsBend'

// April 2026, looking towards the brick flats beyond St Andrew's Hall.
// The gate, double yellows and low red shrubs follow the view. Estimate
// the gate position, planting limits and line ends from the mapped drives.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9z8JHNRvsYK0n764DFJiWw&heading=43.12&pitch=-6.30&fov=90
function gate(k: Kit, width: number, h: number) {
  const steel = 'metal:#364844'
  const hinge = 'metal:#8c938c'
  const post = -width / 2 + 0.06
  k.box(post, h / 2 - 0.07, 0, 0.11, h + 0.1, 0.11, steel)
  k.box(post, h - 0.01, 0, 0.12, 0.02, 0.12, hinge)
  const a = post + 0.15,
    b = width / 2 - 0.03
  for (const y of [0.21, h - 0.13]) {
    k.box((a + b) / 2, y, 0, b - a, 0.055, 0.052, steel)
    k.box(post + 0.09, y, 0, 0.15, 0.066, 0.076, hinge)
  }
  for (const x of [a, (a + b) / 2, b]) k.box(x, h / 2 + 0.04, 0, 0.052, h - 0.28, 0.056, steel)
  k.rod(a, 0.22, 0, b, h - 0.14, 0, 0.021, steel, 5)
}

export default {
  // The mapped turn ends at the annexe door. Keep the full approach
  // outside the wall and take the slabs across the covered landing.
  ribbon(k, _way, i) {
    const slabs = i ? hallBay(9.36, 14.8, 9.08, 11.47) : hallBay(14.8, 20.89, 9.32, 10.96)
    pave(k, slabs, -0.021, 'flags:#cbc8bd')
  },
  *paint(k) {
    // Stop short of the cycleway and the path to the rear cottages.
    doubleYellows(k, 'w42287830', [0, 2.6], [3, 10.8])
    yield

    // Low beds around the turn, leaving the gate hinges and both
    // mapped ways clear. The broader bed curls round the office lawn.
    pave(
      k,
      [
        [1573.3, -1217.67],
        [1573.96, -1217.58],
        [1574.96, -1218.85],
        [1576.82, -1222.31],
        [1577.55, -1225.09],
        [1578.12, -1227.62],
        [1577.97, -1228.23],
        [1577.05, -1228.18],
        [1575.79, -1225.52],
        [1574.91, -1222.97],
        [1573.24, -1219.38],
        [1572.94, -1218.45],
      ],
      -0.033,
      'aggregate:#806854'
    )
    pave(
      k,
      [
        [1581.34, -1206.43],
        [1581.08, -1207.6],
        [1581.65, -1209.18],
        [1583.55, -1212.53],
        [1585.36, -1216.09],
        [1586.54, -1218.65],
        [1587.35, -1220.94],
        [1588.06, -1221.47],
        [1588.49, -1221.2],
        [1588.25, -1218.77],
        [1587.62, -1215.91],
        [1586.09, -1212.49],
        [1584.26, -1209.94],
        [1582.87, -1206.36],
        [1582.17, -1205.99],
      ],
      -0.033,
      'aggregate:#806854'
    )
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name.startsWith('gate')) along(k, line, Infinity, (w) => gate(k, w, height))
      else
        thicket(k, line, depth, height, {
          core: ['#793e32', '#713c32', '#704539'],
          tints: ['#b9553b', '#c75a3d', '#963e2c', '#a64c35', '#718148'],
          sprays: 3,
          size: 0.4,
          rough: 0.12,
        })
      yield
    }
  },
} satisfies Place
