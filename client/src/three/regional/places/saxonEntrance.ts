import { rigid, type Kit } from '../../kit'
import { homePlans, roofHeight } from '../homePlan'
import type { Place } from '../placePainters'
import { alongParts, pave, pitched, shrub } from '../placeParts'
import { tuft } from '../ruralParts'
import { kerbPosts } from '../vergePlan'
import { pierced, quad } from '../wychfieldParts'
import { masonry, stripe } from '../yardParts'
import { at, axis, boards, garage, gates, shrubs, steel } from './plans/saxonEntrance'

// N Chadwick, 8 April 2016, https://www.geograph.org.uk/photo/5099896.
// The board is above the door, on the house at the Beche Road end.
// Keep the row's paired sashes and Dutch gable in saxonTerrace.
function springEnd(k: Kit) {
  const home = homePlans.get('w67562888')?.[0]
  if (!home) return
  const { x, z, dx, dz } = home.frame
  const zinc = 'metal:#747a82'
  const white = 'enamel:#e7e8e5'
  rigid(k, home.datum, () =>
    k.at(x, 0, z, Math.atan2(-dz, dx), () => {
      k.sign(1.1, 2.779, 0.043, 1.05, 0.137, 'SPRING TERRACE', '#dfded6', '#29292b', 0, {
        weight: 700,
        border: true,
        pixelsPerMetre: 550,
      })
      // Short lead-clad box looking down the hip. Foot and cap follow
      // the surveyed roof. Its opening and depth are estimated.
      const u = 1.06,
        v = 5.03
      const low = roofHeight(home.main.planes, [u, v]) - 0.09
      const head = home.ridge - 0.04
      k.at(u, 0, -v, -Math.PI / 2, () => {
        k.box(0, (head + low) / 2, -1.286, 1.855, head - low, 2.572, zinc)
        for (const s of [-1, 1]) {
          k.box(s * 0.814, (head + low) / 2, 0.008, 0.021, head - low, 0.04, 'metal:#56585b')
          for (const d of [0.48, 1.04, 1.6, 2.16])
            k.box(s * 0.933, (head + low) / 2, -d, 0.026, head - low, 0.025, 'metal:#505660')
        }
        k.box(0, head + 0.043, -1.261, 1.978, 0.091, 2.684, 'metal:#656870')
        const mid = head - 0.913
        k.box(0, mid, 0.044, 1.202, 0.951, 0.089, white)
        for (const s of [-1, 1]) {
          quad(k, 0.271 * s - 0.239, 0.271 * s + 0.239, mid - 0.397, mid + 0.076, 0.096, 'glass:#55626c')
          quad(k, 0.271 * s - 0.239, 0.271 * s + 0.239, mid + 0.138, mid + 0.392, 0.096, 'glass:#839299')
        }
        k.box(0, mid - 0.493, 0.066, 1.278, 0.052, 0.171, white)
      })
    })
  )
}

// John Sutton, 24 September 2017, https://www.geograph.org.uk/photo/5548395.
// Close boards and two darker leaves. A backing makes the hairline joints
// read from down the street without modelling four sides of every paling.
function* west(k: Kit) {
  const oak = ['#b5a089', '#9e917d', '#a79b85', '#bcad94', '#918676', '#b9aa90', '#a19587']
  for (const line of [boards, gates]) {
    const gate = line === gates
    yield* alongParts(k, line, gate ? 1.225 : 1.73, (w, i, last) => {
      const top = gate ? 1.85 : 1.99
      const colour = gate ? '#574334' : '#796450'
      k.box(0, top / 2, -0.018, w, top, 0.038, '#4e4235')
      const n = Math.round(w / (gate ? 0.096 : 0.14))
      for (let j = 0; j < n; j++) {
        const l = (w * j) / n - w / 2
        const tint = gate ? (j % 3 ? '#594537' : '#665243') : oak[(j + 3 * i) % oak.length]
        quad(k, l, l + w / n - 0.007, 0.092, top, 0.012, tint)
      }
      k.box(0, 0.044, 0, w, 0.144, 0.058, '#51483d')
      k.box(0, top, 0, w, 0.033, 0.091, colour)
      for (const y of [0.32, top - 0.23]) k.box(0, y, -0.049, w, 0.079, 0.034, colour)
      if (!gate || i) k.box(-w / 2, top / 2, 0, 0.09, top + 0.076, 0.1, colour)
      if (last) k.box(w / 2, top / 2, 0, 0.09, top + 0.076, 0.1, colour)
      if (gate && !i) k.box(w / 2 - 0.093, 1.05, 0.034, 0.118, 0.052, 0.032, 'metal:#a8a59b')
    })
  }
  for (const bush of shrubs) shrub(k, ...bush)
  // Patches of green along the damp kickboard, clear of the passage.
  for (const s of [29.58, 30.03, 31.4, 31.62, 32.85, 34.77, 37.5, 37.88, 38.15, 40.34, 40.73, 40.89])
    tuft(k, ...at(s, 5.92), 0.18 + (s % 0.14), '#667339')
}

// The 29 August 2020 view, https://www.geograph.org.uk/photo/6583605,
// shows newer brickwork and three grey leaves with glazed heads and
// louvres. The dark old outbuilding in the 2017 view has a similar pitch.
function garageEnd(k: Kit) {
  const {
    centre: [x, z],
    yaw,
    width,
    depth,
    eaves,
    ridge,
  } = garage
  const w = width / 2,
    d = depth / 2
  const buff = masonry('gault:#bba880')
  const metal = 'enamel:#474d4b'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      pitched(k, {
        w,
        d,
        eaves,
        ridge,
        wall: buff,
        finish: 'slate:#918d87',
        over: 0.11,
        verge: 0.085,
        trim: '#4b4b46',
      })
      k.at(0, 0, -d, Math.PI, () => quad(k, -w, w, -0.2, eaves, 0, buff))
      for (const s of [-1, 1]) k.at(s * w, 0, 0, (s * Math.PI) / 2, () => quad(k, -d, d, -0.2, eaves, 0, buff))
      k.at(0, 0, d, 0, () => {
        const left = -1.52,
          right = 1.18
        pierced(k, [-w, w], [-0.2, eaves], [{ l: left, r: right, y: -0.08, Y: 2.22 }], buff, 0.12)
        k.box(-0.17, 2.38, 0.016, 3.04, 0.32, 0.057, 'stone:#b3a488')
        quad(k, left, right, -0.08, 2.22, -0.12, metal)
        for (const u of [-1.07, -0.17, 0.73]) {
          quad(k, u - 0.432, u + 0.432, 0.035, 2.166, -0.107, 'enamel:#687474')
          for (const a of [-0.185, 0.185])
            quad(k, u + a - 0.155, u + a + 0.155, 1.64, 2.01, -0.098, 'glass:#3e4a4f')
          for (const y of [0.145, 0.21, 0.275]) quad(k, u - 0.3, u + 0.3, y, y + 0.032, -0.097, metal)
          k.box(u + 0.328, 1.02, -0.076, 0.038, 0.159, 0.054, metal)
        }
        k.rod(w - 0.136, -0.05, 0.06, w - 0.136, eaves - 0.21, 0.06, 0.045, metal, 7)
        k.rod(w - 0.136, eaves - 0.21, 0.06, w - 0.136, eaves - 0.082, 0.19, 0.045, metal, 7)
      })
    })
  )
}

function* east(k: Kit) {
  garageEnd(k)
  yield
  for (const line of steel)
    yield* alongParts(k, line, 1.67, (w, i, last) => {
      const grey = 'enamel:#6c7274'
      k.box(0, 1.015, 0, w - 0.012, 1.902, 0.037, i % 2 ? 'ribbedMetal:#898f91' : 'ribbedMetal:#797f82')
      k.box(0, 0.06, 0, w, 0.19, 0.068, 'enamel:#515552')
      for (const y of [0.091, 1.963]) k.box(0, y, 0, w, 0.057, 0.073, grey)
      if (line !== steel[1]) k.box(-w / 2, 0.984, 0, 0.088, 2.082, 0.102, grey)
      if (last) k.box(w / 2, 0.984, 0, 0.088, 2.082, 0.102, grey)
      k.box(w / 2 - 0.11, 1.078, 0.035, 0.079, 0.059, 0.022, 'metal:#343536')
    })
}

function road(k: Kit) {
  // Fade the two rows of parking dashes before the junction. The newer
  // yellow pair runs only across the eastern drive, not under the bays.
  const dash = { wide: 0.066, dash: 0.64, gap: 0.96, finish: 'marking:#c8c3b6', y: 0.001 }
  stripe(k, axis, [4.6, 51.9], 1.23, dash)
  stripe(k, axis, [4.6, 25.55], -1.23, dash)
  stripe(k, axis, [35.0, 51.9], -1.23, dash)
  for (const r of [-2.68, -2.81])
    stripe(k, axis, [25.55, 35], r, { wide: 0.055, finish: 'marking:#c5ad6d', y: 0.001 })
  for (const r of [-2.892, 2.892])
    stripe(k, axis, [4.4, 53.1], r, { wide: 0.1, finish: 'asphalt:#756a61', y: -0.004 })

  // A short drive behind the public flags. Keep the side passage clear.
  pave(
    k,
    [at(26.94, -4.43), at(34, -4.43), at(34, -6.74), at(30.91, -6.74), at(30.91, -4.91), at(26.94, -4.91)],
    -0.012,
    'asphalt:#a59485'
  )
  pave(k, [at(34, -4.43), at(43.91, -4.43), at(43.91, -4.83), at(34, -4.83)], -0.012, 'asphalt:#95877a')
  pave(k, [at(25.76, 4.43), at(41.08, 4.43), at(41.08, 6.04), at(25.76, 6.04)], -0.012, 'asphalt:#ae9983')
  // Continue the narrow hard strip round the corner of the Beche Road
  // house. Leave the gate and wicket without a continuous grass line.
  pave(k, [at(41.08, 4.43), at(53.91, 4.43), at(53.91, 6), at(41.08, 6.04)], -0.012, 'flags:#bcb29e')
  stripe(k, axis, [29.71, 41.06], 5.945, { wide: 0.16, finish: 'grass:#766a42', y: -0.006 })
  for (const [from, to] of [
    [34, 37.62],
    [39, 43.82],
  ])
    stripe(k, axis, [from, to], -4.72, { wide: 0.11, finish: 'asphalt:#584f48', y: -0.006 })
  const lamp = kerbPosts.find((p) => p.way === 'w3875506' && p.segment === 3 && p.kind === 'lamp')
  if (lamp)
    rigid(k, k.ground(...lamp.at), () =>
      k.at(lamp.at[0], 0, lamp.at[1], lamp.yaw + Math.PI / 2, () => {
        k.cyl(0, 0.14, 0, 0.076, 0.08, 0.36, 'enamel:#3a3a36', 8)
        k.box(0, 2.47, 0.069, 0.239, 0.41, 0.029, 'enamel:#485967')
        quad(k, -0.109, 0.109, 2.287, 2.658, 0.088, '#dad8c8')
        quad(k, -0.096, -0.034, 2.558, 2.643, 0.092, '#344e70')
        // The short rolled bracket sits against the standard lamp head.
        const steel = 'metal:#686c69'
        for (const s of [-0.046, 0.046]) {
          k.rod(-0.008, 5.577, s * 0.56, -0.055, 5.64, s, 0.014, steel, 5)
          k.rod(-0.055, 5.64, s, -0.15, 5.681, s, 0.014, steel, 5)
        }
        k.cyl(0, 5.58, 0, 0.052, 0.052, 0.043, steel, 8)
        for (const y of [2.34, 2.59]) k.cyl(0, y, 0, 0.057, 0.057, 0.026, steel, 8)
        k.cyl(-0.12, 5.847, 0, 0.011, 0.037, 0.077, '#c5bd9f', 6)
      })
    )
}

export default {
  *paint(k) {
    springEnd(k)
    yield
    road(k)
    yield
    yield* west(k)
    yield* east(k)
  },
} satisfies Place
