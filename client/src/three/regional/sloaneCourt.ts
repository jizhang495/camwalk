import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, pitched } from './placeParts'
import { court } from './places/plans/sloaneCourt'

const red = 'brick:#de9671:#bc977f:0.83'
const white = '#eeede9'
const pipe = 'enamel:#292427'

// The small ventilating light changes sides halfway along the frontage.
function livingRoom(k: Kit, i: number, up: boolean) {
  const x = [3.784, 7.551, 10.59, 13.597, 17.427][i],
    outer = i === 0 || i === 4
  const w = outer ? 2.496 : 1.891,
    h = outer ? 1.398 : 1.317,
    y = up ? 4.584 : 1.816
  const narrow = w * 0.326,
    sign = i < 3 ? -1 : 1,
    mullion = x + sign * (w / 2 - narrow)
  const glass = up ? 'glass:#65757f' : 'glass:#7b8886'
  panel(k, x, y, 0.006, w + 0.045, h + 0.055, '#4f3e36')
  windowGlass(k, x, y, 0.018, w, h, i + 81, !up, glass)
  if (!up || i >= 3) {
    const tint = i === 3 && !up ? '#bfa6ab' : i === 1 ? '#c6ccc9' : '#c5c9cc'
    const gap = i === 1 ? 0.03 : i === 4 ? 0.07 : 0.11
    for (const s of [-1, 1]) {
      const edge = x + s * (w / 2 - 0.057)
      const width = (w / 2 - gap) * (i === 0 && s === sign ? 0.22 : 1)
      panel(k, edge - (s * width) / 2, y, 0.031, width, h - 0.072, tint)
      for (let j = 0; j < 5; j++)
        panel(
          k,
          edge - (s * (j + 0.5) * width) / 5,
          y,
          0.035,
          width * 0.049,
          h - 0.07,
          i === 3 && !up ? '#98818b' : '#aab1b1'
        )
    }
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.042), y, 0.055, 0.079, h, 0.071, white)
    k.box(x, y + s * (h / 2 - 0.039), 0.057, w, 0.077, 0.071, white)
  }
  k.box(mullion, y, 0.061, 0.091, h, 0.079, white)
  k.box(mullion + (sign * narrow) / 2, y + h / 2 - 0.374, 0.064, narrow, 0.077, 0.084, white)
  k.box(x, y - h / 2 - 0.013, 0.077, w + 0.117, 0.055, 0.203, white)
}

// Diamond glazing bars on the entrance screen. Clip each line to its own
// light so neither hinge stile carries on through the glass.
function leaded(k: Kit, x: number, y: number, w: number, h: number) {
  panel(k, x, y, 0.033, w, h, 'glass:#413831')
  const count = Math.ceil((w / 2 + 0.31 * h) / 0.206)
  for (const s of [-1, 1]) {
    for (let i = -count; i <= count; i++) {
      const a = Math.max(-w / 2, i * 0.206 - h * 0.31),
        b = Math.min(w / 2, i * 0.206 + h * 0.31)
      if (b - a < 0.01) continue
      const height = (u: number) => y + (s * (u - i * 0.206)) / 0.62
      k.box(
        x + (a + b) / 2,
        (height(a) + height(b)) / 2,
        0.049,
        (b - a) * 1.898,
        0.009,
        0.014,
        '#897d72',
        0,
        0,
        s * 1.016
      )
    }
  }
}

function screen(k: Kit) {
  const x = 10.59
  k.box(x, 1.436, 0.003, 2.123, 2.379, 0.049, '#ede8de')
  for (const [u, w] of [
    [-0.737, 0.419],
    [0, 0.706],
    [0.737, 0.419],
  ]) {
    leaded(k, x + u, 1.787, w, 1.062)
    leaded(k, x + u, 0.817, w, 0.543)
  }
  for (const s of [-1, 1]) k.box(x + s * 0.438, 1.361, 0.087, 0.079, 2.096, 0.051, white)
  k.box(x + 0.737, 1.17, 0.084, 0.301, 0.056, 0.055, 'metal:#88785e')
  k.box(x + 0.407, 1.223, 0.111, 0.047, 0.188, 0.068, pipe)
  k.box(x, 2.559, 0.192, 2.856, 0.11, 0.588, 'stone:#d2c4ac')
  k.box(x, 2.431, 0.112, 0.198, 0.127, 0.208, pipe)
  k.box(x, 2.423, 0.204, 0.139, 0.081, 0.043, '#f5edcf')
  k.box(x - 1.229, 2.212, 0.06, 0.308, 0.224, 0.043, pipe)
  for (const [j, label] of ['SLOANE', 'COURT'].entries())
    k.sign(x - 1.229, 2.259 - j * 0.086, 0.088, 0.263, 0.083, label, 'transparent', '#eee4d3', 0, {
      border: false,
      weight: 400,
    })
  // One open meter cabinet, next to three pale metal covers.
  for (let i = 0; i < 4; i++) {
    const u = 7.444 + 0.485 * i
    k.box(u, 0.639, 0.135, 0.428, 0.505, 0.252, 'metal:#d8d2c8')
    k.box(u, 0.639, 0.265, 0.337, 0.41, 0.016, i === 3 ? '#4f4337' : white)
    if (i === 3) k.box(u, 0.65, 0.292, 0.231, 0.179, 0.053, '#ab9f88')
    k.box(u - 0.139, 0.196, 0.097, 0.041, 0.399, 0.042, 'metal:#897666')
  }
}

function mast(k: Kit, x: number, z: number, y: number) {
  const metal = 'metal:#5a5851'
  k.rod(x, y - 1.064, z, x, y, z, 0.015, metal, 5)
  k.rod(x - 0.333, y, z, x + 0.141, y, z, 0.012, metal, 4)
  for (let i = 0; i < 5; i++)
    k.rod(
      x - 0.282 + i * 0.101,
      y - 0.097,
      z - 0.103,
      x - 0.282 + i * 0.101,
      y + 0.097,
      z + 0.103,
      0.009,
      metal,
      4
    )
}

export function sloane(k: Kit) {
  const [l, r, b, f] = court,
    mid = (l + r) / 2,
    d = (f - b) / 2
  masonry(k, court, 5.473, red)
  k.at(mid, 0, f - d, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d,
      eaves: 5.473,
      ridge: 8.067,
      wall: red,
      finish: 'pantile:#aaa795',
      trim: pipe,
      over: 0.207,
      verge: 0.138,
    })
  )
  for (const x of [4.189, 16.882]) {
    k.box(x, 8.031, -3.757, 0.811, 1.475, 1.211, red)
    k.box(x, 8.702, -3.757, 0.853, 0.119, 1.264, 'stock:#a89a81')
    for (const s of [-1, 1]) k.cyl(x + s * 0.176, 8.813, -3.774, 0.115, 0.133, 0.157, '#a35538', 8)
  }
  mast(k, 1.577, -3.703, 9.013)
  mast(k, 17.41, -3.723, 9.617)
  k.at(0, 0, f, 0, () => {
    for (let i = 0; i < 5; i++) {
      livingRoom(k, i, true)
      if (i !== 2) livingRoom(k, i, false)
    }
    k.at(0, 0, 0.019, 0, () => screen(k))
    for (const x of [l + 0.255, r - 0.268]) {
      k.rod(x, -0.136, 0.099, x, 5.073, 0.099, 0.058, pipe, 7)
      k.rod(x, 5.061, 0.099, x, 5.307, 0.275, 0.056, pipe, 7)
    }
    // Exposed services and the small black ventilators break the brickwork at ground level.
    for (const x of [2.119, 4.598, 5.904, 8.264, 12.967, 17.063, 18.728]) {
      const height = x < 6 ? 0.458 : 0.194
      panel(k, x, height, 0.012, 0.203, 0.118, '#643926')
      for (const y of [-0.031, 0, 0.031]) panel(k, x, height + y, 0.014, 0.167, 0.014, '#302621')
    }
    for (const x of [4.271, 6.304]) {
      k.rod(x, 0.021, 0.069, x, 0.509, 0.069, 0.025, 'metal:#847568', 4)
      k.box(x, 0.539, 0.062, 0.114, 0.157, 0.115, 'metal:#7d7065')
    }
    const cable = '#47332a'
    k.box(mid, 2.966, 0.027, r - l, 0.034, 0.046, cable)
    k.box(10.723, 2.677, 0.032, 3.193, 0.028, 0.039, cable)
    for (const x of [9.131, 12.309]) k.box(x, 1.492, 0.032, 0.023, 2.366, 0.043, cable)
  })
  k.at(0, 0, b, Math.PI, () => {
    for (const x of [3.176, 6.172, 9.718, 14.284, 17.839])
      for (const y of [1.041, 3.942]) glazed(k, -x, y, 1.633, 1.241)
  })
}
