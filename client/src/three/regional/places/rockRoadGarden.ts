import { terrain } from '../../kit'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave, shrub } from '../placeParts'
import plan, { at } from './plans/rockRoadGarden'

// The railings, wall and gate at no. 69 form part of the 2017 designation.
// The 2021 view shows a notice case on the railings and the blue nameboard
// on the building. Gate spacing, paths and planting are estimates.
// https://www.geograph.org.uk/photo/6848087 (John Sutton, 25 May 2021)
// https://friendsofrockroadlibrary.wordpress.com/governance/library-history/
// https://friendsofrockroadlibrary.wordpress.com/wp-content/uploads/2014/10/rock_road_library4.pdf#page=4
const iron = 'enamel:#232624',
  brick = 'mixedStock:#d2a799:#938274:0.98',
  coping = 'brick:#997868'

const place: Place = {
  *paint(k) {
    for (const [name, line, depth, top] of plan.walls) {
      if (name === 'garden') hedge(k, line, top, depth, '#577243')
      else {
        // At the south end the low front wall stops but the ironwork
        // continues down the drive on a much lower footing.
        const side = name === 'side',
          base = side ? 0.06 : 0.34,
          height = top + (side ? 0.4 : 0.28)
        gardenWall(k, line, base, brick, coping, depth)
        along(k, line, 2.3, (w, _, last) => {
          for (const y of [base + 0.15, height - 0.12]) k.box(0, y, 0, w, 0.043, 0.045, iron)
          for (const x of last ? [-w / 2, w / 2] : [-w / 2])
            k.box(x, (height + base) / 2 + 0.04, 0, 0.07, height - base, 0.07, iron)
          const bars = Math.max(2, Math.round(w / 0.11)),
            foot = base + 0.05
          for (let i = 1; i < bars; i++)
            k.box((i / bars - 0.5) * w, (height + foot) / 2, 0, 0.024, height - foot, 0.025, iron)
        })
      }
      yield
    }
    // Keep the paving beneath the raised edge of the public footway.
    pave(k, [at(4.16, -0.02), at(6.32, -0.02), at(6.32, 6.99), at(4.16, 6.99)], -0.034, 'flags:#d3cbbc')
    terrain(k, () => {
      // Widen the piers away from the opening, preserving its clear width.
      for (const u of [-6.5, 4.12, 6.3]) {
        const [x, z] = at(u, 6.32)
        k.at(x, 0, z, -1.415, () => {
          k.box(0, 0.91, 0, 0.48, 2.02, 0.48, brick)
          k.box(0, 1.965, 0, 0.52, 0.1, 0.52, coping)
          if (u > 6) {
            k.box(0, 1.31, 0.261, 0.38, 0.72, 0.032, '#d9d5cb')
            k.box(0, 1.26, 0.287, 0.29, 0.35, 0.021, 'enamel:#336b9c')
            k.box(0, 1.48, 0.288, 0.31, 0.064, 0.024, '#dfbd53')
          }
        })
      }
      const [x, z] = at(0.71, 6.32)
      k.at(x, 0, z, -1.415, () => {
        k.box(0, 0.96, 0.056, 1.12, 0.84, 0.105, 'metal:#787973')
        k.box(0, 0.96, 0.117, 1.04, 0.77, 0.022, '#c8c2b0')
        for (const s of [-1, 1]) {
          k.box(s * 0.229, 1.138, 0.14, 0.36, 0.258, 0.012, s < 0 ? '#eee8d9' : '#b3ccce')
          k.box(s * 0.229, 0.806, 0.14, 0.36, 0.288, 0.012, s < 0 ? '#d2b986' : '#e8e1cf')
        }
      })
    })
    yield
    // Dense evergreen planting behind the north railings. Taper the bed
    // down to the notice case and keep the paved approach clear.
    for (const x of [-5.56, -4.05, -2.64, -1.23, 0.21, 1.68, 3.05]) {
      const north = x < 0
      shrub(k, ...at(x, north ? 4.86 : 5.28), north ? 1.7 - x * 0.04 : 1.22, north ? '#3b582c' : '#557142')
    }
    yield
    for (const x of [-5.42, -2.09, -0.46, 1.06, 2.55, 3.14])
      shrub(k, ...at(x, x < 3 ? 3.68 : 2.89), x > 1 ? 1.31 : 1.63, x > 1 ? '#638144' : '#445f34')
    yield
    // The new double doors open to a small paved terrace and a lawn.
    pave(k, [at(-4.5, -25.5), at(3.8, -25.5), at(3.8, -28.63), at(-4.5, -28.63)], -0.033, 'flags:#c4bba8')
    pave(k, [at(-5.8, -28.6), at(5.86, -28.6), at(5.86, -39.25), at(-5.8, -39.25)], -0.047, 'grass:#95ab60')
    for (const z of [-29.92, -31.7, -33.13, -34.63, -36.27, -37.85]) {
      shrub(k, ...at(5.09, z), 0.94, '#547343')
      shrub(k, ...at(-5.03, z), 0.81, '#869553')
      yield
    }
  },
}
export default place
