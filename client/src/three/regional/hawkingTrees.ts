import { rng } from '../../art/pixel'
import { rigid, type Kit } from '../kit'
import type { Planted } from './hawkingSetting'
import { court, tree } from './sidgwickPlanting'

// Trees of the college gardens beside West Road and the Sidgwick Site. Places, heights
// and crowns stand in hawkingSetting.ts and sidgwickSetting.ts.
type V = [number, number, number]

/** Hanging boughs of cut-out twigs round a dark core without gaps. */
function conifer(k: Kit, { at: [x, z], h, r, girth, kind }: Planted) {
  const next = rng(Math.round(Math.abs(x * 41 + z * 23)))
  const red = kind === 'redwood',
    tints = red ? ['#8b9c6e', '#9cad7e', '#788a5f', '#aab786'] : ['#7a9a8c', '#8ba99b', '#6a8c7e', '#9ab2a4'],
    bark = red ? 'matte:#6b4a3c' : 'matte:#6a5b4e',
    heart = red ? 'grass:#7b9065' : 'grass:#76917c',
    low = red ? 0.9 : 0.8
  // Boughs form uneven storeys, so the outline is never a plain cone.
  const reach = (t: number) => r * (red ? Math.min(1, 0.74 + t * 2) * (1 - t) ** 0.72 : (1 - t) ** 0.85) + 0.12
  const uneven = (t: number, a: number) =>
    1 + 0.13 * Math.sin(t * h * 1.9 + 2.1 * Math.sin(a)) + 0.09 * Math.sin(3 * a + t * 17)
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, h * 0.2, z, girth * 0.62, girth, h * 0.42, bark, 10)
    k.cyl(x, 0.25, z, girth, girth * 1.18, 0.8, bark, 10)
    // Each storey of the dark heart is a skirt under the one above. It keeps the sky out
    // of the tree and stays well inside the boughs.
    const tiers = Math.round(h / 2.2)
    for (let i = 0; i < tiers; i++) {
      const [y, g] = [i, i + 1].map((j) => low + 0.75 + (h - low - 1.1) * (j / tiers))
      const at = (y: number) => Math.max(0.03, reach((y - low) / (h - low)) * (0.56 - (0.2 * y) / h))
      k.cyl(x, (y + g) / 2 + 0.12, z, at(g) * 0.55, at(y), g - y + 0.3, heart, 9, 0, i * 1.7)
    }
    const n = Math.round(h * r * (red ? 13 : 14))
    for (let i = 0; i < n; i++) {
      const t = 1 - (1 - (i + next()) / n) ** 0.66,
        a = i * 2.39996 + next(0.8),
        q = reach(t) * uneven(t, a) * (0.56 + 0.44 * Math.sqrt(next())),
        l = (red ? 1.25 : 1.05) * (0.7 + next(0.6)) * (1 - 0.35 * t)
      const c = Math.cos(a),
        s = Math.sin(a),
        turn = (next() - 0.5) * 1.3,
        y = low + (h - low) * t + 0.15
      // Lower boughs hang, higher ones rise. The leader points upwards.
      const drop = t > 0.93 ? 1 : -0.62 + 0.75 * t + next(0.4)
      const in1 = Math.max(0.05, q - l * 0.62)
      const root: V = [x + in1 * c, y, z + in1 * s]
      const tip: V = [root[0] + l * Math.cos(a + turn), y + l * drop, root[2] + l * Math.sin(a + turn)]
      const w = l * 0.38,
        tilt = (next() - 0.5) * 1.5
      const half: V = [-Math.sin(a + turn) * w, tilt * w, Math.cos(a + turn) * w]
      const corner = (p: V, m: number): V => [p[0] + half[0] * m, p[1] + half[1] * m, p[2] + half[2] * m]
      const tint = 'xuLeaves:' + tints[Math.floor(next(tints.length))]
      const [p, b, d, e] = [corner(root, -0.66), corner(root, 1.34), corner(tip, 1.34), corner(tip, -0.66)]
      k.tri(p, b, d, tint, [
        [0, 0],
        [1, 0],
        [1, 1],
      ])
      k.tri(p, d, e, tint, [
        [0, 0],
        [1, 1],
        [0, 1],
      ])
    }
  })
}

/** One tree of a plan, by its height and crown in the survey. */
export function plant(k: Kit, p: Planted) {
  if (p.kind === 'redwood' || p.kind === 'fir') return conifer(k, p)
  const birch = p.kind === 'birch'
  tree(k, ...p.at, {
    ...court,
    height: p.h,
    clear: birch ? 1.7 : Math.min(2.4, p.h * 0.32),
    radius: p.r,
    leaves: Math.round(p.h * p.r * (birch ? 34 : 22)),
    size: birch ? 0.3 : 0.74,
    girth: p.girth,
    bark: birch ? 'matte:#d9d6cb' : court.bark,
    tints: birch ? ['#cfdc92', '#dbe3a2', '#bccc80'] : ['#a9c486', '#bcd397', '#94b174', '#c9d9a2'],
    // Leaves inside the crown close it against the sky.
    core: p.kind === 'broad' ? 'grass:#7f9c60' : undefined,
  })
}
