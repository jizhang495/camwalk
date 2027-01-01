import type { Kit } from '../../kit'
import { silver } from '../babbageParts'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, sheet, shrub, type P3 } from '../placeParts'
import { bed, court, direction, flags, sidePosts, sign, studs, yaw } from './plans/auroraCourt'

// High Cross, 31 January 2021. The sign faces approaching traffic, the
// bollards follow the kerb and the planting turns the corner of the bay.
// https://www.geograph.org.uk/photo/6743373
function pylon(k: Kit) {
  const blue = 'enamel:#245880',
    ink = '#fafbf5'
  k.box(0, 1.242, 0, 1.244, 2.704, 0.134, blue)
  k.box(0, 0.044, 0.011, 1.245, 0.089, 0.134, 'metal:#434849')
  const style = { font: 'Arial,sans-serif', weight: 600, border: false, height: 0.856 }
  for (const [i, s] of ['British', 'Antarctic', 'Survey'].entries()) {
    const w = [0.73, 1.048, 0.794][i]
    k.sign(w / 2 - 0.546, 1.793 - 0.22 * i, 0.079, w, 0.236, s, 'transparent', ink, 0, style)
  }
  k.sign(0, 0.314, 0.079, 0.971, 0.186, 'AURORA', 'transparent', ink, 0, { ...style, weight: 400 })
  k.sign(0, 0.172, 0.079, 0.527, 0.073, 'CAMBRIDGE', 'transparent', ink, 0, {
    ...style,
    tracking: 0.088,
    weight: 400,
  })
  k.cyl(0.214, 2.273, 0.076, 0.338, 0.338, 0.012, ink, 20, Math.PI / 2)
  k.cyl(0.214, 2.273, 0.086, 0.308, 0.308, 0.011, blue, 20, Math.PI / 2)
  // Approximate polar landmass against the blue roundel.
  const coast = [
    [0.158, 0.156],
    [0.246, 0.054],
    [0.208, -0.092],
    [0.053, -0.154],
    [-0.055, -0.112],
    [-0.119, -0.157],
    [-0.178, -0.045],
    [-0.244, 0.145],
    [-0.093, 0.033],
    [0.049, 0.186],
  ]
  const shore = (i: number): P3 => [0.214 + coast[i][0], 2.273 + coast[i][1], 0.097]
  for (let i = 0; i < coast.length; i++)
    k.tri([0.214, 2.273, 0.097], shore((i + 1) % coast.length), shore(i), ink)
}

function mast(k: Kit, i: number) {
  const white = 'metal:#e0e1d9'
  k.cyl(0, 4.954, 0, 0.049, 0.078, 10.183, white, 8)
  k.cyl(0, 10.105, 0, 0.029, 0.081, 0.132, silver, 6)
  k.cyl(0, 0.153, 0, 0.093, 0.093, 0.308, silver, 8)
  // Sutton shows pale, folded flags on both poles. Omit temporary lettering.
  const flanks: P3[] = [
    [-0.066, 9.864, 0],
    [-0.495, 9.51, -0.084],
    [-0.971, 9.085, 0.048],
    [-1.472, 8.961, -0.113],
  ]
  const lower: P3[] = [
    [-0.061, 8.547, 0],
    [-0.553, 8.068, -0.164],
    [-0.966, 7.499, 0.044],
    [-1.382, 7.348, -0.222],
  ]
  if (!i) {
    // The nearer flag in the 2021 view lifts higher in the wind.
    for (const [j, p] of [...flanks, ...lower].entries()) {
      p[0] *= 1.41
      p[1] += j < 4 ? 0.082 : 0.294
      p[2] += (j % 4) * 0.209
    }
  }
  for (let j = 1; j < flanks.length; j++) {
    const quad = [flanks[j - 1], flanks[j], lower[j], lower[j - 1]]
    const tint = i ? '#e0dfe5' : j === 1 ? '#c0bd89' : '#e5e3d5'
    sheet(k, quad, tint)
    sheet(k, quad.reverse(), tint)
  }
}

function apron(k: Kit) {
  // The two arms of w474798663 run over this apron. Keep the white
  // dividers well back from both arms and from the raised pavement.
  pave(
    k,
    [
      court(-22.242, -14.956),
      court(-0.303, -14.956),
      court(0.052, -0.021),
      court(10.889, -0.048),
      court(10.889, 0.937),
      court(-16.542, 4.461),
      court(-22.242, 1.446),
    ],
    -0.018,
    'pavers:#b6a18b'
  )
  for (let i = 0; i <= 5; i++) {
    const u = -16.543 + 2.529 * i
    pave(
      k,
      [court(u, -4.464), court(u + 0.084, -4.464), court(u + 0.084, 0.111), court(u, 0.111)],
      0.012,
      'marking:#eee6d2'
    )
  }
  for (let i = 0; i < 2; i++) {
    const v = -12.821 + i * 2.448
    pave(
      k,
      [court(-17.365, v), court(-12.629, v), court(-12.629, v + 0.086), court(-17.365, v + 0.086)],
      0.012,
      'marking:#eee6d2'
    )
  }
}

// Faceted stones among the low mounds beside the flagpoles.
function boulder(k: Kit, d: number, h: number) {
  const dark = '#8d7e67',
    light = 'stone:#b5a38c'
  const corners = [
    [-0.48, -0.208],
    [-0.054, -0.368],
    [0.446, -0.174],
    [0.501, 0.116],
    [0.147, 0.315],
    [-0.392, 0.286],
  ]
  const foot = (i: number): P3 => [corners[i][0] * d, -0.091, corners[i][1] * d]
  const cap = (i: number): P3 => [
    (0.731 * corners[i][0] + 0.013) * d,
    h * (0.658 + (i % 3) * 0.098),
    (0.669 * corners[i][1] - 0.038) * d,
  ]
  for (let i = 0; i < corners.length; i++) {
    const j = (i + 1) % corners.length
    k.tri(foot(i), cap(i), cap(j), i === 1 ? dark : light)
    k.tri(foot(i), cap(j), foot(j), i === 1 ? dark : light)
    k.tri(cap(j), cap(i), [0.024, h, 0.019], i === 0 ? '#bfaf96' : light)
  }
}
export default {
  *paint(k) {
    apron(k)
    yield
    stand(k, sign, direction, () => pylon(k))
    flags.forEach((p, i) => stand(k, p, yaw, () => mast(k, i)))
    yield
    for (const p of studs)
      stand(k, p, yaw, () => {
        k.cyl(0, 0.379, 0, 0.048, 0.048, 1.093, silver, 8)
        k.cyl(0, 0.927, 0, 0.051, 0.051, 0.038, 'metal:#dadbd2', 8)
      })
    for (const [i, p] of sidePosts.entries())
      stand(k, p, yaw, () => {
        k.cyl(0, 0.403, 0, 0.075, 0.075, 1.113, i === 1 ? silver : 'metal:#393836', 8)
        k.cyl(0, 0.759, 0, 0.077, 0.077, 0.11, silver, 8)
      })
    yield
    for (const [p, w, d] of bed)
      stand(k, p, yaw + 0.118, () => k.box(0, -0.026, 0, w, 0.142, d, 'looseGravel:#9d9382'))
    for (const [u, v, d, h] of [
      [-13.266, 2.638, 0.702, 0.228],
      [-9.766, 2.491, 0.969, 0.509],
      [-7.012, 2.321, 1.225, 0.763],
      [-5.947, 2.058, 0.68, 0.371],
    ])
      stand(k, court(u, v), yaw - u, () => boulder(k, d, h))
    for (let i = 0; i < 8; i++) {
      const u = -11.812 + i * 0.473
      shrub(
        k,
        ...court(u, 2.536 - (u + 10.1) * 0.115 + Math.cos(i) * 0.214),
        i % 2 ? 0.583 : 0.667,
        i % 3 ? '#607442' : '#596438'
      )
    }
    shrub(k, ...court(-5.92, 2.235), 0.609)
    shrub(k, ...court(-6.449, 2.249), 0.624)
  },
} satisfies Place
