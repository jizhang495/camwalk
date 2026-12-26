import type { Kit } from '../kit'
import { graphite, panes, silver } from './babbageParts'
import { panel, sheet } from './westCambridgeLabs'

// W048 and W107 each have a manual revolving door beside an automatic one.
// The surveys give the clear openings. Centre the pair on the mapped node.
// Handing, drum radius, lights and head details are estimates.
export function labEntrance(k: Kit, automatic: 'sliding' | 'swing') {
  const width = automatic === 'sliding' ? 1.02 : 1
  k.box(0, 1.53, 0.048, 4.94, 3.12, 0.142, graphite)
  panel(k, 0, 2.764, 0.13, 4.79, 0.52, panes)
  for (const s of [-1, 1]) {
    k.box(s * 2.44, 1.53, 0.119, 0.096, 3.15, 0.202, silver)
    panel(k, s * 2.099, 1.225, 0.132, 0.553, 2.33, panes)
    k.box(1.185 + s * (width / 2 + 0.033), 1.225, 0.148, 0.066, 2.45, 0.081, silver)
  }
  panel(k, 1.185, 1.215, 0.134, width, 2.33, 'glass:#354951')
  if (automatic === 'sliding') panel(k, 1.185, 1.215, 0.149, 0.038, 2.33, silver)
  else k.box(0.813, 1.11, 0.196, 0.03, 0.58, 0.081, silver)
  panel(k, 1.185, 1.37, 0.154, width, 0.041, silver)
  k.box(1.185, 2.38, 0.17, 1.166, 0.128, 0.128, silver)
  k.box(1.185, 2.47, 0.228, 0.229, 0.082, 0.075, graphite)

  // Use the 98 cm W107 opening between the two jambs as an estimate at W048.
  const drum = [-1.11, -0.89, -0.706, -0.5105, 0.5105, 0.706, 0.89, 1.11]
  const depth = (u: number) => 0.16 + 0.13 * (1 - (u / 1.11) ** 2)
  for (let j = 1; j < drum.length; j++) {
    const u = drum[j - 1],
      v = drum[j]
    const l = u - 0.646,
      r = v - 0.646,
      a = depth(u),
      b = depth(v)
    sheet(k, [l, 0, a], [r, 0, b], [r, 2.36, b], [l, 2.36, a], j === 4 ? 'glass:#293e47' : panes)
    sheet(k, [l, 2.36, a], [r, 2.36, b], [r, 2.535, b], [l, 2.535, a], silver)
    sheet(k, [l, 2.535, a], [r, 2.535, b], [r, 2.535, 0.11], [l, 2.535, 0.11], graphite)
    k.box(l, 1.18, a, 0.041, 2.36, 0.052, silver)
  }
  k.box(0.464, 1.18, 0.16, 0.041, 2.36, 0.052, silver)
  k.box(-0.646, 1.18, 0.274, 0.049, 2.36, 0.052, graphite)
}

// Closed service doors at W074-B and W107-B. Only their locations are known.
export function labServiceDoor(k: Kit) {
  k.box(0, 1.184, 0.035, 1.482, 2.436, 0.146, graphite)
  panel(k, 0, 1.175, 0.119, 1.315, 2.281, 'metal:#81898a')
  panel(k, 0.319, 1.692, 0.13, 0.323, 0.875, graphite)
  panel(k, 0.319, 1.692, 0.141, 0.26, 0.804, panes)
  k.box(0.534, 1.079, 0.167, 0.035, 0.294, 0.065, silver)
  k.box(0, 2.395, 0.105, 1.55, 0.058, 0.281, silver)
}
