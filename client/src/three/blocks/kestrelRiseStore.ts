import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { chiller, crates, grocery } from './brookfieldsGroceries'
import { lining } from './displayJoinery'
import { plinth } from './kestrelRiseFlats'
import { bakery, berries } from './kestrelRiseVinyl'
import { clearPane } from './norfolkJoinery'

const plum = '#9f4767'
const orange = '#ff9e21'
const silver = 'metal:#bbc2c8'
const dark = 'metal:#36353b'
const white = '#fffdf4'
const style = { font: 'Arial,sans-serif', border: false, weight: 600, height: 0.9 }

function lettering(k: Kit, x: number, y: number, scale: number) {
  k.sign(
    x - scale * 0.78,
    y,
    0.159,
    scale * 3.48,
    scale * 0.766,
    'Sainsbury’s',
    'transparent',
    orange,
    0,
    style
  )
  k.sign(x + scale * 1.78, y, 0.159, scale * 1.432, scale * 0.766, 'Local', 'transparent', white, 0, style)
}

function blade(k: Kit) {
  k.box(0, 0, 0.181, 0.117, 0.515, 0.409, dark)
  k.box(0, 0, 0.596, 0.166, 0.727, 0.756, orange)
  for (const s of [-1, 1]) {
    k.sign(s * 0.089, 0.048, 0.596, 0.675, 0.145, 'Sainsbury’s', 'transparent', white, (s * Math.PI) / 2, style)
    k.sign(s * 0.089, -0.083, 0.596, 0.47, 0.135, 'Local', 'transparent', white, (s * Math.PI) / 2, style)
  }
}

function atm(k: Kit) {
  k.box(0, 1.216, -0.046, 1.713, 2.787, 0.193, plum)
  k.box(0, 1.531, 0.065, 1.143, 1.52, 0.076, orange)
  k.sign(0, 2.113, 0.11, 0.897, 0.183, 'Cash machine', 'transparent', white, 0, style)
  k.box(0, 1.386, 0.119, 0.911, 1.063, 0.121, silver)
  k.box(0, 1.736, 0.193, 0.947, 0.33, 0.096, dark)
  panel(k, 0, 1.733, 0.244, 0.759, 0.159, 'light:#f6a42c')
  k.box(-0.076, 1.391, 0.187, 0.534, 0.341, 0.026, dark)
  panel(k, -0.076, 1.391, 0.207, 0.382, 0.274, 'light:#4385ab', 0.73, 1.12)
  for (const y of [1.266, 1.455]) k.box(0.307, y, 0.212, 0.188, 0.042, 0.074, dark)
  k.box(0.307, 1.266, 0.253, 0.137, 0.023, 0.01, 'light:#8bb94b')
  k.box(-0.033, 1.12, 0.237, 0.653, 0.086, 0.173, dark)
  k.box(-0.03, 0.939, 0.209, 0.494, 0.071, 0.067, dark)
}

function checkout(k: Kit) {
  k.box(0, 0.429, 0, 0.633, 0.853, 0.647, '#e4e1d5')
  k.box(0, 0.896, 0, 0.785, 0.082, 0.724, silver)
  k.box(0.148, 0.944, 0.046, 0.321, 0.041, 0.331, dark)
  k.box(-0.106, 1.109, 0.075, 0.102, 0.356, 0.106, dark)
  k.box(-0.106, 1.289, 0.038, 0.398, 0.266, 0.077, dark, -0.218)
  k.box(0.239, 1.103, -0.131, 0.11, 0.203, 0.157, dark, -0.413)
  k.cyl(-0.247, 1.334, 0.218, 0.022, 0.022, 1.51, silver, 6)
  k.cyl(-0.247, 2.07, 0.218, 0.048, 0.048, 0.132, 'light:#cef3ce', 6)
}

// Closed shop glass across the entire front, including the sliding
// leaves. The two outer panes look past the pale backs of the tills.
function shop(k: Kit) {
  k.at(14.682, 0.061, -0.106, 0, () => lining(k, 8.942, 3.136, 6.87, '#e3d8c6', '#c5c3b9'))
  for (const x of [11.713, 14.146, 16.591]) k.at(x, 0.067, -6.164, 0, () => grocery(k, 2.052, plum))
  k.at(11.594, 0.067, -3.178, -0.215, () => crates(k, 1.867, 0.699))
  k.at(18.243, 0.067, -1.191, -0.464, () => chiller(k, plum))
  k.at(17.961, 0.067, -4.292, -0.774, () => grocery(k, 1.593, plum))
  k.box(11.793, 0.071, -0.706, 2.856, 0.016, 1.181, '#4b4946')
  for (const x of [11.64, 14.481, 17.353]) {
    k.box(x, 2.746, -2.718, 2.225, 0.074, 0.198, silver)
    k.box(x, 2.699, -2.718, 2.124, 0.043, 0.156, 'light:#fff5de')
  }
  for (const x of [13.547, 14.725, 15.938]) k.at(x, 0.067, -0.84, 0, () => checkout(k))
  for (const x of [10.775, 12.824]) {
    k.box(x, 1.051, -1.15, 0.12, 1.943, 0.432, silver)
    k.box(x, 1.058, -1.15, 0.138, 0.286, 0.476, orange)
  }
  const bars = [10.338, 11.797, 13.226, 14.636, 16.022, 17.423, 18.979]
  for (const [i, x] of bars.entries()) {
    const door = i < 2
    k.box(x, 1.282, -0.024, i === 2 || i === 4 ? 0.205 : 0.076, 2.607, 0.174, silver)
    if (i === bars.length - 1) break
    const w = bars[i + 1] - x
    panel(k, x + w / 2, 1.297, door ? -0.108 : -0.07, w, 2.496, clearPane)
    k.box(x + w / 2, door ? 0.071 : 0.151, -0.04, w, door ? 0.104 : 0.27, 0.149, silver)
    if (door) {
      panel(k, x + w / 2, 1.194, -0.069, w - 0.166, 0.057, '#d5c7a6')
      for (let j = -2; j <= 2; j++) panel(k, x + w / 2 + j * 0.195, 1.37, -0.067, 0.063, 0.061, white)
    }
  }
  k.box(11.793, 2.486, -0.021, 3.017, 0.204, 0.219, silver)
  k.box(11.793, 2.431, 0.109, 0.229, 0.079, 0.126, dark)
  // Manifestation and a pale notice on the door, with no dated promotion.
  panel(k, 10.914, 1.768, -0.056, 0.527, 0.48, '#f6eee1')
  panel(k, 10.914, 1.946, -0.051, 0.488, 0.073, orange)
  for (const y of [1.719, 1.765, 1.811]) panel(k, 10.902, y, -0.05, 0.344, 0.019, '#876b57')
  k.box(19.263, 3.142, 0.103, 0.233, 0.237, 0.21, silver)
  panel(k, 19.263, 3.146, 0.216, 0.169, 0.148, 'light:#eefffb')
  k.box(14.667, 3.022, 0.024, 8.746, 0.951, 0.246, plum)
  lettering(k, 14.707, 3.045, 1)
}

export function localFront(k: Kit, w: number) {
  const pier = (a: number, b: number) => k.box((a + b) / 2, 1.551, -0.21, b - a, 3.964, 0.42, plinth)
  pier(0, 0.386)
  pier(8.489, 10.326)
  pier(19.013, w - 0.013)
  k.box(w / 2 - 0.007, 4.071, -0.21, w - 0.014, 1.192, 0.42, plinth)
  k.box(w / 2, -0.113, -0.134, w, 0.34, 0.292, plinth)
  bakery(k)
  panel(k, 3.628, 1.299, -0.031, 6.485, 2.491, clearPane)
  k.box(3.628, 0.068, -0.019, 6.487, 0.137, 0.169, silver)
  for (const x of [0.421, 2.104, 3.811, 5.389, 6.817, 8.468])
    k.box(x, 1.277, -0.03, x === 5.389 ? 0.26 : 0.076, 2.596, 0.179, silver)
  k.at(7.647, 0, 0, 0, () => atm(k))
  k.box(4.429, 3.022, 0.024, 8.193, 0.951, 0.246, plum)
  // The regular hours on the fascia still match the September 2026 listing.
  k.sign(5.338, 3.188, 0.156, 3.862, 0.357, 'Open Mon – Sat 7:30am – 11pm', 'transparent', white, 0, style)
  k.sign(4.737, 2.837, 0.156, 2.656, 0.357, 'Sun 7:30am – 10pm', 'transparent', white, 0, style)
  k.at(9.338, 3.051, 0, 0, () => blade(k))
  for (const x of [8.901, 9.592]) {
    k.cyl(x, 2.551, 0.064, 0.104, 0.104, 0.135, silver, 10, Math.PI / 2)
    k.cyl(x, 2.551, 0.138, 0.07, 0.07, 0.023, dark, 10, Math.PI / 2)
  }
  shop(k)
}

// Piper Green sees the shorter sign over the strawberry wrap and
// two closed displays. Keep changing offers and prices off the panels.
export function localReturn(k: Kit) {
  for (const [a, b] of [
    [0, 0.526],
    [3.308, 4.554],
    [5.92, 7.389],
    [9.373, 11.67],
  ]) {
    k.box((a + b) / 2, 1.715, -0.19, b - a, 4.043, 0.38, plinth)
  }
  k.box(5.829, 3.231, -0.165, 11.662, 1.011, 0.334, plinth)
  k.box(1.919, -0.047, -0.086, 2.915, 0.681, 0.189, plinth)
  berries(k)
  panel(k, 1.918, 1.227, -0.019, 2.805, 1.853, clearPane)
  for (const x of [0.553, 1.464, 2.377, 3.289]) k.box(x, 1.217, 0.005, 0.046, 1.878, 0.079, dark)
  k.box(1.925, 2.449, 0.033, 2.866, 0.621, 0.236, plum)
  lettering(k, 1.928, 2.448, 0.492)
  for (const [x, w] of [
    [5.235, 1.386],
    [8.377, 2.021],
  ]) {
    k.box(x, 1.202, -0.149, w, 3.119, 0.169, dark)
    panel(k, x, 1.253, -0.058, w - 0.11, 1.945, '#351b28')
    panel(k, x, 1.253, -0.021, w - 0.075, 1.986, clearPane)
    k.box(x, 2.468, -0.073, w, 0.512, 0.146, plinth)
  }
  panel(k, 8.379, 1.606, 0.019, 0.761, 0.948, white)
  panel(k, 8.379, 1.606, 0.024, 0.698, 0.901, '#ad2e2b')
  for (const s of [-1, 1]) {
    panel(k, 8.379 + s * 0.151, 1.731, 0.029, 0.244, 0.369, s < 0 ? '#72a977' : '#e4b04d')
    panel(k, 8.379 + s * 0.151, 1.592, 0.034, 0.203, 0.054, '#eee4d3')
  }
}
