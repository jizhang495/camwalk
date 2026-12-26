import type { Kit } from '../kit'
import { elevation, masonry, mix, opening, panel, stroke } from './botolphMasonry'
import {
  arch,
  both,
  escutcheon,
  flues,
  honey,
  iron,
  ketton,
  merlons,
  oak,
  pale,
  pitch,
  pointedLights,
  roundLight,
  shadow,
  slate,
  spire,
} from './sidneyCourts'
import type { BuildingDetail } from './types'

const eave = 9,
  ridge = 11.4

function chapelEntry(k: Kit, base: number) {
  panel(k, 0, (3.82 + base) / 2, -1.115, 2.22, 3.84 - base, '#402f23', 0.94, 0.25)
  oak(k, 0, 0.399, -1.034, 1.433, 2.594)
  for (let i = 0; i < 3; i++)
    k.box(0, 0.046 + i * 0.133, -0.394 - i * 0.128, 1.813, 0.143, 0.891 - i * 0.256, 'flags:#cdbfa8')
  arch(k, 0, 1.107, 2.092, 1.382, 3.842, 0.114, -0.209, honey, ketton, 'pointed')
  arch(k, 0, 0.979, 2.085, 1.234, 3.637, -0.207, -0.461, shadow, pale, 'pointed')
  arch(k, 0, 0.879, 2.096, 1.052, 3.516, -0.458, -1.115, '#594732', shadow, 'pointed')
  k.tri([-1.392, 3.806, 0.124], [1.392, 3.806, 0.124], [0, 4.914, 0.124], honey)
  for (const s of both) {
    k.box(s * 1.247, (3.831 + base) / 2, 0.043, 0.306, 3.844 - base, 0.296, ketton)
    k.box(s * 1.242, (0.46 + base) / 2, 0.032, 0.422, 0.46 - base, 0.398, pale)
    k.box(s * 1.041, 1.073, -0.052, 0.131, 2.13, 0.331, honey)
    k.box(s * 0.93, 1.137, -0.333, 0.105, 2.032, 0.253, shadow)
    k.cyl(s * 1.106, 1.216, 0.128, 0.074, 0.074, 1.832, pale, 8)
    k.cyl(s * 1.106, 2.115, 0.128, 0.109, 0.109, 0.106, honey, 8)
    k.box(s * 0.673, 4.372, 0.132, 1.829, 0.116, 0.322, pale, 0, 0, -s * 0.669)
    k.box(s * 0.673, 4.645, 0.129, 1.826, 0.075, 0.202, shadow, 0, 0, -s * 0.669)
    for (let j = 1; j <= 6; j++) {
      const x = j * 0.207
      stroke(k, x * s, 4.935 - 0.79 * x, x * s, 5.209 - 0.79 * x, 0.173, 0.083, pale)
    }
    spire(k, s * 1.344, 3.896, 0.133)
  }
}

function court(k: Kit, w: number, base: number) {
  const step = w / 7
  const lower = opening(-step * 2, 1.134, 0.075, 3.059, 0.413)
  const door = opening(0, 2.214, 0.069, 3.834, 1.116)
  const panes = [-3, -2, -1, 0, 1, 2].map((i) => opening(step * i, 1.167, 5.071, 7.318))
  const chapel = opening(step * 3, 1.047, 4.016, 7.318)
  for (const i of [-3, -1, 1, 2, 3]) panes.push(opening(step * i, 1.125, 1.023, 2.993))
  masonry(k, w, base, eave, ketton, [...panes, door, lower, chapel])
  roundLight(k, chapel, ketton, pale)
  for (const o of panes) pointedLights(k, o)
  for (const [a, b] of [
    [-w / 2, lower.x - 0.699],
    [lower.x + 0.699, -1.428],
    [1.428, w / 2],
  ]) {
    k.box((a + b) / 2, (base + 0.368) / 2, 0.042, b - a, 0.368 - base, 0.144, pale)
  }
  oak(k, lower.x, lower.sill, -0.398, lower.w, lower.head - lower.sill)
  k.box(lower.x, 0.021, -0.081, 1.378, 0.15, 0.514, pale)
  k.box(lower.x, 3.137, 0.06, 1.484, 0.145, 0.19, pale)
  for (const s of both) {
    k.box(lower.x + s * 0.637, 1.571, 0.058, 0.135, 3.078, 0.186, honey)
    k.box(s * 4.559, 3.692, 0.041, w / 2 - 1.329, 0.155, 0.221, honey)
  }
  chapelEntry(k, base)
  for (const i of [-3, -2, -1, 0, 1, 2, 3]) {
    const field = i === 0 ? '#973b2d' : i === -1 ? '#55758e' : i === 1 ? '#b89e5f' : honey
    escutcheon(k, i * step, i === 0 ? 8.151 : 8.092, 0.033, field, Math.abs(i) <= 1 ? '#f5e5bc' : ketton)
  }
  // SidneyCollege retains the surveyed clock face and the complete bell
  // above it. The parapet and corbel steps meet the foot of that model.
  k.box(0, 8.662, 0.021, w, 0.174, 0.185, shadow)
  k.box(0, 8.79, 0.034, w, 0.099, 0.219, pale)
  for (const s of both) {
    const run = w / 2 - 1.41
    const mid = s * (run / 2 + 1.41)
    merlons(k, mid, eave, run, 7, -0.061)
    for (let i = 0; i < 7; i++)
      for (const j of both) {
        const x = mid + ((i - 3) * run) / 7 + j * 0.104
        panel(k, x, 9.153, 0.035, 0.106, 0.236, shadow)
        k.tri([x - 0.053, 9.271, 0.035], [x + 0.053, 9.271, 0.035], [x, 9.364, 0.035], shadow)
      }
    const x = s * 1.5 * step
    k.box(x, (base + 9.784) / 2, 0.054, 0.213, 9.784 - base, 0.267, honey)
    for (const y of [0.349, 3.692, 7.456, 9.779]) k.box(x, y, 0.063, 0.326, 0.164, 0.341, pale)
    spire(k, x, 9.877, 0.03)
    for (let j = 0; j < 3; j++)
      k.box(s * (1.577 + j * 0.159), 10.534 - j * 0.531, -0.43, 0.327, 0.632, 0.886, ketton)
  }
  k.box(0, 10.55, -0.032, 2.906, 0.114, 0.251, pale)
}

export default {
  id: 'w147456520',
  name: 'Sidney Sussex Chapel Court bellcote',
  view: [192.15, -338.563, 204.754, -347.62, 6.95],
  wall: ketton,
  roof: slate,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[6], p[5], (w, base) => court(k, w, base))
    for (const [i, j] of [
      [5, 3],
      [3, 2],
      [0, 6],
    ])
      elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base, eave, ketton))
    // Three blind lower recesses beneath the arched windows of the
    // ante-chapel. The transomed lights resume beside the Mong gallery.
    elevation(k, site, p[2], p[1], (w, base) => {
      const arches = [-4.176, -1.04, 2.024].map((x) => opening(x, 1.066, 4.016, 7.391))
      const blind = arches.map((o) => opening(o.x, 1.146, 1.155, 3.154, 0.098))
      const last = opening(4.783, 1.123, 5.041, 7.287)
      masonry(k, w, base, eave, honey, [...arches, ...blind, last])
      for (const o of arches) roundLight(k, o, honey, pale)
      for (const o of blind) {
        panel(k, o.x, 2.154, -0.096, o.w, 1.999, honey, 0.874, 0.778)
        k.box(o.x, 1.067, 0.058, o.w + 0.132, 0.132, 0.179, shadow)
      }
      pointedLights(k, last)
      escutcheon(k, 0.511, 6.968, 0.048, '#547492', '#d4ad59')
      k.box(3.541, 3.871, 0.086, 0.096, 7.867, 0.096, iron)
      k.box(0, 3.767, 0.053, w, 0.131, 0.215, pale)
      merlons(k, 0, eave, w, 9)
    })
    elevation(k, site, p[1], p[0], (w, base) => {
      const panes = [-4.863, -1.657, 1.592, 4.855].map((x) => opening(x, 1.126, 5.041, 7.287))
      masonry(k, w, base, eave, honey, panes)
      for (const o of panes) pointedLights(k, o)
      k.box(0, 3.767, 0.053, w, 0.131, 0.215, pale)
      merlons(k, 0, eave, w, 9)
      for (const x of [-2.572, 2.607]) flues(k, x, eave, -0.868, 2)
    })
    const left = mix(p[6], p[0], 0.5),
      right = mix(p[3], p[2], 0.5)
    const hip = mix(left, right, 0.075),
      end = mix(right, left, 0.087),
      mid = mix(left, right, 0.503)
    pitch(k, p[6], p[5], hip, mid, eave, ridge)
    pitch(k, p[5], p[3], mid, end, eave, ridge)
    pitch(k, p[3], p[2], end, end, eave, ridge)
    pitch(k, p[2], p[1], end, mid, eave, ridge)
    pitch(k, p[1], p[0], mid, hip, eave, ridge)
    pitch(k, p[0], p[6], hip, hip, eave, ridge)
    return true
  },
} satisfies BuildingDetail
