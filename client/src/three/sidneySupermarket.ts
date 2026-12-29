import type { Kit } from './kit'
import { panel, sheet } from './blocks/botolphMasonry'
import { grocerEntry, grocerExit, grocerRow, grocerWidth, grocerYaw } from './sidneyGrocerPlan'

const cream = '#e7e3d9'
const metal = 'metal:#43413b'
const orange = '#f06a12'

// Chilled trays, juice and cartons on the aisle ends.
function groceries(k: Kit, x: number, y: number, z: number, width: number, row: number) {
  const colours = ['#bd6344', '#bd9839', '#789453', '#457978', '#924853']
  const count = Math.floor(width / 0.16)
  for (let i = 0; i < count; i++) {
    const u = x + ((i + 0.5) / count - 0.5) * width
    const group = Math.floor(i / 2)
    const colour = colours[(group + row * 2) % colours.length]
    if (row === 0) {
      k.box(u, y + 0.05, z, 0.151, 0.1, 0.182, '#393e37')
      k.box(u, y + 0.104, z, 0.144, 0.008, 0.177, colour)
      k.box(u, y + 0.057, z, 0.061, 0.114, 0.19, cream)
    } else if (row === 2) {
      k.cyl(u, y + 0.089, z, 0.052, 0.052, 0.178, colour, 8)
      k.cyl(u, y + 0.213, z, 0.022, 0.022, 0.07, colour, 8)
      k.cyl(u, y + 0.251, z, 0.025, 0.025, 0.022, cream, 8)
      panel(k, u, y + 0.092, z + 0.053, 0.068, 0.085, '#e8d4a8')
    } else {
      const h = 0.189 + (group % 3) * 0.032
      k.box(u, y + h / 2, z, 0.137, h, 0.139, colour)
      panel(k, u, y + h * 0.64, z + 0.071, 0.112, 0.28 * h, cream)
    }
  }
}

// The pale checkout fittings and green lane lamps are visible from the
// Green Street corner in Hugh Venables' photograph (Geograph 3363338).
// Their precise positions and numbers are estimates.
function checkout(k: Kit) {
  const ink = '#232831'
  k.box(0, 0.621, -0.448, 0.423, 0.762, 0.438, cream)
  k.box(0, 0.295, -0.439, 0.471, 0.108, 0.486, metal)
  k.box(0, 0.861, -0.219, 0.391, 0.186, 0.023, orange)
  k.box(0, 0.861, -0.204, 0.184, 0.027, 0.01, ink)
  k.box(0, 0.997, -0.448, 0.996, 0.053, 0.501, 'metal:#a0a5a4')
  k.box(0.289, 1.095, -0.421, 0.04, 0.165, 0.04, metal)
  k.box(0.289, 1.188, -0.404, 0.095, 0.155, 0.043, ink, -0.47)
  k.box(0.289, 1.221, -0.39, 0.073, 0.055, 0.008, '#98b7b6', -0.47)
  k.box(0, 1.128, -0.531, 0.334, 0.214, 0.18, cream)
  panel(k, 0, 1.128, -0.439, 0.256, 0.156, ink)
  k.box(0, 1.278, -0.551, 0.134, 0.105, 0.079, metal)
  k.box(0, 1.434, -0.538, 0.372, 0.277, 0.048, ink, -0.22)
  // Angled touch display with a welcome bar and two payment buttons.
  k.box(0, 1.44, -0.511, 0.337, 0.244, 0.006, '#a9c0bc', -0.22)
  k.box(0, 1.538, -0.528, 0.334, 0.037, 0.006, '#c4612f', -0.22)
  for (const side of [-1, 1])
    k.box(side * 0.077, 1.385, -0.492, 0.133, 0.053, 0.006, side < 0 ? '#467773' : '#406779', -0.22)
  k.box(0, 0.966, -0.422, 0.973, 0.031, 0.487, '#484742')
  k.box(0, 1.027, -0.32, 0.269, 0.014, 0.187, '#29332e')
  k.box(0, 1.036, -0.32, 0.198, 0.007, 0.131, '#4e6363')
  k.box(-0.322, 1.035, -0.403, 0.291, 0.026, 0.365, '#969892')
  k.box(-0.324, 1.556, -0.574, 0.031, 1.086, 0.031, metal)
  k.box(-0.324, 2.096, -0.574, 0.081, 0.158, 0.081, ink)
  k.box(-0.324, 2.101, -0.574, 0.087, 0.076, 0.087, '!#56dc91')
}

// Keep the aisle faces in short groups, using individual packs at the
// heads where their profiles break up against the cross-aisle.
function gondola(k: Kit, x: number, index: number) {
  const width = 1.022,
    run = 3.42
  const colours = ['#d38735', '#84a68b', '#4d8988', '#e7c892', '#ac4742', '#ddcea5', '#744759']
  const trim = colours[index]
  k.at(x, 0, -7.02, 0, () => {
    k.box(0, 0.09, -run / 2, width, 0.18, run, '#5c5751')
    k.box(0, 0.821, -run / 2, 0.09, 1.616, run, cream)
    for (let i = 0; i < 4; i++) {
      const y = 0.199 + i * 0.353
      k.box(0, y, -run / 2, width, 0.046, run, '#e2d6bf')
      for (let j = 0; j < 6; j++) {
        const h = 0.216 + ((i + j + index) % 3) * 0.032
        k.box(
          0,
          y + h / 2 + 0.023,
          (-(j + 0.5) * run) / 6,
          0.951,
          h,
          run / 6 - 0.026,
          colours[(index + 2 * i + j) % 7]
        )
      }
      k.box(0, y, 0.181, width, 0.046, 0.362, '#b4a592')
      groceries(k, 0, y + 0.023, 0.235, 0.964, (i + index) % 4)
    }
    k.box(0, 0.86, 0, width, 1.546, 0.046, '#5d564c')
    k.box(0, 1.622, 0.057, width, 0.177, 0.125, trim)
    for (const s of [-1, 1]) {
      k.box(s * 0.474, 0.881, 0.06, 0.041, 1.522, 0.186, cream)
      k.box(s * 0.494, 0.884, -run / 2, 0.042, 1.55, 0.045, metal)
    }
  })
}

function produce(k: Kit, x: number, offset: number) {
  const crops = ['#94b244', '#c73e28', '#f59926', '#889748', '#743e5b', '#d7b650']
  k.at(x, 0, -4.005, 0, () => {
    k.box(0, 0.33, 0, 1.122, 0.66, 2.123, '#84694a')
    k.box(0, 0.094, 0, 1.138, 0.122, 2.143, '#403e38')
    k.box(0, 0.652, 0, 1.241, 0.063, 2.232, '#a68758')
    for (let i = 0; i < 6; i++) {
      const u = i % 2 ? 0.299 : -0.299,
        z = (Math.floor(i / 2) - 1) * 0.73
      k.box(u, 0.742, z, 0.579, 0.116, 0.695, '#3d4b38')
      k.box(u * 1.968, 0.726, z, 0.021, 0.093, 0.171, cream)
      for (let j = 0; j < 9; j++) {
        k.ball(
          u + ((j % 3) - 1) * 0.177,
          0.817 + (j === 4 ? 0.052 : 0),
          z + (Math.floor(j / 3) - 1) * 0.212,
          0.085,
          0.078,
          0.094,
          crops[(i + offset) % 6]
        )
      }
    }
  })
}

function chilled(k: Kit, count: number) {
  for (let i = 0; i < count; i++) {
    const x = 1 + 1.953 * i
    k.box(x, 1.084, -0.311, 1.929, 2.168, 0.616, metal)
    k.box(x, 2.132, 0.028, 1.941, 0.193, 0.084, i < 4 ? '#55847c' : '#577692')
    k.box(x, 2.012, 0.067, 1.823, 0.024, 0.063, 'light:#eef5e8')
    for (let j = 0; j < 5; j++) {
      const y = 0.237 + 0.357 * j
      k.box(x, y, 0.081, 1.834, 0.042, 0.232, cream)
      for (let a = 0; a < 4; a++)
        k.box(
          x + (a - 1.5) * 0.447,
          y + 0.145,
          0.094,
          0.423,
          0.241,
          0.18,
          ['#7497a6', '#cdcebf', '#ddca97', '#92aa83', '#c56c60'][(i + a + j) % 5]
        )
    }
  }
}

function board(k: Kit, x: number, z: number, w: number, title: string, hue: string, yaw = 0) {
  k.at(x, 2.354, z, yaw, () => {
    for (const s of [-1, 1]) k.box(s * w * 0.375, 0.369, 0, 0.014, 0.448, 0.014, metal)
    k.box(0, 0, 0, w, 0.377, 0.053, hue)
    for (const side of [-1, 1])
      k.sign(0, 0, side * 0.027, w - 0.12, 0.361, title, hue, cream, side < 0 ? Math.PI : 0, {
        border: false,
        font: 'Arial, sans-serif',
        height: 0.61,
      })
  })
}

// Transform the two ends of the exit sill into the sales floor frame.
function local([x, z]: [number, number]) {
  const dx = x - grocerRow[0][0],
    dz = z - grocerRow[0][1]
  return {
    x: dx * Math.cos(grocerYaw) - dz * Math.sin(grocerYaw),
    z: dx * Math.sin(grocerYaw) + dz * Math.cos(grocerYaw),
  }
}
const sidney = local(grocerExit.sidney)
const green = local(grocerExit.green)

// Thin joints reveal the darker continuous bed. The corner courses
// follow the two oblique façades and finish at the actual exit sill.
function floorTiles(k: Kit, level: number) {
  const palette = ['#bdb5a9', '#cfc8bb', '#c7beb0', '#d0c8bc', '#c6beb2']
  const y = level + 0.005
  function bay(cols: number, rows: number, point: (u: number, v: number) => [number, number, number]) {
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const a = (i + 0.005) / cols,
          b = (i + 0.995) / cols,
          l = (j + 0.005) / rows,
          r = (j + 0.995) / rows
        const tone = palette[(i * i + 2 * j + j * j + i * j) % palette.length]
        sheet(k, point(a, l), point(b, l), point(b, r), point(a, r), 'enamel:' + tone)
      }
  }
  const { left, right, depth } = grocerEntry
  bay(28, 16, (u, v) => [u * grocerWidth, y, -depth - v * (13 - depth)])
  bay(14, 2, (u, v) => [u * left, y, -v * depth])
  bay(9, 2, (u, v) => [right + u * (grocerWidth - right), y, -v * depth])
  bay(6, 2, (u, v) => [
    (1 - u) * (sidney.x + v * (green.x - sidney.x)),
    y,
    (1 - u) * sidney.z * (1 - v) + green.z * v,
  ])
  bay(7, 13, (u, v) => [(1 - u) * (green.x * (1 - v) - 4.856 * v), y, green.z * (1 - v) - 11 * v])
}

// Narrow aluminium tracks between the suspended acoustic panels.
function tracks(k: Kit, ceiling: number) {
  const metal = 'metal:#aea89d'
  for (let i = -4; i < 16; i++) {
    const x = 0.8075 + i * 1.255
    const a = x < sidney.x ? 0.47 : x < 0 ? -x * 0.043 : 0,
      b = x < 0 ? 11 : 13
    k.box(x, ceiling, -(a + b) / 2, 0.023, 0.023, b - a, metal)
  }
  for (let i = 0; i < 15; i++) {
    const d = 0.467 + i * 0.855
    const left = d < -green.z ? sidney.x - (d + sidney.z) * 0.92 : d < 11 ? -5.24 + 0.0356 * (d - 0.223) : 0
    k.box((grocerWidth + left) / 2, ceiling - 0.004, -d, grocerWidth - left, 0.023, 0.023, metal)
  }
}

// The historic plan (https://theses.gla.ac.uk/74211/1/10800603.pdf#page=31)
// has seven main runs. Use that rhythm on the two street footprints,
// stopping at the college courtyard. Aisle lengths and stock are estimates.
export function supermarket(k: Kit) {
  const width = grocerWidth,
    depth = 13,
    floor = 0.164,
    ceiling = 3.071
  const door = grocerEntry
  // Clip the floor round the real entrance splay. The return angles away
  // from the shop line and meets the party wall at 1–2 Green Street.
  const tile = '#8f8478'
  k.box(width / 2, floor - 0.083, -(depth + door.depth) / 2, width, 0.166, depth - door.depth, tile)
  for (const [a, b] of [
    [0, door.left],
    [door.right, width],
  ])
    k.box((a + b) / 2, floor - 0.083, -door.depth / 2, b - a, 0.166, door.depth, tile)
  k.tri([door.left, floor, 0], [door.jamb, floor, -door.depth], [door.left, floor, -door.depth], tile)
  k.box(width / 2, ceiling + 0.08, -depth / 2, width, 0.16, depth, '#e4ded2')
  for (const y of [floor, ceiling]) {
    const tint = y === floor ? tile : '#e4ded2'
    sheet(k, [sidney.x, y, sidney.z], [0, y, 0], [0, y, green.z], [green.x, y, green.z], tint)
    sheet(k, [green.x, y, green.z], [0, y, green.z], [0, y, -11], [-4.856, y, -11], tint)
  }
  floorTiles(k, floor)
  tracks(k, ceiling)
  const plaster = '#e2daca'
  k.box(-2.44, 1.575, -10.942, 4.892, 3.11, 0.116, '#b9a48a')
  k.box(-2.44, 0.241, -10.867, 4.847, 0.154, 0.04, '#71675b')
  k.box(-2.44, 0.954, -10.867, 4.847, 0.074, 0.04, 'metal:#948979')
  for (let i = 1; i <= 3; i++) k.box(-i * 1.214, 1.61, -10.879, 0.012, 2.889, 0.011, '#806f5a')
  k.box(0.06, 1.575, -12, 0.12, 3.11, 2.2, plaster)
  k.box(width / 2, 1.575, -12.922, width, 3.11, 0.156, plaster)
  k.box(width - 0.08, 1.575, -6.5, 0.16, 3.11, 13, plaster)
  // Set flush light runs above the aisles, with the fittings picked out
  // by a dark bezel. The two returns use the same suspended ceiling.
  for (const x of [-2.73, 0.18, 2.69, 5.2, 7.71, 10.22, 12.73, 15.24, 17.75]) {
    for (const d of [2.35, 5.28, 8.21, 11.14]) {
      if (x < 0 && d > 10) continue
      k.box(x, 3.032, -d, 0.236, 0.088, 2.42, metal)
      k.box(x, 2.977, -d, 0.196, 0.042, 2.365, 'light:#fff6d9')
    }
  }
  // The checkout wall runs back from the first Sidney Street pier.
  // Walk round its rear end and turn back along the shorter partition
  // to reach the aisles. The stagger hides the stock even at an angle.
  for (const [x, front, back] of [
    [0, 0, 8.89],
    [1.73, 6.46, 12.9],
  ]) {
    const z = -(front + back) / 2
    k.box(x, (floor + ceiling) / 2, z, 0.132, ceiling - floor, back - front, '#bcab8e')
    k.box(x, 0.241, z, 0.159, 0.154, back - front, '#71675b')
    k.box(x, 0.954, z, 0.175, 0.074, back - front, 'metal:#948979')
  }
  for (let i = 1; i <= 6; i++) k.box(-0.068, 1.622, -1.271 * i, 0.008, 2.893, 0.012, '#8b7f66')
  k.at(0, floor + 0.005, 0, 0, () => {
    for (const d of [3.4, 4.77, 6.55, 7.92]) {
      for (const s of [-1, 1]) k.at(-2.52 + s * 1.18, -0.24, -d, (-s * Math.PI) / 2, () => checkout(k))
    }
    for (const x of [8.54, 9.078]) {
      k.box(x, 0.059, -0.57, 0.516, 0.118, 0.456, metal)
      for (let j = 0; j < 9; j++)
        k.box(
          x,
          0.224 + 0.057 * j,
          -0.57,
          0.508,
          j === 0 ? 0.226 : 0.041,
          0.413,
          j % 2 === 0 ? '#ed7419' : '#bc4d1e'
        )
      k.box(x, 0.706, -0.57, 0.443, 0.023, 0.351, '#42382f')
    }
    for (const x of [2.65, 5.65]) {
      k.box(x, 0.411, -3.828, 0.77, 0.822, 2.44, '#948a76')
      k.box(x, 0.835, -3.828, 0.852, 0.052, 2.48, '#bbbfb9')
      k.box(x, 0.864, -4.474, 0.708, 0.019, 1.124, '#393932')
      k.at(x, -0.24, -2.516, 0, () => checkout(k))
    }
    produce(k, 14.92, 0)
    produce(k, 17.41, 3)
    k.box(12.734, 0.008, -2.44, 2.291, 0.016, 2.133, '#555249')
    for (const u of [11.497, 13.964]) {
      k.box(u, 0.761, -1.944, 0.061, 1.522, 0.47, metal)
      k.box(u, 1.294, -1.944, 0.07, 0.149, 0.492, orange)
    }
    // A clear cross-aisle separates the checkouts and fruit from the
    // main range. The second cross-aisle leads to the chilled wall.
    for (let i = 0; i < 7; i++) gondola(k, 3.46 + 2.248 * i, i)
    k.at(1.96, 0, -12.206, 0, () => chilled(k, 9))
    k.at(width - 0.8, 0, -10.908, -Math.PI / 2, () => chilled(k, 4))
    board(k, 4.182, -5.192, 2.183, 'Checkouts', '#d15916', Math.PI)
    board(k, 16.21, -3.244, 2.551, 'Fresh fruit & veg', '#506334')
    board(k, width - 1.001, -5.76, 1.987, 'Food to go', '#c15723', -Math.PI / 2)
    board(k, 12.72, -11.952, 1.735, 'Dairy', '#52738c')
  })
}
