import { terrain, type Kit } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { bollard, cycle } from '../madingleyFurniture'
import { blisters, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { boardFence, lampColumn, pave, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { stand } from '../yardParts'
import plan, { along, at, heads, lamps, markers, reflectors } from './plans/grangeSignals'

// https://www.geograph.org.uk/photo/5377279 (N Chadwick, 14 January 2017)
// WSP, Cambourne to Cambridge, July 2025, engineering assessment
// section 2.11.10 still records the signals, crossings and advance stop
// lines. Keep the existing kerbs, footways, centre paint and traffic
// tracks of w169131674 and the turn into Grange Road.
const east = along(0) - Math.PI / 2
const white = 'marking:#cfcbbb'

function refuge(k: Kit) {
  // Two short lengths of guard rail with the crossing clear between.
  // Taper the far end inside the arc of tyres turning into Grange Road.
  // The central crossing is flush with the low rim.
  const slab = (inset: number, y: number, tint: string) =>
    pave(
      k,
      [
        at(-12.5 + inset, -0.26 + inset),
        at(-12.25 + inset, -0.46 + inset),
        at(-9.4, -0.46 + inset),
        at(-8, -0.42 + inset),
        at(-7, -0.29 + inset),
        at(-5 - inset, -0.29 + inset),
        at(-4.75 - inset, -0.09 + inset),
        at(-4.75 - inset, 0.28 - inset),
        at(-5 - inset, 0.48 - inset),
        at(-12.25 + inset, 0.48 - inset),
        at(-12.5 + inset, 0.28 - inset),
      ],
      y,
      tint
    )
  slab(0, 0.004, 'stone:#b4ad9f')
  slab(0.085, 0.009, 'asphalt:#9d948a')
  const steel = 'metal:#a0a39e'
  for (const [name, [a, b]] of plan.walls) {
    if (name !== 'near' && name !== 'far') continue
    const span = Math.hypot(a[0] - b[0], a[1] - b[1])
    const bays = Math.ceil(span / 0.135)
    stand(k, a, along(-9), () => {
      for (let j = 0; j <= bays; j++) {
        const end = !j || j === bays
        k.box((span * j) / bays, end ? 0.46 : 0.56, 0, end ? 0.05 : 0.018, end ? 1 : 0.78, 0.034, steel)
      }
      for (const y of [0.17, 0.942]) k.box(span / 2, y, 0, span, 0.042, 0.047, steel)
    })
  }
  terrain(k, () => {
    for (const p of markers) bollard(k, ...p, east)
    blisters(k, at(-9.47, -0.365), at(-7.24, -0.274), 0.69, 'tactile:#bd8878')
  })
}

function crossing(k: Kit) {
  // Join the two paved gaps in madingleyVerge to the paths behind
  // the grass. Keep the pedestrian pads parallel to the existing fall.
  for (const side of [-1, 1]) {
    const edge = side < 0 ? -9.16 : 8
    pave(
      k,
      [at(-9.97, 5.73 * side), at(-6.97, 5.73 * side), at(-6.97, edge), at(-9.97, edge)],
      -0.029,
      'asphalt:#9e9b91'
    )
    terrain(k, () => {
      const on = (s: number, d: number): P3 => {
        const [x, z] = at(s, side * (4 + d))
        return [x, 0.034 + (0.036 * d) / 1.88, z]
      }
      const left = -8.4 + 1.3 * side,
        right = -8.4 - 1.3 * side
      const a = on(left, 0.21),
        b = on(right, 0.21),
        c = on(right, 1.01),
        d = on(left, 1.01)
      const tile = 'tactile:#bd8878'
      k.tri(a, b, c, tile, [
        [0, 0],
        [6.5, 0],
        [6.5, 2],
      ])
      k.tri(a, c, d, tile, [
        [0, 0],
        [6.5, 2],
        [0, 2],
      ])
      for (const s of [-9.73, -7.1])
        stripe(k, [at(s, side * 0.65), at(s, side * 3.9)], 0, 0.1, white, 0.12, 0.58)
    })
  }
}

function cycleBox(k: Kit) {
  // Faded red surfacing and a fan of short diagonals at the nose.
  pave(k, [at(-17.9, -3.55), at(-13.55, -3.55), at(-13.55, -0.87), at(-17.9, -0.63)], -0.004, 'asphalt:#bb8170')
  terrain(k, () => {
    for (const r of [-3.82, -3.63]) stripe(k, [at(-40, r), at(-5.72, r)], 0, 0.073, 'marking:#ceb266')
    for (const s of [-17.85, -13.55]) stripe(k, [at(s, -3.57), at(s, -0.84)], 0, 0.167, white)
    cycle(k, ...at(-15.64, -2.17), east)
    stripe(k, [at(-22, -0.12), at(-13, -0.85), at(-5.7, -0.53)], 0, 0.1, white)
    stripe(k, [at(-22, 0.12), at(-13, 0.85), at(-5.3, 0.85)], 0, 0.1, white)
    for (let s = -18; s < -13; s += 1.6) {
      const r = 0.08 * (s + 22)
      stripe(k, [at(s, -r), at(s + 0.62, r)], 0, 0.14, white)
    }
  })
}

export default {
  *paint(k) {
    refuge(k)
    crossing(k)
    cycleBox(k)
    yield
    for (const [s, r] of heads) {
      const west = s > -7 && s < 0
      const angle = east + (west ? Math.PI : 0)
      signal(k, at(s, r), west && r < 1 ? [angle, east] : [angle], true)
      stand(k, at(s, r), angle, () => k.box(0, 3.05, 0.081, 0.49, 1.15, 0.02, '#27282a'))
    }
    for (const [s, r] of lamps) lampColumn(k, ...at(s, r), along(s) + Math.PI, 8.4, 'metal:#a5a6a1')
    for (const [s, r] of reflectors)
      stand(k, at(s, r), along(s) - Math.PI / 2, () => {
        k.cyl(0, 0.42, 0, 0.06, 0.07, 1.05, 'matte:#2d302d', 8)
        k.cyl(0, 0.56, 0, 0.066, 0.069, 0.43, 'enamel:#e2dfd2', 8)
        k.box(0, 0.86, 0.062, 0.081, 0.11, 0.01, r > 0 ? '#e7e2d4' : '#ad392b')
      })
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'corner') boardFence(k, line, height, '#635a49')
      if (name === 'return')
        thicket(k, line, depth, height, { rough: 0.07, sprays: 3, size: 0.62, core: ['#516d43', '#557840'] })
      if (depth >= 2)
        thicket(k, [...line].reverse(), depth, height, {
          rough: 0.14,
          sprays: 2.5,
          size: 1.06,
          core: ['#4d633b', '#5e783d', '#486434'],
        })
    }
  },
} satisfies Place
