import type { Kit } from '../kit'
import { arcadeHouse, arch, black, chimney, dormer, fan, ivory, pale, sides } from './andrewArcadeRow'
import { cafe, cafeTable } from './andrewArcadeCafe'

// The buff and red brickwork continues directly off the Grand Arcade
// entrance. Three deep red arches on the lower tier, segmental heads above.
// https://www.geograph.org.uk/photo/6221774
// https://www.geograph.org.uk/photo/744229
// https://www.caffenero.com/uk/stores/cambridge-grand-arcade
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
// https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/7d/4a/c6/caffe-nero.jpg?h=500&s=1&w=900
// https://ratings.food.gov.uk/business/1473087
const red = 'brick:#c37f67',
  buff = 'stock:#fff0c6',
  slate = 'slate:#77757c'
const dress = 'portland:#edd8b1',
  shadow = 'stone:#866249'

function curvedSash(k: Kit, x: number, upper: boolean) {
  const spring = upper ? 9.577 : 6.39
  const base = upper ? 7.765 : 4.526
  const h = spring - base,
    r = upper ? 0.489 : 0.551,
    rise = upper ? 0.298 : 0.362
  const glass = upper ? 'glass:#545f69' : 'glass:#484f59'
  if (!upper) {
    arch(k, x, spring, 0.056, 0.59, 0.403, 0.217, '#9c4731')
    arch(k, x, spring, 0.074, 0.788, 0.604, 0.237, dress)
    arch(k, x, spring, 0.085, 0.785, 0.598, 0.034, shadow)
    k.box(x, 7.227, 0.127, 0.245, 0.449, 0.127, dress)
    k.box(x, 7.433, 0.175, 0.347, 0.077, 0.109, pale)
    k.ball(x, 7.272, 0.192, 0.082, 0.096, 0.044, shadow)
    k.ball(x, 7.276, 0.223, 0.045, 0.057, 0.024, pale)
    for (const s of sides) {
      k.box(x + s * 0.661, base + h / 2, 0.028, 0.226, h, 0.079, red)
      k.box(x + s * 0.887, base + h / 2, 0.065, 0.235, h, 0.103, dress)
      k.box(x + s * 0.797, base + h / 2, 0.111, 0.038, h, 0.061, shadow)
    }
  } else {
    arch(k, x, spring, 0.074, r + 0.045, rise + 0.047, 0.106, dress)
    arch(k, x, spring, 0.093, r + 0.054, rise + 0.055, 0.034, shadow)
  }
  k.box(x, base + h / 2, 0.021, r * 2, h, 0.055, glass)
  fan(k, x, spring, 0.049, r, rise, glass)
  arch(k, x, spring, 0.088, r - 0.007, rise - 0.007, 0.043, ivory)
  k.box(x, base + h * 0.577, 0.083, r * 2, 0.053, 0.051, ivory)
  for (const s of sides) k.box(x + s * (r + 0.008), base + h / 2, 0.077, 0.056, h, 0.066, ivory)
  k.box(x, base - 0.041, 0.124, r * 2 + 0.359, 0.106, 0.261, pale)
}

export default arcadeHouse({
  id: 'w1212210961',
  name: 'Arched café windows at 19 St Andrew’s Street',
  view: [372.96, -21.768, 362.152, -16.067, 6.12],
  frontEnd: 2,
  shopTop: 4.42,
  threshold: -0.628,
  inside: '#44322a',
  wall: buff,
  eaves: 11.645,
  roof: slate,
  profile: [
    [0.486, 4.17],
    [0.688, 2.78],
    [0.866, 4.29],
  ],
  street(k, w) {
    for (const x of [-2.363, 0, 2.363]) {
      curvedSash(k, x, false)
      curvedSash(k, x, true)
    }
    k.box(0, 7.526, 0.065, w, 0.092, 0.172, dress)
    for (const s of sides) {
      k.box(s * (w / 2 - 0.082), 7.907, 0.065, 0.169, 6.981, 0.143, red)
      for (let i = 0; i < 16; i++)
        k.box(s * (w / 2 - 0.197), 4.722 + i * 0.394, 0.038, 0.193, 0.118, 0.101, red)
      k.box(s * (w / 2 - 0.052), 7.826, 0.189, 0.072, 6.917, 0.077, 'metal:#44312c')
      dormer(k, s * 1.864, 11.886, 1.572, 0.564, slate)
    }
    // Pattern of blind arcading between corbelled brackets under the eaves.
    k.box(0, 10.775, 0.023, w, 0.897, 0.083, red)
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.797
      k.box(x, 10.574, 0.091, 0.374, 0.323, 0.072, dress)
      fan(k, x, 10.735, 0.128, 0.187, 0.199, dress)
      k.box(x, 10.631, 0.133, 0.203, 0.234, 0.043, '#b16a50')
      k.box(x, 10.678, 0.152, 0.029, 0.276, 0.032, pale)
      k.box(x, 10.649, 0.153, 0.207, 0.033, 0.032, pale)
    }
    for (let i = -4.5; i <= 4.5; i++) {
      k.box(i * 0.797, 10.863, 0.139, 0.157, 0.561, 0.185, dress)
      k.box(i * 0.797, 11.081, 0.185, 0.291, 0.176, 0.236, pale)
    }
    k.box(0, 11.209, 0.127, w, 0.127, 0.32, dress)
    k.box(0, 11.395, 0.168, w + 0.061, 0.242, 0.363, ivory)
    k.box(0, 11.576, 0.203, w + 0.085, 0.126, 0.386, black)
    chimney(k, 2.919, 16.555, -3.523, 'stock:#978068')

    const pier = -w / 2 + 0.722
    k.box(pier, 2.117, -0.027, 1.444, 4.631, 0.192, 'brick:#bc7f63')
    k.box(pier, 3.642, 0.087, 1.181, 0.632, 0.111, dress)
    k.box(pier, 3.676, 0.16, 0.347, 0.31, 0.087, shadow)
    k.ball(pier, 3.802, 0.212, 0.123, 0.101, 0.056, pale)
    k.box(pier, 3.464, 0.199, 0.412, 0.068, 0.051, pale)
    k.box(pier, 2.799, 0.094, 0.785, 0.424, 0.111, black)
    for (let i = -2; i <= 2; i++) k.box(pier, 2.798 + 0.063 * i, 0.156, 0.719, 0.027, 0.048, 'metal:#4c4843')
    k.box(pier, 1.365, 0.096, 0.816, 1.984, 0.109, 'metal:#725642')
    k.box(pier, 1.365, 0.152, 0.708, 1.848, 0.074, 'glass:#38312d')
    for (const y of [0.847, 1.307, 1.767]) k.box(pier, y, 0.193, 0.726, 0.03, 0.031, 'metal:#af8c60')
    k.box(pier, 0.127, 0.08, 1.33, 0.493, 0.166, 'stone:#725f52')

    cafe(k, 0.722, w - 1.444, false)
    k.box(0.543, 1.832, 0.089, 0.203, 3.461, 0.169, black)
    for (const x of [-0.912, 2.097]) {
      cafeTable(k, x)
      k.box(x, 1.665, -1.191, 0.477, 0.202, 0.201, '#6b452f')
      for (const dx of [-0.146, 0, 0.146]) k.cyl(x + dx, 1.789, -1.185, 0.061, 0.064, 0.099, ivory, 8)
    }
  },
})
