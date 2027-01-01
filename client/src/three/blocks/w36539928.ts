import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { back, turn, supports } from '../regional/places/plans/scienceParkLabs'
import { table } from '../regional/girtonReading'
import { panel } from '../wallPanel'
import { base, clear, frame, iron, ochre, roof, sky, soffit, verge, wing } from './scienceParkLabParts'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// The photograph in Fig. 9.3 shows the eastern gable and the service
// elevation. The Bidwells photograph looks at the opposite long side.
// https://docs.planning.org.uk/20260527/179/TFA7VHDX0BI00/67xmswu1ilcdiujc.pdf#page=2
const width = 44.848,
  depth = 12.28,
  eaves = 6.15,
  ridge = 7.74,
  sill = 0.916
const white = '#e7e5dc',
  light = 'light:#fff3d9',
  bars = [2.077, 3.171, 4.261, 5.364]

function grid(k: Kit, l: number, r: number, n: number, room = false) {
  base(k, l, r, sill)
  if (room) {
    frame(k, l, r, sill, bars[0], n, [], clear)
    frame(k, l, r, bars[0], eaves, n, bars.slice(1))
  } else frame(k, l, r, sill, eaves, n, bars)
  panel(k, (l + r) / 2, 3.17, 0.007, r - l, 2.196, 'glass:#443e3c')
}

function gable(k: Kit, east: boolean) {
  const mid = depth / 2,
    a = 4.12,
    b = depth - a,
    y = eaves + ((ridge - eaves) * a) / mid
  grid(k, 0, a, 3, east)
  grid(k, b, depth, 3)
  sheet(
    k,
    [
      [0, eaves, 0],
      [a, eaves, 0],
      [a, y, 0],
    ],
    sky
  )
  sheet(
    k,
    [
      [b, eaves, 0],
      [depth, eaves, 0],
      [b, y, 0],
    ],
    sky
  )
  for (const d of [a / 3, (2 * a) / 3, a]) {
    const h = ((ridge - eaves) * d) / mid
    for (const x of [d, depth - d]) k.box(x, eaves + h / 2, 0.013, 0.058, h, 0.094, iron)
  }
  sheet(
    k,
    [
      [a, -0.79, 0],
      [b, -0.79, 0],
      [b, y, 0],
      [mid, ridge, 0],
      [a, y, 0],
    ],
    ochre
  )
  verge(k, depth, eaves, ridge)
  // Darker brick courses wrap a circular louvre above the two uprights.
  const h = 6.066,
    x = mid - 0.153,
    brown = 'brick:#91644d'
  for (const s of [-1, 1]) panel(k, x + s * 0.733, (h - 0.31) / 2, 0.028, 0.183, h + 0.31, brown)
  k.cyl(x, h, 0.019, 0.816, 0.816, 0.047, brown, 32, Math.PI / 2)
  k.cyl(x, h, 0.055, 0.541, 0.541, 0.034, '#252828', 24, Math.PI / 2)
  for (let i = -4; i <= 4; i++)
    k.box(x, h + i * 0.104, 0.092, 2 * Math.sqrt(0.513 ** 2 - (i * 0.104) ** 2), 0.045, 0.051, iron, -0.38)
  if (east) {
    for (const x of [0.68, 3.433])
      for (let j = 0; j < 11; j++) panel(k, x + (j - 5) * 0.114, 1.497, -0.079, 0.102, 1.089, '#b8ae91')
    k.box(mid + 0.988, 1.481, 0.061, 0.417, 0.391, 0.089, '#675f55')
    k.box(mid - 0.601, 0.61, 0.142, 0.085, 1.529, 0.081, soffit)
  }
}

// The operator's photograph shows white benches turning the corner,
// with a blue floor and dark frames below the suspended ceiling.
function workroom(k: Kit) {
  k.box(41.258, 0.014, -2.104, 7.184, 0.079, 4.212, '#617589')
  k.box(41.25, 2.779, -2.104, 7.178, 0.104, 4.211, white)
  k.box(41.207, 1.417, -4.17, 7.263, 2.811, 0.106, white)
  k.box(37.725, 1.417, -2.1, 0.117, 2.811, 4.18, white)
  k.at(40.901, 0.048, -0.455, 0, () => table(k, 6.111, 0.79, white, soffit, 0.875))
  k.at(44.366, 0.048, -2.092, -Math.PI / 2, () => table(k, 3.948, 0.759, white, soffit, 0.875))
  for (const x of [38.31, 42.36, 43.39]) {
    k.box(x, 0.458, -0.491, 0.934, 0.795, 0.628, '#bfc4be')
    k.box(x, 0.736, -0.815, 0.276, 0.025, 0.028, iron)
  }
  for (const x of [39.55, 41.353, 43.156]) k.box(x, 2.703, -2.101, 0.602, 0.047, 0.607, light)
}

function service(k: Kit) {
  for (const [l, r] of [
    [0, 8.17],
    [12.256, 21.774],
    [27.233, 37.764],
  ]) {
    panel(k, (l + r) / 2, 1.774, -0.018, r - l, 5.061, ochre)
    frame(k, l, r, 4.291, eaves, Math.round((r - l) / 1.36), [5.363])
  }
  grid(k, 8.17, 12.256, 3)
  grid(k, 21.774, 27.233, 4)
  grid(k, 37.764, width, 5, true)
  for (const [x, w] of [
    [3.516, 3.469],
    [15.451, 1.898],
    [18.243, 2.156],
    [29.471, 1.069],
  ]) {
    k.box(x, 1.209, 0.019, w, 2.423, 0.084, iron)
    panel(k, x, 1.146, 0.067, w - 0.129, 2.198, 'metal:#606466')
    k.box(x - 0.069, 1.225, 0.118, 0.054, 2.432, 0.071, iron)
    k.box(x + 0.21, 1.105, 0.168, 0.051, 0.517, 0.049, soffit)
  }
  k.box(3.518, 2.85, 1.05, 7.136, 0.187, 2.477, soffit)
  for (const [x, z] of supports) k.box(x, 1.296, z, 0.162, 3.044, 0.162, iron)
  for (const x of [13.595, 29.415]) k.box(x, 3.267, 0.048, 0.311, 0.088, 0.155, light)
  k.box(37.784, 3.049, 0.124, 0.103, 6.466, 0.113, iron)
  workroom(k)
}

function entrance(k: Kit) {
  const x = 10.081,
    l = x - 3.623,
    r = x + 3.623
  grid(k, 0, l, 5)
  grid(k, r, width, 23)
  frame(k, l, r, 4.263, eaves, 6, [5.364])
  // The tall rectangular surround projects beyond a recessed vestibule.
  for (const s of [-1, 1]) {
    k.box(x + s * 2.869, 1.014, -0.116, 1.517, 3.603, 0.525, ochre)
    frame(k, x + s * 1.567 - 0.532, x + s * 1.567 + 0.532, 0.044, 2.811, 1, [2.376], clear)
  }
  k.box(x, 3.516, -0.116, r - l, 1.473, 0.525, ochre)
  k.cyl(x, 4.025, 0.174, 0.14, 0.14, 0.077, white, 12, Math.PI / 2)
  k.at(x, 0.033, -0.082, 0, () => glazedEntrance(k, 2.082, 2.776, iron, true, true))
  k.box(x, -0.14, -2.215, 4.289, 0.344, 5.352, 'flags:#a9a398')
  for (const side of [-1, 1]) k.box(x + side * 2.087, 1.473, -2.484, 0.106, 2.977, 4.879, white)
  k.box(x, 1.423, -4.809, 4.24, 3.011, 0.132, '#868783')
  k.box(x, 2.848, -2.502, 4.223, 0.164, 4.935, white)
  k.box(x, 2.729, -1.56, 1.136, 0.058, 0.539, light)
  k.box(x + 0.453, 0.543, -3.18, 2.597, 1.096, 0.833, 'wood:#b28b64')
  k.box(x + 0.453, 1.113, -3.18, 2.652, 0.068, 0.884, white)
}

const model: BuildingDetail = {
  id: 'w36539928',
  name: 'Bio Incubator, 181 Cambridge Science Park',
  view: [2092.83, -3339.04, 2089.91, -3314.01, 2.964],
  eaves,
  wall: ochre,
  roof,
  roofRise: ridge - eaves,
  mass(k) {
    k.at(back[0], 0, back[1], turn, () => {
      wing(
        k,
        [
          [0, 0],
          [width, 0],
          [width, -depth],
          [0, -depth],
        ],
        eaves,
        ridge
      )
      k.at(width, 0, 0, Math.PI / 2, () => gable(k, true))
      k.at(0, 0, -depth, -Math.PI / 2, () => gable(k, false))
      service(k)
      k.at(width, 0, -depth, Math.PI, () => entrance(k))
      for (const u of [10.468, 11.865]) k.box(width - u, ridge - 0.198, -7.638, 0.589, 0.319, 0.759, iron)
    })
    return true
  },
}
export default model
