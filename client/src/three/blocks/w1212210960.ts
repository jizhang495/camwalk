import {
  arcadeHouse,
  arch,
  black,
  chimney,
  dormer,
  fan,
  ivory,
  pale,
  sash,
  shopDoor,
  sides,
} from './andrewArcadeRow'
import { counter, lining } from './displayJoinery'
import { cafe, cafeTable, coffeeShelf } from './andrewArcadeCafe'

// The left-hand arch predates both the coffee shop and the adjoining
// blue fascia. The mapped café door lies near the centre of the house.
// https://www.geograph.org.uk/photo/744229
// https://www.geograph.org.uk/photo/6221774
// https://www.caffenero.com/uk/stores/cambridge-grand-arcade
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
// https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/7d/4a/c6/caffe-nero.jpg?h=500&s=1&w=900
// https://ratings.food.gov.uk/business/1473087
const stock = 'stock:#d3c1a7',
  slate = 'slate:#72727a',
  grey = '#444345'

export default arcadeHouse({
  id: 'w1212210960',
  name: 'Café doorway at 20 St Andrew’s Street',
  // The café entrance already has a map pin on the front wall.
  view: [376.621, -14.638, 359.967, -6.311, 8.171],
  frontEnd: 2,
  shopTop: 4.404,
  threshold: -0.011,
  wall: stock,
  eaves: 10.836,
  roof: slate,
  profile: [
    [0.421, 4.76],
    [0.625, 3.58],
    [0.863, 5.08],
  ],
  street(k, w) {
    for (const x of [-2.51, 0, 2.51]) {
      sash(k, x, 4.617, 1.082, 1.972, 1, 'stock:#f0d4ac')
      sash(k, x, 7.814, 1.061, 1.815, 1, 'stock:#e8d5b5')
      for (const s of sides)
        k.box(x + s * 0.585, 6.733, 0.061, 0.145, 0.278, 0.101, 'stock:#dbc7a1', 0, 0, -s * 0.24)
    }
    k.box(0, 10.255, 0.073, w, 0.244, 0.173, 'stone:#c0a484')
    k.box(0, 10.832, 0.078, w, 0.089, 0.235, pale)
    for (let j = -9; j <= 9; j++) k.box(j * 0.395, 10.651, 0.027, 0.205, 0.213, 0.081, 'stock:#baa183')
    for (const s of sides) {
      dormer(k, s * 1.949, 11.062, 1.311, 0.684, slate)
      k.box(s * (w / 2 - 0.101), 7.578, 0.076, 0.087, 6.463, 0.101, 'metal:#353032')
    }
    chimney(k, -3.081, 15.187, -3.868, 'brick:#b27959')
    const stair = -w / 2 + 1.039
    k.box(stair, 2.186, -0.044, 2.078, 4.394, 0.135, '#35343a')
    k.box(stair, 1.117, 0.029, 1.517, 2.218, 0.095, '#1c1b1f')
    for (const s of sides) {
      const u = stair + s * 0.799
      k.box(u, 1.127, 0.079, 0.206, 2.296, 0.162, '#424145')
      k.box(u, 0.132, 0.096, 0.334, 0.559, 0.218, 'stone:#786f67')
      k.box(u, 2.21, 0.117, 0.337, 0.117, 0.22, '#77706c')
      k.box(stair + s * 0.968, 3.928, 0.112, 0.087, 0.88, 0.176, black, Math.PI / 15)
      k.box(stair + s * 0.344, 1.124, 0.088, 0.605, 1.989, 0.052, '#28252a')
      k.box(stair + s * 0.344, 1.141, 0.116, 0.513, 1.877, 0.029, '#1e1e22')
    }
    k.box(stair, 2.241, 0.1, 1.563, 0.099, 0.109, black)
    fan(k, stair, 2.271, 0.119, 0.664, 0.841, 'glass:#67727b')
    arch(k, stair, 2.27, 0.131, 0.656, 0.834, 0.074, black)
    arch(k, stair, 2.27, 0.138, 0.73, 0.908, 0.173, '#555252')
    arch(k, stair, 2.27, 0.164, 0.784, 0.962, 0.047, '#928983')
    arch(k, stair, 2.27, 0.171, 0.907, 1.085, 0.049, '#777272')
    k.box(stair, 3.538, 0.108, 2.073, 0.112, 0.162, '#4a494d')
    k.box(stair, 4.403, 0.139, 2.073, 0.148, 0.235, grey)
    k.box(stair + 0.054, 1.254, 0.158, 0.28, 0.074, 0.059, 'metal:#c0a478')

    cafe(k, 1.039, w - 2.078, true)
    shopDoor(k, -0.011, 1.287, 2.583, black)
    k.box(1.051, 2.603, 0.085, 5.507, 0.071, 0.095, black)
    k.box(2.258, 1.751, 0.101, 0.075, 3.509, 0.139, black)
    k.box(2.202, 0.141, 0.053, 3.171, 0.236, 0.12, black)
    k.box(-1.168, 0.141, 0.053, 1.021, 0.236, 0.12, black)
    // Keep the old entrance arch and its stair separate from the coffee bar.
    k.at(0.99, 0.015, 0, 0, () => lining(k, 5.38, 3.55, 3.96, '#674235', '#9d7759'))
    k.box(3.71, 1.784, -0.086, 0.125, 3.57, 0.172, black)
    k.at(1.024, 0.015, -2.688, 0, () => counter(k, 4.61, '#744831', '#b08761'))
    // The side wall faces the approach from the Grand Arcade.
    k.at(-1.66, 0, -1.297, Math.PI / 2, () => {
      k.box(0, 1.717, 0.033, 1.378, 1.753, 0.097, '#d6ac80')
      k.box(0, 2.593, 0.214, 1.404, 0.1, 0.447, '#744831')
      k.box(0, 2.525, 0.359, 1.234, 0.038, 0.049, 'light:#ffdea5')
      for (const y of [1.041, 1.486, 1.931]) k.at(0, y, 0.075, 0, () => coffeeShelf(k))
    })
    // Espresso machine, twin group heads and stacks of blue cups.
    k.box(0.855, 1.227, -2.71, 1.123, 0.534, 0.462, 'metal:#a29882')
    k.box(0.855, 1.133, -2.466, 0.938, 0.296, 0.036, black)
    for (const s of sides) {
      const x = 0.855 + 0.211 * s
      k.cyl(x, 1.244, -2.431, 0.069, 0.069, 0.083, 'metal:#d1c5a6', 8)
      k.rod(x, 1.217, -2.4, x + 0.088, 1.217, -2.278, 0.019, black, 6)
      k.cyl(x, 1.631, -2.635, 0.065, 0.05, 0.274, '#4097c2', 8)
      for (let i = 0; i < 3; i++) k.cyl(x, 1.674 + 0.044 * i, -2.635, 0.067, 0.067, 0.012, ivory, 8)
    }
    // Pastries in a two-deck glass case.
    for (const y of [0.977, 1.225, 1.478]) {
      k.box(-0.566, y, -2.611, 1.191, 0.029, 0.495, grey)
      if (y < 1.4)
        for (const x of [-0.918, -0.568, -0.218])
          k.cyl(x, y + 0.073, -2.548, 0.101, 0.135, 0.116, y < 1 ? '#b86d36' : '#d8a15c', 8)
    }
    k.box(-0.566, 1.231, -2.364, 1.191, 0.495, 0.009, 'plateGlass:#b1c5c8')
    for (const s of sides) k.box(-0.566 + 0.584 * s, 1.23, -2.613, 0.025, 0.49, 0.47, black)
    for (const [i, name] of ['ESPRESSO', 'CAPPUCCINO', 'LATTE'].entries()) {
      const x = 1.025 + (i - 1) * 1.398
      k.box(x, 2.318, -3.864, 1.319, 0.919, 0.075, '#2c2324')
      k.sign(x, 2.563, -3.815, 0.991, 0.155, name, 'transparent', ivory)
      for (let j = 0; j < 3; j++)
        k.box(x, 2.357 - j * 0.148, -3.814, 0.854 - 0.18 * ((i + j) % 2), 0.027, 0.026, '#d6c6a8')
    }
    cafeTable(k, 1.354)
    cafeTable(k, 2.877)
    k.box(-1.119, 1.662, -0.165, 0.616, 0.992, 0.058, '#31485c')
    for (let j = 0; j < 4; j++) k.box(-1.119, 1.924 - j * 0.172, -0.122, 0.442, 0.031, 0.041, ivory)
    k.box(3.499, 3.453, 0.504, 0.113, 0.787, 0.842, black)
    for (const s of sides)
      k.at(3.499 + s * 0.059, 3.453, 0.504, (s * Math.PI) / 2, () => {
        k.box(0, 0, 0, 0.758, 0.372, 0.012, '#52b2eb')
        k.sign(0, 0, 0.014, 0.691, 0.193, 'NERO', 'transparent', ivory, 0, { weight: 900 })
      })
  },
})
