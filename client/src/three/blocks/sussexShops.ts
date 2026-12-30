import type { Kit } from '../kit'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { hairStation, hydraulicChair } from './luisBarbershop'
import { framedPrint } from './shopDisplays'
import type { ShopOpening } from './shopBacking'
import { pendant } from './trinityOutfitters'
import { splayedRoom } from './sussexRooms'

// The façade painter straightens long runs, but the masonry retains every
// survey point, including those within the salons and the framing shop.
const head = 2.74
export { head as sussexHead }
export const sussexOpenings: Record<string, ShopOpening[]> = {
  w13863738: [
    { from: [251.74, -311.17], to: [244.25, -301.88], head, span: [0.01, 1] },
    { from: [244.25, -301.88], to: [237.79, -293.86], head, span: [0, 0.988] },
  ],
  w147456534: [
    { from: [218.39, -293.81], to: [220.66, -296.66], head, span: [0.037, 1] },
    { from: [220.66, -296.66], to: [243.11, -324.9], head, span: [0, 0.721] },
    { from: [244.87, -327.24], to: [252.63, -336.91], head, span: [0.013, 0.987] },
  ],
  w147456536: [
    { from: [268.78, -285.43], to: [264.28, -304.67], head, span: [0.006, 0.752] },
    { from: [254.59, -329.96], to: [250.06, -323.43], head, span: [0.014, 0.986] },
    { from: [250.55, -315.81], to: [251.17, -313.4], head, span: [0.05, 1] },
    { from: [251.17, -313.4], to: [251.74, -311.17], head, span: [0, 0.945] },
  ],
}

const oak = '#aa7955',
  walnut = '#624030',
  black = '#292628',
  cream = '#f5eee2'
const chrome = 'metal:#b9bcbb',
  gold = 'metal:#bc965a'
const top = 2.81

function settee(k: Kit, width: number, fabric: string, trim: string) {
  k.box(0, 0.228, 0, width, 0.214, 0.719, trim)
  for (const s of [-1, 1]) {
    for (const z of [-0.28, 0.28]) k.box(s * (width / 2 - 0.108), 0.064, z, 0.079, 0.128, 0.079, walnut)
    k.box(s * (width / 2 - 0.081), 0.491, 0, 0.162, 0.403, 0.719, fabric)
    const pitch = width / 2 - 0.17
    k.box((s * pitch) / 2, 0.416, 0.069, pitch - 0.009, 0.162, 0.568, fabric)
    k.box((s * pitch) / 2, 0.64, -0.267, pitch - 0.007, 0.571, 0.203, fabric, -0.156)
  }
}

export function arthan(k: Kit, w: number) {
  lining(k, w, top, 5.82, '#ead7b9', '#b99672')
  // A timber sideboard with paired leaves and brass pulls.
  k.box(0, 0.093, -5.395, 3.136, 0.186, 0.55, walnut)
  k.box(0, 0.547, -5.4, 3.36, 0.722, 0.67, oak)
  for (const s of [-1, 1]) {
    k.box(2.297 * s, 1.041, -5.404, 1.082, 2.082, 0.604, walnut)
    for (const d of [-1, 1]) {
      const x = s * 2.297 + d * 0.256
      k.box(x, 1.059, -5.066, 0.49, 1.935, 0.079, oak)
      k.box(x - d * 0.17, 0.99, -4.99, 0.018, 0.253, 0.077, gold)
    }
  }
  for (let i = -2; i <= 2; i++) {
    k.box(i * 0.66, 0.544, -5.032, 0.646, 0.653, 0.067, walnut)
    k.box(i * 0.66, 0.727, -4.983, 0.172, 0.021, 0.038, gold)
  }
  framedPrint(k, 0, 1.665, -5.768, 1.664, 1.108, 1)
  // Kitchen and bespoke storage displays. https://www.arthanfurniture.co.uk/
  const sage = '#58736b'
  k.box(0, 0.934, -5.373, 3.414, 0.055, 0.803, cream)
  k.at(-1.026, 0, -2.007, 0.141, () => {
    k.box(0, 0.063, 0, 2.886, 0.126, 0.89, walnut)
    k.box(0, 0.511, 0, 3, 0.776, 0.998, sage)
    k.box(0, 0.93, 0, 3.149, 0.065, 1.145, cream)
    for (let i = -2; i <= 2; i++) {
      k.box(i * 0.588, 0.515, 0.512, 0.572, 0.731, 0.034, '#688279')
      k.box(i * 0.588, 0.506, 0.531, 0.466, 0.586, 0.011, sage)
      k.box(i * 0.588, 0.784, 0.563, 0.177, 0.019, 0.054, gold)
    }
    k.box(-0.412, 0.965, 0, 0.741, 0.009, 0.451, chrome)
    k.box(-0.412, 0.972, 0, 0.679, 0.008, 0.39, '#626b6d')
    k.rod(-0.412, 0.962, -0.294, -0.412, 1.314, -0.294, 0.023, gold)
    k.rod(-0.412, 1.314, -0.294, -0.412, 1.314, -0.064, 0.023, gold)
    k.rod(-0.412, 1.314, -0.064, -0.412, 1.235, -0.064, 0.023, gold)
    // A fanned stack of sample doors beside the sink.
    for (const [i, finish] of [walnut, oak, sage, '#c9ac83'].entries()) {
      k.box(0.718, 0.979 + i * 0.033, 0, 0.474, 0.033, 0.673, finish, 0, i * 0.213)
    }
    for (const x of [-0.887, 0.887]) pendant(k, x, 0, top, sage)
  })
  k.at(2.604, 0, -1.559, -0.482, () => {
    k.box(0, 1.141, 0, 1.683, 2.282, 0.599, walnut)
    for (const s of [-1, 1]) {
      k.box(s * 0.411, 1.153, 0.319, 0.809, 2.118, 0.043, oak)
      k.box(s * 0.411, 1.153, 0.346, 0.681, 1.986, 0.022, '#c29c78')
      k.box(s * 0.108, 1.103, 0.386, 0.026, 0.563, 0.061, gold)
    }
  })
}

// Alternate compass and heart flash. Keep individual mount shadows and
// suspend the two window pieces clear of the studio chairs.
function flash(k: Kit, x: number, y: number, z: number, ink: string, compass: boolean) {
  k.box(x, y, z, 0.574, 0.738, 0.046, black)
  k.box(x, y, z + 0.025, 0.512, 0.676, 0.012, '#e7cca1')
  if (compass) {
    k.cyl(x, y, z + 0.036, 0.146, 0.146, 0.008, '#bf813c', 12, Math.PI / 2)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        dx = Math.cos(a),
        dy = Math.sin(a)
      const length = i % 2 ? 0.182 : 0.239
      const tip: [number, number, number] = [x + dx * length, y + dy * length, z + 0.048]
      k.tri([x, y, z + 0.048], tip, [x - dy * 0.051, y + dx * 0.051, z + 0.048], ink)
      k.tri([x, y, z + 0.048], [x + dy * 0.051, y - dx * 0.051, z + 0.048], tip, cream)
    }
    return
  }
  for (const s of [-1, 1]) {
    k.cyl(x + s * 0.066, y + 0.088, z + 0.037, 0.089, 0.089, 0.011, ink, 10, Math.PI / 2)
    k.box(x + s * 0.117, y - 0.127, z + 0.038, 0.051, 0.221, 0.009, '#54705c', 0, 0, -s * 0.724)
  }
  k.tri([x - 0.147, y + 0.062, z + 0.044], [x, y - 0.132, z + 0.044], [x + 0.147, y + 0.062, z + 0.044], ink)
  k.box(x, y - 0.021, z + 0.052, 0.405, 0.043, 0.009, '#ffedc2', 0, 0, 0.228)
}

export function tattooCrazy(k: Kit, w: number) {
  lining(k, w, top, 5.65, '#56444a', '#776c60')
  k.at(-1.91, 0, -1.63, 0.186, () => {
    counter(k, 2.194, '#7d3c34', black)
    for (const [i, ink] of [black, '#9c2a32', '#54705c', '#bf813c'].entries()) {
      const x = -0.795 + 0.124 * i
      k.cyl(x, 1.012, 0, 0.042, 0.042, 0.144, ink, 7)
      k.cyl(x, 1.118, 0, 0.011, 0.036, 0.068, black, 7)
    }
  })
  k.at(2.01, 0, -0.835, 0, () => settee(k, 2.1, black, '#472b28'))
  for (const s of [-1, 1]) {
    const x = 1.343 * s
    k.at(x, 0, -3.7, -s * 1.01, () => hydraulicChair(k))
    k.box(x + s * 0.534, 0.867, -3.988, 0.63, 0.062, 0.428, chrome)
    k.box(x + s * 0.534, 0.421, -3.988, 0.067, 0.842, 0.067, chrome)
    k.rod(x + s * 0.687, 0.876, -4.034, x + s * 0.718, 1.792, -4.02, 0.02, black)
    k.rod(x + s * 0.718, 1.792, -4.02, x, 1.545, -3.672, 0.025, black)
    k.cyl(x, 1.517, -3.672, 0.072, 0.153, 0.141, chrome, 8)
    k.cyl(x, 1.443, -3.672, 0.134, 0.134, 0.012, 'light:#ffeed7', 8)
    const u = s * 2.937
    k.box(u, 2.245, -0.297, 0.012, 1.13, 0.014, gold)
    flash(k, u, 1.362, -0.297, s > 0 ? '#9c2a32' : '#27303b', s < 0)
  }
  for (let i = -3; i <= 3; i++)
    flash(k, i * 0.782, 1.466 + (i % 2) * 0.136, -5.58, i % 2 ? '#383540' : '#b23a32', i % 2 !== 0)
  k.at(0, 0, -4.774, 0, () => counter(k, 1.5, black, oak))
}

// The right-hand stations look across the taper. Leave the narrow corner
// at the shared party wall empty. The rear basins follow the salon photo.
export function ricciRizzo(k: Kit, w: number) {
  const half = w / 2
  splayedRoom(
    k,
    [
      [-half, 0],
      [half, 0],
      [half, -5.91],
      [0.573, -5.91],
    ],
    1,
    top,
    '#d8d0c4',
    '#a58268'
  )
  for (const z of [-1.967, -3.513])
    k.at(half - 0.072, 0, z, -Math.PI / 2, () => hairStation(k, z < -3 ? -0.221 : 0.31))
  // Run a towel and shampoo shelf parallel to the splayed return.
  const run = half + 0.573
  k.at(run * 0.5 - half, 0, -2.955, Math.atan2(5.91, run), () => {
    for (const y of [1.118, 1.539]) {
      k.box(0, y, 0.164, 1.701, 0.054, 0.328, walnut)
      for (let i = 0; i < 3; i++) {
        const h = 0.171 + i * 0.032
        k.cyl(-0.648 + i * 0.194, y + 0.027 + h / 2, 0.16, 0.067, 0.067, h, [cream, '#9ab4ae', black][i], 8)
        k.cyl(-0.648 + i * 0.194, y + 0.058 + h, 0.16, 0.034, 0.034, 0.062, chrome, 8)
        k.cyl(
          0.239 + i * 0.209,
          y + 0.121,
          0.176,
          0.094,
          0.094,
          0.283,
          i === 1 ? '#c5b9aa' : cream,
          9,
          Math.PI / 2
        )
      }
    }
  })
  for (const x of [1.419, 2.747]) {
    k.box(x, 0.417, -5.447, 0.454, 0.834, 0.426, black)
    k.ball(x, 0.928, -5.403, 0.343, 0.166, 0.36, cream)
    k.ball(x, 1.025, -5.372, 0.267, 0.089, 0.287, '#b7b6af')
    k.rod(x, 1.047, -5.641, x, 1.253, -5.641, 0.023, chrome)
    k.box(x, 1.25, -5.591, 0.047, 0.046, 0.121, chrome)
  }
  k.at(-1.647, 0, -1.091, -0.098, () => counter(k, 1.333, walnut, cream))
  k.at(1.921, 0, -0.561, Math.PI, () => settee(k, 1.752, black, chrome))
  k.box(1.024, top - 0.033, -2.412, 0.114, 0.064, 3.664, 'light:#ffebcc')
  pendant(k, -1.578, -1.091, top, '#6f5145')
}

function skincare(k: Kit, x: number, z: number) {
  k.box(x, 0.405, z, 1.144, 0.81, 0.535, '#e6c9af')
  for (const s of [-1, 1]) k.box(x + s * 0.537, 1.359, z - 0.19, 0.023, 1.098, 0.023, gold)
  k.box(x, 1.899, z, 1.153, 0.034, 0.494, cream)
  for (let i = 0; i < 3; i++) {
    const y = 0.832 + i * 0.369
    k.box(x, y, z, 1.153, 0.044, 0.494, cream)
    for (let j = 0; j < 5; j++) {
      const u = x + (j - 2) * 0.201,
        h = 0.123 + 0.042 * ((j + i) % 3)
      k.cyl(u, y + 0.022 + h / 2, z, 0.05, 0.05, h, [cream, '#ad8570', '#93afa7'][(i + j) % 3], 7)
      k.cyl(u, y + 0.05 + h, z, 0.028, 0.028, 0.056, gold, 7)
      k.box(u, y + 0.022 + h / 2, z + 0.046, 0.069, 0.049, 0.012, (i + j) % 3 ? cream : '#6a827b')
      if ((i + j) % 3 === 2) k.box(u + 0.027, y + 0.083 + h, z, 0.085, 0.019, 0.021, gold)
    }
  }
}

export function clinica(k: Kit, w: number) {
  lining(k, w, top, 5.381, '#f3e7d8', '#d3c2b4')
  k.at(1.47, 0, -3.413, -0.151, () => counter(k, 2.647, '#ae8676', cream))
  k.at(-2.256, 0, -2.179, 0.597, () => settee(k, 1.91, '#dcaca1', gold))
  for (const s of [-1, 1]) {
    skincare(k, 2.838 * s, -0.52)
    pendant(k, 1.466 + s * 0.637, -3.392, top, gold)
  }
  k.box(1.339, 1.388, -5.271, 3.331, 2.716, 0.104, '#6a827b')
  k.sign(1.339, 1.716, -5.211, 2.153, 0.428, 'CLINICA', 'transparent', cream, 0, {
    tracking: 0.214,
    border: false,
  })
  // Screen the treatment area from the street.
  for (let i = 0; i < 10; i++) k.box(-3.229 + 0.268 * i, 1.38, -4.21, 0.183, 2.76, 0.104, '#b59078', 0, 0.418)
}

function whisky(k: Kit, x: number, z: number, rows: number) {
  const w = 1.302
  k.box(x, 0.31, z, w, 0.62, 0.401, walnut)
  for (const s of [-1, 1]) k.box(x + s * 0.644, 0.62 + 0.206 * rows, z, 0.033, rows * 0.412, 0.321, oak)
  for (let j = 0; j < rows; j++) {
    const y = 0.62 + j * 0.412
    k.box(x, y, z, w, 0.035, 0.39, oak)
    for (let i = 0; i < 6; i++) {
      const u = x + (i - 2.5) * 0.194
      const colour = ['#6a3822', '#a55820', '#42594c', '#874626'][(j + i) % 4]
      const h = 0.193 + ((i + j) % 3) * 0.026
      k.cyl(u, y + 0.018 + h / 2, z, 0.057, 0.057, h, colour, 7)
      k.cyl(u, y + 0.052 + h, z, 0.022, 0.057, 0.068, colour, 7)
      k.cyl(u, y + 0.117 + h, z, 0.022, 0.022, 0.063, gold, 7)
      if (z > -1) k.box(u, y + 0.151, z + 0.063, 0.078, 0.017, 0.006, (i + j) % 2 ? '#882e37' : '#274641')
      k.box(u, y + 0.123, z + 0.053, 0.088, 0.113, 0.015, (i + j) % 2 ? cream : '#d7ad66')
    }
  }
  k.box(x, 0.62 + rows * 0.412, z, w + 0.063, 0.048, 0.391, walnut)
  k.box(x, 0.586 + rows * 0.412, z + 0.103, w - 0.07, 0.012, 0.081, 'light:#ffdc9a')
}

export function robertGraham(k: Kit, w: number) {
  lining(k, w, top, 5.94, '#645343', '#aa7952')
  for (const s of [-1, 1]) {
    whisky(k, s * 1.481, -0.432, s < 0 ? 2 : 3)
    k.at(s * 1.976, 0, -3.457, (-s * Math.PI) / 2, () =>
      shelves(k, 3.532, walnut, ['#b09258', '#7e4e33', '#455d55', cream])
    )
  }
  whisky(k, -1.195, -5.613, 4)
  k.at(0.514, 0, -4.256, 0, () => counter(k, 1.878, walnut, oak))
  k.sign(0.816, 1.88, -5.89, 2.137, 0.364, 'WHISKY  &  CIGARS', 'transparent', '#ffdd99', 0, { border: false })
}

export function tatties(k: Kit, w: number) {
  lining(k, w, top, 4.752, '#ddbd86', '#a18769')
  // The bridge pier covers much of the left hand glass. Place the cakes
  // and espresso service behind it, with window seating on the clear side.
  for (const [x, z, yaw] of [
    [2.933, -0.861, 0.16],
    [2.802, -2.703, -0.51],
    [-2.997, -1.178, 1.349],
  ])
    k.at(x, 0, z, yaw, () => bistro(k, walnut, '#964639'))
  k.at(-0.477, 0, -3.069, 0, () => counter(k, 4.281, '#884333', oak))
  // Globe lights over the clear side, visible from the bridge.
  // https://www.geograph.org.uk/photo/5716543
  for (const z of [-0.861, -2.703]) {
    k.rod(2.887, top, z, 2.887, 2.174, z, 0.012, black)
    k.ball(2.887, 2.097, z, 0.14, 0.14, 0.14, 'light:#ffcd79')
  }
  for (const [j, x] of [-1.904, -0.433, 1.038].entries()) {
    pendant(k, x, -2.621, top, '#9b452c')
    k.box(x, 1.721, -4.653, 1.377, 1.082, 0.085, walnut)
    k.box(x, 1.721, -4.595, 1.283, 0.987, 0.042, '#333937')
    k.sign(x, 2.019, -4.569, 1.097, 0.21, ['Coffee', 'Tea', 'Cakes'][j], 'transparent', cream, 0, {
      border: false,
    })
    for (let i = 0; i < 4; i++)
      k.box(x - 0.067, 1.801 - 0.144 * i, -4.568, 0.837 - (i % 3) * 0.172, 0.023, 0.013, cream)
  }
  for (const x of [-2.246, -0.562]) k.box(x, 1.211, -3.05, 0.026, 0.54, 0.518, chrome)
  k.box(-1.404, 1.211, -2.791, 1.671, 0.541, 0.006, 'plateGlass:#c3d4d3')
  for (let i = 0; i < 3; i++) {
    const y = 0.955 + i * 0.256
    k.box(-1.404, y, -3.05, 1.731, 0.032, 0.54, cream)
    if (i === 2) continue
    for (let j = 0; j < 4; j++) {
      const u = -2.028 + j * 0.416
      k.cyl(u, y + 0.072, -2.981, 0.153, 0.153, 0.111, j % 2 ? '#894634' : '#c48441', 10)
      k.cyl(u, y + 0.139, -2.981, 0.155, 0.155, 0.022, (i + j) % 2 ? cream : '#ae6e50', 10)
    }
  }
  // A second cake stand sits on the visible end of the counter.
  k.cyl(1.178, 1.032, -3.054, 0.036, 0.105, 0.184, chrome, 8)
  k.cyl(1.178, 1.133, -3.054, 0.229, 0.229, 0.019, cream, 12)
  k.cyl(1.178, 1.219, -3.054, 0.194, 0.194, 0.154, '#93572f', 12)
  for (const y of [1.219, 1.305]) k.cyl(1.178, y, -3.054, 0.196, 0.196, 0.021, cream, 12)
  k.box(-0.089, 1.17, -3.108, 0.812, 0.46, 0.427, chrome)
  k.box(-0.089, 1.11, -2.881, 0.682, 0.236, 0.039, black)
  for (const s of [-1, 1]) k.cyl(-0.089 + 0.216 * s, 1.467, -3.097, 0.053, 0.043, 0.134, cream, 8)
}
