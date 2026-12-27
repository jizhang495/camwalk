import type { Kit } from '../kit'
import { plate } from '../Stonework'
import type { LibraryFit } from './libraryFit'
import { print } from './lionShops'

// The 2009 opening pictures show the ply shells, wheeled computer chairs
// and flared tubs. The later access survey shows the floor colours.
// https://drydrayton.wordpress.com/2009/09/28/157/
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
const maple = '#e8c99a'
const edge = '#c39a67'
const silver = 'metal:#a6acb0'
const black = '#232632'
const paper = '#fff6db'
const blue = '#364f94'
const accents = ['#b92662', '#76a644', '#208da0']
const sides = [-1, 1]
type Point = [number, number, number]

// Sweep a single piece of upholstery around the seat. Let the ends roll
// down into the arms. Recess the lower front beneath the cushion to
// make room for a reader's heels.
function armchair(k: Kit, tint: string) {
  k.cyl(0, 0.032, -0.066, 0.252, 0.252, 0.064, black)
  k.cyl(0, 0.401, -0.046, 0.304, 0.33, 0.088, tint)
  const front = (i: number, y: number): Point => [i * 0.09, y, 0.192 - 0.006 * i * i]
  for (let i = -3; i < 3; i++) {
    const a = front(i, 0.057),
      b = front(i + 1, 0.357)
    k.tri(a, front(i + 1, 0.057), b, tint, undefined, [0.58, 0.58, 0.83])
    k.tri(a, b, front(i, 0.357), tint, undefined, [0.58, 0.83, 0.83])
  }
  const shade = [0.55, 0.94, 1.14, 1, 0.83, 0.42]
  let last: Point[] = []
  for (let i = 0; i <= 14; i++) {
    const a = -0.638 + (Math.PI + 1.276) * (i / 14)
    const h = 0.593 + 0.201 * Math.max(0, Math.sin(a))
    const p = (r: number, y: number): Point => [Math.cos(a) * r, y, -Math.sin(a) * r]
    const rib = [
      p(0.354, 0.05),
      p(0.431, h - 0.073),
      p(0.399, h),
      p(0.338, h - 0.009),
      p(0.301, h - 0.086),
      p(0.284, 0.063),
    ]
    if (i)
      for (let j = 1; j < rib.length; j++) {
        const lo = shade[j - 1],
          hi = shade[j]
        k.tri(last[j - 1], rib[j - 1], rib[j], tint, undefined, [lo, lo, hi])
        k.tri(last[j - 1], rib[j], last[j], tint, undefined, [lo, hi, hi])
      }
    if (i === 0 || i === 14) for (let j = 2; j < rib.length; j++) k.tri(rib[0], rib[j - 1], rib[j], tint)
    last = rib
  }
}

// Seat top .466, facing local -Z. Reading chairs have a slotted maple
// reverse and splayed steel feet. PCs have a five-point swivel base.
function chair(k: Kit, tint: string, swivel: boolean) {
  k.box(0, 0.431, 0, 0.445, 0.07, 0.434, tint)
  k.box(0, 0.661, 0.202, 0.423, 0.438, 0.06, tint, 0.139)
  if (swivel) {
    k.box(0, 0.246, 0, 0.069, 0.325, 0.069, black)
    k.box(0, 0.393, 0.144, 0.121, 0.124, 0.207, black)
    k.box(0, 0.68, 0.24, 0.406, 0.416, 0.033, black, 0.139)
    for (let i = 0; i < 5; i++)
      k.at(0, 0, 0, (i + 0.5) * Math.PI * 0.4, () => {
        k.box(0, 0.097, 0.143, 0.037, 0.038, 0.302, black, 0.165)
        k.box(0, 0.033, 0.274, 0.049, 0.066, 0.058, black)
      })
  } else {
    k.box(0, 0.411, 0, 0.452, 0.026, 0.447, edge)
    k.box(0, 0.652, 0.237, 0.446, 0.466, 0.025, maple, 0.139)
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.059
      k.tri([x - 0.009, 0.548, 0.237], [x + 0.009, 0.548, 0.237], [x - 0.009, 0.741, 0.264], '#815839')
      k.tri([x - 0.009, 0.741, 0.264], [x + 0.009, 0.548, 0.237], [x + 0.009, 0.741, 0.264], '#815839')
    }
    for (const x of sides)
      for (const z of sides)
        k.box(x * 0.189, 0.202, z * 0.184, 0.023, 0.404, 0.023, silver, -z * 0.15, 0, x * 0.117)
  }
}

function book(k: Kit, tint: string, open: boolean) {
  const width = open ? 0.344 : 0.169
  k.box(0, 0.016, 0, width, 0.032, 0.236, tint)
  k.box(0, 0.017, 0.004, width - 0.008, 0.023, 0.238, paper)
  if (open) {
    plate(k, 0, 0.033, 0, width - 0.012, 0.225, paper)
    plate(k, 0, 0.034, 0, 0.005, 0.222, edge)
    plate(k, -0.087, 0.034, -0.047, 0.116, 0.086, tint)
    for (const s of sides)
      for (let i = 0; i < (s > 0 ? 8 : 4); i++)
        plate(k, s * 0.084, 0.035, 0.08 - i * 0.021, i % 3 ? 0.124 : 0.089, 0.005, '#706355')
  } else {
    plate(k, 0, 0.034, -0.04, 0.116, 0.052, paper)
    plate(k, -0.055, 0.034, 0.092, 0.035, 0.018, paper)
  }
}

function computer(k: Kit, tint: string) {
  // Horizontal PC, monitor and a simple catalogue view.
  k.box(0, 0.041, -0.388, 0.352, 0.082, 0.341, black)
  k.box(0, 0.134, -0.428, 0.081, 0.107, 0.061, '#464952')
  k.box(0, 0.32, -0.393, 0.526, 0.326, 0.044, black)
  print(k, -0.066, 0.055, -0.216, 0.156, 0.015, '#4c505a')
  print(k, 0.129, 0.041, -0.216, 0.011, 0.01, '!#a0c9f2')
  k.at(0, 0.32, -0.416, Math.PI, () => {
    for (let i = 0; i < 3; i++) print(k, 0, 0.081 + i * 0.019, 0, 0.364, 0.008, '#131621')
    print(k, 0.156, -0.096, 0, 0.113, 0.036, '#c0c5c9')
    print(k, 0.152, -0.095, 0.002, 0.079, 0.015, '#484956')
  })
  function pixel(x: number, y: number, w: number, h: number, colour: string, z = -0.367) {
    print(k, x, y, z, w, h, colour)
  }
  pixel(0, 0.325, 0.49, 0.282, '!#afd4de', -0.37)
  pixel(0, 0.436, 0.49, 0.06, '#175980')
  pixel(-0.151, 0.436, 0.131, 0.012, paper, -0.365)
  pixel(0, 0.363, 0.31, 0.032, paper)
  for (let i = -2; i <= 2; i++)
    pixel(i * 0.078, 0.268, 0.059, 0.082, [blue, tint, edge, '#258972', '#9e3e52'][i + 2])
  pixel(0.217, 0.169, 0.014, 0.006, '!#92dc9c')

  k.box(0, 0.012, 0.11, 0.443, 0.024, 0.149, black)
  for (let i = 0; i < 5; i++)
    plate(k, -0.037, 0.025, 0.06 + i * 0.024, i === 4 ? 0.19 : 0.332, 0.014, '#525561')
  plate(k, 0.172, 0.025, 0.1, 0.062, 0.101, '#474b56')
  plate(k, 0.349, 0.002, 0.085, 0.218, 0.222, '#384051')
  k.box(0.349, 0.019, 0.099, 0.061, 0.034, 0.098, black)
  plate(k, 0.349, 0.037, 0.073, 0.008, 0.029, silver)
  k.at(-0.403, 0, -0.054, -0.157, () => book(k, tint, false))
}

function roundTable(k: Kit, tint: string) {
  k.cyl(0, 0.733, 0, 0.528, 0.528, 0.044, maple, 20)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, ((i + 0.5) * Math.PI) / 2, () => {
      k.box(0, 0.208, 0.466, 0.037, 0.411, 0.04, silver, -0.168)
      k.box(0, 0.562, 0.346, 0.037, 0.352, 0.04, silver, -0.514)
    })
  for (const s of sides) k.at(0.85 * s, 0, 0, (s * Math.PI) / 2, () => chair(k, s < 0 ? blue : tint, false))
  k.at(0, 0.755, 0.046, 1.347, () => book(k, tint, true))
}

export function libraryStudy(k: Kit, f: LibraryFit) {
  const accent = accents[f.level - 1]
  const variant = Math.round(f.x * 2 + f.s)
  if (f.kind === 'armchair') return armchair(k, variant % 3 ? accent : blue)
  if (f.kind === 'round') return roundTable(k, accent)
  const pc = f.kind === 'computer'
  const count = Math.round(f.width / 1.25)
  const span = f.width / count
  // Cantilever feet under the shared desk, always at a boundary between
  // places. Both the knees and the swivel bases clear the crossbar.
  k.box(0, 0.734, -0.283, f.width - 0.018, 0.042, 1.11, maple)
  k.box(0, 0.69, -0.283, f.width - 0.169, 0.047, 0.947, silver)
  for (let i = 0; i <= count; i++) {
    if (i % 2 && i !== count) continue
    const x = (i - count / 2) * span + (i ? (i === count ? -0.13 : 0) : 0.13)
    k.box(x, 0.35, -0.303, 0.075, 0.661, 0.11, silver)
    k.box(x, 0.024, -0.286, 0.079, 0.048, 0.944, silver)
  }
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * span
    const tint = (i + variant) % 3 ? accent : blue
    k.at(x, 0, 0.61, 0, () => chair(k, tint, pc))
    if (pc) k.at(x, 0.755, 0, 0, () => computer(k, tint))
    else {
      k.at(x, 0.755, 0.068, 0.116, () => book(k, tint, true))
      k.at(x - 0.337, 0.755, -0.284, -0.311, () => book(k, blue, false))
      k.box(x + 0.246, 0.761, 0.054, 0.012, 0.012, 0.175, '#e59d34', 0, 0.213)
    }
  }
}
