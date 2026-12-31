import type { Kit } from '../kit'
import { oval, panel, strip } from './millPanels'
import { bistro, cup } from './shopProps'
import { bakes, espresso } from '../blocks/botolphCoffee'
import { counter, lining } from '../blocks/displayJoinery'
import { brassPendant } from '../blocks/stAndrewBar'
import { framedPrint } from '../blocks/shopDisplays'
import { bar, manicure, menu, noodles, pedicure, polishRack } from './regentGableFittings'

// Nos 72–92, even side. The existing fascias and their apertures set the
// widths. Furniture spacing and lettering are estimated from the shop studies.
const ink = '#252328',
  claret = '#942637',
  ivory = '#f8f0dd',
  brass = 'metal:#d7a355',
  steel = 'metal:#b8c4ca',
  navy = '#142d4e'
const sides = [-1, 1]
const ceiling = 3.02
const quarter = Math.PI / 2

function fascia(k: Kit, text: string, width: number, x = 0, colour = ivory) {
  k.sign(x, 3.15, 0.354, width, 0.396, text, 'transparent', colour, 0, {
    font: 'Arial,sans-serif',
    border: false,
    tracking: 0.075,
  })
}

// Four black dining chairs around a hob table. At No 72 the burners
// are individual. At No 86 two broths share a single pan.
// https://img4.restaurantguru.com/r39a-72-China-design-2026-10-3.jpg
// https://cambridgefoodies.me.uk/2026/09/08/xiao-spots-kung-woo-regent-street/
function hotpot(k: Kit, shared: boolean) {
  k.box(0, 0.745, 0, 1.408, 0.07, 0.88, shared ? '#ac7040' : '#eacfa9')
  for (const s of sides) {
    k.box(s * 0.535, 0.355, 0, 0.094, 0.71, 0.643, ink)
    for (const t of sides) {
      const x = s * 0.344,
        z = t * 0.726
      for (const leg of sides) {
        k.box(x + leg * 0.168, 0.219, z - t * 0.155, 0.034, 0.438, 0.034, ink)
        k.box(x + leg * 0.168, 0.399, z + t * 0.169, 0.034, 0.798, 0.034, ink)
      }
      k.box(x, 0.458, z, 0.425, 0.06, 0.423, ink)
      k.box(x, 0.789, z + t * 0.188, 0.417, 0.233, 0.045, shared ? '#6f3e32' : ink, t * 0.109)
      if (shared) {
        cup(k, s * 0.453, 0.819, t * 0.238, 0.095, 0.05, 0.078, ivory)
      } else {
        k.box(x, 0.787, t * 0.2, 0.246, 0.014, 0.246, ink)
        cup(k, x, 0.795, t * 0.2, 0.092, 0.092, 0.004, '#595050', 7)
        if (s === t) {
          cup(k, x, 0.851, t * 0.2, 0.105, 0.086, 0.108, steel, 7)
          cup(k, x, 0.906, t * 0.2, 0.092, 0.092, 0.005, t > 0 ? '#bc5229' : '#dfbb69', 7)
        }
      }
    }
  }
  if (shared) {
    k.box(0, 0.794, 0, 0.464, 0.028, 0.461, ink)
    k.cyl(0, 0.891, 0, 0.212, 0.171, 0.166, steel)
    k.cyl(0, 0.975, 0, 0.194, 0.194, 0.005, '#bb381d')
    k.box(0, 0.983, 0, 0.013, 0.025, 0.406, steel)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 6,
        b = a + Math.PI / 6
      k.tri(
        [0, 0.979, 0],
        [Math.sin(a) * 0.193, 0.979, Math.cos(a) * 0.193],
        [Math.sin(b) * 0.193, 0.979, Math.cos(b) * 0.193],
        '#edb457'
      )
    }
    for (const s of sides) {
      k.box(s * 0.234, 0.947, 0, 0.075, 0.038, 0.091, ink)
      k.box(s * 0.086, 0.987, s * 0.043, 0.073, 0.032, 0.036, s < 0 ? '#729843' : ivory, 0, s * 0.62)
    }
    brassPendant(k, ceiling, ink)
  } else {
    k.box(0, 2.613, 0, 0.016, 0.814, 0.016, ink)
    k.ball(0, 2.135, 0, 0.155, 0.155, 0.155, 'light:#ffedcc')
  }
}

export function china72(k: Kit) {
  fascia(k, '@72.China', 2.36)
  // The right-hand leaf is separate from the dining room.
  k.at(-0.81, 0, 0, 0, () => {
    lining(k, 7.76, ceiling, 6.22, '#d3b493', '#9b7252')
    for (const x of [-1, 2.27]) for (const z of [-1.35, -3.633]) k.at(x, 0, z, 0, () => hotpot(k, false))
    k.at(0.18, 0, -5.163, 0, () => counter(k, 5.872, '#632f21', '#ede0cb'))
    // Gilt scroll on red in place of the decorative dragon panel.
    k.box(0.29, 1.767, -6.133, 4.73, 1.493, 0.085, claret)
    for (const s of sides) k.box(0.29, 1.77 + s * 0.678, -6.084, 4.633, 0.035, 0.023, brass)
    for (let i = -6; i < 6; i++)
      strip(
        k,
        0.29 + i * 0.29,
        1.767 + 0.298 * Math.sin(i),
        0.29 + (i + 1) * 0.29,
        1.767 + 0.298 * Math.sin(i + 1),
        -6.054,
        0.116,
        brass
      )
    for (const x of [-1.98, -0.914, 0.732])
      for (let j = 0; j < 4; j++) cup(k, x, 0.974 + j * 0.032, -5.155, 0.11, 0.064, 0.068, ivory)
  })
}

// Second-hand watches and jewellery. Cases and navy velvet trays inferred.
// https://handt.co.uk/pages/cambridge
function jewellery(k: Kit, watches: boolean) {
  k.box(0, 0.358, 0, 1.19, 0.716, 0.485, navy)
  for (let j = 0; j < 2; j++) {
    const y = 0.719 + 0.354 * j
    k.box(0, y, 0, 1.216, 0.032, 0.498, ivory)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.28,
        tone = (i + j) % 3 ? navy : '#cda979'
      k.box(x, y + 0.041, 0, 0.239, 0.05, 0.227, tone)
      if (watches) {
        k.box(x, y + 0.164, 0, 0.057, 0.196, 0.058, (i + j) % 2 ? ink : steel)
        oval(k, x, y + 0.164, 0.064, 0.11, 0.11, brass, 10)
        oval(k, x, y + 0.164, 0.067, 0.088, 0.088, j ? ivory : navy, 10)
        k.box(x + 0.008, y + 0.178, 0.074, 0.006, 0.037, 0.006, j ? ink : ivory, 0, 0, -0.53)
      } else {
        cup(k, x, y + 0.141, 0, 0.106, 0.063, 0.15, tone)
        cup(k, x, y + 0.255, 0, 0.05, 0.106, 0.078, tone)
        for (const s of sides) strip(k, x + s * 0.069, y + 0.259, x, y + 0.149, 0.112, 0.014, brass)
        oval(k, x, y + 0.135, 0.117, 0.046, 0.046, brass, 8)
      }
    }
  }
  k.box(0, 1.44, 0, 1.217, 0.056, 0.505, navy)
  k.box(0, 1.403, 0.191, 1.157, 0.018, 0.046, 'light:#fff7cd')
  for (const s of sides) k.box(s * 0.591, 1.061, 0.226, 0.022, 0.706, 0.026, brass)
}

export function handt(k: Kit) {
  // The original pier and the left-hand private door stay put.
  fascia(k, 'H&T', 1.22, -2.3, '#ffd373')
  fascia(k, 'PAWNBROKERS', 2.324, 0.875)
  lining(k, 4.731, ceiling, 5.17, '#e5dbc9', '#948474')
  k.at(-1.677, 0, -0.46, 0, () => jewellery(k, true))
  k.at(0.235, 0, -0.46, 0, () => jewellery(k, false))
  k.at(-0.12, 0, -3.618, 0, () => counter(k, 3.86, navy, '#d2b79c'))
  k.box(0, 1.789, -5.09, 3.76, 1.198, 0.074, navy)
  for (const s of sides) k.box(0, 1.787 + s * 0.513, -5.039, 3.626, 0.037, 0.03, brass)
  k.sign(0, 1.797, -5.046, 1.383, 0.563, 'H&T', 'transparent', '#f4bc52')
}

export function topNails(k: Kit, w: number) {
  fascia(k, 'TOP NAILS', 2.81)
  lining(k, w, ceiling, 5.94, '#f2deda', '#bdac9c')
  const blush = '#dca099'
  for (const z of [-1.04, -2.44, -3.84]) k.at(-1.05, 0, z, quarter, () => manicure(k, blush))
  for (const x of [-1.608, -0.526]) k.at(x, 0, -5.019, 0, () => pedicure(k, blush))
  k.at(1.76, 0, -3.492, -quarter, () => counter(k, 1.861, '#c18475', ivory))
  k.at(-w / 2 + 0.04, 0, -1.966, quarter, () => polishRack(k, 2.033, '#aa7662'))
  k.at(1.244, 0, -5.9, 0, () => polishRack(k, 1.865, '#aa7662'))
  for (const x of [-1.608, -0.526]) {
    oval(k, x, 1.711, -5.794, 0.794, 0.978, brass, 18)
    oval(k, x, 1.711, -5.783, 0.706, 0.884, 'metal:#b2c4c4', 18)
  }
}

// Small red seats and brown tables. The bowls and split flatbreads distinguish
// the takeaway line at No 84 from the neighbouring shared hotpot tables.
// https://img02.restaurantguru.com/cc1b-Rougamo-Cambridge-interior.jpg
export function rougamo(k: Kit, w: number) {
  fascia(k, '1+1 ROUGAMO', 3.056)
  lining(k, w, ceiling, 5.41, '#d8b883', '#9c694e')
  for (const z of [-1.034, -2.363, -3.548]) {
    k.at(-1.669, 0, z, 0, () => {
      bistro(k, '#804829', '#be352b')
      k.at(-0.07, 0.75, -0.121, 0, () => noodles(k))
      cup(k, -0.101, 0.763, 0.129, 0.113, 0.098, 0.026, ivory)
      for (const s of sides) cup(k, -0.101, 0.822 + s * 0.028, 0.129, 0.089, 0.089, 0.036, '#e7b46e')
      cup(k, -0.101, 0.822, 0.129, 0.093, 0.093, 0.024, '#863d2a')
      brassPendant(k, ceiling, claret)
    })
  }
  k.at(0.681, 0, -4.321, 0, () => counter(k, 3.81, claret, '#593d2d'))
  k.at(0.516, 0, -5.37, 0, () => menu(k, 3.928, claret, 4))
  for (const x of [-0.744, -0.135, 0.472]) {
    cup(k, x, 1.069, -4.219, 0.065, 0.059, 0.258, '#8d3324')
    cup(k, x, 1.23, -4.219, 0.031, 0.048, 0.064, '#f0c379')
  }
}

export function kungWoo(k: Kit, w: number) {
  fascia(k, 'KUNG WOO', 2.753)
  lining(k, w, ceiling, 6.202, '#cd9a70', '#77553f')
  for (const z of [-1.265, -3.572]) k.at(-1.502, 0, z, 0, () => hotpot(k, true))
  k.at(1.67, 0, -3.33, quarter, () => bistro(k, '#a97342', claret))
  k.at(0, 0, -5.023, 0, () => counter(k, 4.168, '#763c2f', ink))
  k.at(-0.497, 0, -6.162, 0, () => menu(k, 3.76, ink, 3))
  // Stacks of soup bowls and a pair of serving pots behind the high riser.
  for (const x of [-1.67, -1.355, -1.041]) {
    for (let i = 0; i < 4; i++) k.cyl(x, 0.981 + 0.044 * i, -5.055, 0.127, 0.08, 0.082, ivory, 8)
  }
  for (const x of [-0.5, 0.074]) {
    k.cyl(x, 1.083, -5.07, 0.179, 0.164, 0.286, steel, 10)
    k.cyl(x, 1.246, -5.07, 0.101, 0.19, 0.04, ink, 10)
    k.cyl(x, 1.299, -5.07, 0.045, 0.028, 0.066, ink, 8)
  }
}

// High-back booths, small dark pedestal tables and upholstered drum stools.
function banquette(k: Kit, run: number, lab: boolean) {
  const fabric = lab ? '#c4823f' : '#895735'
  k.box(0, 0.196, 0.29, run, 0.392, 0.554, ink)
  k.box(0, 0.432, 0.29, run, 0.08, 0.569, fabric)
  if (lab) {
    // Narrow vertical seams in the leather upholstery.
    k.box(0, 0.77, 0.077, run, 0.7, 0.108, fabric)
    const count = Math.round(run / 0.235)
    for (let i = 1; i < count; i++) panel(k, run * (i / count - 0.5), 0.77, 0.133, 0.011, 0.69, '#88572b')
  } else {
    for (const i of [-1, 0, 1]) k.box((i * run) / 3, 0.77, 0.077, run / 3 - 0.011, 0.7, 0.108, fabric, -0.068)
  }
  for (const x of [-run / 3, 0, run / 3]) {
    cup(k, x, 0.022, 0.843, 0.232, 0.239, 0.044, ink)
    cup(k, x, 0.377, 0.843, 0.043, 0.043, 0.667, lab ? brass : ink)
    cup(k, x, 0.737, 0.843, 0.34, 0.34, 0.053, ink, 10)
    cup(k, x, 0.04, 1.515, 0.186, 0.186, 0.08, lab ? brass : ink)
    cup(k, x, 0.27, 1.515, 0.207, 0.207, 0.39, lab ? (x ? '#2c4664' : claret) : '#cd6732', 8)
    for (const s of sides) {
      const u = x + 0.112 * s,
        v = 0.843 + 0.062 * s
      if (lab) {
        cup(k, u, 0.771, v, 0.044, 0.044, 0.014, brass)
        cup(k, u, 0.829, v, 0.009, 0.009, 0.106, brass)
        cup(k, u, 0.928, v, 0.077, 0.015, 0.092, s < 0 ? '#dd5771' : '#5cb6a1')
        oval(k, u + 0.056, 0.976, v, 0.06, 0.06, '#f8d868', 7)
      } else {
        cup(k, u, 0.772, v, 0.091, 0.075, 0.016, ivory)
        cup(k, u, 0.821, v, 0.061, 0.042, 0.082, ivory)
        cup(k, u, 0.865, v, 0.054, 0.054, 0.005, '#ad613a')
        k.box(u + 0.065, 0.833, v, 0.046, 0.028, 0.017, ivory)
      }
    }
  }
}

// Bould Brothers, BB_CAM-0292. Keep the counter to the left and the
// banquette opposite. A sepia street pattern suggests the print above it.
// https://bouldbrotherscoffee.co.uk/
export function bould(k: Kit, w: number) {
  fascia(k, 'BOULD BROTHERS COFFEE', 5.171)
  // The north party wall tapers towards the service passage.
  k.at(-0.1, 0, 0, 0, () => lining(k, w - 0.24, ceiling, 6.314, '#e2c9a9', '#98714d'))
  k.at(-2.374, 0, -2.241, 0, () => {
    counter(k, 3.314, '#ab7749', ivory)
    k.at(-0.73, 0.94, 0, 0, () => espresso(k, ivory))
    k.at(1.269, 0.94, 0, 0, () => {
      for (let j = 0; j < 5; j++) k.cyl(0, 0.069 + j * 0.026, 0, 0.074, 0.048, 0.138, '#c5a681', 8)
    })
    for (const x of [-1.09, 0.023, 1.072]) k.at(x, 0, 0, 0, () => brassPendant(k, ceiling, brass))
  })
  k.at(-3.641, 0, -4.253, quarter, () => {
    k.box(0, 0.464, 0, 2.824, 0.928, 0.469, '#8d6044')
    k.at(0, 0.928, 0, 0, () => bakes(k))
  })
  k.at(2.58, 0, -2.824, -quarter, () => {
    banquette(k, 4.652, false)
    k.box(0, 1.777, 0.054, 2.534, 1.23, 0.072, '#4b3729')
    k.box(0, 1.777, 0.096, 2.427, 1.127, 0.012, '#e5c896')
    for (let i = -3; i <= 3; i++) {
      k.box(i * 0.298, 1.777, 0.108, 0.013, 0.943, 0.012, '#ab8763', 0, 0, i * 0.075)
      k.box(0, 1.777 + i * 0.124, 0.116, 2.19, 0.013, 0.009, '#a17954', 0, 0, -0.094)
    }
    for (let i = -3; i < 3; i++)
      k.rod(
        i * 0.373,
        1.779 + Math.sin(i) * 0.207,
        0.14,
        (i + 1) * 0.373,
        1.779 + Math.sin(i + 1) * 0.207,
        0.14,
        0.023,
        '#706453',
        5
      )
  })
  k.box(2.656, ceiling / 2, -2.884, 0.152, ceiling, 5.768, '#e2c9a9')
  k.box(3.313, ceiling / 2, -5.78, 1.383, ceiling, 0.104, '#d0b390')
  for (const x of [-1.731, 0.336]) k.at(x, 0, -5.002, 0, () => bistro(k, ink, '#bd6535'))
  for (let j = 0; j < 3; j++) framedPrint(k, -2.36 + 1.555 * j, 1.751, -6.274, 1.183, 0.894, j)
}

// The LAB occupies both sides of the office doorway. The deep link between
// the bars is out of sight from the pavement. Flasks repeat over each bar.
// https://www.nicolalovell.co.uk/the-lab
export function lab(k: Kit, w: number) {
  const main = w > 6
  fascia(k, 'THE LAB', 2.716, 0, main ? '#28242a' : '#fadfa3')
  lining(k, w, ceiling, 6.14, '#423636', '#53352b')
  k.at(0.566, 0, -4.688, 0, () => {
    bar(k, 3.645, '#ae6736')
    k.box(0, 0.819, 0.317, 3.518, 0.058, 0.024, 'light:#ffa44b')
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.487,
        y = 2.156 + (i % 2) * 0.097
      k.box(x, (ceiling + y) / 2, 0.087, 0.014, ceiling - y, 0.014, ink)
      cup(k, x, y - 0.067, 0.087, 0.035, 0.035, 0.168, brass)
      k.cyl(x, y - 0.22, 0.087, 0.035, 0.125, 0.149, 'light:#ffbc69', 8)
    }
  })
  k.at(0.059 - w / 2, 0, -2.213, quarter, () => {
    banquette(k, 3.91, true)
    for (let i = 0; i < 3; i++) framedPrint(k, (i - 1) * 1.187, 1.814, 0, 0.904, 0.875, i)
  })
  if (main) k.at(w / 2 - 0.059, 0, -2.108, -quarter, () => banquette(k, 3.545, true))
}
