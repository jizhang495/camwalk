import { panel, sheet } from '../blocks/botolphMasonry'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import { face } from './chieftainJoinery'
import { doorColours, type apartments, type stores } from './places/plans/unwinSquare'
import { boards, brick, door, hip, casement, pipe, pipework, plaster } from './unwinJoinery'

const deck = 8.517
const top = 11.347

export function glassRail(k: Kit, x: number, y: number, w: number, z: number, back: number) {
  const a = x - w / 2,
    b = x + w / 2
  const guard = 'metal:#383c41'
  const lo = y + 0.087
  const hi = y + 1.018
  for (const h of [lo, hi]) {
    k.box(x, h, z, w, 0.049, 0.054, guard)
    for (const u of [a, b]) k.box(u, h, (z + back) / 2, 0.041, 0.044, z - back, guard)
  }
  for (const u of [a, x, b]) k.box(u, y + 0.542, z, 0.037, 1.06, 0.04, guard)
  sheet(k, [a, lo, z], [b, lo, z], [b, hi, z], [a, hi, z], clearPane)
  sheet(k, [b, lo, z], [b, lo, back], [b, hi, back], [b, hi, z], clearPane)
  sheet(k, [a, lo, back], [a, lo, z], [a, hi, z], [a, hi, back], clearPane)
}

function balcony(k: Kit, x: number, y: number) {
  const w = 2.485
  casement(k, x, y + 0.116, 2.111, 2.109, 35)
  panel(k, x, y + 1.142, 0.064, 0.061, 2.121, pipe)
  if (y > 1) {
    k.box(x, y, 0.593, w + 0.112, 0.148, 1.219, 'metal:#535658')
    glassRail(k, x, y + 0.061, w, 1.173, 0.012)
  }
}

// The views from Nos. 2 and 4 look past the low store to the stepped
// roof. No. 7 shows the same stair and open balconies on the west side.
// https://www.rightmove.co.uk/house-prices/details/b801fc89-c572-47c8-a2b0-08bf60eda242
// https://www.rightmove.co.uk/house-prices/details/0b30996d-2594-4a48-b083-9a5d730ddfc3
// https://www.rightmove.co.uk/house-prices/details/ef8c744d-1047-46fd-a7b2-cd5ea5f2d478
export function unwinFlat(k: Kit, block: (typeof apartments)[number]) {
  const { width: w, depth: d, origin, yaw, stairRight } = block
  const x = (u: number) => (stairRight ? w - u : u)
  k.at(origin[0], 0, origin[1], yaw, () => {
    k.box(w / 2, deck / 2 - 0.27, -d / 2, w, deck + 0.54, d, brick)
    const span = w - 4.066
    panel(k, x(w - span / 2), 4.013, 0.004, span, 9.023, plaster)
    for (let i = 0; i < 3; i++) balcony(k, x(6.118), i * 2.816 + 0.092)
    k.box(x(2.782), 5.417, -d / 2, 2.644, 11.842, d + 0.262, brick)
    k.at(x(2.782), 0, 0.133, 0, () => {
      for (let j = 0; j < 4; j++) casement(k, 0, 0.892 + j * 2.796, 0.883, 1.034, 3 + j)
    })
    door(k, x(0.772), doorColours.white, stairRight)
    casement(k, x(0.789), 3.421, 0.706, 1.05, 17)
    pipework(k, x(1.481), 5.636)

    // The pale return wraps round the corner for one window bay.
    face(k, stairRight ? [0, d] : [w, 0], stairRight ? [0, 0] : [w, d], (length) => {
      const u = (v: number) => (stairRight ? length - v : v)
      panel(k, u(2.064), 4.013, 0.006, 4.128, 9.023, plaster)
      for (let j = 0; j < 3; j++) {
        const y = 0.874 + j * 2.796
        if (j === 0) casement(k, u(2.062), 0.092, 1.172, 2.115, 8)
        else casement(k, u(2.062), y, 0.978, 1.296, j === 2 ? 11 : 7)
        for (const at of [6.184, 9.594]) casement(k, u(at), y, 0.978, 1.296, 6 + j)
      }
      pipework(k, u(4.142), deck)
      pipework(k, u(length - 0.17), deck)
    })

    // Over the cream bay the top room is inset from both street faces.
    // The two slabs leave room for the private corner terrace.
    const end = w - 1.142
    k.box(x(end / 2), (top + deck) / 2, -(d + 1.275) / 2, end, top - deck, d - 1.275, brick)
    k.box(x(2.782), top + 0.041, -d / 2, 3.52, 0.168, d + 1.019, pipe)
    k.box(x(end / 2), top + 0.029, -(d + 1.275) / 2, end + 0.792, 0.16, d - 0.438, pipe)
    k.at(0, 0, -1.274, 0, () => {
      boards(k, x((end + 4.11) / 2), end - 4.11, deck, top, true)
      casement(k, x(6.14), deck + 0.131, 2.258, 2.037, 25)
      panel(k, x(6.14), deck + 1.121, 0.061, 0.055, 2.036, pipe)
    })
    glassRail(k, x((4.176 + end) / 2), deck, end - 4.176, -0.119, -1.255)
    const u = x(end)
    face(k, stairRight ? [u, d] : [u, 1.275], stairRight ? [u, 1.275] : [u, d], (length) => {
      boards(k, length / 2, length, deck, top, true)
      for (const s of [0.502, 0.832])
        casement(k, length * (stairRight ? 1 - s : s), deck + 0.601, 1.037, 1.376, 3)
    })
    face(k, [w, d], [0, d], () => {
      for (let j = 0; j < 3; j++)
        for (const u of [1.854, w / 2, w - 1.854]) casement(k, u, 0.931 + j * 2.797, 1.095, 1.284, 8 + j)
      casement(k, w / 2, deck + 0.72, 1.028, 1.294, 4)
    })
    // A short, mostly blind return rises above the adjoining terrace.
    face(k, stairRight ? [w, 0] : [0, d], stairRight ? [w, d] : [0, 0], () => {
      casement(k, stairRight ? d - 1.14 : 1.14, 6.81, 0.782, 1.111, 11)
    })
  })
}

export function unwinStore(k: Kit, s: (typeof stores)[number]) {
  const { origin, yaw, width: w, depth: d } = s
  k.at(origin[0], 0, origin[1], yaw, () => {
    k.box(w / 2, 0.952, -d / 2, w, 2.904, d, brick)
    hip(k, -0.156, w + 0.156, w / 2, 0.194, -d - 0.16, 2.453, 3.347)
    for (const x of [w * 0.25, w * 0.744]) {
      panel(k, x, 1.085, 0.009, 1.213, 2.165, '#534d45')
      panel(k, x, 1.081, 0.017, 1.112, 2.07, 'metal:#b7b8af')
      for (let i = 0; i < 6; i++) panel(k, x, 1.576 + 0.05 * i, 0.024, 0.5, 0.026, '#666a68')
      k.box(x - 0.447, 1.01, 0.054, 0.064, 0.129, 0.062, pipe)
    }
    pipework(k, w - 0.134, 2.44)
  })
}
