import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import type { LibraryFit } from './libraryFit'

type Point = [number, number, number]
type Random = ReturnType<typeof rng>
const maple = { cheek: '#e6c995', edge: '#eed59d', groove: '#916c4c' }
const charcoal = { cheek: '#393c46', edge: '#52545c', groove: '#20212b' }
const paper = '#f0e4c3'
const shadow = '#674738'
const ink = '#242636'
const sides = [-1, 1]
const jackets = [
  '#efe0bc',
  '#e6e4d9',
  '#b7cdd0',
  '#edb66d',
  '#afc1a0',
  '#f2d2ae',
  '#234866',
  '#422f3f',
  '#c44932',
  '#232839',
  '#794155',
  '#31373b',
  '#49847d',
  '#1c2630',
  '#945942',
  '#c4314f',
  '#557996',
  '#5c4c7a',
]

function panel(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string, low = 1, high = 1) {
  k.tri(a, b, c, tint, undefined, [low, low, high])
  k.tri(a, c, d, tint, undefined, [low, high, high])
}

// Invented covers lean against the rack. The spine, page edges and jacket
// artwork all follow the same slope, including on the display tables.
function cover(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  rake: number,
  next: Random,
  magazine = false
) {
  const n = Math.floor(next(jackets.length))
  const tint = magazine ? '#fff6df' : jackets[n],
    text = magazine || n < 6 ? ink : paper
  const p = (u: number, v: number, d = 0): Point => [x + w * u, y + h * v, z - rake * h * v + d]
  panel(k, p(-0.5, 0), p(0.5, 0), p(0.5, 1), p(-0.5, 1), tint, 0.52, 1)
  panel(k, p(-0.5, 1), p(0.5, 1), p(0.5, 1, -0.024), p(-0.5, 1, -0.024), paper)
  for (const s of sides)
    panel(
      k,
      p(s * 0.5, 0, -0.024),
      p(s * 0.5, 0),
      p(s * 0.5, 1),
      p(s * 0.5, 1, -0.024),
      s < 0 ? tint : paper,
      0.53,
      0.92
    )
  const accent = jackets[(n + 7) % jackets.length]
  const block = (x: number, y: number, width: number, height: number, colour: string) =>
    panel(
      k,
      p(x, y, 0.003),
      p(x + width, y, 0.003),
      p(x + width, y + height, 0.003),
      p(x, y + height, 0.003),
      colour
    )
  if (magazine) {
    block(-0.44, 0.75, 0.88, 0.176, jackets[6 + (n % 12)])
    block(-0.43, 0.36, 0.52, 0.324, jackets[n])
    for (let j = 0; j < 5; j++) block(0.136, 0.384 + j * 0.063, 0.293, 0.022, ink)
    for (let j = 0; j < 3; j++) block(-0.43, 0.131 + j * 0.067, 0.85, 0.019, '#626364')
  } else {
    if (n % 3 === 0) {
      for (let j = -2; j <= 2; j++)
        block(j * 0.165 - 0.068, 0.133, 0.136, 0.2 + next(0.32), j % 2 ? accent : text)
    } else {
      k.tri(p(-0.5, 0.21, 0.002), p(0.5, 0.18, 0.002), p(next(0.8) - 0.4, 0.69, 0.002), accent)
      k.tri(
        p(-0.5, 0.41, 0.004),
        p(0.5, 0.16, 0.004),
        p(next(0.6) - 0.3, 0.08, 0.004),
        text,
        undefined,
        [0.41, 0.87, 0.78]
      )
    }
    block(-0.39, 0.79, 0.78, 0.07, text)
    block(-0.26, 0.71, 0.52, 0.03, text)
  }
}

// A small group of neighbours shares one page block. Only their spines
// need separate front faces. Leave narrow dark seams between the jackets.
function bindings(k: Kit, x: number, y: number, z: number, w: number, h: number, lean: number, next: Random) {
  const fall = next(0.029) - 0.014
  // The projecting shelf lips obscure most small markings on lower tiers.
  const detail = y < 0.65 ? 0.4 : 1
  const p = (u: number, v: number, d = 0): Point => [x + u + lean * v, y + (h + (fall * u) / w) * v, z + d]
  panel(k, p(0, 0, -0.004), p(w, 0, -0.004), p(w, 1, -0.004), p(0, 1, -0.004), ink)
  panel(k, p(0, 1), p(w, 1), p(w, 1, -0.16), p(0, 1, -0.16), paper, 0.98, 0.35)
  for (const u of [0, w]) panel(k, p(u, 0, -0.16), p(u, 0), p(u, 1), p(u, 1, -0.16), shadow, 0.41, 0.86)
  let left = 0
  while (left < w) {
    const right = Math.min(w, left + 0.029 + next(0.038))
    const end = right + 0.028 > w ? w : right
    const n = Math.floor(next(jackets.length))
    const r = end - 0.002
    const lip = next(0.044)
    panel(k, p(left, 0), p(left, 1 + lip), p(r, 1 + lip), p(r, 0), jackets[n], 1.13, 0.51)
    if (next() < 0.51 * detail) {
      const top = 0.62 + next(0.29)
      const mid = (left + r) / 2
      panel(
        k,
        p(mid - 0.005, top - 0.32, 0.003),
        p(mid + 0.005, top - 0.32, 0.003),
        p(mid + 0.005, top, 0.003),
        p(mid - 0.005, top, 0.003),
        n < 6 ? ink : paper
      )
    }
    // Blue classmarks, with occasional red tabs.
    if (next() < 0.72 * detail)
      panel(
        k,
        p(left + 0.003, 0.038, 0.003),
        p(r - 0.003, 0.038, 0.003),
        p(r - 0.003, 0.143, 0.003),
        p(left + 0.003, 0.143, 0.003),
        n === 4 ? '#bc3447' : '#3f7799',
        0.53,
        1.12
      )
    left = end
  }
}

function row(
  k: Kit,
  l: number,
  r: number,
  y: number,
  z: number,
  pitch: number,
  faceOut: boolean,
  next: Random
) {
  const book = faceOut ? 0.178 : 0
  if (faceOut) cover(k, r - 0.085, y, z + 0.013, 0.154, pitch * 0.787, 0.28, next)
  const gap = 0.043 + next(0.072)
  const run = r - l - book - gap
  const groups = Math.max(1, Math.round(run / 0.292))
  const reverse = next() < 0.43
  for (let i = 0; i < groups; i++) {
    const x = l + (i * run) / groups + (reverse ? gap : 0)
    const lean = reverse ? (i === 0 ? -gap * next(0.95) : 0) : i === groups - 1 ? gap * next(0.95) : 0
    bindings(k, x, y, z - next(0.038), run / groups - 0.006, pitch * (0.65 + next(0.164)), lean, next)
  }
  const stop = reverse ? l : l + run + gap
  panel(
    k,
    [stop, y, z - 0.181],
    [stop, y, z - 0.013],
    [stop, y + 0.092, z - 0.044],
    [stop, y + 0.132, z - 0.181],
    'metal:#c3bcb0'
  )
}

// Mobile, open-backed maple stacks with shallow slots on the end cheeks.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
function frame(k: Kit, f: LibraryFit, h: number) {
  const { width: w, depth: d } = f
  const finish = f.finish === 'charcoal' ? charcoal : maple
  const { cheek, groove } = finish
  for (const s of sides) {
    const x = s * (w / 2 - 0.04)
    k.box(x, 0.085, 0, 0.054, 0.052, d - 0.058, cheek)
    for (const t of sides)
      k.cyl(x, 0.033, t * (d / 2 - 0.075), 0.033, 0.033, 0.034, 'metal:#565659', 8, 0, 0, Math.PI / 2)
    k.at(s * (w / 2 - 0.021), 0, 0, (s * Math.PI) / 2, () => {
      k.box(0, (h + 0.062) / 2, 0, d - 0.009, h - 0.062, 0.023, cheek)
      const end = d / 2 - 0.007
      for (let y = h - 0.1; y > 0.125; y -= 0.1)
        panel(
          k,
          [-end, y, 0.014],
          [end, y, 0.014],
          [end, y + 0.006, 0.014],
          [-end, y + 0.006, 0.014],
          groove,
          0.5,
          1.24
        )
      if (f.label) {
        const colour = ['#ab254e', '#57842f', '#167679'][f.level - 1]
        const slope = f.kind === 'display'
        k.sign(
          0,
          slope ? 0.697 : h - 0.158,
          slope ? -0.008 : 0.02,
          slope ? 0.416 : d - 0.12,
          0.115,
          f.label,
          colour,
          '#fffdf6',
          0,
          {
            font: 'Arial,sans-serif',
            height: 0.49,
            weight: 700,
            border: false,
            pixelsPerMetre: 440,
          }
        )
      }
    })
  }
  k.box(0, 0.14, 0, w - 0.067, 0.061, 0.107, groove)
  return finish
}

function stack(k: Kit, f: LibraryFit, next: Random) {
  const { width: w, depth: d, height: h } = f
  const span = w - 0.067
  const bays = Math.max(1, Math.round(span / 0.975))
  const rows = f.kind === 'low' ? 2 : 4
  const pitch = (h - 0.22) / rows
  const { cheek, edge, groove } = frame(k, f, h - 0.004)
  for (let i = 1; i < bays; i++)
    k.box((i / bays - 0.5) * span, (h + 0.072) / 2, 0, 0.032, h - 0.14, 0.269, cheek)
  k.box(0, h - 0.028, 0, span, 0.043, d - 0.038, edge)
  for (let j = 0; j < rows; j++) {
    const y = 0.18 + j * pitch
    k.box(0, y - 0.014, 0, span, 0.028, d - 0.054, edge)
    for (const side of sides)
      k.at(0, 0, 0, side > 0 ? 0 : Math.PI, () => {
        const front = d / 2 - 0.024
        panel(
          k,
          [-span / 2, y - 0.009, front],
          [span / 2, y - 0.009, front],
          [span / 2, y - 0.005, front],
          [-span / 2, y - 0.005, front],
          groove
        )
        for (let i = 0; i < bays; i++) {
          const left = (i / bays - 0.5) * span
          row(
            k,
            left + 0.022,
            left + span / bays - 0.022,
            y,
            front - 0.028,
            pitch,
            j > 0 && next() < 0.27,
            next
          )
        }
      })
  }
}

function display(k: Kit, f: LibraryFit, next: Random) {
  const { width: w, depth: d, height: h } = f
  const span = w - 0.067
  const rise = (h - 0.59) / 2
  const ridge = 0.032
  const run = (d / 2 - 0.062 - ridge) / 2
  const magazine = /magazine|newspaper|periodical/i.test(f.label)
  const count = Math.max(1, Math.round(span / (magazine ? 0.274 : 0.221)))
  const { cheek, edge } = frame(k, f, 0.555)
  k.box(0, 0.17, 0, span, 0.028, d - 0.054, edge)
  k.box(0, 0.517, 0, span, 0.044, d - 0.067, edge)
  k.box(0, (h + 0.54) / 2 - 0.004, 0, span, h - 0.548, 2 * ridge, edge)
  for (const side of sides)
    k.at(0, 0, 0, side > 0 ? 0 : Math.PI, () => {
      const bays = Math.max(1, Math.round(span / 0.99))
      for (let i = 0; i < bays; i++) {
        const x = (i / bays - 0.5) * span
        row(k, x + 0.018, x + span / bays - 0.018, 0.184, d / 2 - 0.074, 0.327, false, next)
      }
      for (const s of sides) {
        const x = (s * span) / 2
        k.tri([x, 0.539, d / 2 - 0.062], [x, 0.539, ridge], [x, 0.539 + 2 * rise, ridge], cheek)
      }
      for (let j = 0; j < 2; j++) {
        const y = 0.539 + j * rise,
          z = d / 2 - 0.062 - j * run
        const a: Point = [-span / 2, y, z],
          b: Point = [span / 2, y, z]
        const c: Point = [span / 2, y + rise, z - run],
          e: Point = [-span / 2, y + rise, z - run]
        panel(k, a, b, c, e, edge, 0.6, 1)
        k.box(0, y, z + 0.012, span - 0.005, 0.016, 0.056, edge)
        k.box(0, y + 0.011, z + 0.039, span, 0.041, 0.031, edge)
        for (let i = 0; i < count; i++)
          cover(
            k,
            span * ((i + 0.5) / count - 0.5),
            y + 0.008,
            z + 0.022,
            (span / count) * (0.69 + next(0.19)),
            rise * (0.74 + next(0.16)),
            run / rise,
            next,
            magazine
          )
      }
    })
}

export function libraryShelves(k: Kit, f: LibraryFit) {
  const next = rng(Math.round(f.x * 3511 + f.s * 7213) + f.level * 367)
  if (f.kind === 'display') display(k, f, next)
  else stack(k, f, next)
}
