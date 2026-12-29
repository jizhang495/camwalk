import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { paintWall } from '../homeFronts'
import { homePlans, roofHeight, type HomePlan } from '../homePlan'
import { paintStack } from '../homeRoof'
import { terraceOpening } from '../homeTerrace'
import { homeGables } from '../homeVillaPlan'
import type { Place } from '../placePainters'
import { bayHeads, paintHome, threshold, type HomeWallPainter } from '../suburbanHome'

// Hills Road, the last pair north of Marshall Road. Mr Ignavy,
// 17 April 2022, https://www.geograph.org.uk/photo/7172266.
// Distances here are in each home's frame. +Z points out onto the lawn.
const stone = 'honedStone:#e0d2b6'
const dark = 'enamel:#39312c'
const lead = 'metal:#635f5d'

function bayTrim(k: Kit, plan: HomePlan) {
  const bay = plan.bay!
  const { wide, out } = bay
  const { lower, upper } = bayHeads(plan, bay)
  k.at(bay.centre, 0, 0, 0, () => {
    // Pale lintel and a thin weathering lip below the red brick apron.
    for (const [y, h, projection] of [
      [0.139, 0.278, 0.037],
      [0.297, 0.056, 0.083],
    ]) {
      const tint = h > 0.1 ? stone : lead
      k.box(0, lower + y, out, wide + 2 * projection, h, 2 * projection, tint)
      for (const s of [-1, 1])
        k.box((s * wide) / 2, lower + y, (out - projection) / 2, 2 * projection, h, out - projection, tint)
    }
    for (const head of [lower, upper]) {
      // Recessed heads over each sash with a narrow dark underside.
      for (const s of [-1, 1]) {
        const x = (s * wide) / 4
        k.box(x, head - 0.037, out - 0.007, wide / 2 - 0.18, 0.076, 0.083, stone)
        k.box(x, head - 0.083, out - 0.014, wide / 2 - 0.224, 0.021, 0.066, '#756550')
      }
      for (const x of [-wide / 2 + 0.057, 0, wide / 2 - 0.057]) {
        k.box(x, head - 0.042, out + 0.017, x ? 0.185 : 0.266, 0.087, 0.105, stone)
        k.box(x, head - 0.097, out + 0.014, x ? 0.152 : 0.235, 0.039, 0.071, '#bba787')
      }
      k.box(0, head - 0.137, out + 0.016, 0.259, 0.041, 0.096, stone)
    }
    const sill = upper - (plan.options.tall?.[1] ?? 1.86)
    k.box(0, sill - 0.091, out + 0.012, wide + 0.105, 0.048, 0.143, lead)
    // Small projecting caps on the raised blocks of the existing parapet.
    const n = Math.round(wide / 0.42)
    for (let i = 0; i < n; i++)
      k.box(wide * ((i + 0.5) / n - 0.5), upper + 0.638, out - 0.047, 0.256, 0.052, 0.18, stone)
  })
}

function gableTrim(k: Kit, plan: HomePlan) {
  const { about, gable } = homeGables(plan)[0]
  const { u0, u1, apex, low, base, front } = about
  const [w, , high = 1.05, sill = 0.42] = gable.window!
  const half = (u1 - u0) / 2
  const rise = apex - low
  const head = base + sill + high
  k.at((u0 + u1) / 2, 0, -front, 0, () => {
    // Pale heads and the short hanging timbers above them. The narrow
    // outer fillets follow the two existing projecting bargeboards.
    k.box(0, head + 0.116, 0.021, w + 0.254, 0.224, 0.114, stone)
    k.box(0, head + 0.005, 0.048, w + 0.291, 0.049, 0.114, dark)
    k.box(0, base + sill + high * 0.46, -0.008, w, 0.04, 0.047, '#ddd9cb')
    const collar = apex - 0.63
    k.box(0, collar, 0.067, 0.744, 0.071, 0.166, dark)
    k.box(0, apex - 0.448, 0.09, 0.074, 0.714, 0.092, dark)
    for (const s of [-1, 1]) {
      const rake = -s * Math.atan2(rise, half)
      k.at((s * half) / 2, (apex + low) / 2 - 0.123, 0.165, 0, () =>
        k.box(0, 0, 0, Math.hypot(half, rise), 0.032, 0.027, 'enamel:#775d49', 0, 0, rake)
      )
      k.box(s * 0.194, collar - 0.027, 0.069, 0.052, 0.342, 0.085, dark)
      k.cyl(s * 0.194, collar - 0.183, 0.069, 0.049, 0.033, 0.052, stone, 6)
    }
    // A low pierced clay fillet on each short ridge. Keep the main ridge plain.
    const end = ((apex - plan.eaves) * plan.depth) / (2 * (plan.ridge - plan.eaves))
    const run = end - front + 0.11
    k.box(0, apex + 0.162, 0.11 - run / 2, 0.101, 0.036, run, '#994834')
    const n = Math.round(run / 0.245)
    for (let i = 0; i < n; i++) {
      const z = 0.11 - ((i + 0.5) * run) / n
      k.box(0, apex + 0.104, z, 0.092, 0.087, run / n - 0.081, '#994834')
    }
  })
}

function cornerRoof(k: Kit, plan: HomePlan) {
  const { wide, depth, ridge, eaves, options } = plan
  // The shared stack is visible above the near gable. The EA high point
  // gives the cap height. Its offset on the front pitch is a photo fit.
  const cap = ridge + (options.stackHigh ?? 1.56)
  paintStack(k, plan, wide - 5.05, 3.14, cap, 12)
  // The oversailing courses rest on a row of short corbels. Keep the
  // same cap and pot heights as the two rows of six on the terrace stack.
  k.at(wide - 5.05, cap - 0.32, -3.14, 0, () => {
    for (const s of [-1, 1]) {
      for (let i = -3; i <= 3; i++) k.box(s * 0.46, -0.054, i * 0.272, 0.081, 0.113, 0.128, '#94816a')
      for (let i = -1; i <= 1; i++) k.box(i * 0.281, -0.054, s * 0.96, 0.128, 0.113, 0.081, '#94816a')
    }
  })

  // Flashing follows the roof. Lift the lower rail a little on its stays.
  const light = options.roofLights?.[0]
  if (typeof light !== 'number') return
  const x = wide * light
  const v = depth * 0.31
  const pitch = Math.atan2(2 * (ridge - eaves), depth)
  const tilt = pitch - 0.17
  k.at(x, roofHeight(plan.main.planes, [x, v]), -v, 0, () => {
    k.box(0, 0.031, 0, 1.02, 0.093, 1.27, lead, pitch)
    const y = 0.118 + 0.55 * (Math.sin(pitch) - Math.sin(tilt))
    const z = 0.55 * (Math.cos(tilt) - Math.cos(pitch))
    k.box(0, y, z, 0.902, 0.067, 1.11, dark, tilt)
    k.box(0, y + 0.044, z + 0.015, 0.777, 0.025, 0.977, 'glass:#495458', tilt)
    for (const u of [-0.4, 0.4]) k.rod(u, -0.145, 0.4, u, y - 0.125, 0.4, 0.017, lead, 5)
  })
}

function cornerDoor(k: Kit, plan: HomePlan) {
  const { wide, door } = plan
  const step = threshold(plan, k.scope === 'district')
  const spring = step + 2.01
  for (const s of [-1, 1]) {
    // Projecting springers and the rounded inner edge under the key.
    k.box(door + s * 0.649, spring, 0.031, 0.299, 0.073, 0.115, stone)
    const x = (t: number) => door + s * 0.553 * Math.cos(t)
    const y = (t: number) => spring + 0.553 * Math.sin(t)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 12
      const b = ((i + 1) * Math.PI) / 12
      k.rod(x(a), y(a), 0.024, x(b), y(b), 0.024, 0.025, stone, 5)
    }
    // Raised beads around the two long recessed panels.
    const centre = door + s * 0.207
    for (const edge of [-1, 1]) {
      k.box(centre + edge * 0.156, step + 1.42, -0.147, 0.023, 0.94, 0.028, '#403e3e')
      k.box(centre, step + 1.42 + edge * 0.46, -0.147, 0.29, 0.02, 0.028, '#474442')
    }
    // The folds in the upper window sit between the panes and their rails.
    for (let i = 0; i < 5; i++) {
      const tint = ['#76776a', '#909181', '#888978', '#808371', '#929480'][i]
      const u = wide * (1 - 0.165) + s * (0.358 - 0.064 * i)
      panel(k, u, 4.424, -0.094, 0.064, 0.71, tint)
      panel(k, u, 5.226, -0.063, 0.064, 0.733, tint)
    }
  }
}

// The return runs from Hills Road towards the rear wing. Keep the two
// openings from the Marshall Road study in their original reveals.
const marshallReturn: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face !== 'right' || wall.w < 7 || wall.holes.some((o) => o.kind !== 'window')) return false
  paintWall(k, { ...wall, sills: 'street' })
  for (const o of wall.holes) {
    const { x, w, low, top, deep } = o
    if (low > 3) {
      terraceOpening(k, plan, o, wall.paint, false)
      continue
    }
    // The short light has one dark pane, with a white frame and sill.
    const frame = '#e3dfd3'
    const y = (low + top) / 2
    panel(k, x, y, -deep, w, top - low, 'glass:#343f3f')
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.023), y, -deep + 0.041, 0.046, top - low, 0.084, frame)
      k.box(x, y + s * ((top - low) / 2 - 0.023), -deep + 0.041, w - 0.092, 0.046, 0.084, frame)
    }
    k.box(x, low - 0.032, 0.02 - deep / 2, w + 0.106, 0.064, deep + 0.1, frame)
  }
  // Service runs on the brick face. The upper cable ends at a short
  // fixing beneath the rake. The dimensions of the white box are estimated.
  const cable = 'enamel:#4b3930'
  k.rod(0, 3.28, 0.012, 3.31, 3.24, 0.012, 0.012, cable, 5)
  k.rod(3.31, 3.24, 0.012, 5.42, 3.26, 0.012, 0.012, cable, 5)
  k.rod(5.42, 3.26, 0.012, 5.42, 2.71, 0.012, 0.012, cable, 5)
  k.rod(0, 6.21, 0.011, 2.72, 6.045, 0.011, 0.011, cable, 5)
  k.box(2.72, 6.045, 0.013, 0.058, 0.051, 0.043, cable)
  k.box(1.36, 5.41, 0.063, 0.251, 0.219, 0.141, '#ece6d6')
  k.box(1.36, 5.314, 0.083, 0.285, 0.063, 0.179, '#aea38e')
  k.cyl(4.37, 7.91, 0.009, 0.103, 0.103, 0.037, stone, 9, Math.PI / 2)
  k.cyl(4.37, 7.91, 0.028, 0.057, 0.057, 0.013, dark, 9, Math.PI / 2)
  return true
}

export default {
  homes: {
    w172152135(k, site) {
      const plans = homePlans.get(site.id)!
      for (const [i, plan] of plans.entries()) {
        if (i !== 7 && i !== 8) {
          paintHome(k, plan)
          continue
        }
        // Keep both doors, the two projecting bays and their garden paths.
        paintHome(
          k,
          { ...plan, options: { ...plan.options, stack: 'none', loft: [], crested: false } },
          false,
          i === 8 ? marshallReturn : undefined
        )
        const { frame, datum } = plan
        k.at(frame.x, datum - foundationLevel(site), frame.z, Math.atan2(-frame.dz, frame.dx), () => {
          bayTrim(k, plan)
          gableTrim(k, plan)
          if (i === 8) {
            cornerRoof(k, plan)
            cornerDoor(k, plan)
          }
        })
      }
    },
  },
} satisfies Place
