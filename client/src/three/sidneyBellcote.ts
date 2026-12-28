import { sheet, stroke, type Point } from './blocks/botolphMasonry'
import { arch, both, honey, iron, ketton, pale, shadow, spire } from './blocks/sidneyCourts'
import type { Kit } from './kit'

// Old Library w147456520. Proportions from the Sidney Street view of
// 12 September 2010 in the building record. Local +Z faces Chapel Court.
function clock(k: Kit) {
  const y = 11.36,
    ivory = '#fff7dc'
  k.cyl(0, y, 0.116, 0.653, 0.653, 0.108, pale, 24, Math.PI / 2)
  k.cyl(0, y, 0.183, 0.574, 0.574, 0.042, 'enamel:#079bb3', 24, Math.PI / 2)
  const mark = (a: number, inner: number, outer: number, z: number, width: number) => {
    const s = Math.sin(a),
      c = Math.cos(a)
    stroke(k, s * inner, y + c * inner, s * outer, y + c * outer, z, width, ivory)
  }
  for (let i = 0; i < 12; i++) mark((i * Math.PI) / 6, 0.396, 0.539, 0.216, 0.056)
  // Fixed hands, approximately 1:40 in the photograph.
  mark((5 * Math.PI) / 18, -0.05, 0.32, 0.229, 0.065)
  mark((-2 * Math.PI) / 3, -0.056, 0.46, 0.237, 0.043)
  k.cyl(0, y, 0.227, 0.059, 0.059, 0.051, ivory, 8, Math.PI / 2)
  k.box(0, 12.17, 0.146, 1.82, 0.092, 0.245, shadow)
  k.box(0, 12.251, 0.152, 1.92, 0.117, 0.32, pale)
  for (const d of both) {
    k.box(d * 0.861, 11.926, 0.116, 0.091, 0.51, 0.132, pale)
    k.box(d * 0.861, 11.665, 0.138, 0.163, 0.111, 0.219, honey)
  }
}

function bell(k: Kit) {
  const z = -0.67
  k.box(0, 14.655, z, 1.22, 0.113, 0.146, iron)
  k.box(0, 14.519, z, 0.134, 0.209, 0.131, iron)
  // A turned bronze shell, including the underside visible from the street.
  // The lip turns back inwards towards the clapper.
  const profile = [
    [0.049, 14.452],
    [0.187, 14.404],
    [0.247, 14.286],
    [0.295, 13.967],
    [0.385, 13.795],
    [0.438, 13.749],
    [0.438, 13.694],
    [0.377, 13.694],
    [0.137, 14.313],
  ]
  const ring = (i: number) => {
    const a = (i * Math.PI) / 8
    return profile.map(([r, y]): Point => [r * Math.sin(a), y, z + r * Math.cos(a)])
  }
  let left = ring(0)
  for (let i = 1; i <= 16; i++) {
    const right = ring(i)
    for (let j = 1; j < left.length; j++)
      sheet(k, left[j - 1], left[j], right[j], right[j - 1], j > 6 ? 'metal:#513f2e' : 'metal:#caa475')
    left = right
  }
  k.cyl(0, 13.971, z, 0.032, 0.032, 0.836, iron, 8)
  k.ball(0, 13.628, z, 0.076, 0.09, 0.076, iron)
}

export function sidneyBellcote(k: Kit) {
  clock(k)
  // The clock stage meets the existing steps and corbels of the parapet.
  // The outer shoulders rise in two steps, behind the narrower open arch.
  for (const d of both) {
    k.box(1.61 * d, 12.336, -0.804, 0.484, 4.878, 1.525, ketton)
    k.box(1.61 * d, 14.787, -0.804, 0.602, 0.137, 1.652, pale)
    k.box(2.054 * d, 11.605, -0.937, 0.404, 3.138, 1.266, honey)
    k.box(2.054 * d, 13.209, -0.937, 0.504, 0.132, 1.367, pale)
    k.box(1.412 * d, 13.969, -0.789, 0.523, 1.803, 1.404, ketton)
    k.box(1.486 * d, 14.925, -0.796, 0.742, 0.122, 1.626, pale)
  }
  k.box(0, 13.041, -0.728, 2.427, 0.19, 1.934, shadow)
  k.box(0, 13.191, -0.728, 2.552, 0.137, 2.014, pale)
  for (const d of both) {
    k.box(0.864 * d, 14.443, -0.72, 0.588, 2.386, 1.6, ketton)
    k.box(1.034 * d, 14.831, 0.116, 0.207, 3.166, 0.263, pale)
    k.box(1.034 * d, 15.64, 0.122, 0.304, 0.114, 0.348, honey)
    spire(k, 1.034 * d, 16.366, 0.126)
    k.box(d * 0.593, 16.148, -0.72, 1.594, 0.164, 1.943, pale, 0, 0, -d * 0.718)
    for (let i = 1; i <= 3; i++) {
      const x = i * 0.253
      k.box(d * x, 16.755 - x * 0.873, 0.143, 0.102, 0.237, 0.183, pale)
    }
  }
  // Each face carries the dressed arch and half the soffit. No back panel.
  for (const d of both)
    k.at(0, 0, d < 0 ? -1.44 : 0, d < 0 ? Math.PI : 0, () => {
      arch(k, 0, 0.57, 14.591, 0.828, 15.636, 0.08, -0.72, ketton, pale, 'pointed')
      k.tri([-1.158, 15.636, 0.08], [1.158, 15.636, 0.08], [0, 16.671, 0.08], ketton)
    })
  spire(k, 0, 16.243, 0.064)
  bell(k)
}
