import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { coat } from './homeFinish'
import { sheet } from './placeParts'
import { laterWings } from './mrcWings'
import { house, old, door, side, rearBay, gardenBay, type Range } from './places/plans/mrcChaucer'

export const red = coat('brick:#b9654b:#9d715a:0.59').tint
export const tiles = coat('agedClay:#72533c').tint
const dark = 'metal:#4b4c4a'
const stone = 'castConcrete:#a29b8d'
const white = 'enamel:#e2e3db'
const lead = 'metal:#868781'

// The sash widths alternate along the old frontage. Carry each transom
// across the middle bar and leave the stone sill projecting below it.
function sash(k: Kit, x: number, y: number, w: number, h: number, blind = false, lights = w > 0.845 ? 2 : 1) {
  k.box(x, y, 0.014, w, h, 0.099, white)
  panel(k, x, y, 0.067, w - 0.092, h - 0.102, '#434747')
  if (blind) {
    panel(k, x, y, 0.074, w - 0.141, h - 0.155, '#baafa1')
    for (let i = 1; i < 14; i++)
      panel(k, x, y + (i / 14 - 0.5) * (h - 0.167), 0.078, w - 0.147, 0.018, '#a59b90')
  } else windowGlass(k, x, y, 0.073, w - 0.137, h - 0.152, Math.round(33 * x))
  panel(k, x, y + 0.158 * h, 0.085, w - 0.065, 0.073, '#e6e7e0')
  for (let i = 1; i < lights; i++) panel(k, x + (i / lights - 0.5) * w, y, 0.086, 0.068, h - 0.084, '#e2e5e0')
  k.box(x, y - h / 2 - 0.038, 0.042, w + 0.122, 0.075, 0.154, stone)
  // Flat arch in rubbed red brick.
  const top = y + h / 2
  const r = w / 2
  const z = 0.014
  k.tri([x - r, top, z], [x + r, top, z], [x + r + 0.08, top + 0.235, z], '#a7503b')
  k.tri([x - r, top, z], [x + r + 0.08, top + 0.235, z], [x - r - 0.08, top + 0.235, z], '#a7503b')
}

function plaque(k: Kit) {
  const navy = '#35475d'
  const face = '#e1e7eb'
  k.at(0.554, 2.284, 0.009, 0, () => {
    k.box(0, 0, 0.027, 0.929, 0.504, 0.052, navy)
    const text = { border: false, font: 'Arial,sans-serif', height: 0.745 }
    k.sign(-0.289, 0.102, 0.058, 0.287, 0.169, 'MRC', navy, face, 0, text)
    panel(k, -0.122, 0.12, 0.059, 0.014, 0.173, face)
    k.sign(0.155, 0.162, 0.058, 0.504, 0.085, 'Cognition and', navy, face, 0, text)
    k.sign(0.155, 0.08, 0.058, 0.504, 0.085, 'Brain Sciences Unit', navy, face, 0, text)
    k.sign(0, -0.073, 0.058, 0.716, 0.091, 'UNIVERSITY OF', navy, face, 0, { ...text, font: 'Georgia,serif' })
    k.sign(0, -0.165, 0.058, 0.816, 0.125, 'CAMBRIDGE', navy, face, 0, { ...text, font: 'Georgia,serif' })
  })
}

function drain(k: Kit, x: number, head: number) {
  const paint = 'enamel:#cdd0ce'
  k.box(x, (head + 0.344) / 2, 0.113, 0.067, head - 0.344, 0.078, paint)
  k.box(x, head - 0.102, 0.118, 0.142, 0.201, 0.143, paint)
  k.box(x, head - 0.031, 0.12, 0.242, 0.124, 0.216, paint)
  k.box(x, head + 0.045, 0.12, 0.33, 0.047, 0.258, paint)
  for (let j = 1; j < head; j += 1.771) k.box(x, j, 0.114, 0.11, 0.071, 0.119, paint)
}

function cornice(k: Kit, w: Range) {
  k.at(w.centre, 0, w.front, 0, () => {
    k.box(0, 0.107, 0.036, w.width, 0.414, 0.092, 'brick:#744430:#876656:0.67')
    k.box(0, 3.607, 0.026, w.width, 0.044, 0.049, '#864930')
    k.box(0, w.top - 0.152, 0.11, w.width, 0.157, 0.221, white)
    k.box(0, w.top - 0.053, 0.151, w.width, 0.073, 0.328, white)
    k.box(0, w.top, 0.278, w.width, 0.057, 0.144, lead)
    const count = Math.round(w.width / 0.551)
    for (let i = 0; i < count; i++)
      k.box(w.width * ((i + 0.5) / count - 0.5), w.top - 0.275, 0.087, 0.151, 0.11, 0.185, white)
  })
}

function stack(k: Kit, x: number, z: number, bottom: number, top: number) {
  k.box(x, (bottom + top) / 2, z, 0.856, top - bottom, 0.618, 'brick:#815145:#7e6a5b:0.61')
  k.box(x, bottom + 0.067, z, 0.931, 0.135, 0.697, lead)
  k.box(x, top, z, 0.891, 0.064, 0.666, '#6e4c3d')
}

// Brick relief, rainwater heads and two narrow vertical drainpipes
// between the stepped sill courses, seen from the numbered gate.
function gateFront(k: Kit) {
  cornice(k, old)
  cornice(k, house)
  k.at(0, 0, old.front, 0, () => {
    for (const [x, w] of [
      [-0.232, 1.249],
      [3.031, 0.686],
      [4.628, 1.178],
      [6.167, 0.654],
      [8.273, 0.616],
    ])
      sash(k, x, 5.421, w, 1.632)
    sash(k, 2.674, 2.237, 1.235, 1.556, true)
    sash(k, 4.563, 2.237, 0.633, 1.539)
    sash(k, 7.566, 2.237, 1.145, 1.568)
    plaque(k)
    drain(k, 5.562, 6.093)
    drain(k, 6.188, 3.873)
    k.rod(5.561, 6.118, 0.113, 5.815, 7.083, 0.255, 0.043, white, 6)
    k.box(6.884, 3.274, 0.127, 0.104, 6.125, 0.107, white)
    k.box(7.062, 6.374, 0.129, 0.439, 0.105, 0.109, white)
    for (let j = 0; j < 4; j++) k.box(6.883, 1.31 + j * 1.438, 0.122, 0.153, 0.123, 0.146, white)
    k.box(5.976, 0.366, 0.122, 2.913, 0.106, 0.112, white)
    k.box(4.587, 0.606, 0.115, 0.331, 0.323, 0.125, lead)
  })
  stack(k, 1.307, -1.914, 7.309, 9.902)
  stack(k, 10.169, -3.805, 9.723, 10.633)
  stack(k, 22.963, -2.917, 7.179, 8.747)
  k.at(0, 0, house.front, 0, () => {
    sash(k, 10.049, 2.229, 1.113, 1.562)
    sash(k, 12.489, 2.229, 1.101, 1.562)
    sash(k, 10.067, 5.409, 1.122, 1.642)
    sash(k, 15.017, 5.358, 1.817, 1.623, false, 4)
    sash(k, 18.167, 2.314, 0.409, 0.719)
    sash(k, 19.484, 1.962, 1.492, 2.083, false, 3)
    sash(k, 21.161, 1.963, 1.076, 2.077)
    sash(k, 19.914, 5.416, 2.153, 1.604, false, 4)
    drain(k, 17.468, 6.231)
    k.rod(17.468, 6.218, 0.116, 17.214, 7.063, 0.244, 0.043, white, 6)
    panel(k, 9.184, 1.901, 0.021, 0.413, 0.256, '#dbd1bc')
    for (const y of [1.891, 1.947]) panel(k, 9.184, y, 0.028, 0.274, 0.021, '#975442')
  })
}

// Double hip on the low section and a steeper skirt around the older,
// higher block. Heights and the flat at the crown follow the 1 m data.
type Corner = [number, number, number]
function edge(x: number, r: number, f: number, b: number, h: number): Corner[] {
  return [
    [x, h, f],
    [r, h, f],
    [r, h, b],
    [x, h, b],
  ]
}
function roofCourse(k: Kit, low: Corner[], high: Corner[], finish: string) {
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    sheet(k, [low[i], low[j], high[j], high[i]], finish)
  }
}

function smallDormer(k: Kit) {
  const x = 8.263,
    z = -2.747
  k.box(x, 8.371, z - 0.284, 0.849, 1.021, 0.769, white)
  k.box(x, 8.946, z - 0.317, 0.925, 0.118, 0.91, lead)
  k.at(0, 0, z + 0.101, 0, () => sash(k, x, 8.423, 0.651, 0.739))
}
function oldRoofs(k: Kit) {
  const low = edge(8.651, 23.281, -0.525, -14.551, 7.145)
  const step = edge(9.383, 22.581, -2.026, -13.319, 9.428)
  const flat = edge(12.628, 19.132, -5.789, -9.527, 11.473)
  roofCourse(k, low, step, tiles)
  roofCourse(k, step, flat, tiles)
  sheet(k, flat, lead)
  for (const [f, b, h] of [
    [-1.469, -7.079, 9.479],
    [-7.079, -12.51, 9.35],
  ]) {
    const ridge = (f + b) / 2
    const l = old.left - 0.163
    const r = old.right + 1.982
    const x = l + 2.488
    sheet(
      k,
      [
        [l, old.top, f],
        [r, old.top, f],
        [r, h, ridge],
        [x, h, ridge],
      ],
      tiles
    )
    sheet(
      k,
      [
        [r, old.top, b],
        [l, old.top, b],
        [x, h, ridge],
        [r, h, ridge],
      ],
      tiles
    )
    sheet(
      k,
      [
        [l, old.top, b],
        [l, old.top, f],
        [x, h, ridge],
      ],
      tiles
    )
    k.box((r + x) / 2, h, ridge, r - x, 0.07, 0.119, 'plainClay:#645042')
  }
  smallDormer(k)
  // Three projecting lights follow the steeper lower roof course.
  for (const [x, w] of [
    [12.937, 1.173],
    [16.547, 1.152],
    [19.815, 2.136],
  ]) {
    k.box(x, 8.471, -1.529, w, 1.383, 1.212, lead)
    k.box(x, 9.173, -1.487, w + 0.163, 0.085, 1.426, white)
    k.at(0, 0, -0.901, 0, () => glazing(k, x, 8.456, w, 1.319, w > 2 ? 4 : 2))
  }
  k.at(22.881, 0, -6.214, Math.PI / 2, () => {
    k.box(0, 8.364, -0.419, 1.451, 1.313, 0.936, lead)
    k.box(0, 9.033, -0.426, 1.555, 0.089, 1.178, white)
    glazing(k, 0, 8.343, 1.412, 1.267, 2)
  })
}

// White frames with narrow panes and a high transom across the porch,
// bays and upper lights. The outer skin stands clear of the sash glass.
function glazing(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  k.box(x, y, 0.034, w, h, 0.076, white)
  const step = (w - 0.061) / n
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5 - n / 2) * step
    windowGlass(k, u, y, 0.076, step - 0.043, h - 0.135, i + 3)
  }
  panel(k, x, y + 0.151 * h, 0.089, w - 0.035, 0.063, '#dadacd')
}

function entrance(k: Kit) {
  const bay = door
  k.at(bay.centre, 0, bay.front, 0, () => {
    k.box(0, 1.529, -bay.depth / 2, bay.width, bay.top, bay.depth, white)
    for (const sign of [-1, 1]) {
      const u = (sign * bay.width) / 2
      k.at(u, 0, -bay.depth / 2, (sign * Math.PI) / 2, () => glazing(k, 0, 1.963, 0.925, 1.64, 3))
    }
    glazing(k, -0.855, 1.95, 0.911, 1.726, 3)
    glazing(k, 0.894, 1.995, 0.827, 1.656, 2)
    k.box(0.024, 1.685, 0.068, 0.884, 2.471, 0.121, 'wood:#69412b')
    panel(k, 0.023, 1.646, 0.134, 0.771, 1.912, 'glass:#324047')
    panel(k, 0.023, 2.766, 0.135, 0.754, 0.19, 'glass:#3c4a49')
    k.box(0.393, 1.535, 0.195, 0.029, 0.317, 0.085, dark)
    k.box(0.39, 1.594, 0.243, 0.174, 0.025, 0.023, lead)
    k.box(0, 3.006, -bay.depth / 2, bay.width + 0.278, 0.121, bay.depth + 0.316, white)
    roofCourse(
      k,
      edge(-1.513, 1.513, 0.192, -bay.depth, 3.073),
      edge(-0.619, 0.619, -0.751, -bay.depth, 3.836),
      coat('mossyClay:#686044').tint
    )
    k.box(0, 3.82, -0.898, 1.296, 0.059, 0.309, lead)
    for (let i = 0; i < 3; i++) k.box(0, 0.277 - 0.132 * i, 0.139 + 0.278 * i, 2.516, 0.243, 0.278, stone)
    for (const s of [-1, 1]) {
      const x = s * 1.065
      k.rod(x, 0.097, 0.731, x, 0.953, 0.731, 0.025, white, 6)
      k.rod(x, 0.953, 0.731, x, 1.321, 0.036, 0.025, white, 6)
    }
  })
  k.at(0, 0, house.front, 0, () => {
    const navy = '#24384c',
      ink = '#e3e5e5'
    k.box(18.168, 1.391, 0.037, 0.412, 0.867, 0.076, navy)
    const small = { font: 'Arial,sans-serif', border: false, height: 0.759 }
    const words = ['MEDICAL', 'RESEARCH', 'COUNCIL', 'COGNITION AND', 'BRAIN SCIENCES', 'UNIT']
    for (let i = 0; i < words.length; i++)
      k.sign(18.168, 1.632 - 0.086 * i, 0.079, 0.372, 0.071, words[i], navy, ink, 0, small)
  })
  k.at(side.centre, 0, side.middle, 0, () => {
    k.box(0, (side.top - 0.341) / 2, 0, side.width, side.top + 0.341, side.depth, red)
    const d = side.depth / 2
    roofCourse(
      k,
      edge(-0.463, 0.498, d + 0.136, -d - 0.112, side.top),
      edge(-0.413, -0.309, d - 0.624, -d + 0.636, side.top + 0.742),
      tiles
    )
    k.box(0, side.top, -0.005, 0.966, 0.114, side.depth + 0.273, lead)
    k.box(0.308, 2.013, d + 0.042, 0.061, 4.126, 0.065, white)
  })
}

function gardenWindows(k: Kit) {
  for (const bay of [rearBay, gardenBay]) {
    k.at(bay.centre, 0, bay.back, Math.PI, () => {
      const width = bay.width
      const half = width / 2
      k.box(0, (bay.top - 0.246) / 2, -bay.depth / 2, width, bay.top + 0.246, bay.depth, red)
      k.box(0, bay.top - 1.065, -bay.depth / 2, width + 0.092, 2.164, bay.depth + 0.152, white)
      k.at(0, 0, 0.079, 0, () => glazing(k, 0, bay.top - 1.073, width, 2.174, 6))
      for (const s of [-1, 1])
        k.at(s * (half + 0.046), 0, -bay.depth / 2, (s * Math.PI) / 2, () =>
          glazing(k, 0, bay.top - 1.069, bay.depth, 2.146, bay === rearBay ? 2 : 5)
        )
      roofCourse(
        k,
        edge(-half - 0.159, half + 0.159, 0.185, -bay.depth - 0.043, bay.top),
        edge(-half + 0.682, half - 0.682, -0.588, -bay.depth + 0.044, bay.top + 0.638),
        tiles
      )
      k.box(0, bay.top + 0.616, -(bay.depth + 0.535) / 2, width - 1.342, 0.099, bay.depth - 0.519, lead)
      k.box(-half - 0.111, bay.top / 2, 0.122, 0.091, bay.top, 0.095, lead)
    })
  }
  k.at(0, 0, house.back, Math.PI, () => {
    for (const x of [-20.569, -16.708, -12.934]) {
      sash(k, x, 5.597, 1.466, 1.963)
      k.box(x, 6.625, 0.113, 1.774, 0.154, 0.225, white)
    }
    for (const x of [-14.438, -10.784]) sash(k, x, 2.279, 1.427, 1.911)
    drain(k, -15.187, 6.494)
  })
  k.at(old.left, 0, old.middle, -Math.PI / 2, () => {
    for (const x of [-3.677, -1.442, 1.877, 3.816]) for (const y of [2.254, 5.44]) sash(k, x, y, 1.141, 1.572)
  })
}

export function mrcHouse(k: Kit) {
  for (const wing of [old, house]) {
    k.box(wing.centre, (wing.top - 0.506) / 2, wing.middle, wing.width, wing.top + 0.506, wing.depth, red)
  }
  oldRoofs(k)
  gateFront(k)
  entrance(k)
  gardenWindows(k)
  laterWings(k)
}
