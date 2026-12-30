import { arcadeHouse, arch, dormer, fan, ivory, pale, shopDoor, shopGlass, sides } from './andrewArcadeRow'
import { counter, lining } from './displayJoinery'
import type { Kit } from '../kit'

// The 2022 picture shows the full elevation under the earlier tenancy.
// Alan Pearce records the later shop, including the retained doorcase.
// https://commons.wikimedia.org/wiki/File:22_St_Andrew%27s_Street,_Cambridge.jpg
// https://alanpearce.co.uk/copy-of-bloom-juice-co
// https://bloomjuice.co.uk/stores/
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
// https://www.geograph.org.uk/photo/6221774
const navy = '#162c39',
  trim = '#354752',
  slate = 'slate:#7b6758'

function eightOverEight(k: Kit, x: number, y: number, h: number) {
  k.box(x, y, 0.035, 1.327, h, 0.097, ivory)
  k.box(x, y, 0.084, 1.129, h - 0.221, 0.053, 'glass:#446271')
  for (const s of sides) {
    k.box(x + s * 0.589, y, 0.115, 0.05, h - 0.116, 0.056, '#d7d5cd')
    k.box(x, y + (s * (h - 0.218)) / 4, 0.114, 1.136, 0.031, 0.033, ivory)
  }
  for (const d of [-0.28, 0, 0.28]) k.box(x + d, y, 0.121, 0.029, h - 0.22, 0.034, ivory)
  k.box(x, y, 0.143, 1.161, 0.066, 0.063, ivory)
  k.box(x, y - h / 2 - 0.053, 0.097, 1.469, 0.107, 0.223, pale)
  for (let i = -4; i <= 4; i++)
    k.box(x + i * 0.159, y + h / 2 + 0.142, 0.02, 0.15, 0.295, 0.064, 'stock:#dcc295', 0, 0, -i * 0.064)
}

function doorcase(k: Kit, x: number) {
  shopDoor(k, x, 1.127, 2.318, navy)
  fan(k, x, 2.291, 0.099, 0.518, 0.568, 'glass:#805f43')
  arch(k, x, 2.291, 0.146, 0.519, 0.57, 0.069, navy)
  arch(k, x, 2.291, 0.145, 0.124, 0.148, 0.021, trim)
  for (const a of [0.404, 1.137, 2.004, 2.737])
    k.rod(
      x + 0.132 * Math.cos(a),
      2.291 + 0.149 * Math.sin(a),
      0.152,
      x + 0.51 * Math.cos(a),
      2.291 + 0.564 * Math.sin(a),
      0.152,
      0.012,
      navy,
      6
    )
  for (const s of sides) {
    const u = x + s * 0.614
    k.box(u, 1.381, 0.098, 0.157, 2.762, 0.136, navy)
    k.box(u, 1.32, 0.172, 0.069, 2.249, 0.045, trim)
    k.box(u, 0.049, 0.101, 0.186, 0.327, 0.22, 'stone:#978e80')
    k.box(u, 2.705, 0.135, 0.262, 0.083, 0.22, trim)
    k.box(u, 2.554, 0.163, 0.133, 0.238, 0.121, navy)
    k.cyl(u, 2.599, 0.213, 0.068, 0.068, 0.046, trim, 8, Math.PI / 2)
    k.box(x + s * 0.409, 2.986, 0.147, 0.983, 0.089, 0.191, navy, 0, 0, -s * 0.474)
    k.box(x + s * 0.413, 3.057, 0.132, 1.027, 0.044, 0.252, 'metal:#758086', 0, 0, -s * 0.474)
  }
  k.box(x, 2.778, 0.125, 1.652, 0.082, 0.189, navy)
  k.tri([x - 0.761, 2.799, 0.108], [x + 0.761, 2.799, 0.108], [x, 3.178, 0.108], navy)
}

export default arcadeHouse({
  id: 'w1212210963',
  name: 'Fanlight and dormers at 22 St Andrew’s Street',
  // The shop pin sits on the fanlight axis at the threshold.
  view: [382.1, -1.568, 367.241, 7.294, 8.513],
  shopTop: 4.29,
  threshold: 1.511,
  wall: 'stock:#f2e1ba',
  eaves: 11.174,
  roof: slate,
  profile: [
    [0.336, 2.43],
    [0.529, 2.13],
    [0.842, 4.54],
  ],
  street(k, w) {
    for (const x of [-1.199, 1.199]) {
      eightOverEight(k, x, 5.877, 2.059)
      eightOverEight(k, x, 9.141, 1.659)
      dormer(k, x, 11.523, 1.512, 0.404, slate)
    }
    for (const y of [7.416, 7.597]) k.box(0, y, 0.062, w, 0.073, 0.165, 'stock:#d5b888')
    for (let i = -11; i <= 11; i++)
      k.box(i * 0.254, 7.51, 0.085, 0.132, 0.138, 0.162, 'stock:#d4bb8d', 0, 0.475)
    k.box(0, 10.948, 0.06, w, 0.455, 0.202, '#e4dfd6')
    for (const y of [10.724, 10.884, 11.166]) k.box(0, y, 0.131, w + 0.028, 0.081, 0.237, ivory)
    k.sign(0, 4.642, 0.062, 1.486, 0.152, 'ST ANDREW’S STREET', '#eee5d3', '#28221e', 0, {
      font: 'Georgia, serif',
      weight: 700,
      height: 0.87,
    })

    shopGlass(k, 0, w - 0.514, 3.422, navy, 0.034)
    k.box(-0.844, 0.113, 0.038, 3.328, 0.366, 0.104, 'metal:#8b8a7e')
    k.box(-0.844, 0.319, 0.074, 3.368, 0.051, 0.066, ivory)
    k.box(1.493, 3.124, 0.036, 0.104, 0.621, 0.078, navy)
    k.box(0, 3.847, 0.061, w, 0.88, 0.134, navy)
    k.box(0, 4.315, 0.113, w + 0.032, 0.086, 0.21, trim)
    k.box(0, 3.438, 0.127, w, 0.085, 0.181, trim)
    for (const s of sides) {
      const x = s * (w / 2 - 0.213)
      k.box(x, 2.129, 0.058, 0.423, 4.245, 0.213, navy)
      k.box(x, 0.208, 0.096, 0.444, 0.719, 0.198, 'stone:#a19889')
      k.rod(s * 1.142, 4.288, 0.138, s * 1.142, 4.22, 0.478, 0.023, trim)
    }
    k.box(0, 4.206, 0.48, 2.487, 0.038, 0.065, navy)
    k.sign(0, 3.975, 0.148, 2.034, 0.442, 'BLOOM', 'transparent', '#fff2ec', 0, {
      font: 'Arial, sans-serif',
      tracking: 0.224,
      height: 0.932,
      weight: 600,
    })
    k.sign(0, 3.652, 0.149, 1.212, 0.192, 'JUICE Co.', 'transparent', '#fff4e4', 0, {
      font: 'Arial, sans-serif',
      tracking: 0.226,
      height: 0.954,
    })
    doorcase(k, 1.511)

    // The party wall angles across the back of the juice bar.
    k.at(0.13, 0.015, 0, 0, () => lining(k, 5.055, 3.411, 3.21, 'plaster:#e3c8a3', '#b68b67'))
    k.box(-2.495, 1.714, -0.05, 0.218, 3.428, 0.118, navy)
    // The bar faces the street. Four high stools, hanging menus and
    // coloured drinks can be seen together through the large left light.
    k.box(-0.801, 1.168, -0.344, 3.04, 0.063, 0.468, '#d2a676')
    for (const x of [-2.017, -1.243, -0.465, 0.311]) {
      k.box(x, 0.756, -0.855, 0.428, 0.092, 0.451, '#795043')
      k.box(x, 0.948, -1.029, 0.436, 0.327, 0.07, '#805444', -0.094)
      for (const s of sides) {
        k.rod(x + s * 0.203, 0.035, -0.543, x + s * 0.149, 0.735, -0.736, 0.019, 'metal:#bc966c', 6)
        k.rod(x + s * 0.217, 0.035, -1.141, x + s * 0.149, 0.735, -0.989, 0.019, 'metal:#bc966c', 6)
      }
      k.box(x, 0.31, -0.612, 0.396, 0.027, 0.032, 'metal:#bc966c')
    }
    k.box(-0.832, 1.985, -3.121, 2.601, 1.112, 0.073, '#715e4d')
    for (let i = 0; i < 3; i++) {
      const x = -1.677 + i * 0.832
      k.box(x, 1.985, -3.061, 0.778, 1.012, 0.045, '#e3ded2')
      k.box(x, 2.321, -3.03, 0.593, 0.101, 0.023, ['#59805a', '#de8262', '#ba7e9c'][i])
      for (let j = 0; j < 5; j++) k.box(x, 2.14 - j * 0.121, -3.032, 0.565, 0.034, 0.03, '#8f8272')
    }
    for (const s of sides) {
      const x = -0.86 + s * 0.854
      k.cyl(x, 1.294, -0.274, 0.056, 0.043, 0.189, s === 1 ? '#ee9260' : '#89b568', 8)
      k.cyl(x, 1.397, -0.274, 0.059, 0.059, 0.019, ivory, 8)
      k.rod(x, 1.394, -0.274, x + 0.024, 1.498, -0.274, 0.008, navy, 6)
      k.rod(x, 2.872, -0.83, x, 3.465, -0.83, 0.011, navy)
    }
    k.box(-0.86, 2.867, -0.83, 1.96, 0.085, 0.15, '!#ffdeb2')
    k.at(-0.782, 0.015, -2.178, 0, () => counter(k, 3.09, '#cea572', ivory))
    // Soft fruit in trays, blender jugs and a chilled juice cabinet.
    for (const x of [-2.063, -1.688]) {
      k.box(x, 1.032, -2.095, 0.246, 0.156, 0.265, navy)
      k.cyl(x, 1.249, -2.095, 0.121, 0.083, 0.282, x < -2 ? '#d97a49' : '#a4bb6d', 8)
      k.cyl(x, 1.411, -2.095, 0.124, 0.124, 0.041, navy, 8)
    }
    k.box(-0.946, 1.023, -2.111, 0.855, 0.133, 0.368, '#9b6037')
    for (let j = 0; j < 5; j++)
      k.ball(-1.274 + j * 0.161, 1.122, -2.085, 0.089, 0.092, 0.081, j % 2 ? '#e68b31' : '#9bac4c')
    k.box(1.636, 1.097, -2.916, 1.337, 2.167, 0.473, navy)
    for (let j = 0; j < 4; j++) {
      const y = 0.369 + 0.404 * j
      k.box(1.636, y, -2.524, 1.271, 0.04, 0.32, ivory)
      for (let i = 0; i < 6; i++) {
        const x = 1.142 + i * 0.198
        k.cyl(
          x,
          y + 0.133,
          -2.507,
          0.063,
          0.066,
          0.23,
          ['#ec9738', '#c4465b', '#8fb456'][(j + (i >> 1)) % 3],
          7
        )
        k.cyl(x, y + 0.266, -2.507, 0.038, 0.038, 0.048, ivory, 7)
      }
    }
    k.box(1.636, 2.049, -2.563, 1.263, 0.115, 0.29, 'light:#fff4c8')
  },
})
