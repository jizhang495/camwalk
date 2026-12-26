import type { BuildingDetail } from './types'
import { brickVent, casement, cloister, copper, limestone, northRoof, red } from './dolbyCourt'

// The College opened the finished court on 10 May 2025. Howarth, Phase 2,
// views 2, 11 and 75 show opposite sides of the turning stair.
// https://www.pem.cam.ac.uk/college/news/dolby-quarter-new-era-pembroke-college
// https://www.pem.cam.ac.uk/alumni-development/connect-pembroke/publications/lord-smiths-farewell-message-alumni
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
const level = -0.0714

export default {
  id: 'w1210815306',
  name: 'Dolby Court corner stair',
  view: [0.68, 250.38, -14.45, 260.16, 7.19],
  wall: red,
  roof: copper,
  roofRise: 0,
  eaves: 13.55 + level,
  shell(b) {
    // Clip the sharp arris behind the drum. Both cut ends are inside it.
    return { ...b, points: [b.points[0], [-15.515, 257.739], [-14.746, 258.138], ...b.points.slice(2)] }
  },
  facade(k, { x, z, w }) {
    k.at(0, level, 0, 0, () => {
      if (z > 267) {
        cloister(k, w, [0.18], 0)
        // East end of the covered walk, looking west from Milstein House.
        k.at(w / 2 + 0.034, 0, 1.46, Math.PI / 2, () => {
          k.box(0, 3.341, 0.047, 3.018, 0.46, 0.232, limestone)
          k.box(1.392, 1.462, 0.032, 0.244, 3.3, 0.241, limestone)
          k.sign(0, 3.35, 0.171, 2.11, 0.155, 'RAY AND DAGMAR DOLBY COURT', '#e6cfb0', '#866443', 0, {
            font: 'Georgia',
            height: 0.61,
            border: false,
            weight: 600,
            tracking: 0.085,
          })
          for (const y of [5.065, 8.405, 11.745]) casement(k, 0.12, y, 1.63, 2.048, false)
        })
      } else if (x > -14) {
        for (const y of [8.405, 11.745]) casement(k, -1.37, y, 0.974, 2.02, false, 1)
        k.box(2.676, 6.582, 0.038, 0.074, 13.97, 0.115, copper)
      } else if (z < 260) {
        k.box(0.61, 4.924, 0.043, 0.094, 10.56, 0.127, 'metal:#574338')
        k.box(0.61, 10.373, 0.084, 0.203, 0.407, 0.211, copper)
      }
    })
    return true
  },
  extra(k) {
    northRoof(k, 18.79, 24.193, level)
    k.at(-13.695, level, 263.536, 0.2575, () => brickVent(k, 0, 15.364, 0, 1.38, 3.966, red))
    k.at(-15.62, level, 258.885, 2.664, () => {
      // Follow the curve with the brick courses in metres. A cylinder
      // would stretch a single repetition around the full circumference.
      const radius = 1.276
      for (let i = -7; i < 7; i++) {
        const a = (i * Math.PI) / 16,
          b = ((i + 1) * Math.PI) / 16
        const x = radius * Math.sin(a),
          z = radius * Math.cos(a)
        const u = radius * Math.sin(b),
          v = radius * Math.cos(b)
        const start = radius * a,
          end = radius * b
        k.tri([x, -0.334, z], [u, -0.334, v], [u, 13.556, v], red, [
          [start, -0.334],
          [end, -0.334],
          [end, 13.556],
        ])
        k.tri([x, -0.334, z], [u, 13.556, v], [x, 13.556, z], red, [
          [start, -0.334],
          [end, 13.556],
          [start, 13.556],
        ])
        k.tri([0, 13.556, 0], [x, 13.556, z], [u, 13.556, v], copper)
      }
      k.at(0, 0, 1.271, 0, () => {
        for (const y of [5.065, 8.405]) casement(k, 0, y, 1.176, 2.035, true, 1)
      })
      // A continuous run of tall panes wraps the stair at the top.
      for (const turn of [-0.719, 0, 0.719]) {
        k.at(0, 0, 0, turn, () => {
          k.at(0, 0, 1.268, 0, () => casement(k, 0, 11.723, 1.017, 2.936, true, 1))
        })
      }
    })
  },
} satisfies BuildingDetail
