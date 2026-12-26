import type { Kit } from '../kit'
import { coat, deck, dim, front, onWall, placed, slope, type Look, type Vec2 } from '../regional/causewayParts'
import { offices } from '../regional/causewayPlan'
import { shifted } from '../regional/graftonPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The former Shakespeare House of the 1980s at Wellington Street, rebuilt as offices and laboratories.
//
// Seen: the photographs on https://www.stace.co.uk/?p=3999 (page read on 26 December 2026; practical completion in
// September 2024): orange-brown brick piers, dark glazing on the ground floor, long dark windows under
// soldier courses, pale strings and a storey of standing-seam zinc set back behind the parapet.
// Measured: the outline and the flat roof at 11.9 m in the Environment Agency survey of 11 December 2019,
// from before the works. The map outline is kept.
// Estimates: the number of piers on each side, the entrance and the rear. No tenant or sign is shown.
const outline: Vec2[] = [[0, 0], [20.5, 0], [21.6, 10.8], [21.2, 13.1], [18.6, 13.1], [18.4, 10.1], [12.8, 10.1], [18.4, 31.2], [24.4, 29.9], [25.3, 32.7], [21.6, 33.9], [22.5, 37.9], [10.6, 40.8], [2.4, 9.1], [-0.1, 9]] // prettier-ignore
const brick = coat('brick:#a96c47'),
  look: Look = { brick, red: coat('brick:#b87a52'), stone: 'stone:#cfc5b2', frame: '#33393e' },
  zinc = coat('zinc:#6d7276'),
  dark = '#33393e',
  parapetTop = 9.35,
  top = 11.9,
  glass = 'glass:#3b4853'

/** Long window in dark frames. */
function ribbon(k: Kit, x: number, w: number, low: number, high: number, z = -0.16) {
  const h = high - low,
    y = (low + high) / 2,
    n = Math.max(2, Math.round(w / 0.95))
  k.box(x, y, z, w, h, 0.02, glass)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * (w - 0.06), y, z + 0.05, 0.06, h, 0.09, dark)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.03), z + 0.049, w, 0.06, 0.088, dark)
}

function facade(k: Kit, a: Vec2, b: Vec2, entrance = -1) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (w < 1.6) return front(k, a, b, parapetTop, look, { more: (l) => trim(k, l) })
  const n = Math.max(1, Math.round(w / 3.9)),
    step = w / n,
    pier = Math.min(0.62, step * 0.22)
  const at = Array.from({ length: n }, (_, i) => (i + 0.5) * step),
    wide = step - pier
  front(k, a, b, parapetTop, look, {
    doors: at.flatMap((x) => [
      { x, w: wide, foot: 0.12, top: 2.95, deep: 0.3 },
      { x, w: wide, foot: 4.05, top: 5.7, deep: 0.17 },
      { x, w: wide, foot: 6.95, top: 8.6, deep: 0.17 },
    ]),
    more: (l) => {
      trim(k, l)
      at.forEach((x, i) => {
        ribbon(k, x, wide, 4.05, 5.7)
        ribbon(k, x, wide, 6.95, 8.6)
        ribbon(k, x, wide, 0.12, 2.95, -0.29)
        for (const y of [5.7, 8.6]) k.box(x, y + 0.12, 0.012, wide + 0.02, 0.24, 0.04, look.red.tint)
        for (const y of [4.0, 6.9]) k.box(x, y, 0.03, wide + 0.1, 0.09, 0.2, dark)
        k.box(x, 2.45, -0.23, wide, 0.12, 0.1, dark)
        if (i !== entrance) return
        k.box(x, 2.98, 0.45, 2.7, 0.14, 1.3, dark)
        k.box(x, 1.25, -0.22, 2.1, 2.3, 0.06, glass)
        for (const s of [-1, 0, 1]) k.box(x + s * 1.02, 1.25, -0.17, 0.09, 2.3, 0.08, dark)
        for (const s of [-1, 1]) k.box(x + s * 0.14, 1.2, -0.1, 0.035, 0.7, 0.05, 'metal:#b9bcbd')
      })
    },
  })
}
function trim(k: Kit, w: number) {
  for (const [y, h] of [[3.18, 0.2], [6.45, 0.14]]) k.box(w / 2, y, 0.02, w + 0.04, h, 0.1, look.stone) // prettier-ignore
  k.box(w / 2, parapetTop + 0.03, -0.1, w + 0.1, 0.08, 0.34, dim(dark, 1.15))
}

/** Set-back storey with sloping zinc walls and dark windows in them. */
function attic(k: Kit) {
  const foot = shifted(outline, 0.55, true),
    head = shifted(outline, 1.05, true)
  deck(k, outline, parapetTop - 0.3, 'matte:#6c6f70')
  deck(k, head, top, 'matte:#75797b')
  outline.forEach((_, i) => {
    const j = (i + 1) % outline.length,
      [a, b, c, d] = [foot[i], foot[j], head[j], head[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    slope(k, [[a[0], parapetTop - 0.3, -a[1]], [b[0], parapetTop - 0.3, -b[1]], [c[0], top, -c[1]], [d[0], top, -d[1]]], zinc) // prettier-ignore
    onWall(k, d, c, (l) => k.box(l / 2, top, 0.03, l + 0.08, 0.12, 0.16, dark))
    if (w < 3) return
    onWall(k, a, b, (l) => {
      const n = Math.max(1, Math.round(l / 3.9)),
        lean = Math.atan2(0.5, top - parapetTop + 0.3)
      for (let m = 0; m < n; m++) {
        const x = ((m + 0.5) / n) * l,
          wide = Math.min(2.2, (l / n) * 0.62)
        k.at(x, 10.55, -0.25, 0, () => {
          k.box(0, 0, 0.02, wide, 1.5, 0.06, dark, -lean)
          k.box(0, 0, 0.045, wide - 0.14, 1.36, 0.05, glass, -lean)
          for (const s of [-0.17, 0.17]) k.box(s * wide, 0, 0.055, 0.05, 1.4, 0.06, dark, -lean)
        })
      }
      for (let x = 0.3; x < l - 0.2; x += 0.6) k.box(x, 10.48, -0.24, 0.025, 2.7, 0.05, '#7d8286', -lean)
    })
  })
}

export default {
  id: offices.id,
  name: 'Offices at Newmarket Road and Wellington Street',
  view: [1188.5, -486.8, 1190.2, -471.4, 5],
  eaves: parapetTop,
  roofRise: top - parapetTop,
  mass: (k) => {
    placed(k, offices, () => {
      outline.forEach((a, i) => facade(k, a, outline[(i + 1) % outline.length], i ? -1 : 2))
      attic(k)
      // Louvred stair tower in the yard.
      k.at(13.6, 0, -13, 0, () => {
        k.box(0, 6.2, 0, 2.6, 13, 4.2, '#4a5055')
        for (let y = 0.4; y < 12.6; y += 0.32) k.box(0, y, 0, 2.68, 0.07, 4.28, '#3a4044')
      })
      onWall(k, [20.5, 0], [21.6, 10.8], (w) => downpipe(k, w - 0.4, 9, 0, dark))
    })
    return true
  },
} satisfies BuildingDetail
