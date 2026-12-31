import type { Kit } from '../kit'
import { climber } from '../climber'
import { panel } from '../wallPanel'
import { glazed, pantileUV, pitched, sheet, type P3 } from './placeParts'
import { barn, stable, dove, link, north, south, type Range } from './places/plans/ansteyFarm'

// Historic farm buildings now converted to private homes. The 2019
// photographs and the council's October 2025 appraisal show the stable
// in pale paint between the garage and the older black boarded ranges.
const white = '#d4d2c7'
const grey = '#a8aaa0'
const black = 'metal:#343637'
const boards = 'weatheredOak:#393a38'
const plinth = 'mixedStock:#e6d7c5:#8b7c69:0.64'
const lime = 'paintedStock:#eee6cb'
const slate = 'slate:#dedddd'

function shutter(k: Kit, x: number, y: number, w: number, h: number, sign: number, brace: boolean) {
  k.box(x, y + h / 2, 0.067, w - 0.02, h, 0.103, white)
  const count = Math.round(w / 0.118)
  for (let i = 1; i < count; i++) panel(k, x + w * (i / count - 0.5), y + h / 2, 0.121, 0.011, h, '#999992')
  for (const t of [0.09, 0.5, 0.91]) {
    const at = x + (brace ? 0 : sign * 0.229 * w)
    k.box(at, y + h * t, 0.132, w * (brace ? 0.945 : 0.521), 0.066, 0.033, brace ? grey : black)
  }
  if (brace)
    for (const t of [0.095, 0.505])
      k.rod(x - w * 0.424, y + h * t, 0.151, x + w * 0.424, y + h * (t + 0.38), 0.151, 0.033, grey, 4)
}

// The climbing plants are threadbare in 2019 and in leaf by the
// October 2025 appraisal. Keep the shutter and door lights clear.
function climbers(k: Kit) {
  for (const [i, x] of [-4.401, -2.113, 1.428, 4.024].entries()) {
    const y = 3.014 + 0.183 * i
    climber(
      k,
      [
        [x, 0],
        [x + 0.141, 1.127],
        [x - 0.111, 2.056],
        [x + 0.143, y],
        [x - 0.623, y + 0.218],
      ],
      i === 3
    )
  }
}

export function courtyard(k: Kit) {
  for (const [i, [a, b, c, d]] of stable.entries()) {
    const w = (b - a) / 2,
      h = (d - c) / 2
    const eaves = i ? 2.51 : 4.28
    k.at(a + w, 0, c + h, 0, () => {
      k.box(0, (eaves - 0.33) / 2, 0, w * 2, eaves + 0.33, h * 2, i ? plinth : lime)
      pitched(k, {
        w,
        d: h,
        eaves,
        ridge: i ? 4.26 : 5.87,
        finish: slate,
        wall: lime,
        over: 0.13,
        verge: 0.076,
        trim: '#544f44',
      })
      k.at(0, 0, h, 0, () => {
        if (i) {
          for (let j = 0; j < 4; j++) shutter(k, (j - 1.5) * 1.32, 0.032, 1.32, 2.226, j % 2 ? 1 : -1, false)
          return
        }
        k.box(0, 0.27, 0.02, w * 2, 0.693, 0.05, '#aca991')
        for (const x of [-3.18, 0, 3.18]) {
          const low = x ? 0.117 : 0.93
          glazed(k, x - 0.34, low, 0.722, 2.13 - low, { lights: 2, frame: grey, sill: grey, transom: 0.677 })
          shutter(k, x + 0.354, low, 0.648, 2.13 - low, 1, true)
          k.box(x, 2.206, 0.08, 1.576, 0.134, 0.129, '#b4b19c')
        }
        glazed(k, -0.31, 2.544, 0.71, 1.554, { lights: 2, frame: grey, transom: 0.5, sill: grey })
        for (const y of [2.893, 3.693]) panel(k, -0.31, y, 0.054, 0.68, 0.024, grey)
        shutter(k, 0.441, 2.549, 0.71, 1.541, 1, true)
        for (const x of [-3.123, 3.126])
          glazed(k, x, 3.393, 0.753, 0.709, { lights: 2, frame: grey, sill: grey })
        climbers(k)
        k.cyl(w - 0.138, 2.08, 0.107, 0.044, 0.045, 4.19, black, 6)
      })
      if (i) return
      k.at(w, 0, 0, Math.PI / 2, () => {
        k.box(0, 4.786, 0.033, 0.457, 0.296, 0.079, 'honedStone:#b8a377')
        k.sign(0, 4.734, 0.076, 0.362, 0.112, '1840', 'transparent', '#584d3f', 0, { border: false })
      })
      k.at(0, 0, -h, Math.PI, () => {
        for (const x of [-3.06, 0.04, 3.13])
          for (const y of [0.865, 2.898])
            glazed(k, x, y, 0.992, 1.145, { lights: 2, frame: grey, transom: 0.48 })
      })
    })
  }
}

const tar = '#222424'
const joinery = { frame: tar, glass: 'glass:#313839', sill: tar }

// Long black laps and uneven roof pitches are characteristic here.
// All coordinates are relative to the middle of the measured walls.
// The lower west aisle shifts the ridge of the four-bay barn off centre.
function boarded(k: Kit, w: number, d: number, front: number, ridge: number, back = front, crest = 0) {
  k.box(0, 0.083, 0, 2 * w, 0.833, 2 * d, plinth)
  for (const s of [-1, 1]) {
    const eave = s > 0 ? front : back
    k.at(0, 0, s * d, s > 0 ? 0 : Math.PI, () => {
      panel(k, 0, (eave + 0.499) / 2, 0, 2 * w, eave - 0.499, boards)
      for (let y = 0.684; y < eave; y += 0.184) panel(k, 0, y, 0.005, 2 * w, 0.023, tar)
    })
    k.at(s * w, 0, 0, (s * Math.PI) / 2, () => {
      const l = s > 0 ? front : back,
        r = s > 0 ? back : front,
        tip = -s * crest
      sheet(
        k,
        [
          [-d, 0.497, 0],
          [d, 0.497, 0],
          [d, r, 0],
          [tip, ridge, 0],
          [-d, l, 0],
        ],
        boards
      )
      for (let y = 0.684; y < ridge - 0.06; y += 0.184) {
        const x0 = -d + (d + tip) * Math.max(0, (y - l) / (ridge - l))
        const x1 = d - (d - tip) * Math.max(0, (y - r) / (ridge - r))
        panel(k, (x0 + x1) / 2, y, 0.005, x1 - x0, 0.023, tar)
      }
    })
    const rise = ridge - eave,
      run = d - s * crest
    const x = s * (w + 0.084),
      z = s * (d + 0.111),
      drop = eave - (0.111 * rise) / run
    const n = Math.round((2 * w) / 0.253),
      height = Math.hypot(run + 0.111, ridge - drop)
    const finish = 'pantile:#ffac7a'
    // The rolls coincide with the raised part of each pantile in the scan.
    const position = (u: number, lift: number, top: boolean): P3 => [
      x * ((2 * u) / n - 1),
      (top ? ridge : drop) + lift,
      top ? crest : z,
    ]
    const roll = [
      [0, 0],
      [0.465, 0],
      [0.745, 0.043],
      [1, 0],
    ]
    for (let i = 0; i < n; i++) {
      for (let j = 1; j < roll.length; j++) {
        const u = i + roll[j - 1][0],
          v = i + roll[j][0]
        const a = position(u, roll[j - 1][1], false),
          b = position(v, roll[j][1], false)
        const c = position(v, roll[j][1], true),
          e = position(u, roll[j - 1][1], true)
        k.tri(a, b, c, finish, [pantileUV(u, 0), pantileUV(v, 0), pantileUV(v, height)])
        k.tri(a, c, e, finish, [pantileUV(u, 0), pantileUV(v, height), pantileUV(u, height)])
      }
    }
    for (const u of [-x, x]) k.rod(u, drop, z, u, ridge, crest, 0.069, '#9b7154', 5)
    sheet(
      k,
      [
        [-x, drop, z],
        [-x, drop, s * d],
        [x, drop, s * d],
        [x, drop, z],
      ],
      black
    )
    k.box(0, drop - 0.058, z, 2 * w + 0.183, 0.123, 0.114, black)
  }
  k.rod(-w - 0.096, ridge, crest, w + 0.096, ridge, crest, 0.091, '#c2855c', 6)
}

function rooflight(k: Kit, x: number, y: number, z: number, pitch: number, count = 1) {
  for (let i = 0; i < count; i++) {
    const pos = x + (i - (count - 1) / 2) * 0.65
    k.box(pos, y + 0.029, z, 0.66, 0.092, 0.994, black, pitch)
    k.box(pos, y + 0.082, z + 0.048, 0.552, 0.06, 0.814, 'glass:#606c72', pitch)
  }
}

export function longBarn(k: Kit) {
  const [a, b, c, d] = barn[0]
  k.at((a + b) / 2, 0, (c + d) / 2, 0, () => {
    const w = (b - a) / 2,
      h = (d - c) / 2
    boarded(k, w, h, 3.417, 7.982)
    rooflight(k, -3.019, 6.141, 0.403 * h, Math.atan2(4.565, h), 4)
    k.at(0, 0, h, 0, () => {
      const post = 'weatheredOak:#837865'
      k.box(0, 2.836, 0.091, 11.456, 0.135, 0.17, post)
      for (let i = -3; i <= 3; i++) {
        const x = i * 1.88
        k.box(x, 1.392, 0.09, 0.102, 2.77, 0.142, post)
        for (const s of [-1, 1])
          if (Math.abs(i + s) <= 3) k.rod(x, 2.304, 0.091, x + s * 0.399, 2.802, 0.091, 0.058, post, 4)
      }
      for (const x of [-4.7, -0.94, 2.82]) glazed(k, x, 0.061, 1.237, 2.118, { ...joinery, transom: 0.721 })
    })
  })
  const [l, r, z0, z1] = barn[1]
  const centre = (z0 + z1) / 2
  k.at((l + r) / 2, 0, centre, 0, () => {
    const w = (r - l) / 2,
      h = (z1 - z0) / 2,
      crest = -3.5 - centre
    boarded(k, w, h, 6.067, 10.537, 3.953, crest)
    rooflight(k, 1.273, 8.861, crest + (h - crest) * 0.375, Math.atan2(4.47, h - crest))
    k.cyl(4.811, 10.107, 1.496, 0.119, 0.119, 2.201, black, 7)
    k.cyl(4.811, 11.207, 1.496, 0.179, 0.179, 0.065, black, 7)
    k.at(0, 0, h, 0, () => {
      glazed(k, 2.476, 0.069, 4.29, 4.547, { ...joinery, lights: 4, transom: 0.536 })
      for (const x of [-7.261, -2.42, 7.261]) {
        glazed(k, x, 3.329, 1.058, 1.215, joinery)
        glazed(k, x, 0.927, 1.134, 1.381, joinery)
      }
      for (const x of [-8.843, 5.902]) k.cyl(x, 2.905, 0.129, 0.052, 0.052, 5.926, black, 6)
    })
    k.at(0, 0, -h, Math.PI, () => {
      for (const x of [-0.91, 3.549, 7.311]) glazed(k, x, 0.874, 1.423, 1.417, joinery)
    })
    // A ventilated triangular screen faces the dwellings to the south.
    k.at(-w, 0, crest, -Math.PI / 2, () => {
      for (let i = 0; i < 24; i++) {
        const t = 1 - i / 24
        panel(k, 0, 6.227 + i * 0.171, 0.022, t * 6.868, 0.075, '#947f64')
      }
      for (const x of [-2.38, -1.19, 0, 1.19, 2.38]) {
        const height = 4.19 * (1 - Math.abs(x) / 3.434)
        k.box(x, 6.197 + height / 2, 0.039, 0.06, height, 0.067, '#baa48c')
      }
    })
  })
  const [x0, x1, v0, v1] = barn[2]
  k.at((x0 + x1) / 2, 0, v0, Math.PI, () => {
    const w = (x1 - x0) / 2
    k.box(0, 2.564, (v0 - v1) / 2, 2 * w, 5.774, v1 - v0, boards)
    k.at(0, 0, -2.985, Math.PI / 2, () =>
      pitched(k, {
        w: 2.985,
        d: w,
        eaves: 5.451,
        ridge: 8.882,
        finish: 'pantile:#eb9969',
        wall: boards,
        trim: tar,
        over: 0.09,
        verge: 0.068,
      })
    )
    glazed(k, 0, 0.166, 3.023, 4.197, { ...joinery, lights: 3, transom: 0.527 })
  })
}

// The field side stays dark and low. The inner court has tall lights
// between posts on the north, upright pale boarding on the south.
function fieldBarn(k: Kit, [a, b, c, d]: Range, pale: boolean) {
  const width = (d - c) / 2,
    depth = (b - a) / 2
  const crest = pale ? 0.065 : -0.584
  const low = pale ? 2.827 : 3.018,
    high = pale ? 6.463 : 6.632
  const rear = pale ? 4.238 : 4.073
  k.at((a + b) / 2, 0, (c + d) / 2, Math.PI / 2, () => {
    boarded(k, width, depth, low, high, rear, crest)
    const pitch = Math.atan2(high - low, depth - crest)
    for (const x of pale ? [-2.531, 0, 2.531] : [4.917])
      rooflight(k, x, low + 0.605 * (high - low), depth - 0.605 * (depth - crest), pitch)
    k.at(0, 0, depth, 0, () => {
      for (const x of pale ? [-0.648, 0.531] : [-0.183, 0.448]) {
        const at = x * width
        k.cyl(at, (low - 0.185) / 2, 0.089, 0.041, 0.041, low - 0.063, black, 6)
        k.rod(at, low - 0.288, 0.088, at, low - 0.139, 0.176, 0.044, black, 6)
      }
      if (pale) glazed(k, -3.362, 0.967, 1.384, 1.187, joinery)
      else {
        glazed(k, -0.123, 1.745, 1.955, 0.515, { ...joinery, lights: 3 })
        glazed(k, 2.576, 0.822, 1.219, 1.019, joinery)
      }
    })
    k.at(0, 0, -depth, Math.PI, () => {
      const bays = pale ? 5 : 6,
        gap = (2 * width) / bays
      if (pale) {
        panel(k, 0, rear / 2 + 0.094, 0.009, 2 * width, rear - 0.188, 'weatheredOak:#aa805c')
        for (let x = 0.123 - width; x < width; x += 0.123)
          panel(k, x, rear / 2 + 0.094, 0.015, 0.014, rear - 0.188, '#73563e')
      }
      for (let i = 0; i < bays; i++) {
        const x = gap * (i - (bays - 1) / 2)
        k.at(x, 0, 0.026, 0, () =>
          glazed(k, 0, 0.083, pale && i ? 0.893 : 1.742, rear - 0.447, { ...joinery, transom: 0.564 })
        )
        if (!i) continue
        k.box(x - gap / 2, rear / 2, 0.077, 0.132, rear, 0.153, boards)
        for (const s of [-1, 1])
          k.rod(x - gap / 2, rear - 0.91, 0.082, x - gap / 2 + s * 0.628, rear - 0.173, 0.081, 0.069, boards, 4)
      }
    })
  })
}
export function northBarn(k: Kit) {
  fieldBarn(k, north, false)
  const [a, b, c, d] = link
  k.at((a + b) / 2, 0, (c + d) / 2, 0, () => {
    k.box(0, 1.32, 0, b - a, 3.05, d - c, 'glass:#363f40')
    k.box(0, 2.873, 0, b - a + 0.119, 0.149, d - c, black)
    for (const z of [c - d, 0, d - c]) k.box(0, 1.368, z / 2, b - a + 0.058, 2.889, 0.06, tar)
  })
}
export const southBarn = (k: Kit) => fieldBarn(k, south, true)

// A dark hipped skirt terminates in two little louvred gables. It is
// independent of the long ridges running down either side of it.
export function dovecote(k: Kit) {
  const [a, b, c, d] = dove
  const x = (b - a) / 2 + 0.156,
    z = (d - c) / 2 + 0.169,
    u = 1.061,
    v = 1.021
  const low = 5.11,
    shoulder = 7.121,
    top = 8.243
  const tile = 'agedClay:#665942'
  k.at((a + b) / 2, 0, (c + d) / 2, 0, () => {
    k.box(0, 0.039, 0, b - a, 0.783, d - c, plinth)
    k.box(0, (low + 0.43) / 2, 0, b - a, low - 0.43, d - c, 'render:#dedac8')
    k.box(0, low - 0.065, 0, 2 * x, 0.132, 2 * z, tar)
    for (const s of [-1, 1]) {
      sheet(
        k,
        [
          [-s * x, low, s * z],
          [s * x, low, s * z],
          [s * u, shoulder, s * v],
          [-s * u, shoulder, s * v],
        ],
        tile
      )
      sheet(
        k,
        [
          [s * x, low, s * z],
          [s * x, low, -s * z],
          [s * u, shoulder, -s * v],
          [s * u, shoulder, s * v],
        ],
        tile
      )
      sheet(
        k,
        [
          [-s * u, shoulder, s * v],
          [s * u, shoulder, s * v],
          [s * u, top, 0],
          [-s * u, top, 0],
        ],
        tile
      )
      for (const t of [-1, 1]) {
        k.rod(s * x, low, t * z, s * u, shoulder, t * v, 0.071, '#7a695b', 6)
        k.rod(s * u, shoulder, t * v, s * u, top, 0, 0.063, '#ad9271', 5)
      }
      k.at(s * u, 0, 0, (s * Math.PI) / 2, () => {
        sheet(
          k,
          [
            [-v, shoulder, 0],
            [v, shoulder, 0],
            [0, top, 0],
          ],
          boards
        )
        sheet(
          k,
          [
            [-0.641, shoulder + 0.058, 0.024],
            [0.641, shoulder + 0.058, 0.024],
            [0, top - 0.251, 0.024],
          ],
          '#171619'
        )
        for (let i = 0; i < 9; i++)
          k.box(0, shoulder + 0.094 + 0.078 * i, 0.058, 1.19 - i * 0.127, 0.031, 0.084, '#827261', 0.343)
      })
    }
    k.rod(-u, top, 0, u, top, 0, 0.067, '#86735b', 6)
    k.at((b - a) / 2, 0, 0, Math.PI / 2, () => {
      for (const px of [-1.041, 0.731])
        for (const y of [1.949, 2.918]) {
          panel(k, px, y, 0.008, 0.238, 0.231, '#b6a98e')
          panel(k, px - 0.027, y + 0.024, 0.011, 0.176, 0.172, '#544e41')
        }
      k.cyl(-2.443, 2.436, 0.087, 0.051, 0.051, 5.121, 'metal:#827f76', 7)
    })
    k.at((a - b) / 2, 0, 0, -Math.PI / 2, () =>
      glazed(k, 0.65, 0.094, 0.988, 3.813, { ...joinery, transom: 0.573 })
    )
  })
}
