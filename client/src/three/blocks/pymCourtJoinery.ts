import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { coat, sheet, type Coat } from '../regional/homeFinish'
import { casement, paintWall, room, type Hole } from '../regional/homeFronts'
import { walkHeight } from '../walkHeight'

// Both estates have brick piers and rendered panels, but the joinery changes
// from dark aluminium on the mews to white casements and iron at the gardens.
export const mews = { wall: coat('gault:#bd9e76'), frame: '#41494e', white: false }
export const gardens = { wall: coat('gault:#c3a77b'), frame: '#efede5', white: true }
const cream = coat('render:#ebe8de')
const iron = 'enamel:#373d42'
type Guard = 'rail' | 'glass' | 'balcony'
export type CourtWall = {
  w: number
  grade: (x: number) => number
  render: (left: number, right: number, above?: number) => void
  light: (x: number, sill: number, w: number, h: number, panes?: number, guard?: Guard) => void
  door: (x: number, width: number, service?: boolean) => void
  shutter: (x: number, width: number, height: number, shade?: boolean) => void
}

function guardRail(k: Kit, x: number, sill: number, wide: number, style: Guard) {
  const w = wide + 0.23
  const deep = style === 'balcony' ? 1.12 : 0.19
  const cap = style === 'rail' ? iron : 'metal:#acb1b1'
  if (style === 'balcony') {
    k.box(x, sill - 0.095, deep / 2, w + 0.15, 0.16, deep + 0.12, 'stone:#d8d5cc')
    for (const s of [-1, 1]) {
      k.box(x + (s * w) / 2, sill + 0.51, deep / 2, 0.025, 0.91, deep, 'plateGlass:#a7b9bb')
      k.box(x + (s * w) / 2, sill + 1.01, deep / 2, 0.052, 0.055, deep, cap)
    }
  }
  const left = x - w / 2
  if (style === 'rail') {
    const count = Math.round(w / 0.14)
    for (let i = 1; i < count; i++) {
      const u = left + (i * w) / count
      sheet(k, u - 0.013, u + 0.013, sill + 0.08, sill + 0.99, deep, iron)
    }
  } else sheet(k, left, left + w, sill + 0.09, sill + 0.99, deep, 'plateGlass:#99b0b7')
  for (const u of [left, left + w]) k.box(u, sill + 0.54, deep, 0.039, 0.95, 0.048, cap)
  for (const v of [0.07, 1.01]) k.box(x, sill + v, deep, w + 0.06, 0.059, 0.062, cap)
  if (style !== 'balcony') {
    for (const u of [left, left + w]) k.box(u, sill + 0.99, deep / 2, 0.04, 0.04, deep, cap)
  }
}

// Coordinates start at the left-hand corner of each actual elevation.
// Draw one set of reveals, including on walls broken up by render bands.
export function courtWall(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  high: number,
  finish: typeof mews,
  draw: (side: CourtWall) => void
) {
  const level = foundationLevel(site)
  const w = length(a, b)
  const yaw = yawOf(a, b)
  const base = wallFooting(a, b, level, -0.22)
  const { wall, frame, white } = finish
  const grade = (x: number) =>
    walkHeight(
      a[0] + x * Math.cos(yaw) + 0.28 * Math.sin(yaw),
      a[1] - x * Math.sin(yaw) + 0.28 * Math.cos(yaw)
    ) - level
  const holes: Hole[] = []
  const strips: { left: number; right: number; above: number }[] = []
  k.at(a[0], 0, a[1], yaw, () => {
    draw({
      w,
      grade,
      render(left, right, above = 2.82) {
        strips.push({ left, right, above })
      },
      light(x, low, wide, h, lights = 1, guard) {
        const top = low + h
        const deep = 0.145
        holes.push({ kind: 'window', x, w: wide, low, top, deep, lights })
        if (low < 2.5) {
          casement(k, x, low, wide, h, -deep, lights, white ? 'top' : 'plain', frame)
        } else {
          const l = x - wide / 2,
            r = x + wide / 2
          sheet(k, l, r, low, top, -deep, frame)
          sheet(k, l + 0.065, r - 0.065, low + 0.073, top - 0.067, -deep + 0.012, room(x * 5 + low * 3))
          for (let i = 1; i < lights; i++)
            k.box(l + (wide * i) / lights, low + h / 2, -0.108, 0.06, h - 0.09, 0.06, frame)
          if (white) sheet(k, l + 0.055, r - 0.055, top - 0.39, top - 0.34, -0.102, frame)
        }
        k.box(x, low - 0.028, -0.031, wide + 0.095, 0.078, 0.251, white ? 'stone:#e4e0d5' : 'metal:#848d91')
        if (guard) guardRail(k, x, low, wide, guard)
      },
      door(x, wide, service = false) {
        const low = grade(x) + 0.035,
          top = low + 2.25,
          deep = 0.207
        holes.push({ kind: 'door', x, w: wide, low, top, deep, lights: 1 })
        const l = x - wide / 2,
          r = x + wide / 2
        sheet(k, l, r, low, top, -deep, iron)
        const leaf = service ? wide : 1.04
        sheet(k, l + 0.06, l + leaf - 0.06, low + 0.09, top - 0.06, -0.183, service ? '#535b5c' : '#43545b')
        if (!service) {
          sheet(k, l + 0.125, l + leaf - 0.125, low + 0.28, top - 0.135, -0.168, 'glass:#394a53')
          sheet(k, l + leaf + 0.024, r - 0.065, low + 0.14, top - 0.072, -0.177, 'glass:#4f636a')
          k.box(l + leaf, low + 1.12, -0.157, 0.06, 2.21, 0.096, frame)
          k.box(r + 0.156, low + 1.29, 0.028, 0.162, 0.3, 0.077, 'metal:#a6a59e')
          k.box(r + 0.156, low + 1.34, 0.074, 0.108, 0.072, 0.025, iron)
        }
        k.box(l + leaf - 0.14, low + 1.08, -0.104, 0.036, 0.51, 0.07, 'metal:#b7b6af')
        k.box(x, low - 0.084, -0.018, wide + 0.12, 0.17, 0.436, 'stone:#cabfac')
        k.box(x, top + 0.102, 0.32, wide + 0.52, 0.124, 0.736, 'metal:#8b9292')
      },
      shutter(x, wide, height, shade = false) {
        const low = grade(x),
          top = low + height,
          deep = 0.21
        holes.push({ kind: 'door', x, w: wide, low, top, deep, lights: 0 })
        const l = x - wide / 2,
          r = x + wide / 2
        sheet(k, l, r, low, top, -deep, '#25292c')
        sheet(k, l + 0.06, r - 0.06, low + 0.04, top - 0.08, -0.19, shade ? '#363d40' : '#576061')
        for (let y = low + 0.33; y < top - 0.12; y += 0.34)
          sheet(k, l + 0.06, r - 0.06, y, y + 0.034, -0.174, '#282e31')
        k.box(x, top - 0.055, -0.079, wide, 0.112, 0.138, 'metal:#62676a')
        k.box(x, low - 0.084, -0.056, wide, 0.18, 0.34, 'stone:#9f9586')
      },
    })
    function field(left: number, right: number, paint: (y: number) => Coat) {
      const width = right - left
      if (width < 0.001) return
      const cuts = holes.filter((o) => o.x >= left && o.x < right).map((o) => ({ ...o, x: o.x - left }))
      k.at(left, 0, 0, 0, () =>
        paintWall(k, {
          w: width,
          base,
          tops: [
            [0, high],
            [width, high],
          ],
          holes: cuts,
          paint,
          phase: left,
        })
      )
    }
    let start = 0
    for (const { left, right, above } of strips.sort((a, b) => a.left - b.left)) {
      field(start, left, () => wall)
      field(left, right, (y) => (y >= above ? cream : wall))
      start = right
    }
    field(start, w, () => wall)
  })
}
