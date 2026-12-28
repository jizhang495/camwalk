import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { blockPlans, type Opening } from './homeBlockPlan'
import { sheet } from './homeFinish'
import { along } from './wallFrame'

// Soft folds showing through the bronze joinery. Keep the triangles
// between the glazing and its existing mullions, including at the hem.
function drape(k: Kit, left: number, right: number, o: Opening) {
  const y = o.low + 0.07,
    h = o.top - 0.06,
    n = Math.max(2, Math.round((right - left) / 0.085)),
    glass = o.floor === 0 ? 'glass:#eee9de' : 'glass:#eceadd'
  for (let i = 0; i < n; i++) {
    const a = left + ((right - left) * i) / n,
      b = left + ((right - left) * (i + 1)) / n,
      z = 0.015 - o.deep,
      s = i % 2 ? 0.64 : 1,
      t = i % 2 ? 1 : 0.64
    k.tri([a, y, z], [b, y, z], [b, h, z], glass, undefined, [s, t, t * 0.84])
    k.tri([a, y, z], [b, h, z], [a, h, z], glass, undefined, [s, t * 0.84, s * 0.84])
  }
}

function westLight(k: Kit, o: Opening) {
  const { x, w, low, top, floor } = o
  const a = x - w / 2 + 0.055,
    b = x + w / 2 - 0.055
  if (floor >= 2) {
    windowGlass(k, x, (low + top) / 2, 0.009 - o.deep, b - a, top - low - 0.11, 0, false, 'glass:#dae3e6')
    // The upper pair reflect the sky. The slender bronze faces continue
    // through the dark spandrel without covering the recessed glass.
    for (const i of [-1, 0, 1]) {
      const u = x + (i * w) / 4
      sheet(k, u - 0.022, u + 0.022, low + 0.03, top - 0.03, 0.064 - o.deep, '#bb9f85')
    }
  }
  drape(k, a, a + [0.93, 0.57, 0.29, 0.36][floor], o)
  drape(k, b - [0.81, 0.29, 0.42, 0.24][floor], b, o)
  if (floor < 3) k.box(x, low - 0.12, 0.045, w + 0.12, 0.12, 0.23, '#baa991')
  if (floor < 2) k.box(x, top + 0.054, 0.075, w + 0.15, 0.088, 0.24, '#cec7b8')
  // Continue the three mullions through the blue-grey spandrel.
  if (floor === 2)
    for (const i of [-1, 0, 1]) k.box(x + (i * w) / 4, top + 0.29, 0.037, 0.048, 0.57, 0.048, '#a48b70')
}

function lobby(k: Kit, o: Opening) {
  const { x, w, low, top, floor } = o,
    a = x - w / 2,
    b = x + w / 2
  if (!floor) {
    if (o.letter === 'D') {
      // The glazed leaf, step and pull belong to the street plan.
      sheet(k, a + 0.18, a + 0.94, 0.37, 1.94, -0.075, 'glass:#28272b')
    } else {
      sheet(k, a + 0.07, b - 0.07, low + 0.065, top - 0.07, -0.036, 'glass:#58544a')
      if (w < 1.1) {
        sheet(k, a + 0.12, b - 0.12, 0.53, 1.9, -0.03, 'glass:#ad8250')
        k.box(x, 0.36, -0.026, w - 0.14, 0.38, 0.048, '#956544')
        sheet(k, x - 0.126, x + 0.126, 1.08, 1.4, -0.02, '#e8e0c8')
      }
    }
    return
  }
  // Full-height panes either side of the brick floor band.
  windowGlass(
    k,
    x,
    (low + top) / 2,
    -0.036,
    w - 0.14,
    top - low - 0.14,
    0,
    false,
    floor === 1 ? 'glass:#756e63' : 'glass:#91989a'
  )
  for (const [l, r] of [
    [0, a],
    [b, x * 2],
  ])
    sheet(k, l, r, low, top, 0.032, '#685348')
  k.box(x, (low + top) / 2, -0.008, 0.052, top - low, 0.067, '#b3a699')
  if (floor === 1) k.box(x, top + 0.026, 0.047, x * 2, 0.068, 0.13, '#ded0bc')
}

// St Chad's west entrance, Geograph 6437831. Use the same foundation as
// the study and the broad canopy. The plaque inscription is unreadable.
export function stChadsFront(k: Kit) {
  const { site, volumes } = blockPlans.get('w157592037')!,
    p = site.points
  for (const wall of volumes[0].walls) {
    const i = wall.source[0]
    if (i !== 102 && !(i >= 2 && i <= 6)) continue
    along(k, p[i], p[(i + 1) % p.length], (w) => {
      for (const o of wall.openings) {
        if (i === 102) westLight(k, o)
        else if (i < 5) lobby(k, o)
        else {
          const left = o.x - o.w / 2 + 0.06
          drape(k, left, left + (i === 6 ? 0.55 : 0.25), o)
        }
      }
      if (i === 5 || i === 6) {
        sheet(k, 0, w, 6.96, 7.55, 0.031, 'matte:#a58672')
        sheet(k, 0, w, 6.94, 7, 0.04, '#695345')
      }
    })
  }
  along(k, p[102], p[0], (w) => {
    k.box(w - 0.69, 1.9, 0.038, 0.64, 0.91, 0.052, 'matte:#f7d7a2')
    for (const x of [0.9, 1.84, 5.76, 6.46]) sheet(k, x - 0.01, x + 0.01, 7.54, 9.97, 0.032, '#725949')
  })
}
