import { bicycle } from '../../furniture'
import { absolute, rigid, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { homePlans, longest, toWorld } from '../homePlan'
import { blockPlans } from '../homeBlockPlan'
import { coat } from '../homeFinish'
import { basket } from '../mitreParts'
import { dish } from '../matthewsVillaParts'
import { histonLanes } from '../histonLanes'
import { lamp, serviceWire, timberPole } from '../kerbPosts'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { lampColumn } from '../placeParts'
import { bike, lamps, lantern, piers, poles, roadside } from './plans/histonRoadside'

// The old enamel plate and separate dead-end symbol face the corner,
// with the wrought-iron gate just to their east.
function chancellors(k: Kit) {
  const iron = 'metal:#373a36'
  stand(k, [-398.55, -2552.79], Math.PI - 0.096, () => {
    for (const s of [-0.456, 0.456]) k.box(s, 0.48, 0, 0.044, 1.06, 0.055, iron)
    for (const y of [0.12, 0.83]) k.box(0, y, 0, 0.91, 0.044, 0.034, iron)
    for (let i = -3; i <= 3; i++) k.box(i * 0.115, 0.51, 0, 0.019, 0.84, 0.024, iron)
  })
  stand(k, [-399.98, -2553.16], Math.PI - 0.096, () => {
    for (const u of [-0.47, 0.47]) k.box(u, 0.42, 0, 0.053, 1.03, 0.055, iron)
    k.box(0, 0.91, 0, 1.29, 0.175, 0.053, iron)
    k.sign(0, 0.91, 0.03, 1.27, 0.155, 'CHANCELLORS WALK', '#edece8', '#383736', 0, {
      weight: 700,
      border: false,
    })
    k.box(-0.47, 0.69, 0.04, 0.216, 0.216, 0.021, '#315997')
    k.box(-0.47, 0.676, 0.056, 0.037, 0.138, 0.01, '#f4f1e8')
    k.box(-0.47, 0.741, 0.057, 0.141, 0.054, 0.012, '#cc443e')
  })
}

// Horizontal boards above the cottage bay. Use the wing corners of
// the house plan, including the survey's slight skew.
function cottage(k: Kit) {
  const [home] = homePlans.get('w170089187')!
  const wing = home.wings.find((w) => w.place === 'front')!
  const e = longest(wing, 'front')!
  const a = toWorld(home.frame, e.p),
    b = toWorld(home.frame, e.q)
  const w = length(a, b),
    low = wing.wing!.eaves,
    high = wing.wing!.ridge!
  rigid(k, home.datum, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.tri([0, low, 0.013], [w, low, 0.013], [w / 2, high, 0.013], '#352e27')
      const slope = ((high - low) * 2) / w
      for (let i = 0; i < 10; i++) {
        const y = low + (i * (high - low)) / 10,
          top = y + (high - low) / 10
        const l = (y - low) / slope,
          r = (top - low) / slope
        const board = i % 3 === 0 ? '#493c32' : '#534436'
        k.tri([l, y, 0.027], [w - l, y, 0.027], [w - r, top, 0.017], board)
        if (i < 9) k.tri([l, y, 0.027], [w - r, top, 0.017], [r, top, 0.017], board)
      }
      k.box(w / 2, low, 0.034, w, 0.09, 0.067, '#3d3228')
      basket(k, w - 0.34, 1.61, 0.43)
      basket(k, 0.34, 1.61, 0.43)
    })
  )
  for (const p of piers)
    stand(k, p, 0.05, () => {
      k.box(0, 0.93, 0, 0.408, 1.98, 0.408, coat('brick:#af5d46').tint)
      k.box(0, 1.921, 0, 0.46, 0.04, 0.46, 'stone:#c5b69b')
      k.box(0, 2.006, 0, 0.432, 0.134, 0.432, coat('brick:#994d39').tint)
    })
}

// Deep pale lintels and vertical stair glazing above the entrances.
// Top-hung fanlights on the green elevation tilt out at the sill.
function galleries(k: Kit, id: string) {
  const { frame, datum, volumes, options } = blockPlans.get(id)!
  const wall = volumes[0].walls.find((w) => w.source.includes(options.front!))!
  const a = toWorld(frame, wall.p),
    b = toWorld(frame, wall.q)
  const white = '#e6e4dc'
  rigid(k, datum, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const { x, low, top, w, letter, floor } of wall.openings) {
        if (letter === 'F') {
          k.box(x, low - 0.12, 0.04, w + 0.12, 0.215, 0.24, white)
          for (let i = 0; i <= 6; i++)
            k.box(x + w * (i / 6 - 0.5), (low + top) / 2, 0.021, 0.043, top - low, 0.097, white)
          dish(k, x - w / 2 - 0.22, top + 0.09)
        }
        if (letter === 'n' && (floor || x > 10)) {
          const y = top - 0.27
          k.box(x, y, 0.099, w, 0.57, 0.05, white, -0.41)
          k.box(x, y, 0.113, w - 0.065, 0.504, 0.055, 'glass:#6c8598', -0.41)
        }
      }
    })
  )
}

export default {
  ribbon: histonLanes,
  *paint(k) {
    yield* paintYard(k, roadside)
    stand(k, bike, 0.045, () => bicycle(k, '#303d4a', false))
    chancellors(k)
    lampColumn(k, ...lantern, -1.57, 4.81)
    yield
    for (const { at, yaw, height, side } of lamps)
      stand(k, at, yaw, () => lamp(k, { kind: 'lamp', height, side }))
    for (const [i, pole] of poles.entries()) {
      stand(k, pole.at, pole.yaw, () => timberPole(k, i, pole.height))
      absolute(k, () => {
        const next = poles[i + 1]
        if (next) serviceWire(k, pole, next.at, k.ground(...next.at) + next.height - 0.33)
        for (const id of pole.homes) {
          const [home] = homePlans.get(id)!
          const corner = toWorld(home.frame, [home.side > 0 ? home.wide - 0.3 : 0.3, -0.04])
          serviceWire(k, pole, corner, home.datum + home.eaves - 0.16)
        }
      })
      yield
    }
    cottage(k)
    yield
    for (const id of ['w175730290', 'w175730277']) galleries(k, id)
  },
} satisfies Place
