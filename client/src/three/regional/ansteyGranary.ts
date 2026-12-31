import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet, type P3 } from './placeParts'
import { granary } from './places/plans/ansteyEast'
import { gardenWindows, glass, glazedLink, gault, oak, rail, range, red, tiles, zinc } from './ansteyRectory'

const windows = [
  [1.443, 0.983, 1.734],
  [6.012, 0.983, 1.734],
  [11.91, 1.179, 1.183],
]

// Sapwood and darker battens have weathered unevenly in the architect's
// photograph. Stop both at the head and sill of each recessed opening.
function boarded(k: Kit, width: number) {
  const count = Math.round(width / 0.157)
  const upper = 2.368
  k.box(width / 2, 0.021, 0, width, 0.279, 0.036, 'brick:#9e856d')
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * width) / count
    const window = windows.find(([centre, w]) => Math.abs(x - centre) < w / 2)
    const tint = ['#b09579', '#b39b80', '#baa790', '#a2937b', '#a88665', '#c2a589', '#b29c89'][(i * 5) % 7]
    const strip = (b: number, t: number) => {
      const y = (b + t) / 2
      panel(k, x, y, 0.007, width / count - 0.009, t - b, tint)
      k.box(x - 0.058, y, 0.018, 0.043, t - b, 0.045, 'weatheredOak:' + tint)
    }
    strip(0.156, window ? window[2] : 2.649)
    if (window) strip(upper, 2.649)
  }
  for (const [x, w, sill] of windows) {
    const frame = 'metal:#7c827b'
    panel(k, x, (upper + sill) / 2, 0.017, w, upper - sill, glass)
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 - 0.034), (sill + upper) / 2, 0.052, 0.068, upper - sill, 0.091, frame)
    k.box(x, upper - 0.035, 0.041, w, 0.07, 0.092, frame)
    k.box(x, sill + 0.023, 0.071, w + 0.045, 0.046, 0.173, 'metal:#c2c3b9')
  }
  for (const x of [4.549, 13.523]) {
    k.cyl(x, 1.321, 0.132, 0.049, 0.049, 2.724, 'metal:#a5a590', 8)
    for (const y of [0.663, 2.078]) k.box(x, y, 0.089, 0.113, 0.033, 0.158, rail)
  }
  k.box(width / 2, 2.627, 0.03, width + 0.15, 0.141, 0.187, rail)
  k.rod(-0.074, 2.721, 0.135, width + 0.074, 2.721, 0.135, 0.068, 'metal:#898680', 7)
}

// Zinc sheets curl up from the low eaves. The southernmost bays rise
// further to make a short step in the profile near the end wall.
function sweep(k: Kit, l: number, r: number, high: boolean) {
  const top = high ? 4.635 : 4.235
  const profile = [
    [0.137, 2.763],
    [-1.728, 2.847],
    [-2.612, 3.018],
    [-3.273, 3.31],
    [-3.75, 3.821],
    [-3.976, top],
    [-4.584, top],
    [-6.55, 2.633],
  ]
  const panels = Math.round((r - l) / 0.528)
  for (let i = 1; i < profile.length; i++) {
    const [z, y] = profile[i - 1],
      [f, t] = profile[i]
    const strip = (a: number, b: number, lift: number, finish: string) =>
      sheet(
        k,
        [
          [a, y + lift, z],
          [b, y + lift, z],
          [b, t + lift, f],
          [a, t + lift, f],
        ],
        finish
      )
    strip(l, r, 0, zinc)
    for (let j = 1; j <= panels; j++) {
      const x = l + (j * (r - l)) / panels
      strip(x - 0.028, x, 0.021, '#636667')
    }
    for (const x of [l, r]) {
      const end: P3[] = [
        [x, 2.567, z],
        [x, 2.567, f],
        [x, t, f],
        [x, y, z],
      ]
      sheet(k, x === r ? end : end.reverse(), rail)
    }
  }
  k.box((l + r) / 2, top, -4.146, r - l + 0.039, 0.064, 0.481, rail)
}

export function granaryHouse(k: Kit) {
  const [l, r, b, f] = granary.annexe
  k.box((l + r) / 2, 1.123, (b + f) / 2, r - l, 2.934, f - b, oak)
  boarded(k, r - l)
  sweep(k, l - 0.071, 2.707, true)
  sweep(k, 2.707, r + 0.079, false)
  k.at(0, 0, b, Math.PI, () => gardenWindows(k, [-13.66, -9.778, -6.113, -2.289], 3.355))
  glazedLink(k, granary.link)
  range(k, granary.central, 2.66, 4.22, red, tiles)
  range(k, granary.upper, 2.911, 5.68, gault, tiles)
  range(k, granary.low, 2.545, 4.21, red, tiles)
  k.at(granary.central[1], 0, 0, Math.PI / 2, () =>
    gardenWindows(k, [1.433, 6.269, 11.415, 15.723, 20.063], 1.427, 1.051)
  )
  k.at(granary.central[0], 0, 0, -Math.PI / 2, () =>
    gardenWindows(k, [-20.293, -15.898, -11.963, -8.011], 2.749)
  )
  k.at(0, 0, granary.upper[3], 0, () => gardenWindows(k, [23.947, 28.218, 31.695], 2.559))
  k.at(0, 0, granary.low[3], 0, () => gardenWindows(k, [9.342, 13.822], 2.861))
}
