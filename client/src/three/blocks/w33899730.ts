import { wallProfile } from '../foundations'
import { later, type Kit } from '../kit'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type BlockPlan, type Opening } from '../regional/homeBlockPlan'
import { coat, dim, panel, shaded, sheet, soldiers, type Coat } from '../regional/homeFinish'
import { toWorld } from '../regional/homePlan'
import { curve, disc, glazing, onSide, soffit, spandrel } from '../regional/judgeParts'
import type { BuildingDetail } from './types'

// Coleridge Road, looking both ways. John Sutton, July 2015, and N Chadwick, June 2021.
// https://www.geograph.org.uk/photo/4573166 and https://www.geograph.org.uk/photo/7142733
const paint = '#f4f5f4'
const grille = 'grate:#a09a99'

function lights(
  k: Kit,
  x: number,
  width: number,
  low: number,
  top: number,
  z: number,
  cols: number,
  rows: number
) {
  const divide = (n: number) => Array.from({ length: n - 1 }, (_, i) => (i + 1) / n)
  glazing(k, [x - width / 2, x + width / 2], [low, top], z, paint, 'glass:#535f61', {
    posts: divide(cols),
    rails: divide(rows),
    edge: 0.047,
    bar: 0.028,
  })
}

// The arch is blind, with radiating brickwork over a deeply set steel window.
// The upper left four lights are blanked around an extractor in both photos.
function arch(k: Kit, { x, w, top }: Opening, base: number, brick: Coat) {
  const r = w / 2
  const spring = top - r
  const depth = 0.21
  const head = curve(x, spring, r, r, 18)
  const outer = curve(x, spring, r + 0.21, r + 0.21, 18)
  spandrel(k, head, top, 0, brick.tint)
  soffit(k, [[x - r, base], ...head, [x + r, base]], 0, -depth, dim(brick.tint, 0.7))
  for (let i = 0; i < head.length - 1; i++) {
    soldiers(
      k,
      [
        [...head[i], 0.018],
        [...head[i + 1], 0.018],
        [...outer[i + 1], 0.018],
        [...outer[i], 0.018],
      ],
      shaded(brick, 1.15),
      0.21,
      i * 0.225,
      (i + 1) * 0.225
    )
  }
  const low = 1.46
  k.at(x, 0, -depth, 0, () => {
    const inside = shaded(brick, 0.84)
    panel(k, -r, r, base, low, 0, inside)
    panel(k, -r, -0.68, low, spring, 0, inside)
    panel(k, 0.68, r, low, spring, 0, inside)
    panel(k, -r, r, spring, top, 0, inside, 0, 1, 0.66)
    soffit(
      k,
      [
        [-0.68, low],
        [-0.68, spring],
        [0.68, spring],
        [0.68, low],
      ],
      0,
      -0.09,
      dim(brick.tint, 0.68)
    )
    lights(k, 0, 1.36, low, spring, -0.09, 6, 8)
    sheet(k, -0.66, -0.21, spring - 0.65, spring - 0.02, -0.04, paint)
    disc(k, -0.43, spring - 0.36, -0.025, 0.15, '#898683')
    disc(k, -0.43, spring - 0.36, -0.014, 0.108, 'grate:#a7a49c')
    k.box(0, low - 0.034, -0.015, 1.47, 0.075, 0.19, '#d7cdc0')
  })
  sheet(k, x - 0.113, x + 0.113, 6.03, 6.67, 0.019, grille)
}

function casement(
  k: Kit,
  { x, w, low, top, deep, lights: count }: Opening,
  base: number,
  brick: Coat,
  phase: number
) {
  const l = x - w / 2
  const r = x + w / 2
  panel(k, l, r, base, low, 0, brick, phase)
  soffit(
    k,
    [
      [l, low],
      [l, top],
      [r, top],
      [r, low],
    ],
    0,
    -deep,
    dim(brick.tint, 0.75)
  )
  k.box(x, low - 0.035, -0.035, w + 0.1, 0.072, deep + 0.11, '#dfd7c6')
  if (count === 3) {
    lights(k, x, w, low, top, -deep, 3, 5)
    soldiers(
      k,
      [
        [l, top, 0.013],
        [r, top, 0.013],
        [r, top + 0.2, 0.013],
        [l, top + 0.2, 0.013],
      ],
      brick,
      0.2,
      l,
      r
    )
    sheet(k, x - 0.17, x + 0.17, top + 0.44, top + 0.65, 0.017, grille)
  } else {
    // The lower range has paired casements beside a full-height louvre.
    for (const i of [0, 1]) lights(k, l + ((i + 0.5) * w) / 3, w / 3, low, top, -deep, 2, 3)
    sheet(k, r - w / 3, r, low, top, -deep, 'metal:#373b3b')
    for (let y = low + 0.04; y < top; y += 0.093)
      sheet(k, r - w / 3 + 0.024, r - 0.024, y - 0.025, y, -deep + 0.025, 'metal:#848783')
    disc(k, 0.69, 2.16, 0.019, 0.29, '#994c40', 18)
    disc(k, 0.69, 2.16, 0.028, 0.237, '#e1e0da', 18)
    k.sign(0.69, 2.16, 0.04, 0.25, 0.29, '5', 'transparent', '#242020', 0, { weight: 700, height: 0.83 })
    sheet(k, 1.2, 1.81, 1.34, 1.75, 0.02, '#dde2e4')
    const pipe = '#d8d1bd'
    k.rod(5.31, 0, 0.064, 5.31, 2.57, 0.064, 0.048, pipe, 6)
    k.rod(5.31, 2.57, 0.064, 5.02, 2.77, 0.135, 0.048, pipe, 6)
    k.rod(5.02, 2.77, 0.135, 4.88, 2.82, 0.135, 0.048, pipe, 6)
  }
}

function stack(k: Kit, brick: Coat) {
  const x = 0.65,
    z = -1.59
  k.box(x, 5.84, z, 0.65, 3.2, 0.73, dim(brick.tint, 0.77))
  k.box(x, 5.23, z, 0.7, 0.13, 0.78, '#56453e')
  k.box(x, 7.48, z, 0.71, 0.1, 0.8, '#57433c')
  k.cyl(x, 7.74, z, 0.108, 0.128, 0.43, '#3e3834', 9)
  k.cyl(x, 7.96, z, 0.14, 0.14, 0.055, '#383431', 9)
  k.box(0.78, 2.34, 0.052, 0.115, 4.68, 0.089, '#dedfdd')
  k.box(1.31, 1.18, 0.045, 1.06, 0.56, 0.08, 'enamel:#a7afaf')
}

// Two projecting covers face the pavement. Keep their positions relative to
// the street plan's cabinet, which also supplies the walking solid.
function cabinet(k: Kit, plan: BlockPlan) {
  const { ring } = plan.volumes[1]
  onSide(k, toWorld(plan.frame, ring[3]), toWorld(plan.frame, ring[0]), (w) => {
    const finish = 'enamel:#303734'
    for (const x of [w * 0.31, w * 0.63]) {
      k.box(x, 0.66, 0.045, 0.44, 0.85, 0.09, finish)
      sheet(k, x - 0.178, x + 0.178, 0.65, 0.98, 0.096, 'enamel:#404642')
      k.box(x, 1.07, 0.055, 0.46, 0.046, 0.125, '#505554')
      k.box(x, 0.12, 0.032, 0.055, 0.32, 0.063, finish)
    }
  })
}

export default {
  id: 'w33899730',
  name: 'Cherry Hinton Telephone Exchange',
  view: [1909.37, 1665.71, 1895.3, 1654.5, 3.05],
  eaves: 4.15,
  roofRise: 3.36,
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    const brick = coat(main.options.wall!)
    const walls = main.walls.map((w) => {
      const edge = w.source[0]
      if (edge !== 4 && edge !== 2) return w
      const a = site.points[edge],
        b = site.points[edge + 1]
      const base = k.scope === 'district' ? wallProfile(a, b, plan.datum, -0.12).base : 0
      // Reserve just these apertures for local infill. The street plan still
      // supplies the shell, yard fences, cabinet and all walking solids.
      const openings = w.openings.map((o) => ({
        ...o,
        letter: 'O',
        low: edge === 2 ? 1.43 : 1.5,
        top: edge === 2 ? 2.51 : o.letter === 'F' ? 5.2 : 3.24,
      }))
      later(k, () =>
        onSide(k, a, b, (length) => {
          const phase = (a[0] * (b[0] - a[0]) + a[1] * (b[1] - a[1])) / length
          for (const o of openings) {
            if (o.lights === 6) arch(k, o, base, brick)
            else casement(k, o, base, brick, phase)
          }
          if (edge === 4) stack(k, brick)
        })
      )
      return { ...w, openings }
    })
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    cabinet(k, plan)
    return true
  },
} satisfies BuildingDetail
