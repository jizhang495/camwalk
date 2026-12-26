import type { Vec2 } from '../../geo'
import { buildingLevel, foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { brickFace, frame, side, type Hole } from '../regional/westcottStone'
import { panel } from '../wallPanel'
import { buff, cap, deck, guard, rail, tub, undercroft, white } from './malcolmPlace'
import type { BuildingDetail } from './types'

// The low green doors are on the paved, south-facing side. The back of this
// same range is much taller, with two bands of vents below the bedroom lights.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8242153.html
// https://www.greatercambridgeplanning.org/media/1519/historic-core-appraisal-2016-manor-street.pdf#page=1
const roof = 12.9,
  floor = 4.55,
  step = 1.88,
  kerb = 0.73
const rise = (roof - floor - kerb) / 3
const felt = 'metal:#68645c'
const dark = 'metal:#393536'
const glazing = ['glass:#46525b', 'glass:#616467', 'glass:#384553', 'glass:#777979']

function rearWindow(k: Kit, { x, w, sill, head }: Hole, index: number) {
  const h = head - sill,
    y = (sill + head) / 2
  k.box(x, y, -0.098, w, h, 0.198, dark)
  panel(k, x, y, 0.012, w - 0.143, h - 0.14, glazing[index % glazing.length])
  if (w > 1.2) panel(k, x, y, 0.023, 0.071, h, dark)
  if (h > 1.12) panel(k, x, y + 0.07, 0.024, w, 0.105, dark)
  k.box(x, sill - 0.022, 0.02, w + 0.079, 0.047, 0.124, dark)
}

function terrace(k: Kit, x: number, y: number, z: number, w: number, i: number) {
  const clear = w - 0.55
  const h = 2.12
  k.at(x, y, z, 0, () => {
    panel(k, 0, h / 2, 0.009, clear, h, white)
    const door = i % 4 === 0 ? rail : white
    for (let c = 0; c < 4; c++) {
      const u = ((c - 1.5) * clear) / 4
      if (c === 2) panel(k, u, h / 2, 0.017, clear / 4 - 0.01, h, door)
      panel(k, u, h / 2, 0.027, clear / 4 - 0.085, h - 0.15, glazing[(i + c) % 4])
    }
    k.box(0, h + 0.041, 0.075, clear + 0.065, 0.09, 0.19, white)
    panel(k, 0.025, h / 2, 0.048, 0.073, h, door)
    if (i % 4 === 0) tub(k, 1.34, 0, step - 0.48, 0.87)
    if (i % 5 === 1) tub(k, -1.78, 0, step - 0.47, 1.06)
    if (i % 6 === 2 && y + 2 * rise < roof) {
      k.rod(1.76, 2.42, 0.85, 1.76, 1.81, 0.85, 0.012, '#433f37')
      k.cyl(1.76, 1.61, 0.85, 0.22, 0.1, 0.22, '#834b31', 10)
      k.ball(1.76, 1.74, 0.85, 0.27, 0.19, 0.26, 'foliage:#697839')
    }
  })
}

// Solid sloping cheeks between the recessed sitting rooms. The pale band
// beneath their brick tops continues the thin strip under the parapet cap.
function cheek(k: Kit, x: number, outer: boolean) {
  const length = Math.hypot(step, rise) * 3
  const slope = Math.atan2(rise, step),
    mid = (floor + kerb + roof) / 2
  if (!outer)
    for (const s of [-1, 1])
      k.at(x + s * 0.102, 0, 0, (s * Math.PI) / 2, () => {
        for (let j = 0; j < 3; j++) {
          const a = s * step * j,
            b = s * step * (j + 1),
            low = floor + rise * j
          const p: [number, number, number] = [a, low, 0],
            q: [number, number, number] = [b, low, 0]
          const r: [number, number, number] = [b, low + rise + kerb, 0],
            t: [number, number, number] = [a, low + kerb, 0]
          if (s > 0) {
            k.tri(p, q, r, buff)
            k.tri(p, r, t, buff)
          } else {
            k.tri(p, r, q, buff)
            k.tri(p, t, r, buff)
          }
        }
      })
  k.box(x, mid - 0.16, -step * 1.5, 0.23, 0.041, length, white, slope)
  k.box(x, mid - 0.035, -step * 1.5, 0.213, 0.11, length + 0.05, buff, slope)
}

export default {
  id: 'w93900091',
  name: 'Stepped terraces at 18–47 Malcolm Place',
  view: [418.29, -411.24, 404.21, -403.06, 5.4],
  wall: buff,
  roof: felt,
  eaves: roof,
  roofRise: 0,
  mass(k, site) {
    const [sw, , nw, ne, , se] = site.points
    const datum = foundationLevel(site)
    const base = (a: Vec2, b: Vec2) => (k.scope === 'building' ? -0.15 : wallFooting(a, b, datum, -0.15))
    const podium = deck + (k.scope === 'district' ? buildingLevel('w136340691') - datum : 0)
    side(k, sw, se, (w) => {
      const bay = w / 10
      const bottom = base(sw, se)
      const ledge = (floor + kerb + bottom) / 2
      k.box(0, ledge, -0.128, w - 0.04, floor + kerb - bottom, 0.256, buff)
      const doorHeight = floor - podium - 0.18
      for (let j = 0; j < 10; j++) {
        const x = (j - 4.5) * bay,
          clear = bay - 0.46
        const y = podium + doorHeight / 2
        panel(k, x, y, 0.013, clear, doorHeight, '#07634b')
        k.box(x, podium + doorHeight + 0.06, 0.024, clear + 0.12, 0.14, 0.13, cap)
        for (const s of [-1, 1]) {
          panel(k, x + (s * clear) / 2, y, 0.033, 0.041, doorHeight, white)
          k.box(x + (s * clear) / 4, y + 0.12, 0.045, 0.069, 0.049, 0.08, '#1f312b')
        }
        for (let c = 1; c < 16; c++)
          panel(k, x + clear * (c / 16 - 0.5), y, 0.021, c % 4 === 0 ? 0.026 : 0.012, doorHeight, '#114d3e')
      }
      for (let j = 0; j < 3; j++) {
        const y = floor + j * rise,
          z = -step * j
        k.box(0, y - 0.077, z - step / 2, w - 0.05, 0.153, step + 0.02, 'flags:#c4b89d')
        if (j > 0) k.box(0, y + kerb / 2, z - 0.115, w - 0.04, kerb, 0.23, buff)
        k.box(0, y + kerb - 0.135, z + 0.009, w, 0.042, 0.055, white)
        guard(k, 0, w - 0.27, y + kerb + 0.302, z - 0.102)
        k.box(0, y + rise / 2, z - step - 0.09, w - 0.02, rise + 0.009, 0.18, buff)
        for (let i = 0; i < 10; i++) terrace(k, (i - 4.5) * bay, y, z - step, bay, i + j * 11)
      }
      for (let j = 0; j <= 10; j++) {
        const end = j === 0 || j === 10
        cheek(k, (j - 5) * (end ? (w - 0.19) / 10 : bay), end)
      }
      const depth = 14.684 - 3 * step
      k.box(0, roof - 0.31, -3 * step - depth / 2, w - 0.04, 0.21, depth - 0.02, felt)
      k.box(0, roof - kerb / 2, -3 * step - 0.13, w - 0.07, kerb, 0.26, buff)
      k.box(0, roof - 0.016, -3 * step - 0.14, w, 0.054, 0.31, cap)
      k.box(0, roof - 0.14, -3 * step, w, 0.036, 0.04, white)
    })
    side(k, ne, nw, (w) => {
      const bottom = base(ne, nw)
      const windows: Hole[] = []
      const span = w / 10
      for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * span
        for (const j of [0, 1]) {
          const low = floor + rise * j + 0.58
          for (const dx of [-1.9, -0.2]) windows.push(frame(x + dx, 0.89, low, low + 1.55))
          windows.push(frame(x + 1.65, 1.63, low, low + 1.55))
        }
        windows.push(
          frame(x - 1.48, 1.74, 11.28, 12.17),
          frame(x + 0.44, 0.78, 11.28, 12.17),
          frame(x + 1.9, 1.43, 11.28, 12.17)
        )
        // The two low bands of grilles are interrupted by recessed piers.
        k.box(x - span / 2 + 0.15, (bottom + 4.39) / 2, 0.057, 0.29, 4.39 - bottom, 0.2, buff)
        for (const y of [1.35, 3.68]) {
          for (const dx of [-1.56, 1.09]) {
            const width = dx < 0 ? 1.65 : 2.88
            panel(k, x + dx, y, 0.013, width, 0.73, '#242628')
            for (const s of [-1, 1]) panel(k, x + dx + (s * width) / 6, y, 0.023, 0.047, 0.73, '#47443e')
          }
        }
      }
      brickFace(
        k,
        -w / 2,
        w / 2,
        bottom,
        [
          [w / 2, roof],
          [-w / 2, roof],
        ],
        windows,
        buff
      )
      windows.forEach((win, i) => rearWindow(k, win, i))
      k.box(0, 4.42, 0.04, w, 0.19, 0.25, 'stock:#bea989')
      k.box(0, roof - 0.029, -0.067, w, 0.07, 0.2, felt)
      for (const x of [-2, -1, 0, 1, 2])
        k.box(span * x * 2 + 0.32, 6.36, 0.06, 0.065, 12.72, 0.085, 'metal:#756858')
    })
    const end = (a: Vec2, b: Vec2, east: boolean) =>
      side(k, a, b, (w) => {
        const bottom = base(a, b)
        const spring = floor + kerb
        const top: Vec2[] = east
          ? [
              [w / 2, roof],
              [-w / 2 + 3 * step, roof],
              [-w / 2, spring],
            ]
          : [
              [w / 2, spring],
              [w / 2 - 3 * step, roof],
              [-w / 2, roof],
            ]
        // The two portals line up with the mapped service tunnel w136340693.
        const gates = east
          ? [frame(-0.709, 5.54, bottom, 4.16)]
          : [
              frame(-5.97, 2.16, bottom, 2.34),
              frame(-3.51, 2.16, bottom, 2.34),
              frame(0.704, 5.54, bottom, 2.34),
              frame(5.37, 3.05, bottom, 2.34),
            ]
        brickFace(k, -w / 2, w / 2, bottom, top, gates, buff)
        for (const gate of gates)
          undercroft(k, gate.x, gate.w, bottom, !east && gate.x > 1, gate.head, gate.w > 5)
        const sign = east ? 1 : -1,
          span = w - 3 * step
        k.box(sign * 1.5 * step, roof - 0.02, -0.094, span, 0.07, 0.234, felt)
        k.box(sign * 1.5 * step, roof - 0.24, 0.002, span, 0.038, 0.03, '#625d53')
        k.box(0, 4.41, 0.018, w, 0.145, 0.091, 'stock:#b5a489')
        const pipe = sign * 2.26
        k.cyl(pipe, 6.38, 0.087, 0.048, 0.048, 12.76, 'metal:#756f64', 8)
        for (const y of [0.47, 3.27, 6.07, 8.87, 11.67]) k.box(pipe, y, 0.075, 0.17, 0.057, 0.13, dark)
        for (const y of [4.59, 8.79]) {
          k.box(sign * 1.4, y, 0.112, 0.062, 0.062, 0.217, dark)
          k.box(sign * 1.4, y - 0.033, 0.219, 0.28, 0.12, 0.09, '#d2cfc2')
        }
      })
    // Preserve a sightline along the undercroft between the two private
    // gates. The public walk remains outside the building as before.
    side(k, site.points[1], site.points[4], (w) => {
      k.box(0, 2.455, 0, w - 0.88, 0.16, 5.66, '#504d48')
      k.box(0, -0.123, 0, w - 0.24, 0.14, 5.66, '#55514d')
      for (const s of [-1, 1]) {
        k.box(0, 0.97, 2.846 * s, w - 0.51, 2.83, 0.16, 'stock:#867968')
        for (let i = -4; i <= 4; i++) k.box((w * i) / 10, 1.03, 2.656 * s, 0.389, 2.61, 0.343, '#777164')
      }
    })
    end(se, ne, true)
    end(nw, sw, false)
    return true
  },
} satisfies BuildingDetail
