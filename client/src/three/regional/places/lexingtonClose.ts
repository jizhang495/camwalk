import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { lockups } from '../carisbrookeCourts'
import { estateRooflight } from '../estateRooflight'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import { cycle, gardens, rails, rows } from './plans/lexingtonClose'

// Local metres along and in front of the built elevation. The
// gardens widen towards the bend and close tightly at the far end.
function plot(k: Kit, id: string) {
  const { frame } = homePlans.get(id)![0]
  return (ring: Vec2[], finish = 'asphalt:#aaa094', level = 0.014) =>
    pave(
      k,
      ring.map((p) => toWorld(frame, p)),
      level,
      finish,
      finish.startsWith('looseGravel:') ? gravelUV : undefined
    )
}

function approach(k: Kit) {
  // Wheel strips and paths are kept separate from the asphalt walks.
  const paths: [string, number, number, number?][] = [
    ['w162923883', 0.06, 10.61, -1.77],
    ['w430114049', 0.06, 7.33, -0.83],
    ['w430114081', 1.95, 6.29, 0.35],
    ['w430114136', 0.05, 6.46, -0.57],
    ['w430114127', 1.27, 6.42, 0.39],
    ['w430114114', 0.05, 6.39],
    ['w162923949', 0.05, 6.35, -0.37],
    ['w906588807', 0.05, 3.35],
    ['w906588809', 0.05, 3.35],
    ['w906588810', 0.05, 3.35],
    ['w162923897', 0.05, 3.35],
    ['w162923935', 0.05, 4.51],
    ['w430114033', 0.05, 4.4],
    ['w430114036', 0.05, 4.3],
    ['w430114038', 0.05, 4.24],
    ['w430114039', 0.05, 4.08],
    ['w430114043', 0.05, 6.92, -0.46],
    ['w430114045', 0.05, 7.01, 0.68],
    ['w430114052', 0.05, 8.04, 1.83],
    ['w162923931', 0.05, 6.06],
    ['w430114064', 0.05, 5.95, -0.48],
    ['w430114068', 0.05, 5.86],
  ]
  for (const [id, from, to, shift = 0] of paths) {
    const { door: x } = homePlans.get(id)![0]
    plot(
      k,
      id
    )([
      [x - 0.524, -from],
      [x + 0.524, -from],
      [x + shift + 0.524, -to],
      [x + shift - 0.524, -to],
    ])
  }
  // The small gravel garden and the brick path to the gate at No. 4.
  const fourth = plot(k, 'w430114136')
  fourth(
    [
      [2.43, -0.03],
      [6.54, -0.03],
      [6.54, -6.47],
      [1.84, -6.47],
    ],
    'looseGravel:#be9873'
  )
  fourth(
    [
      [6.6, 0.39],
      [7.68, 0.39],
      [7.83, -6.33],
      [6.6, -6.44],
    ],
    'herringbone:#ba8c70'
  )
  // The pale forecourt in the rail at No. 18.
  const end = plot(k, 'w162923933')
  end(
    [
      [0.05, -0.02],
      [6.52, -0.02],
      [6.52, -4.62],
      [0.05, -4.62],
    ],
    'looseGravel:#c8ac8d'
  )
  end(
    [
      [0.05, -4.65],
      [6.49, -4.65],
      [6.54, -6.76],
      [0.05, -6.76],
    ],
    'asphalt:#766e61'
  )
}

function turns(k: Kit) {
  // A walk across the fronts returns to the mapped path around the green.
  plot(k, 'w906588807')(
    [
      [6.46, -3.23],
      [-25.12, -3.23],
      [-25.12, -4.66],
      [6.46, -4.66],
    ],
    'asphalt:#857c72',
    0.012
  )
  const gravel = plot(k, 'w906588808')
  gravel(
    [
      [0.03, -1.32],
      [2.62, -1.32],
      [2.55, -3.25],
      [0.03, -3.25],
    ],
    'looseGravel:#bdab8d'
  )
  gravel(
    [
      [3.69, -1.32],
      [6.25, -1.32],
      [6.25, -3.25],
      [3.65, -3.25],
    ],
    'looseGravel:#bdab8d'
  )
  gravel(
    [
      [2.65, -1.32],
      [3.65, -1.32],
      [3.61, -3.25],
      [2.59, -3.25],
    ],
    'asphalt:#91867a'
  )
  // The garage court widens beyond the narrow lane, reaching both rows.
  pave(
    k,
    [
      [-495.2, -2102.8],
      [-513.4, -2116.1],
      [-508.6, -2121.6],
      [-490.9, -2108.8],
    ],
    0.008,
    'asphalt:#9f9489'
  )
}

// Two rooflights on the new front slope and a brick surround
// at the timber door. Heights follow the slope over the wing.
// https://www.rightmove.co.uk/house-prices/details/5b8d1d8c-048a-48b9-a05e-16d11d612e3c
function lean(k: Kit) {
  const { frame, datum, wings } = homePlans.get('w906588808')![0]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
      const clay = 'brick:#a96946'
      for (const x of [2.55, 3.76]) k.box(x, 1.21, 1.308, 0.232, 2.44, 0.064, clay)
      k.box(3.155, 2.398, 1.309, 0.982, 0.202, 0.066, clay)
      k.box(4.137, 1.46, 1.343, 0.364, 0.284, 0.124, 'metal:#312e31')
      for (const x of [1.24, 4.71]) estateRooflight(k, wings[0].planes[0], x, 0.704, 0.984)
    })
  )
}

function dish(k: Kit) {
  // A small dish on the street side of the right pier. The archive
  // does not show whether it has since been removed.
  const { frame, datum } = homePlans.get('w162923933')![0]
  const steel = 'metal:#535451'
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
      const rim = (i: number): [number, number, number] => {
        const a = (2 * Math.PI * i) / 14
        return [6.035 + 0.367 * Math.cos(a), 4.563 + 0.403 * Math.sin(a), 0.46 - 0.11 * Math.sin(a)]
      }
      k.rod(6.105, 4.27, 0.016, 6.035, 4.55, 0.399, 0.034, steel, 6)
      for (let i = 0; i < 14; i++) {
        k.tri([6.035, 4.56, 0.372], rim(i), rim(i + 1), 'enamel:#d3d2c8')
        k.tri([6.035, 4.56, 0.37], rim(i + 1), rim(i), steel)
      }
      k.rod(6.035, 4.16, 0.568, 6.035, 4.28, 0.95, 0.017, steel, 5)
      k.box(6.035, 4.285, 0.966, 0.076, 0.078, 0.108, steel)
    })
  )
}
// The two rails leave a gap at the doorstep and the public walk
// passes the return on the right. Both rails share the same posts.
// https://www.rightmove.co.uk/house-prices/details/d8a165ce-aa10-4c0c-9094-2f4d62bef2a9
function details(k: Kit) {
  rigid(k, k.ground(...cycle), () => k.at(cycle[0], 0, cycle[1], -2.2, () => lightBicycle(k, 3)))
  for (const [i, line] of rails.entries()) {
    along(k, line, 2.28, (w, _, last) => {
      for (const y of [0.272, 0.627]) k.box(0, y, 0, w + 0.006, 0.105, 0.064, 'enamel:#e4e0d5')
      k.box(-w / 2 + 0.048, 0.354, 0, 0.098, 0.864, 0.102, 'enamel:#e8e6dd')
      if (last && i !== 1) k.box(w / 2 - 0.047, 0.354, 0, 0.098, 0.864, 0.102, 'enamel:#e8e6dd')
    })
  }
}
export default {
  homes: lockups(rows),
  *paint(k) {
    approach(k)
    turns(k)
    yield
    lean(k)
    dish(k)
    details(k)
    yield* paintYard(k, gardens)
  },
} satisfies Place
