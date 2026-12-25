import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Opening } from './gwydirParts'
import { coat, dim, panel, shaded, sheet, type Coat } from './homeFinish'
import { boards, joinery, plinth, steel, type Item, type Roof } from './sturtonYardParts'

// The south side of The Courtyard: one storey of white painted brick under dark
// interlocking tiles, and No. 11 beside the gate. Seen from the stairs opposite in
// https://novaloca.com/retail-premises/to-let/cambridge/the-courtyard-sturton-street/229205 (undated),
// from both ends in the letting brochure of 20 May 2025,
// https://assets.savills.com/properties/GB0405L193320/b34b931e10acc1eeee026bc42e217322-the-courtyard-sturton-street.pdf
// and through the gate on 12 September 2021 at
// https://capturingcambridge.org/sturton-town/sturton-street/17-sturton-street/
// The openings follow the measured floor plan of the letting agents. Eaves and
// ridge come from these pictures and the 2019 survey, to about 0.1 m.
export const south: Roof = { eaves: 3.55, rise: 0.86, span: 2.965 }
export const southWalls = { north: 24.43, south: 30.36, west: 5.52, party: 20.86, east: 30.68 }
export const darkTile = coat('concrete:#45413d'),
  /** Lichen on the old tiles of No. 11. */
  greyTile = coat('concrete:#6d6358'),
  /** Yellow brick of the street front of No. 11. */
  yellow = coat('gault:#c9b27a')

type Hole = { x: number; w: number; low: number; top: number }
/** The same wall set back under a beam, with openings of its own. X runs inside the recess. */
export const recess = (
  from: number,
  to: number,
  top: number,
  inside: (o: Opening) => { holes: Hole[]; fill: (k: Kit, deep: number) => void }
): Item => ({
  from,
  to,
  top,
  deep: 0.2,
  paint: (k, o, wall: Coat) => {
    const { holes, fill } = inside(o)
    const [l, r, z] = [o.x - o.w / 2, o.x + o.w / 2, -o.deep]
    const part = (a: number, b: number, low: number, high: number) => {
      const foot = o.low + 0.27
      if (b - a < 0.01 || high - low < 0.01) return
      if (low < foot) panel(k, a, b, low, Math.min(foot, high), z, shaded(plinth, 0.94), a)
      if (high > foot) panel(k, a, b, Math.max(foot, low), high, z, shaded(wall, 0.95), a)
    }
    let at = l
    for (const h of [...holes].sort((a, b) => a.x - b.x)) {
      part(at, h.x - h.w / 2, o.low, o.top)
      part(h.x - h.w / 2, h.x + h.w / 2, o.low, h.low)
      part(h.x - h.w / 2, h.x + h.w / 2, h.top, o.top)
      at = h.x + h.w / 2
    }
    part(at, r, o.low, o.top)
    fill(k, o.deep + 0.06)
  },
})

/** Old cart opening closed by rough dark boards, with a steel door at each end. */
export const cartOpening = (from: number, to: number, top: number, doors: [Vec2, Vec2]): Item => ({
  from,
  to,
  top,
  deep: 0.06,
  paint: (k, o) => {
    const z = -o.deep,
      place = (u: number) => o.x + o.w / 2 - (u - from),
      high = 2.12 + o.low
    const leaves = doors.map(([a, b]) => [place(b), place(a)] as Vec2)
    const [first, last] = [leaves[1], leaves[0]].sort((a, b) => a[0] - b[0])
    // Each board has its own colour and lies a little proud of the next.
    const n = Math.round((o.top - o.low) / 0.17),
      h = (o.top - o.low) / n
    for (let i = 0; i < n; i++) {
      const y = o.low + (i + 0.5) * h,
        over = y > high
      const [a, b] = over ? [o.x - o.w / 2, o.x + o.w / 2] : [first[1], last[0]]
      const cut = a + (b - a) * (0.3 + 0.4 * ((i * 0.618) % 1))
      for (const [p, q, t] of [
        [a, cut, 0],
        [cut, b, 1],
      ])
        k.box(
          (p + q) / 2,
          y,
          z + 0.03 + 0.008 * ((i + t) % 2),
          q - p - 0.012,
          h - 0.012,
          0.04,
          dim('#4b443f', 0.86 + 0.32 * ((i * 0.37 + t * 0.53) % 1))
        )
    }
    sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, z + 0.002, '#1d1b1a')
    leaves.forEach(([a, b], i) => {
      const [c, w, y] = [(a + b) / 2, b - a, (o.low + high) / 2]
      for (const t of [-1, 1]) k.box(c + t * (w / 2 - 0.04), y, z + 0.06, 0.08, high - o.low, 0.08, joinery)
      k.box(c, high - 0.04, z + 0.06, w, 0.08, 0.08, joinery)
      k.box(c, y - 0.03, z + 0.045, w - 0.16, high - o.low - 0.1, 0.05, i ? '#46423e' : '#3a3f42')
      // Louvres in the east door.
      if (i)
        for (let j = 0; j < 26; j++)
          k.box(c, o.low + 0.12 + j * 0.074, z + 0.078, w - 0.24, 0.022, 0.03, '#575350', 0.5)
      const grip = c + (i ? -1 : 1) * (w / 2 - 0.17)
      k.box(grip, o.low + 1.12, z + 0.15, 0.035, 0.42, 0.03, steel)
      for (const t of [-1, 1]) k.box(grip, o.low + 1.12 + t * 0.19, z + 0.11, 0.035, 0.03, 0.09, steel)
      // Lamp over each door.
      k.box(c, o.top + 0.1, 0.05, 0.42, 0.1, 0.09, '#e8eaea')
    })
    k.box(o.x, o.top + 0.02, 0.012, o.w + 0.06, 0.06, 0.05, boards)
  },
})
/** White beam and its bracket under the gutter. */
export function beam(k: Kit, a: number, b: number, y: number) {
  k.box((a + b) / 2, y, 0.03, Math.abs(b - a), 0.1, 0.07, '#e3e6e5')
}
