import { arcadeHouse, ivory, sash, shopDoor, shopGlass, sides } from './andrewArcadeRow'

// 11 July 2022. The opening is narrow and off centre in the white joinery.
// The 2023 mall plan still identified a skin spa. Keep the fascia unlettered.
// https://commons.wikimedia.org/wiki/File:24_St_Andrew%27s_Street,_Cambridge.jpg
// https://www.grandarcade.co.uk/wp-content/uploads/2023/08/Grand-Arcade-Cambridge-Map-August-2023.pdf
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
// https://www.geograph.org.uk/photo/6221774
const brown = 'stock:#a28a79',
  red = 'brick:#cf8c6a',
  stone = 'portland:#c3936c'

export default arcadeHouse({
  id: 'w1212210962',
  name: 'Keyed brick lintels at 24 St Andrew’s Street',
  // Mark the body of No. 24. The spa pin is on the door.
  view: [385.985, 9.5, 372.212, 16.209, 6.523],
  shopTop: 3.773,
  threshold: -0.915,
  inside: 'plaster:#bb9e8e',
  wall: brown,
  eaves: 10,
  roof: 'slate:#76645c',
  profile: [[0.528, 2.12]],
  street(k, w) {
    for (const x of [-0.93, 0.93]) {
      sash(k, x, 3.946, 1.133, 2.176, 3, red)
      for (const s of sides)
        for (let i = 0; i < 9; i++)
          k.box(x + s * 0.653, 4.13 + i * 0.22, 0.023, i % 2 ? 0.116 : 0.176, 0.115, 0.069, 'brick:#d48a63')
      // Dropped central key and splayed red arches.
      for (const s of sides) k.box(x + s * 0.374, 6.272, 0.074, 0.665, 0.246, 0.118, red, 0, 0, -s * 0.021)
      k.box(x, 6.311, 0.126, 0.188, 0.503, 0.197, stone)
      k.box(x, 6.559, 0.143, 0.284, 0.092, 0.236, stone)
      sash(k, x, 7.382, 1.139, 1.52, 3, red)
      k.box(x, 7.313, 0.127, 1.246, 0.118, 0.238, brown)
    }
    k.box(0, 9.124, 0.071, w - 0.395, 0.09, 0.164, red)
    for (let i = -14; i <= 14; i++) k.box(i * 0.156, 9.227, 0.111, 0.081, 0.136, 0.186, 'brick:#b47552')
    k.box(0, 9.352, 0.122, w - 0.327, 0.162, 0.312, red)
    k.box(0, 9.719, 0.021, w, 0.561, 0.085, 'stock:#c7b9a3')
    k.box(0, 10.028, 0.038, w + 0.052, 0.066, 0.19, 'stone:#a9947f')

    shopGlass(k, 0, w - 0.189, 3.033, ivory, 0.017)
    shopDoor(k, -0.915, 1.146, 2.45, ivory, 'metal:#bebdb1')
    k.box(0.998, 0.105, 0.061, 2.757, 0.436, 0.152, 'metal:#958f86')
    k.box(0.998, 0.342, 0.087, 2.799, 0.061, 0.131, ivory)
    k.box(0, 2.746, -0.037, w - 0.37, 0.544, 0.053, '#bfc1b2')
    k.box(0, 2.469, 0.053, w - 0.39, 0.048, 0.087, ivory)
    for (const s of sides) {
      const x = s * (w / 2 - 0.159)
      k.box(x, 1.852, 0.063, 0.285, 3.732, 0.186, ivory)
      for (const d of [-0.066, 0, 0.066]) k.box(x + d, 1.671, 0.174, 0.031, 2.443, 0.062, '#d3c9b9')
      k.box(x, 0.131, 0.1, 0.307, 0.598, 0.23, 'stone:#9c8b79')
      k.box(x, 3.041, 0.087, 0.317, 0.115, 0.261, '#d3c9b9')
    }
    k.box(0, 3.362, 0.059, w, 0.663, 0.172, '#f7ede8')
    k.box(-0.465, 3.368, 0.152, 3.472, 0.298, 0.036, '#982c36')
    k.box(0, 3.741, 0.103, w, 0.124, 0.24, 'metal:#acaaa1')

    // Reflecting screens, a lit counter and small jars behind the display.
    k.box(0.966, 0.604, -0.68, 2.638, 0.947, 0.766, '#7a504b')
    k.box(0.966, 1.112, -0.674, 2.688, 0.083, 0.84, ivory)
    k.box(0.966, 0.955, -0.284, 2.638, 0.037, 0.034, '!#ffdabe')
    k.box(-0.971, 1.221, -1.648, 1.153, 2.411, 0.165, '#6b554d')
    for (let i = 0; i < 4; i++) {
      const x = -0.006 + i * 0.64
      k.box(x, 1.518, -1.671, 0.591, 2.23, 0.049, 'glass:#625a57')
      k.box(x, 1.351, -0.945, 0.412, 0.393, 0.08, i % 2 ? '#9a4544' : '#f1d7be')
      for (let j = 0; j < 3; j++) {
        const u = x + (j - 1) * 0.15,
          h = j === 1 ? 0.241 : 0.128
        k.box(u, 1.151 + h / 2, -0.495, 0.093, h, 0.098, (j + i) % 2 ? '#f4ecd8' : '#c06353')
        k.box(u, 1.17 + h, -0.495, 0.086, 0.036, 0.087, 'metal:#c3ac88')
      }
    }
  },
})
