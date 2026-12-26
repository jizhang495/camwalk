import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { roadStencil } from '../../roadStencil'
import type { Place } from '../placePainters'
import { at, beds, depth, kerb, yaw } from './plans/adamsCycleStreet'

// Comberton Greenway, Adams Road. Greater Cambridge Partnership, 2025–26.
// The June 2025 design shows a 4.9 m running width and retained drives.
// https://www.greatercambridge.org.uk/asset-library/Sustainable-Transport/Active-Travel-Projects/Greater-Cambridge-Greenways/Comberton-Greenway/Adams-Road-September-2025.pdf
// Double yellows and planting west of Sylvester Road, then the rain gardens
// along the north side towards Grange Road.
// https://www.greatercambridge.org.uk/news/greenways-update-october-2025
// https://www.greatercambridge.org.uk/news/greenways-update-february-2026
// https://www.greatercambridge.org.uk/news/greenways-update-march-2026
// Red surfacing, cycle priority and wider footways, May 2026 and as built.
// https://www.greatercambridge.org.uk/news/greenways-update-may2026
// https://www.greatercambridge.org.uk/projects/comberton-greenway/adams-road
// Estimate the bed lengths, planting, inlets, colours and marking positions.
// Keep the table and footways flush with the mapped walking surface.

const cement = 'stone:#bdb6a8'

/** Rectangle in the frame of the street. Drape it across the ground triangles. */
function strip(k: Kit, a: number, b: number, l: number, r: number, y: number, tint: string) {
  k.convexGround(
    [
      [a, l],
      [a, r],
      [b, r],
      [b, l],
    ],
    y,
    tint
  )
}

function street(k: Kit, end: number) {
  // The lowered ends of Wilberforce and Sylvester Roads are at -9 mm.
  // Carry the red surface over their mouths, leaving the side arms open.
  strip(k, 0, end, -kerb, kerb, -0.003, 'asphalt:#ce6456')
  for (const side of [-1, 1]) {
    const band = (a: number, b: number, l: number, r: number, y: number, finish: string) =>
      strip(k, a, b, side > 0 ? l : -r, side > 0 ? r : -l, y, finish)
    band(0, end, kerb, 5.05, -0.016, 'asphalt:#a8a5a2')
    // Break at the side road, keeping its asphalt visible.
    for (const [a, b] of side > 0
      ? [
          [4.8, 196.7],
          [206.6, end - 4.5],
        ]
      : [[5.4, end - 4.5]]) {
      band(a, b, kerb, kerb + 0.13, -0.007, cement)
      for (const r of [kerb - 0.15, kerb - 0.29]) band(a, b, r - 0.03, r + 0.03, 0.004, 'marking:#dbb84e')
    }
    for (const s of side < 0 ? [14, 215] : [188, end - 15]) {
      k.at(s, 0, side * 0.84, (side * Math.PI) / 2, () => roadStencil(k, true, 0.003))
    }
  }
}

/** Short precast lengths, with an opening at either end to feed the bed. */
function garden(k: Kit, side: number, a: number, b: number) {
  const inside = kerb + 0.05,
    outside = kerb + depth - 0.05
  function lip(p: number, q: number, r: number) {
    const n = Math.ceil((q - p) / 1.7)
    const step = (q - p) / n
    for (let i = 0; i < n; ++i) k.box(p + (i + 0.5) * step, 0.018, side * r, step - 0.006, 0.11, 0.1, cement)
  }
  const centre = side * (kerb + depth / 2)
  strip(k, a, b, centre - depth / 2, centre + depth / 2, 0.001, 'aggregate:#77634f')
  lip(a, a + 0.56, inside)
  lip(a + 0.96, b - 0.96, inside)
  lip(b - 0.56, b, inside)
  lip(a, b, outside)
  for (const s of [a + 0.05, b - 0.05]) k.box(s, 0.018, centre, 0.1, 0.11, depth - 0.2, cement)
  for (const s of [a + 0.76, b - 0.76]) {
    const mouth = side * (kerb + 0.21)
    strip(k, s - 0.2, s + 0.2, mouth - 0.21, mouth + 0.21, 0.008, 'aggregate:#ae9e82')
    strip(k, s - 0.18, s + 0.18, side * inside - 0.046, side * inside + 0.046, 0.014, 'grate:#484945')
  }

  const shades = ['#84934f', '#99a75c', '#829354', '#b6a463', '#69854b']
  const count = Math.floor((b - a - 2) / 0.42)
  for (let i = 0; i < count; i++) {
    const s = a + 1.17 + ((b - a - 2.34) * i) / (count - 1)
    const r = centre + 0.062 * Math.sin(i * 2.1)
    const group = Math.floor(i / 4) + Math.floor(a)
    const tint = shades[group % shades.length]
    rigid(k, k.ground(s, r), () => {
      if (group % 4 === 0) leafyShrub(k, [s, 0, r], 0.44, 0.32, foliage(tint), { cards: 9, sides: 4, seed: s })
      else
        clump(k, [s, 0, r], 0.38 + 0.1 * Math.sin(s), 0.42, tint, {
          seed: s,
          cards: 7,
          spikes: group % 3 === 0,
        })
    })
  }
}

export default {
  ribbon(k, _f, _i, { d }) {
    const [x, z] = at(0, 0)
    k.at(x, 0, z, yaw, () => street(k, d))
  },
  *paint(k) {
    const [x, z] = at(0, 0)
    for (const [side, a, b] of beds) {
      terrain(k, () => k.at(x, 0, z, yaw, () => garden(k, side, a, b)))
      yield
    }
  },
} satisfies Place
