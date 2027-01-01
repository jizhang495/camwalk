import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { chain, lamp, leaves, length, piers, width, yaw } from './plans/perseEastGate'

// Andrew Roberts, 23 September 2018, memorial gates and detail
// https://trumpingtonlocalhistorygroup.org/streets/streets_longroad/
// Confirmed in place by the school on 11 November 2026
// https://www.perse.co.uk/news/remembering-the-perseans-who-served-in-wartime/
// Retain the open drive w4235911 and the two paths either side.
// This remains a private school drive. The public sports entrance
// is on Long Road, as shown at https://sportscentre.perse.co.uk/contact-us/
// Hinge depth, unreadable plaques and verge chain spacing estimated.
const iron = 'metal:#20242a'
const bronze = 'metal:#665a42'
const silver = '#d7d6ca'

function pier(k: Kit) {
  k.box(0, 1.06, 0, width, 2.55, width, 'brick:#945a43')
  k.box(0, 0.093, 0, 0.681, 0.323, 0.681, 'stone:#9d9284')
  k.box(0, 2.36, 0, 0.672, 0.107, 0.672, 'brick:#714839')
  k.box(0, 2.455, 0, 0.774, 0.093, 0.774, 'stone:#b4b1a9')
  k.box(0, 2.537, 0, 0.672, 0.083, 0.672, 'stone:#c9c4b9')
  k.box(0, 2.586, 0, 0.566, 0.041, 0.566, 'stone:#c6c2b7')
  // The plaque faces Hills Road. The photographs establish its
  // border and fixings but offer no reliable inscription.
  k.box(-0.327, 1.175, 0, 0.03, 0.574, 0.42, bronze)
  k.box(-0.344, 1.175, 0, 0.014, 0.543, 0.387, 'metal:#443f38')
  for (const z of [-0.173, 0.173])
    for (const y of [0.935, 1.415]) k.box(-0.352, y, z, 0.009, 0.019, 0.019, 'metal:#a28a56')
}

function shield(k: Kit) {
  // A silver chevron and three small wolf profiles. Thin flatwork
  // keeps the silhouette legible without a texture or imported crest.
  const outline: Vec2[] = [
    [-0.232, 0.24],
    [-0.217, -0.043],
    [-0.178, -0.139],
    [-0.095, -0.222],
    [0, -0.268],
    [0.095, -0.222],
    [0.178, -0.139],
    [0.217, -0.043],
    [0.232, 0.24],
    [0, 0.215],
  ]
  for (const [i, [x, y]] of outline.entries()) {
    const [a, b] = outline[(i + 1) % outline.length]
    k.tri([0, 0, 0], [x, y, 0], [a, b, 0], iron)
    k.tri([0, 0, -0.011], [a, b, -0.011], [x, y, -0.011], iron)
  }
  // Mitre both arms of the chevron within the curved shield edge.
  k.tri([-0.21, -0.052, 0.004], [-0.184, -0.115, 0.004], [0, 0.004, 0.004], silver)
  k.tri([-0.21, -0.052, 0.004], [0, 0.004, 0.004], [0, 0.084, 0.004], silver)
  k.tri([0, 0.004, 0.004], [0.184, -0.115, 0.004], [0.21, -0.052, 0.004], silver)
  k.tri([0, 0.004, 0.004], [0.21, -0.052, 0.004], [0, 0.084, 0.004], silver)
  for (const x of [-0.152, -0.076, 0, 0.076, 0.152]) {
    const y = 0.041 - 0.645 * Math.abs(x)
    k.tri([x - 0.009, y - 0.011, 0.007], [x + 0.009, y - 0.011, 0.007], [x, y + 0.005, 0.007], iron)
    for (const i of [-1, 0, 1]) {
      const a = x + i * 0.008,
        b = y + 0.012 - Math.abs(i) * 0.007
      k.tri([a - 0.003, b, 0.007], [a + 0.003, b, 0.007], [a, b + 0.006, 0.007], iron)
    }
  }
  const wolf: Vec2[] = [
    [-0.068, 0.029],
    [-0.06, 0.008],
    [-0.027, 0.005],
    [-0.014, -0.009],
    [-0.03, -0.048],
    [-0.005, -0.039],
    [0.006, -0.056],
    [0.018, -0.032],
    [0.039, -0.046],
    [0.034, -0.022],
    [0.057, -0.027],
    [0.04, -0.003],
    [0.059, 0.002],
    [0.033, 0.018],
    [0.046, 0.026],
    [0.027, 0.037],
    [0.024, 0.064],
    [0.008, 0.043],
    [-0.003, 0.06],
    [-0.011, 0.043],
    [-0.027, 0.039],
    [-0.036, 0.027],
  ]
  for (const [x, y] of [
    [-0.135, 0.134],
    [0.136, 0.134],
    [0, -0.132],
  ]) {
    for (const [i, [a, b]] of wolf.entries()) {
      const [c, d] = wolf[(i + 1) % wolf.length]
      k.tri([x + 0.002, y + 0.004, 0.006], [x + a, y + b, 0.006], [x + c, y + d, 0.006], silver)
    }
    k.tri([x - 0.056, y - 0.001, 0.007], [x - 0.031, y - 0.009, 0.007], [x - 0.011, y + 0.006, 0.007], silver)
    k.tri(
      [x - 0.055, y + 0.009, 0.008],
      [x - 0.047, y - 0.019, 0.008],
      [x - 0.036, y + 0.006, 0.008],
      '#b94435'
    )
    k.box(x - 0.016, y + 0.027, 0.01, 0.008, 0.008, 0.004, iron)
  }
}

function leaf(k: Kit, side: number) {
  const mid = length / 2
  for (const u of [0, length]) {
    k.box(u, 1.25, 0, 0.061, 2.193, 0.065, iron)
    k.box(u, 2.353, 0, 0.086, 0.042, 0.092, iron)
  }
  for (const y of [0.377, 2.037]) k.box(0.034, y, side * 0.055, 0.145, 0.091, 0.104, iron)
  for (const y of [0.177, 0.513, 0.594, 1.955, 2.125, 2.29]) k.box(mid, y, 0, length, 0.041, 0.062, iron)
  for (let i = 1; i < 17; i++) k.box((i * length) / 17, 1.233, 0, 0.021, 2.114, 0.027, iron)
  // Open rings between the two rails, on alternate uprights.
  for (let i = 0; i < 17; i += 2) {
    const u = ((i + 0.5) * length) / 17
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4
      k.box(u + 0.055 * Math.cos(a), 2.04 + 0.059 * Math.sin(a), 0, 0.014, 0.052, 0.018, iron, 0, 0, a)
    }
  }
  for (const y of [1.364, 1.525]) k.box(mid, y, -side * 0.023, 0.36, 0.023, 0.033, iron)
  k.at(mid, 1.431, -side * 0.047, side > 0 ? Math.PI : 0, () => shield(k))
}

function verge(k: Kit) {
  lampColumn(k, lamp[0], lamp[1], yaw + Math.PI, 4.327)
  for (const [i, [x, z]] of chain.entries()) {
    const y = k.ground(x, z) + 0.663
    k.rod(x, y - 0.86, z, x, y, z, 0.041, iron, 6)
    k.rod(x, y - 0.054, z, x, y + 0.031, z, 0.054, iron, 6)
    if (!i) continue
    const [u, v] = chain[i - 1],
      h = k.ground(u, v) + 0.663
    let a = u,
      b = h - 0.092,
      c = v
    for (let j = 1; j <= 4; j++) {
      const t = j / 4
      const m = u + (x - u) * t,
        n = h + (y - h) * t - 0.092 - 0.74 * t * (1 - t),
        p = v + (z - v) * t
      k.rod(a, b, c, m, n, p, 0.014, '#dedbd1', 4)
      a = m
      b = n
      c = p
    }
  }
}

export default {
  *paint(k) {
    for (const [i, [x, z]] of piers.entries()) {
      const y = k.ground(x, z)
      k.at(x, y, z, yaw, () => pier(k))
      const [u, v] = leaves[i][0]
      k.at(u, y, v, yaw, () => leaf(k, i === 0 ? -1 : 1))
      yield
    }
    verge(k)
  },
} satisfies Place
