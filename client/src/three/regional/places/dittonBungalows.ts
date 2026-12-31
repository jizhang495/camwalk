import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { paintBirch } from '../birchVerges'
import { archBricks } from '../catharineParts'
import { coat } from '../homeFinish'
import { homePlans } from '../homePlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { tuft } from '../ruralParts'
import { glassHouse } from '../stPetersFront'
import { at, birch, car, glass, sign, yaw } from './plans/dittonBungalows'

// Hugh Venables, 25 September 2023. Keep the centre of the range
// closed behind the boarded gate, with the four doors either side.
// https://www.geograph.org.uk/photo/7607477
function gate(k: Kit) {
  const [house] = homePlans.get('w521102513')!
  rigid(k, house.datum, () =>
    k.at(house.frame.x, 0, house.frame.z, yaw, () => {
      const radius = 0.51,
        spring = 1.61
      for (let i = 0; i < 14; i++) {
        const width = (2 * radius) / 14
        const x = (i - 6.5) * width
        const high = spring + Math.sqrt(radius * radius - x * x)
        k.box(x, high / 2, 0.047, width - 0.002, high, 0.057, i % 3 ? '#46291f' : '#39231c')
      }
      for (const s of [-1, 1]) {
        k.box(s * 0.544, spring / 2, 0.06, 0.068, spring, 0.12, '#c6ab8a')
        k.box(s * 0.501, spring / 2, 0.08, 0.039, spring, 0.055, '#362820')
      }
      k.at(0, 0, 0.1, 0, () =>
        archBricks(
          k,
          { x: 0, w: 2 * radius, low: 0, top: spring + radius, deep: 0.1 },
          radius,
          coat('brick:#7c4935'),
          0.14,
          '#c2a280'
        )
      )
    })
  )
}

function nameplate(k: Kit) {
  rigid(k, k.ground(...sign), () =>
    k.at(sign[0], 0, sign[1], yaw, () => {
      const frame = '#373831',
        pale = '#ece9dd',
        ink = '#1a1c1d'
      for (const s of [-1, 1]) k.box(s * 0.408, 0.48, -0.023, 0.053, 1.02, 0.051, frame)
      k.box(0, 0.96, 0, 1.17, 0.294, 0.04, frame)
      k.sign(0, 1.015, 0.023, 1.142, 0.158, 'DITTON FIELDS', pale, ink, 0, {
        font: 'Georgia,serif',
        height: 0.8,
      })
      k.box(0, 0.883, 0.018, 1.142, 0.108, 0.008, pale)
      k.sign(0, 0.883, 0.025, 0.51, 0.108, '140-156', pale, ink, 0, { font: 'Georgia,serif', height: 0.72 })
    })
  )
}

export default {
  *paint(k) {
    gate(k)
    nameplate(k)
    yield
    // Return the apron into the service arm, leaving both mapped roads open.
    pave(k, [at(3.81, 20.36), at(10.32, 20.18), at(10.32, 23.29), at(3.81, 23.34)], -0.009, 'asphalt:#8f8b86')
    pave(k, [at(0.6, 15.66), at(29.69, 15.66), at(29.69, 16.96), at(0.6, 16.96)], -0.014, 'asphalt:#969188')
    pave(k, [at(14.65, 16.95), at(15.98, 16.95), at(16.42, 20.28), at(14.98, 20.28)], -0.014, 'asphalt:#969188')
    // The path crosses the green on the near side of the nameplate.
    pave(k, [at(0.4, 26.53), at(14.94, 26.92), at(14.87, 28.28), at(0.4, 27.88)], -0.013, 'asphalt:#918a80')
    parkedCar(k, car)
    yield
    rigid(k, k.ground(...glass), () =>
      k.at(glass[0], 0, glass[1], yaw, () => glassHouse(k, { w: 1.29, d: 0.965, ridge: 2.12, door: -1 }))
    )
    paintBirch(k, birch, 11.74)
    yield
    // Upright purple foliage beside the doors, clear of the paths.
    for (const [u, v, high] of [
      [3.44, 13.2, 4.78],
      [18.51, 11.8, 4.35],
    ]) {
      const [x, z] = at(u, v)
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], 1.94, high, foliage('#533239')))
      yield
    }
    for (const [u, v, size, tint] of [
      [11.53, 14.58, 1.25, '#535d2d'],
      [12.46, 14.6, 1.3, '#415124'],
      [13.24, 14.68, 1.15, '#789051'],
      [14.36, 14.82, 1.24, '#839851'],
      [15.58, 14.6, 1.13, '#617733'],
      [8.51, 17.72, 1.06, '#586630'],
      [19.64, 17.77, 0.61, '#456430'],
      [20.93, 17.68, 0.76, '#8c9e44'],
      [21.61, 17.68, 0.81, '#9da846'],
      [22.26, 17.68, 0.68, '#758e3e'],
    ] as const) {
      shrub(k, ...at(u, v), size, tint)
      yield
    }
    for (const u of [12.22, 13.09, 17.52, 18.01]) {
      for (let i = 0; i < 5; i++)
        tuft(
          k,
          ...at(u + 0.18 * Math.cos(3 * i), 17.62 + 0.22 * Math.sin(3 * i)),
          0.92 + 0.09 * i,
          i % 2 ? '#5b642c' : '#454728'
        )
      yield
    }
  },
} satisfies Place
