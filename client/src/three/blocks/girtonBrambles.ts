import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { side, type Plan, type Side } from '../regional/conduitShell'
import { step } from '../regional/huntingdonShell'
import { garageDoor, glazed, houseDoor } from '../regional/placeParts'
import { yawOf } from '../streetPlan'

// Each plan uses the mapped street edge as X. Positive Z looks out from it.
export function fromStreet(k: Kit, site: Feature, edge: number, draw: () => void) {
  const a = site.points[edge]
  k.at(a[0], 0, a[1], yawOf(a, site.points[edge + 1]), draw)
}

// Centres measured from the left of the elevation as seen from outside.
type Opening =
  | [at: number, sill: number, width: number, height: number, lights: number, vent?: boolean]
  | [at: number, kind: 'door', colour: string]
  | [at: number, kind: 'garage', colour: string, width: number]

export function girtonWalls(k: Kit, site: Feature, finish: string, frame = '#f2eee4') {
  return (plan: Plan, face: Side, top: number, lower: Opening[], upper?: Opening[], cladding = finish) =>
    side(k, plan, face, (length) => {
      // Form the reveals in the outer leaf. Recess the frames and close each
      // opening at the inner end, including the ground under the threshold.
      function course(low: number, high: number, material: string, openings: Opening[]) {
        function fill(left: number, right: number, base: number, head: number) {
          if (head > base && right > left)
            k.box((left + right) / 2, (base + head) / 2, -0.09, right - left, head - base, 0.18, material)
        }
        // Leave the brick returns exposed at both ends of the upper cladding.
        const end = length / 2 - (material === finish ? 0 : 0.2)
        let last = -end
        for (const opening of openings) {
          const x = opening[0] - length / 2
          const w = opening[1] === 'door' ? 1.06 : opening[1] === 'garage' ? opening[3] + 0.14 : opening[2]
          const h = opening[1] === 'door' ? 2.12 : opening[1] === 'garage' ? 2.18 : opening[3]
          let sill = 0
          k.at(x, 0, -0.13, 0, () => {
            sill =
              typeof opening[1] === 'number' ? opening[1] : step(k, site) + (opening[1] === 'door' ? 0.065 : 0)
            k.box(0, sill + h / 2, -0.022, w, h, 0.038, '#332b27')
            if (opening[1] === 'door') {
              houseDoor(k, 0, sill, opening[2], frame)
              k.box(0, sill + 1.07, 0.087, 0.32, 0.066, 0.03, 'metal:#b4a182')
            } else if (opening[1] === 'garage') {
              garageDoor(k, 0, sill, w - 0.14, opening[2], frame)
              k.box(0, sill + 0.97, 0.09, 0.19, 0.055, 0.05, 'metal:#35383a')
            } else {
              const lights = opening[4]
              glazed(k, 0, sill, w, h, { frame, lights, sill: '' })
              if (opening[5])
                k.box(
                  ((1 - lights) * w) / (2 * lights),
                  sill + h - 0.32,
                  0.038,
                  w / lights - 0.065,
                  0.06,
                  0.065,
                  frame
                )
              k.box(0, sill - 0.034, 0.093, w + 0.105, 0.068, 0.29, 'stone:#ddd5c4')
            }
          })
          fill(last, x - w / 2, low, high)
          const bed = typeof opening[1] === 'number' ? sill - 0.068 : sill
          fill(x - w / 2, x + w / 2, low, bed)
          fill(x - w / 2, x + w / 2, sill + h, high)
          last = x + w / 2
        }
        fill(last, end, low, high)
      }
      course(-0.4, upper ? 2.67 : top, finish, lower)
      if (upper) course(2.67, top, cladding, upper)
    })
}

/** Shallow unsupported hood, clear of the player at the door. */
export function hood(k: Kit, x: number, z: number, width: number, fascia: string) {
  k.box(x, 2.39, z + 0.39, width, 0.145, 0.82, fascia)
  k.box(x, 2.48, z + 0.39, width + 0.055, 0.05, 0.865, 'metal:#5d5a56')
  k.box(x, 2.302, z + 0.38, width - 0.11, 0.04, 0.74, '#e8dfce')
}
