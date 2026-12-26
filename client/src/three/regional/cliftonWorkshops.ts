import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { jamb, panel, ribs, shelf } from './leisureFacades'
import { sheet, threshold, walls, type P3 } from './placeParts'

// Clifton Road estate. The JLL/Bidwells plan and photographs show pitched steel
// frames, translucent roof lights, brick plinths, blue roller shutters and
// corrugated upper walls. Unit 54 has changed colour since the earlier survey.
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2022/11/Clifton-Road-Brochure.pdf
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2025/02/54-clifton-road-brochure.pdf
// Window divisions, bay colours, shutter widths and the position of each
// skylight are estimates. No lettering for the changing trade counters.
const palette = {
  grey: ['#afb8bd', '#315c88', 'brick:#9a7058'],
  cream: ['#dddace', '#274f84', 'brick:#92674d'],
  dark: ['#45494c', '#646a72', 'brick:#916448'],
  green: ['#395a56', '#285985', 'brick:#9e765d'],
}
type Finish = keyof typeof palette
type Bays = Record<number, number[]>
const silver = 'metal:#b3b9b8'

// Clip each triangle to the ridge rather than covering the gaps between
// workshops. In particular the rear wall steps back four times at 15–18.
export function portalRoof(k: Kit, ring: Vec2[], front: number, eaves: number, ridge: number) {
  const a = ring[front],
    b = ring[(front + 1) % ring.length]
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const dx = (b[0] - a[0]) / length,
    dz = (b[1] - a[1]) / length
  const depth = ([x, z]: Vec2) => (x - a[0]) * dz - (z - a[1]) * dx
  const lo = Math.min(...ring.map(depth)),
    hi = Math.max(...ring.map(depth))
  const centre = (lo + hi) / 2
  const rise = (p: Vec2) => (ridge - eaves) * (1 - (Math.abs(depth(p) - centre) * 2) / (hi - lo))
  const point = (p: Vec2): P3 => [p[0], eaves + rise(p), p[1]]
  const clip = (p: Vec2, q: Vec2): Vec2 => {
    const t = (centre - depth(p)) / (depth(q) - depth(p))
    return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]
  }
  for (const face of ShapeUtils.triangulateShape(
    ring.map((p) => new Vector2(...p)),
    []
  )) {
    for (const s of [-1, 1]) {
      const roof: P3[] = []
      face.forEach((index, i) => {
        const p = ring[index],
          q = ring[face[(i + 1) % 3]]
        if ((depth(p) - centre) * s >= 0) roof.push(point(p))
        if ((depth(p) - centre) * (depth(q) - centre) < 0) roof.push(point(clip(p, q)))
      })
      sheet(k, roof.reverse(), 'metal:#939a9c')
    }
  }
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    const trim: P3[] = [point(q)]
    if ((depth(p) - centre) * (depth(q) - centre) < 0) trim.push(point(clip(p, q)))
    sheet(k, [[p[0], eaves, p[1]], [q[0], eaves, q[1]], ...trim, point(p)], 'metal:#92999c')
  })
  // Short lights on the uninterrupted front pitch. Use a modest inset so
  // even the elbows and steps behind the main row stay open.
  if (length < 8 || centre < 3) return
  const count = Math.max(1, Math.round(length / 6.2))
  const light = (u: number, v: number): P3 => {
    const p: Vec2 = [a[0] + u * dx + v * dz, a[1] + u * dz - v * dx]
    return [p[0], eaves + rise(p) + 0.048, p[1]]
  }
  const end = Math.min(centre - 0.4, 4.3)
  for (let i = 0; i < count; i++) {
    const u = ((i + 0.5) * length) / count
    sheet(
      k,
      [light(u - 0.5, 1.4), light(u + 0.5, 1.4), light(u + 0.5, end), light(u - 0.5, end)],
      'glass:#b1c0c2'
    )
  }
}

// Tucked behind a folded steel goalpost. The horizontal channels of the
// shutter run across the vertical ones of the cladding above the lintel.
export function shutter(k: Kit, x: number, y: number, w: number, h: number, colour: string) {
  const mid = y + h / 2
  ribs(k, x, mid, 0.045, w, h, Math.round(h / 0.117), colour)
  for (const s of [-1, 1]) {
    const post = x + (s * w) / 2
    jamb(k, post, mid, h, 0.035, 0.155, '#43474a')
    panel(k, post + s * 0.068, mid, 0.156, 0.14, h, 'metal:#b2b6b7')
    panel(k, post + s * 0.068, y + 0.5, 0.16, 0.14, 1, '#deb834')
  }
  k.box(x, y + h + 0.14, 0.115, w + 0.32, 0.28, 0.25, 'metal:#737d80')
  panel(k, x, y + 0.06, 0.06, w, 0.12, '#292f33')
  shelf(k, x, y + 0.01, w, 0.01, 0.21, silver)
}

function counter(k: Kit, x: number, y: number, w: number, side: number, colour: string) {
  const door = x - (side * (w - 1.04)) / 2
  const light = x + side * 0.54,
    span = w - 1.08
  panel(k, door, y + 1.07, 0.036, 1.04, 2.14, colour)
  panel(k, door, y + 1.44, 0.05, 0.79, 1.18, 'glass:#4e6470')
  k.box(door + side * 0.43, y + 1.05, 0.085, 0.036, 0.38, 0.1, silver)
  if (span < 0.6) return
  const n = Math.ceil(span / 1.18)
  panel(k, light, y + 1.54, 0.03, span, 1.22, 'glass:#647887')
  for (let i = 0; i <= n; i++) panel(k, light + span * (i / n - 0.5), y + 1.54, 0.077, 0.07, 1.24, '#e0e3dc')
  for (const v of [0.93, 1.83, 2.15]) panel(k, light, y + v, 0.08, span + 0.065, 0.065, '#eaede7')
  k.box(light, y + 0.88, 0.08, span + 0.12, 0.08, 0.17, silver)
}

// Shutter stations measured from the left end of the wall looking in.
// Split at the middle of each pair, fitting the office into the larger gap.
export function workshop(
  front: number,
  centres: number[],
  eaves: number,
  ridge: number,
  finish: Finish,
  others: Bays = {}
) {
  const [clad, door, brick] = palette[finish]
  const bays: Bays = { ...others, [front]: centres }
  return (k: Kit, site: Feature) => {
    portalRoof(k, site.points, front, eaves, ridge)
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face,
        l = -w / 2,
        r = w / 2,
        band = 2.71
      sheet(
        k,
        [
          [l, base, 0],
          [r, base, 0],
          [r, band, 0],
          [l, band, 0],
        ],
        brick
      )
      ribs(k, 0, (band + eaves) / 2, 0.002, w, eaves - band, Math.round(w / 0.225), clad, true)
      k.box(0, eaves - 0.07, 0.032, w + 0.07, 0.15, 0.138, 'metal:#616768')
      panel(k, 0, band, 0.018, w, 0.08, '#c0c0b8')
      const row = bays[i]
      if (!row) {
        if (w > 9) ribs(k, l + 1.8, band + 0.89, 0.02, 1.12, 0.65, 10, '#525d5d')
        return
      }
      row.forEach((c, j) => {
        const x = l + c
        const left = j === 0 ? 0 : (row[j - 1] + c) / 2
        const right = j === row.length - 1 ? w : (c + row[j + 1]) / 2
        const span = Math.min(4.65, 2 * (Math.min(c - left, right - c) - 0.38))
        const side = c - left > right - c ? -1 : 1
        const space = Math.max(c - left, right - c) - span / 2
        const width = Math.min(5.3, space - 1.15)
        shutter(k, x, threshold(k, site, face, x), span, Math.min(eaves - 0.68, 4.53), door)
        const mid = x + side * (span / 2 + 0.65 + width / 2)
        if (width > 1.1) counter(k, mid, threshold(k, site, face, mid), width, side, door)
        k.box(l + left + 0.12, (base + eaves) / 2, 0.066, 0.113, eaves - base, 0.135, 'metal:#505853')
      })
    })
  }
}
