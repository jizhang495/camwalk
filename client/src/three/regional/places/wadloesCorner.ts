import type { Kit } from '../../kit'
import { picnic } from '../beerGardenParts'
import { clippedHedge } from '../clippedHedge'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { along, cycleStand } from '../placeParts'
import { paintYard, stand, stripe } from '../yardParts'
import { offset } from '../yardPlan'
import {
  bayAxis,
  border,
  cabinets,
  court,
  cycles,
  kerbYaw,
  lamps,
  limit,
  nameplate,
  pillar,
  pitch,
  road,
  seating,
} from './plans/wadloesCorner'

const steel = 'metal:#999c99'
const white = '#f4f2e5'
const ink = '#262721'
const print = { border: false, font: 'Arial, sans-serif', weight: 700, height: 0.98 }

function verge(k: Kit) {
  for (const [p, w, tint] of cabinets)
    stand(k, p, kerbYaw, () => {
      k.box(0, 0.51, 0, w, 1.01, 0.46, tint)
      k.box(0, 1.02, 0, w + 0.04, 0.034, 0.49, tint)
      k.box(0, 0.52, 0.232, 0.012, 0.91, 0.012, '#44473d')
      k.box(0.07, 0.61, 0.244, 0.029, 0.094, 0.032, steel)
      k.box(-0.28 * w, 0.85, 0.238, 0.078, 0.114, 0.011, '#dddbc9')
    })
  stand(k, limit, kerbYaw + Math.PI / 2, () => {
    k.cyl(0, 1.5, 0, 0.034, 0.041, 3.12, steel, 8)
    k.box(0, 2.64, 0.062, 0.642, 0.847, 0.048, steel)
    k.box(0, 2.64, 0.089, 0.604, 0.813, 0.012, white)
    k.cyl(0, 2.744, 0.099, 0.267, 0.267, 0.012, '#b12521', 24, Math.PI / 2)
    k.cyl(0, 2.744, 0.105, 0.204, 0.204, 0.012, white, 24, Math.PI / 2)
    k.sign(0, 2.744, 0.113, 0.335, 0.21, '20', 'transparent', ink, 0, print)
    k.sign(0, 2.356, 0.098, 0.415, 0.126, 'ZONE', 'transparent', ink, 0, print)
  })
  stand(k, nameplate, -0.72, () => {
    for (const s of [-1, 1]) k.box(0.39 * s, 0.49, 0, 0.047, 1.02, 0.047, steel)
    k.box(0, 0.882, 0.04, 0.98, 0.313, 0.053, white)
    k.sign(0, 0.902, 0.071, 0.922, 0.125, 'WADLOES ROAD', 'transparent', ink, 0, print)
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, court)
    verge(k)
    stand(k, pillar, 0.03, () => letterBox(k, false))
    // The crowns are clipped clear of the ground. Bare stems show
    // below them in the view across Wadloes Road.
    k.at(0, 0.58, 0, 0, () => clippedHedge(k, border, 0.56, 0.71, '#557137'))
    along(k, border, 0.49, (_, i) => {
      const lean = Math.sin(i * 3.7) * 0.11
      k.rod(0, -0.09, 0, lean, 0.58, 0, 0.029, '#574b36', 5)
      k.rod(lean * 0.58, 0.29, 0, -0.11, 0.53, 0.06, 0.014, '#51462e', 4)
    })
    for (const [i, p] of lamps.entries())
      stand(k, p, 0.63, () => {
        // Two black floodlight columns and a shorter, capped garden lamp.
        if (i === 2) {
          k.cyl(0, 1.006, 0, 0.041, 0.053, 2.032, '#76513a', 8)
          k.cyl(0, 2.109, 0, 0.108, 0.091, 0.199, '#e2decb', 8)
          k.cyl(0, 2.248, 0, 0.031, 0.184, 0.136, steel, 8)
        } else {
          k.cyl(0, 2.244, 0, 0.043, 0.067, 4.53, '#333331', 8)
          for (const s of [-1, 1]) {
            k.box(s * 0.239, 4.5, 0, 0.461, 0.191, 0.208, steel)
            k.box(s * 0.239, 4.398, 0, 0.363, 0.023, 0.159, '#ece9db')
          }
        }
      })
    for (const at of seating) stand(k, at, 0, () => picnic(k, 0))
    for (const at of cycles) stand(k, at, 0, () => cycleStand(k, 0, 0))
    yield
    for (let i = 0; i <= 7; i++) {
      const s = i * pitch
      stripe(k, [offset(bayAxis, s, -0.12), offset(bayAxis, s, -4.92)], [0, 4.8], 0, { y: -0.024, wide: 0.086 })
    }
    // Broken line between lanes as the carriageway opens into the junction.
    stripe(k, road, [3.2, 21.1], 0, { dash: 1.75, gap: 1.8 })
  },
} satisfies Place
