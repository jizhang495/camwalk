import { Color, Matrix4, PlaneGeometry } from 'three'
import type { Kit } from '../../client/src/three/kit'
import { chapelRise, crown, cupolaProfile, cupolaSpire, kings } from '../../client/src/three/Kings'
import { clockGold, clockRadius, stMary } from '../../client/src/three/StMary'
import type { AislePlan } from '../../client/src/three/stMaryAisle'
import type { Inlay } from './walls'
import type { RGB } from './types'

function rgb({ r, g, b }: Color): RGB {
  return [r, g, b]
}

// Keep the normal placement stack. The offline reducer substitutes the
// pattern for this plane, flush with the wall and without a second skin.
function panel(k: Kit, x: number, sill: number, w: number, h: number, pattern: (fine: boolean) => Inlay) {
  const plane = new PlaneGeometry()
  plane.userData.inlay = pattern
  k.stamp(plane, new Matrix4().makeScale(w, h, 1).setPosition(x, sill + h / 2, 0))
}

export function chapelOpenings(k: Kit) {
  kings(
    k,
    (kit, w, h, n) => {
      panel(kit, 0, 0, w, h, (fine) => lights(w, h, n, 'chapel', fine))
    },
    gatehouseCap
  )
}

// The individual sloping stone faces fall below the coarse mesh's area
// cutoff. Keep a continuous shoulder and a single taper from neck to tip.
function gatehouseCap(k: Kit) {
  const [, widest, shoulder, , , neck] = cupolaProfile
  const tip = cupolaSpire.base + cupolaSpire.height
  const rings = [[15.15, cupolaProfile[0][1]], widest, shoulder, neck, [tip, 0]]
  for (let i = 1; i < rings.length; i++) {
    const [y, radius] = rings[i - 1]
    const [top, end] = rings[i]
    k.cyl(0, (y + top) / 2, 0, end, radius, top - y, 'stone:#d4c9b7', 8, 0, Math.PI / 8)
  }
}

export function towerOpenings(k: Kit) {
  stMary(
    k,
    (kit, x, sill, w, h, count, style) => {
      panel(kit, x, sill, w, h, (fine) => lights(w, h, count, style === 'belfry' ? 'belfry' : 'leaded', fine))
    },
    (kit) => {
      panel(kit, 0, -clockRadius, clockRadius * 2, clockRadius * 2, (fine) =>
        dial(rgb(new Color(clockGold)), fine)
      )
    },
    aisleOpening
  )
}

// Reduce the recessed aisle to one plane. Keep the measured spring and
// shoulders at both distances, with the three or four lights at zoom.
function aisleOpening(k: Kit, x: number, { sill, spring, rise, r, count, glass, shoulder }: AislePlan) {
  const h = spring + rise - sill
  const y = (spring - sill) / h
  const pane = rgb(new Color(glass))
  panel(k, x, sill, 2 * r, h, (fine) => (at, emit, wall) => {
    const bays = fine ? count : 1
    const halfBar = 0.047 / (2 * r)
    const strip = (l: number, r: number, colour: RGB) => {
      emit(at(l, 0), at(r, 0), at(r, y), colour)
      emit(at(l, 0), at(r, y), at(l, y), colour)
    }
    let left = 0
    for (let i = 1; i < bays; i++) {
      strip(left, i / bays - halfBar, pane)
      strip(i / bays - halfBar, i / bays + halfBar, wall)
      left = i / bays + halfBar
    }
    strip(left, 1, pane)
    const tip = at(0.5, 1)
    for (const side of [0, 1]) {
      const bend = at(0.5 + (side - 0.5) * shoulder[0], y + (1 - y) * shoulder[1])
      emit(at(side, y), at(0.5, y), bend, pane)
      emit(at(0.5, y), tip, bend, pane)
      emit(at(side, y), bend, at(side, 1), wall)
      emit(at(side, 1), bend, tip, wall)
    }
  })
}

// Fill the whole opening, including both spandrels. At a few hundred
// metres an arched fan just in front of a solid backing can flicker.
function lights(
  w: number,
  h: number,
  count: number,
  style: 'chapel' | 'belfry' | 'leaded',
  fine: boolean
): Inlay {
  const chapel = style === 'chapel'
  const bell = style === 'belfry'
  const great = count === 9
  const bays = fine ? count : great ? 3 : 1
  const glass = new Color(chapel ? '#506274' : bell ? '#25272b' : '#526673')
  const pane = rgb(glass)
  const stone = rgb(new Color('#decdb0').lerp(glass, fine ? 0.18 : 0.55))
  const spring = 1 - (chapel ? chapelRise(count) : 0.54 * w) / h
  const edge = (x: number) => {
    const u = Math.abs(2 * x - 1)
    // Invert the two-centred arch used at Great St Mary's.
    const rise = chapel ? crown(u) : Math.sqrt(Math.max(0, (4 - (1 + u) ** 2) / 3))
    return spring + (1 - spring) * rise
  }
  return (at, emit, backing) => {
    function strip(
      x0: number,
      x1: number,
      bottomLeft: number,
      bottomRight: number,
      topLeft: number,
      topRight: number,
      colour: RGB
    ) {
      const a = at(x0, bottomLeft),
        b = at(x1, bottomRight),
        c = at(x1, topRight),
        d = at(x0, topLeft)
      if (bottomRight < topRight) emit(a, b, c, colour)
      if (bottomLeft < topLeft) emit(a, c, d, colour)
    }
    const line = (x: number, end: number, a: number, b: number, colour: RGB) =>
      strip(x, end, a, a, b, b, colour)
    function section(x: number, end: number, bar: boolean) {
      const fill = bar ? stone : pane
      if (!bar && fine && (chapel || w > 4)) {
        const y = spring * (chapel ? 0.508 : 0.53)
        const t = (chapel ? 0.125 : 0.075) / h
        line(x, end, 0, y - t, pane)
        line(x, end, y - t, y + t, stone)
        if (chapel) {
          // The head of each light reaches the spring of the main arch.
          // Two slopes survive at this distance. Omit the tiny cusps.
          const mid = (x + end) / 2
          const base = spring - (0.56 * w) / (count * h)
          const width = 0.14 / h
          line(x, end, y + t, base, pane)
          strip(x, mid, base, base, base, spring - width, pane)
          strip(mid, end, base, base, spring - width, base, pane)
          strip(x, mid, base, spring - width, base + width, spring, stone)
          strip(mid, end, spring - width, base, spring, base + width, stone)
          strip(x, mid, base + width, spring, spring, spring, pane)
          strip(mid, end, spring, base + width, spring, spring, pane)
        } else line(x, end, y + t, spring, pane)
      } else line(x, end, 0, spring, fill)
      const steps = bar ? 1 : bays >= 3 ? 2 : 4
      let a = x
      for (let i = 1; i <= steps; i++) {
        const b = x + (end - x) * (i / steps)
        const l = edge(a),
          r = edge(b)
        const thickness = fine ? (chapel ? 0.22 : 0.105) / h : 0
        const s = Math.max(spring, l - thickness),
          t = Math.max(spring, r - thickness)
        strip(a, b, spring, spring, s, t, fill)
        if (fine) strip(a, b, s, t, l, r, stone)
        strip(a, b, l, r, 1, 1, backing)
        a = b
      }
    }
    let left = 0
    for (let i = 1; i < bays; i++) {
      const centre = i / bays
      const half = ((great && (i % 3 === 0 || !fine) ? 1.65 : 1) * (chapel ? 0.076 : 0.055)) / w
      section(left, centre - half, false)
      section(centre - half, centre + half, true)
      left = centre + half
    }
    section(left, 1, false)
  }
}

// Great St Mary's west clock. The 48-sided cylinders and the tiny numeral
// strokes coincide in depth at this range. Tessellate the whole square
// once, filling the four corners in the surrounding tower stone.
function dial(gold: RGB, fine: boolean): Inlay {
  const n = fine ? 24 : 8
  const ink = rgb(new Color('#162234'))
  const brass = rgb(new Color().fromArray(gold).lerp(new Color('#fff1bd'), 0.24))
  return (at, emit, wall) => {
    const circle = (i: number, r?: number) => {
      const angle = (2 * Math.PI * i) / n
      const x = Math.sin(angle),
        y = Math.cos(angle)
      const size = 0.5 * (r ?? 1 / Math.max(Math.abs(x), Math.abs(y)))
      return at(0.5 + size * x, 0.5 + size * y)
    }
    for (let i = 0; i < n; i++) {
      const band = (lo: number, hi: number | undefined, colour: RGB) => {
        const a = circle(i, lo),
          b = circle(i + 1, lo),
          c = circle(i + 1, hi),
          d = circle(i, hi)
        emit(a, b, c, colour)
        emit(a, c, d, colour)
      }
      band(1, undefined, wall)
      if (fine) {
        band(0.88, 1, brass)
        band(0.67, 0.88, i % 2 ? ink : brass)
        band(0.59, 0.67, brass)
      } else band(0.62, 1, gold)
      const r = fine ? 0.59 : 0.62
      emit(at(0.5, 0.5), circle(i, r), circle(i + 1, r), fine && (i === 3 || i === 20) ? brass : ink)
    }
  }
}
