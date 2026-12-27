import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { door, gutter, pipe, plinth, type Face } from '../regional/kingStreetSouth'
import { pitch } from '../regional/magdaleneRiver'
import { cover, strip } from '../regional/wallFrame'
import { at, elevation, masonry, mix, opening, panel, sash, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// King Street looking south. The shallow upper floor stops below the little raised hip.
// https://commons.wikimedia.org/wiki/File:46-48_King_Street,_Cambridge.jpg (12 May 2022)
const lime = 'plaster:#f4f3ee'
const black = 'enamel:#181921'
const silver = 'metal:#bbb7ab'
const eaves = 4.92
const tile = coat('plain:#64534a')

// Each window has a pair of dresses behind a single pane. Vary the width of
// alternate sections of each skirt to suggest the folds at its hem.
function gown(k: Kit, x: number, y: number, hem: number, silk: string) {
  const ring = (i: number, v: number, r: number): Point => {
    const a = (i * Math.PI) / 6
    return [x + Math.cos(a) * r, y + v, -0.45 + Math.sin(a) * r * 0.72]
  }
  for (let i = 0; i < 6; i++) {
    const a = ring(i, 0, i % 2 ? hem * 0.86 : hem),
      b = ring(i + 1, 0, i % 2 ? hem : hem * 0.86),
      c = ring(i + 1, 0.94, 0.128),
      d = ring(i, 0.94, 0.128),
      e = ring(i, 1.28, 0.205),
      f = ring(i + 1, 1.28, 0.205)
    k.tri(a, c, b, silk)
    k.tri(a, d, c, silk)
    k.tri(d, f, c, silk)
    k.tri(d, e, f, silk)
    k.tri(e, [x, y + 1.33, -0.45], f, silk)
  }
  k.cyl(x, y + 1.315, -0.45, 0.078, 0.1, 0.22, '#ba9577', 8)
  k.cyl(x, y + 0.945, -0.45, 0.136, 0.136, 0.03, '#b19378', 8)
}

function display(k: Kit, bay: Opening, east: boolean) {
  const { x, w, sill, head, depth } = bay
  const y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, -depth, w, h, '#453834', 0.8, 0.4)
  k.box(x, sill + 0.04, -0.35, w, 0.08, 0.78, '#a8998e')
  gown(k, x - w * 0.21, sill + 0.08, east ? 0.3 : 0.43, east ? '#cabaaa' : '#fff9e7')
  gown(k, x + w * 0.14, sill + 0.08, 0.25, east ? '#e8cbbc' : '#eee2d1')
  if (east) {
    for (const s of [-1, 1]) {
      const u = x + s * 1.32
      k.cyl(u, sill + 0.33, -0.32, 0.014, 0.014, 0.56, silver, 6)
      k.cyl(u, sill + 0.6, -0.33, 0.246, 0.246, 0.045, '#cfc4b7', 10, 0.93, 0, s * 0.32)
      k.cyl(u, sill + 0.64, -0.29, 0.12, 0.12, 0.12, '#ddd2bf', 10, 0.93, 0, s * 0.32)
    }
  }
  panel(k, x, y, 0.012, w, h, 'plateGlass:#c9d1d3')
  k.box(x, y, 0.04, 0.042, h, 0.074, black)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.045), y, 0.05, 0.1, h + 0.08, 0.114, black)
    k.box(x, y + (s * h) / 2, 0.052, w, 0.076, 0.126, black)
  }
}

function street(k: Kit, face: Face) {
  const { w, base, grade } = face
  const foot = grade(3.7)
  const east = opening(-2.05, 3.22, 0.32, 2.08, 0.84)
  const west = opening(1.77, 2.65, 0.32, 2.08, 0.84)
  const tall = opening(-2.09, 1.06, 2.91, 4.66)
  const wide = opening(2.55, 1.98, 3.16, 4.48)
  const entry = opening(3.725, 1.03, base, 2.08, 0.21)
  masonry(k, w, base, eaves, lime, [east, west, tall, wide, entry], '#6f675f')
  plinth(k, face, [[entry.x - entry.w / 2, entry.x + entry.w / 2]], 0.32, black)
  display(k, east, true)
  display(k, west, false)
  // Twelve small lights above the letter plate and a louvred shutter at the opposite end.
  panel(k, entry.x, (base + entry.head) / 2, -0.21, entry.w, entry.head - base, '#24242c')
  k.box(entry.x, foot, -0.038, 1.03, 0.132, 0.355, 'flags:#bdb5ae')
  const top = 2.01,
    low = foot + 0.46
  panel(k, entry.x, (top + low) / 2, -0.18, 0.79, top - low, 'glass:#505b60')
  for (const s of [-1, 1]) {
    k.box(entry.x + s * 0.13, (top + low) / 2, -0.15, 0.037, top - low, 0.084, black)
    k.box(entry.x + s * 0.46, (foot + 2.08) / 2, -0.12, 0.12, 2.08 - foot, 0.15, black)
  }
  for (let i = 0; i < 5; i++) k.box(entry.x, low + (i * (top - low)) / 4, -0.137, 0.8, 0.038, 0.05, black)
  k.box(entry.x, foot + 0.308, -0.176, 0.31, 0.071, 0.089, silver)
  k.ball(entry.x - 0.4, foot + 1.04, -0.034, 0.037, 0.037, 0.04, silver)
  k.box(-4.315, 1.025, 0.04, 1.11, 2.28, 0.06, '#14151f')
  for (let i = 0; i < 23; i++) panel(k, -4.315, 0.01 + i * 0.09, 0.079, 1.066, 0.032, 'metal:#43444c')
  for (const x of [-4.885, -3.75, -0.322, 0.33, 3.184, 4.274]) {
    k.box(x, (base + 2.2) / 2, 0.082, 0.135, 2.2 - base, 0.12, black)
    k.box(x, 2.046, 0.102, 0.2, 0.152, 0.132, black)
  }
  k.box(-0.04, 2.355, 0.065, 9.81, 0.46, 0.15, black)
  for (const [x, width, label] of [
    [-2.635, 4.61, 'BURR BRIDAL'],
    [2.39, 4.21, 'CAMBRIDGE'],
  ] as const) {
    k.box(x, 2.447, 0.151, width, 0.615, 0.078, black)
    k.sign(x, 2.45, 0.2, width - 0.63, 0.56, label, 'transparent', '#f6f5ee', 0, {
      border: false,
      weight: 400,
      height: 0.97,
    })
  }
  // A long two-over-two and a low three-light with top vents and closed blinds.
  panel(k, tall.x, 3.785, -0.16, tall.w, 1.75, 'glass:#48454a')
  for (const dx of [-0.51, 0, 0.51]) k.box(tall.x + dx, 3.785, -0.057, dx ? 0.085 : 0.034, 1.75, 0.212, black)
  for (const y of [2.92, 3.79, 4.65]) k.box(tall.x, y, -0.027, 1.19, 0.079, 0.177, black)
  panel(k, wide.x, 3.82, -0.16, wide.w, 1.32, 'glass:#b3aa9b')
  for (let i = 0; i < 17; i++) panel(k, wide.x, 3.23 + i * 0.071, -0.149, 1.97, 0.018, '#8b857e')
  for (const s of [-1, 1]) {
    const x = wide.x + s * 0.69
    panel(k, x, 4.2, -0.115, 0.57, 0.44, 'glass:#696c70')
    for (const dx of [0.4, 0.976]) k.box(wide.x + s * dx, 3.82, -0.061, 0.06, 1.33, 0.207, black)
    k.box(x, 4, -0.038, 0.58, 0.072, 0.166, black)
    k.box(wide.x, 3.82 + s * 0.65, -0.05, 2.13, 0.072, 0.223, black)
  }
  k.box(wide.x, 3.125, 0.021, 2.22, 0.068, 0.204, black)
  gutter(k, w, eaves)
  pipe(k, -5.088, base, eaves - 0.13)
  k.rod(4.05, 4.16, 0, 4.05, 4.16, 0.83, 0.021, black)
  k.rod(4.05, 4.37, 0, 4.05, 4.16, 0.55, 0.018, black)
  k.box(4.05, 3.87, 0.514, 0.062, 0.539, 0.561, black)
  for (const s of [-1, 1])
    k.sign(
      4.05 + s * 0.04,
      3.87,
      0.514,
      0.54,
      0.2,
      'BURR BRIDAL',
      'transparent',
      '#f5efe7',
      (s * Math.PI) / 2,
      { border: false }
    )
}

export default {
  id: 'w136341488',
  name: 'Burr Bridal',
  aliases: ['46 King Street', '48 King Street'],
  view: [399.593, -380.63, 401.259, -369.191, 2.88],
  eaves,
  roofRise: 3.12,
  wall: lime,
  roof: 'slate:#806d61',
  mass(k, site) {
    const p = site.points
    const shoulder = mix(p[8], p[7], 0.69)
    const west = mix(p[9], p[0], 0.5),
      east = mix(p[8], shoulder, 0.5)
    const inner = 3.13
    // One continuous wall with the later low rooms following the angular back boundary.
    for (let i = 0; i < 7; i++)
      elevation(k, site, p[i], p[i + 1], (w, base, grade) => {
        const windows = i === 3 ? [-2.73, 0, 2.73] : i === 0 ? [-1.5, 0] : i === 4 ? [0] : []
        const holes = windows.map((x) => opening(x, 0.98, 1.01, 2.38))
        const exit = i === 0 ? grade(1.65) : 0
        masonry(
          k,
          w,
          base,
          inner,
          'stock:#e9e4db',
          i === 0 ? [...holes, opening(1.65, 0.94, base, exit + 2.06)] : holes
        )
        for (const o of holes) sash(k, o, '#515960', true)
        if (i === 0) {
          panel(k, 1.65, (base + exit) / 2 + 0.85, -0.16, 0.94, exit + 1.7 - base, black)
          door(k, 1.65, exit, 0.94, exit + 2.06, black, { flap: false, panels: 2 })
        }
        k.box(0, inner, 0, w + 0.04, 0.125, 0.22, 'metal:#66605b')
        if (i === 3 || i === 0) pipe(k, -w / 2 + 0.18, base, inner)
      })
    pitch(
      k,
      [...p.slice(0, 8), shoulder].map((q) => at(q, inner)),
      '#595858'
    )
    elevation(k, site, p[0], shoulder, (w, base) => {
      const holes = [-2.98, 0.5, 3.32].map((x) => opening(x, 0.84, 3.39, 4.55))
      masonry(k, w, base, eaves, lime, holes)
      for (const o of holes) sash(k, o, '#474a51', true)
      gutter(k, w, eaves)
    })
    // Recess the party wall behind No. 50. The brick return already closes
    // the end at the back, so the plaster needs no end cap here.
    elevation(k, site, p[7], p[8], (w, base) => {
      panel(k, 0, (base + inner) / 2, -0.016, w, inner - base, lime)
    })
    for (const [a, b, shared] of [
      [shoulder, p[8], true],
      [p[9], p[0], false],
    ] as const) {
      elevation(k, site, a, b, (w, base, grade) => {
        const holes = shared ? [] : [opening(0.39, 0.81, 3.36, 4.54)]
        k.at(0, 0, shared ? -0.016 : 0, 0, () => {
          masonry(k, w, shared ? inner : base, eaves, lime, holes)
          for (const o of holes) sash(k, o, '#585860', true)
          k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [0, 7.26, 0], lime)
          if (!shared) {
            plinth(k, { w, base, grade }, [], 0.33, black)
            for (const s of [-1, 1])
              strip(k, [(s * w) / 2, eaves, 0], [0, 7.26, 0], 0.154, 0.216, 'stone:#ada599')
          }
        })
      })
    }
    elevation(k, site, p[8], p[9], (w, base, grade) => street(k, { w, base, grade }))
    const l = at(east, 7.26),
      r = at(west, 7.26)
    const x = at(mix(east, west, 0.327), 7.26),
      y = at(mix(east, west, 0.645), 7.26)
    const apex = at(mix(mix(east, west, 0.486), mix(shoulder, p[0], 0.486), 0.355), 8.04)
    cover(k, [at(p[8], eaves), at(p[9], eaves), r, l], tile)
    cover(k, [x, y, apex], tile)
    const backA = at(shoulder, eaves),
      backB = at(p[0], eaves)
    for (const tri of [
      [backA, x, l],
      [backA, apex, x],
      [backB, r, y],
      [backB, y, apex],
      [backA, backB, apex],
    ])
      cover(k, tri, tile)
    for (const [a, b] of [
      [l, x],
      [x, apex],
      [apex, y],
      [y, r],
    ])
      strip(k, a, b, 0.116, 0.188, '#877261')
    return true
  },
} satisfies BuildingDetail
