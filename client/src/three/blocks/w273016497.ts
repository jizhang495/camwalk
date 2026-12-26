import { rainPipe } from '../AndrewWest'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import { brickHead, loadingDoors, louvres } from './postOfficeTerrace'
import type { BuildingDetail } from './types'

// Steve Mole's view down the lane, posted December 2024. Note the long
// blank tail after the two arches and the blue leaf on the near return.
// https://telephone-exchanges.org.uk/wp-content/uploads/2024/12/Cambridge-Central_ATE.jpg
// The south corner is just in frame on the right of Camcycle's 2012 view.
// https://www.camcycle.org.uk/magazine/newsletter101/article3/
const buff = 'portland:#ffdfad',
  flash = 'metal:#5c5957',
  cream = 'enamel:#d6b78e',
  blue = 'enamel:#435a71'

function courses(k: Kit, x: number, w: number) {
  k.box(x, 0.089, 0.043, w, 0.216, 0.102, 'stock:#ad8667')
  k.box(x, 0.218, 0.071, w, 0.081, 0.151, 'stone:#bd9164')
  k.box(x, 0.291, 0.048, w, 0.076, 0.117, buff, 0.31)
  k.box(x, 0.344, 0.029, w, 0.056, 0.076, buff)
}

function parapet(k: Kit, w: number, h: number) {
  k.box(0, h - 0.298, 0.038, w + 0.092, 0.068, 0.11, 'stone:#ad875e')
  k.box(0, h - 0.155, 0.011, w + 0.094, 0.227, 0.1, buff)
  // Upright yellow bricks against the brown stretcher bond below.
  const count = Math.round(w / 0.088)
  for (let i = 1; i < count; i++) {
    panel(k, (i / count - 0.5) * w, h - 0.155, 0.07, 0.011, 0.224, '#7d614a')
  }
  k.box(0, h - 0.011, -0.071, w + 0.152, 0.066, 0.334, flash)
}

function arch(k: Kit, x: number, door = false) {
  const spring = 3.16,
    radius = 1.046,
    foot = door ? 0.09 : 0.366
  for (const s of [-1, 1]) {
    const jamb = x + s * (radius + 0.086)
    k.box(jamb, (spring + foot) / 2, 0.039, 0.172, spring - foot, 0.097, buff)
    for (let y = spring; y > foot; y -= 0.083) panel(k, jamb, y, 0.095, 0.172, 0.009, '#aa8768')
  }
  brickHead(k, x, spring, radius, 0.172, 0.078, buff)
  if (door) {
    loadingDoors(k, x, foot, 2 * radius, 2.616, blue)
  } else {
    louvres(k, x, 1.547, 0.025, 2 * radius, 2.318, 32, cream, 'paired')
    k.box(x, 0.373, 0.074, 2 * radius, 0.061, 0.142, 'stone:#c7aa82')
  }
}

function lane(k: Kit, w: number) {
  const start = -w / 2
  courses(k, 0, w + 0.14)
  arch(k, start + 3.91)
  arch(k, start + 7.116)
  const x = start + 1.572
  k.box(x, 1.107, 0.061, 0.742, 0.759, 0.13, 'metal:#38312f')
  k.box(x, 1.107, 0.131, 0.691, 0.708, 0.033, 'metal:#534943')
  k.box(x - 0.23, 1.122, 0.164, 0.059, 0.032, 0.032, 'metal:#beb8ac')
  k.box(x, 2.568, 0.034, 0.885, 0.502, 0.085, 'metal:#d4d0c7')
  k.sign(x, 2.631, 0.082, 0.386, 0.232, 'BT', 'transparent', '#252844', 0, { border: false })
  panel(k, x, 2.481, 0.084, 0.706, 0.013, '#60626b')
  // Only the short wall brackets project over the lane.
  k.box(w / 2 - 1.09, 3.74, 0.1, 0.143, 0.21, 0.226, flash)
  k.box(w / 2 - 1.09, 3.796, 0.261, 0.135, 0.116, 0.364, 'metal:#aca8a2')
}

function yard(k: Kit, w: number) {
  // The steps at the corner are compressed to the collision margin.
  const x = -w / 2 + 2.142
  loadingDoors(k, x, 0.268, 1.956, 2.492, blue)
  k.box(x, 0.079, 0.12, 2.38, 0.18, 0.24, 'stone:#888178')
  for (const s of [-1, 1]) {
    const post = x + s * 1.135
    k.box(post, 0.68, 0.192, 0.055, 1.08, 0.055, flash)
    for (const h of [0.628, 1.187]) k.box(post, h, 0.102, 0.056, 0.053, 0.219, flash)
  }
  k.box(w / 2 - 0.421, 1.08, 0.029, 0.453, 0.7, 0.068, flash)
  for (const u of [0.567, 3.799]) louvres(k, u, 2.042, 0.043, 2.078, 1.348, 15, 'metal:#8e8680', 'paired')
  rainPipe(k, -1.458, 4.744)
}

export default {
  id: 'w273016497',
  name: 'Post Office Terrace exchange arches',
  view: [292.55, -86.18, 288.66, -79.67, 2.49],
  wall: 'stock:#e7cfb9',
  eaves: 5.1,
  roofRise: 0,
  roof: 'metal:#787878',
  facade(k, { w, h }) {
    // The three short indents share their line with the taller exchange.
    if (w < 6) return true
    parapet(k, w, h)
    if (w > 14.3) lane(k, w)
    else if (w > 14) {
      const x = w / 2 - 2.934
      arch(k, x, true)
      courses(k, (x - 1.1 - w / 2) / 2, x - 1.1 + w / 2)
      courses(k, (x + 1.1 + w / 2) / 2, w / 2 - x - 1.1)
      rainPipe(k, -w / 2 + 0.341, 4.754)
      louvres(k, -2.463, 2.44, 0.048, 2.66, 1.422, 17, cream, 'paired')
      k.box(w / 2 - 0.821, 1.57, 0.027, 0.69, 0.302, 0.071, 'metal:#cdcac0')
    } else if (w > 12) yard(k, w)
    else {
      courses(k, 0, w)
      louvres(k, 0.845, 3.123, 0.042, 1.414, 0.941, 12, 'metal:#776f67')
      rainPipe(k, -w / 2 + 0.248, 4.746)
    }
    return true
  },
  extra(k, { points }, h) {
    // The survey's 7.4 m crest belongs to a small housing against the
    // south side of the flat roof. Follow its long face along the court.
    const [ax, az] = points[2],
      [bx, bz] = points[1]
    k.at((ax + bx) / 2, h, (az + bz) / 2, yawOf(points[2], points[1]), () => {
      k.box(1.12, 1.095, -1.944, 5.628, 2.207, 3.125, 'stock:#cfb599')
      k.box(1.12, 2.186, -1.944, 5.791, 0.138, 3.243, buff)
      k.box(1.12, 2.271, -1.944, 5.84, 0.066, 3.301, flash)
      louvres(k, 1.12, 1.106, -0.368, 3.178, 1.135, 12, 'metal:#948a7c', 'paired')
    })
  },
} satisfies BuildingDetail
