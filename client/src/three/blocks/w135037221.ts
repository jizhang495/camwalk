import type { Kit } from '../kit'
import { panel, quad, strip } from '../regional/millPanels'
import { dormer, field, lead, paint, sash } from '../regional/millTownEnd'
import { iron, parade, shopDoor } from '../regional/millTownParade'
import { baySections } from '../regional/millWillisJoinery'
import { counter } from './displayJoinery'
import { frontRoom, millOpening, shade } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// The eastward picture from Willis Road (uploaded December 2023) shows
// grey-green joinery, a white canted bay and the fan truss in the dormer.
// Compare the as-built 2017 elevation of the adjoining No. 8 for scale.
// https://capturingcambridge.org/mill-road-area/mill-road/7-mill-road-waverley-house/
// https://democracy.cambridge.gov.uk/documents/s40925/Drawing%20Pack%20December%202017.pdf#page=73
const wall = 'stock:#c2b59d',
  blue = '#819399',
  dark = '#43535b',
  oak = '#b78158'
function upper(k: Kit, w: number) {
  dormer(k, 0, 'truss', wall, 1)
  for (const y of [4.223, 5.827]) k.box(0, y, 0.019, w, 0.108, 0.061, 'brick:#a65d47')
  const { sweep, close, each } = baySections(k, 0.746, 0.371, 0.598, true)
  sweep(3.501, -0.13, '#c2bba9')
  sweep(3.619, 0.029, '#ded6c7')
  sweep(3.668, 0.039, paint)
  sweep(3.708, 0.086, '#c6bcac')
  sweep(3.781, 0.086, paint)
  sweep(3.784, -0.118, paint)
  sweep(5.852, -0.118)
  sweep(5.859, 0.009, paint)
  sweep(5.923, 0.015, paint)
  sweep(5.95, 0.054, '#d7cdbc')
  sweep(6.057, 0.054, paint)
  sweep(6.101, 0.084, '#d7cdbc')
  sweep(6.131, 0.084, paint)
  sweep(6.166, 0.093, lead)
  sweep(6.289, -0.134, '#535354')
  close(lead)
  each((length, side) => {
    const main = side === 0
    field(k, 0, 4.817, 0, length, 2.081, 0.051, -0.057, paint, '#494947')
    const n = main ? 2 : 1
    const width = (length - 0.104) / n
    for (let i = 0; i < n; i++)
      sash(k, (i - (n - 1) / 2) * width, 4.819, -0.014, width - 0.028, 1.935, main ? i + 1 : 3)
    if (main) panel(k, 0, 4.822, 0.009, 0.067, 2.075, paint)
  })
  for (const s of [-1, 1]) {
    k.box(s * 0.619, 3.523, 0.201, 0.098, 0.101, 0.507, paint, -0.38)
    const x = 1.392 * s
    k.box(x, 3.946, 0.077, 0.209, 0.292, 0.163, '#d4cabb')
    for (let i = 0; i < 4; i++) panel(k, x, 3.866 + i * 0.046, 0.166, 0.128, 0.014, lead)
  }
}

// Recessed pilaster panels, pointed caps and small hanging lamps either
// side of the blue-grey board. The lamps stay above head height.
function consolePost(k: Kit, x: number, side: number) {
  k.box(x, 1.434, 0.117, 0.242, 2.922, 0.231, blue)
  k.box(x, 0.313, 0.134, 0.265, 0.69, 0.257, dark)
  field(k, x, 0.347, 0.269, 0.189, 0.503, 0.032, 0.019, dark, blue)
  field(k, x, 1.649, 0.242, 0.181, 1.814, 0.037, 0.025, dark, blue)
  k.box(x, 3.053, 0.154, 0.258, 0.713, 0.312, dark)
  field(k, x, 3.073, 0.321, 0.213, 0.553, 0.037, 0.026, blue, dark)
  for (const y of [0.673, 2.738, 3.39]) k.box(x, y, 0.159, 0.306, 0.071, 0.324, blue)
  k.tri([x - 0.147, 3.416, 0.312], [x + 0.147, 3.416, 0.312], [x, 3.646, 0.312], blue)
  for (const s of [-1, 1]) k.box(x + s * 0.082, 3.529, 0.177, 0.316, 0.065, 0.353, dark, 0, 0, -s * 0.908)
  if (!side) return
  const u = x - side * 0.178
  k.box(u, 2.72, 0.265, 0.046, 0.061, 0.341, iron)
  quad(
    k,
    [u - 0.064, 2.325, 0.407],
    [u + 0.064, 2.325, 0.407],
    [u + 0.094, 2.547, 0.407],
    [u - 0.094, 2.547, 0.407],
    '#f6edcf'
  )
  for (const s of [-1, 1]) {
    strip(k, u + s * 0.064, 2.317, u + s * 0.094, 2.553, 0.417, 0.022, iron)
    quad(
      k,
      [u + s * 0.064, 2.325, 0.407],
      [u + s * 0.094, 2.547, 0.407],
      [u + s * 0.094, 2.547, 0.309],
      [u + s * 0.064, 2.325, 0.309],
      '#d4ccb4'
    )
    k.tri([u + s * 0.139, 2.541, 0.411], [u + s * 0.139, 2.541, 0.291], [u, 2.716, 0.411], iron)
  }
  panel(k, u, 2.426, 0.421, 0.017, 0.212, iron)
  k.tri([u - 0.139, 2.541, 0.411], [u + 0.139, 2.541, 0.411], [u, 2.716, 0.411], iron)
  k.box(u, 2.313, 0.369, 0.161, 0.034, 0.104, iron)
}

// The 29 August 2026 inspection names the café. The counter and coffee
// equipment are an interpretation of the reported takeaway window.
// https://ratings.food.gov.uk/business/1939005
// https://menuweb.menu/restaurants/cambridge-1/fagito-take-away
function coffee(k: Kit, start: number, right: number) {
  const x = (start + right) / 2,
    width = right - start
  frontRoom(
    k,
    0,
    right * 2,
    4.414,
    '#e6d7ba',
    '#957558',
    () => {
      for (const u of [start + 0.645, x + 0.243, right - 0.483]) shade(k, u, -0.471, 2.046, '#c3d4d0')
      k.box(x, 0.463, -0.429, width - 0.157, 0.926, 0.664, '#805334')
      k.box(x, 0.964, -0.408, width - 0.087, 0.076, 0.77, '#c79162')
      const espresso = right - 0.905
      k.box(espresso, 1.081, -0.42, 1.04, 0.158, 0.594, lead)
      k.box(espresso, 1.282, -0.543, 0.977, 0.245, 0.331, '#686a64')
      k.box(espresso, 1.424, -0.421, 1.062, 0.17, 0.586, 'metal:#c7c5bc')
      for (const s of [-1, 1]) {
        const u = espresso + s * 0.231
        k.box(u, 1.428, -0.119, 0.213, 0.068, 0.028, iron)
        k.cyl(u, 1.312, -0.233, 0.044, 0.044, 0.078, lead, 8)
        k.cyl(u, 1.211, -0.232, 0.055, 0.041, 0.099, paint, 8)
        k.box(u, 1.164, -0.21, 0.191, 0.012, 0.136, '#e3ddd0')
      }
      for (let i = 0; i < 7; i++) {
        const u = start + 0.226 + 0.204 * i,
          h = 0.155 + (i % 3) * 0.028
        k.cyl(u, 1.002 + h / 2, -0.21, 0.071, 0.052, h, i % 3 ? '#ecdfcb' : '#adbcc0', 8)
        k.cyl(u, 1.013 + h, -0.21, 0.078, 0.078, 0.022, '#faf1dc', 8)
        k.cyl(u, 1.09, -0.21, 0.067, 0.062, 0.046, '#ab7753', 8)
      }
      k.box(x, 1.222, -0.218, 0.435, 0.441, 0.044, iron)
      for (let i = 0; i < 5; i++) panel(k, x, 1.337 - i * 0.057, -0.189, i % 2 ? 0.247 : 0.315, 0.018, paint)
      k.at(-1.774, 0, -3.534, 0, () => counter(k, 1.842, dark, oak))
      k.box(0.755, 0.47, -3.752, 3.131, 0.94, 0.774, blue)
      k.box(0.755, 0.982, -3.752, 3.181, 0.084, 0.826, 'metal:#bab9ad')
      for (let i = 0; i < 4; i++) {
        const u = 0.132 + i * 0.561
        k.box(u, 1.086, -3.611, 0.517, 0.124, 0.383, '#eee9dc')
        for (let j = -1; j <= 1; j++)
          k.ball(u + j * 0.14, 1.166, -3.611, 0.063, 0.08, 0.147, ['#bc6f37', '#d9a656'][i % 2])
      }
      for (const u of [-1.361, 0.533]) {
        k.box(u, 2.005, -4.312, 1.729, 0.948, 0.06, dark)
        for (let i = 0; i < 6; i++) {
          const y = 2.329 - i * 0.124
          panel(k, u - 0.155, y, -4.277, 0.92 + 0.179 * Math.sin(i), 0.036, i === 0 ? '#f7d477' : paint)
          panel(k, u + 0.616, y, -4.277, 0.196, 0.036, '#f7d477')
        }
      }
    },
    0.36
  )
}

// Front, short splayed cheek, then the recessed light. Preserve the
// original left-hand opening and the run of off-white tile below the
// display. The curtains are folds, seen from both ends of Mill Road.
function light(k: Kit, width: number, count: number, cheek = false) {
  const pitch = width / count
  k.box(0, 1.537, 0, width - 0.022, 1.348, 0.014, 'plateGlass:#9aaeb3')
  k.box(0, 0.834, -0.04, width + 0.013, 0.117, 0.237, oak)
  k.box(0, 2.162, 0.007, width + 0.019, 0.107, 0.076, oak)
  for (let i = 0; i <= count; i++) {
    const u = -width / 2 + i * pitch
    if (!cheek) k.box(u, 1.522, 0.011, 0.071, 1.348, 0.086, oak)
    if (i === count || count < 3) continue
    const fold = (j: number): [number, number, number] => [
      u + 0.032 + ((pitch - 0.064) * j) / 8,
      1.864 + 0.098 * Math.sin((j * Math.PI) / 8) + 0.012 * Math.cos(j * 2.23),
      -0.045 + (j % 2) * 0.019,
    ]
    let previous = fold(0)
    for (let j = 1; j <= 8; j++) {
      const point = fold(j)
      quad(
        k,
        previous,
        point,
        [point[0], 2.121, point[2]],
        [previous[0], 2.121, previous[2]],
        j % 2 ? '#d1cbbb' : '#e6e2d8'
      )
      previous = point
    }
  }
}

function shop(k: Kit, w: number) {
  upper(k, w)
  const edge = w / 2 - 0.156
  const left = -edge + 0.132,
    right = edge - 0.132,
    post = left + 1.096 + 0.123
  const start = post + 0.124,
    width = right - start,
    x = (start + right) / 2
  coffee(k, start, right)
  // The earlier takeaway photograph establishes the opening beside
  // the burgundy doorway on the adjoining plot.
  // https://capturingcambridge.org/mill-road-area/mill-road/6-mill-road/
  shopDoor(k, left + 0.548, 1.096, blue, 0.542, false)
  panel(k, left + 0.548, 1.358, 0.086, 1.085, 1.768, dark)
  for (const side of [-1, 1]) {
    const u = left + 0.548 + side * 0.209
    field(k, u, 1.351, 0.095, 0.352, 1.458, 0.044, 0.037, '#37454b', blue)
  }
  k.box(x, 0.358, 0.081, width, 0.857, 0.176, '#f6f0e5')
  panel(k, x, 0.089, 0.182, width, 0.144, iron)
  for (let i = 1; i <= 5; i++) panel(k, x, 0.155 + i * 0.104, 0.177, width, 0.008, '#c3bdb2')
  for (let i = 1; i < 21; i++) panel(k, start + (width * i) / 21, 0.462, 0.179, 0.008, 0.591, '#c3bdb2')
  k.box(x, 2.486, 0.194, width - 0.026, 0.502, 0.013, 'plateGlass:#9aaeb3')
  k.box(x, 2.223, 0.182, width, 0.088, 0.169, blue)
  const span = width * 0.574,
    elbow = start + span,
    cheek = 0.426,
    bend = elbow + cheek
  for (let i = 0; i <= 3; i++) panel(k, start + (span * i) / 3, 2.488, 0.218, 0.057, 0.477, blue)
  k.box(start, 1.522, 0.203, 0.065, 1.348, 0.151, oak)
  k.at(start + span / 2, 0, 0.299, 0, () => light(k, span, 3))
  k.at(elbow + cheek / 2, 0, 0.252, Math.atan2(0.094, cheek), () => light(k, Math.hypot(cheek, 0.094), 1, true))
  k.at((bend + right) / 2, 0, 0.205, 0, () => light(k, right - bend, 1))
  for (const s of [-1, 1]) consolePost(k, s * edge, s)
  consolePost(k, post, 0)
  k.box(0, 3.072, 0.121, w - 0.285, 0.716, 0.237, blue)
  for (const y of [2.732, 3.415]) k.box(0, y, 0.153, w - 0.296, 0.081, 0.277, dark)
  for (const y of [2.792, 3.353]) panel(k, 0, y, 0.252, w - 0.602, 0.027, '#a0a9a5')
  // April 2026 Street View supersedes the old lettering on the glass.
  // https://www.google.com/maps/@?api=1&map_action=pano&pano=kDKgX2K48oLrqacfi1PbGA&heading=213&pitch=11
  k.sign(x, 3.068, 0.27, 1.696, 0.521, 'Fagito’s', 'transparent', '#f9db51', 0, {
    font: "Z003, 'URW Chancery L', cursive",
    weight: 600,
    height: 0.905,
  })
  for (const side of [-1, 1]) {
    const u = x + side * 0.755
    k.tri(
      [u, 3.086, 0.266],
      [u + side * 0.101, 3.142, 0.266],
      [u + side * 0.319, 3.1, 0.266],
      side < 0 ? '#65a253' : '#d65a46'
    )
  }
}
const model: BuildingDetail = {
  id: 'w135037221',
  name: 'Fagito’s',
  aliases: ["Fagito's", '6A Mill Road', '6 Mill Road'],
  shopOpenings: millOpening([1076.2, 273.9], [1071, 270.2], 0.289, 0.289, 2.716),
  view: [1080.01, 262.34, 1073.6, 272.05, 3.3],
  ...parade([1076.2, 273.9], wall, shop, true),
}
export default model
