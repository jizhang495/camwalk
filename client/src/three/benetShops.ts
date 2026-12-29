import { masonry, opening, panel, type Point, sash, sheet, stroke } from './blocks/botolphMasonry'
import { both, gauged, plant } from './blocks/peasHillFronts'
import { sashWindow } from './blocks/sashWindow'
import type { Kit } from './kit'
import { windowGlass } from './wallPanel'

// 4 and 5 Bene’t Street, w134519866. Smb1001’s two street portraits
// are credited in benet/credits.html. Each wall runs east from x=0.
// The two shop doors follow paradeApproaches, including the restaurant
// whose POI sits farther east, in the building with the private gate.
const ivory = '#ebeae1'
const lead = 'metal:#645e58'
const iron = 'enamel:#252529'
const glass = 'plateGlass:#85979f'
const blue = '#7ca2b8'
const bead = '#56788c'
const navy = '#252932'
const navyEdge = '#3c424b'
const face = 0.163

// Fine ironwork uses flat strips, including the ornament above the
// grille. Only the supporting rails and main uprights need solid depth.
function trace(
  k: Kit,
  z: number,
  width: number,
  tint: string,
  steps: number,
  point: (f: number) => [number, number]
) {
  let [a, b] = point(0)
  for (let i = 1; i <= steps; i++) {
    const [c, d] = point(i / steps)
    stroke(k, a, b, c, d, z, width, tint)
    a = c
    b = d
  }
}

function basket(k: Kit, x: number, y: number, crest: boolean) {
  const front = 0.478
  // Both tiers have open rails under the sill. The lower tier has
  // three large wheels, the upper two courses of shorter scrolls.
  for (const z of [0.308, 0.396, front]) k.box(x, y, z, 1.586, 0.015, 0.019, iron)
  for (const v of [0.116, 0.639]) k.box(x, y + v, front, 1.603, 0.019, 0.023, iron)
  k.box(x, y, 0.336, 0.023, 0.033, 0.326, iron)
  for (const s of both) {
    const u = x + s * 0.78
    k.box(u, y + 0.351, front, 0.024, 0.701, 0.025, iron)
    for (const h of [0, 0.64]) k.box(u, y + h, 0.31, 0.027, 0.022, 0.343, iron)
    k.box(u, y + 0.365, 0.278, 0.019, 0.593, 0.024, iron)
    if (crest) {
      trace(k, front, 0.014, iron, 19, (f) => {
        const t = f * Math.PI * 2.68
        const r = 0.119 - 0.106 * f
        return [x + s * (0.149 - r * Math.cos(t)), y + 0.717 + r * Math.sin(t)]
      })
      stroke(k, x + s * 0.142, y + 0.817, u, y + 0.651, front, 0.013, iron)
      trace(k, front, 0.013, iron, 10, (f) => {
        const t = 2 * Math.PI * f
        return [x + s * (0.046 - 0.046 * Math.cos(t)), y + 0.866 + 0.051 * Math.sin(t)]
      })
    }
  }
  if (crest) stroke(k, x, y + 0.651, x, y + 0.872, front + 0.006, 0.025, iron)
  const count = crest ? 3 : 4
  for (let j = 0; j < count; j++) {
    const u = x + ((j + 0.5) / count - 0.5) * 1.536
    for (let row = 0; row < (crest ? 1 : 2); row++) {
      const v = y + (crest ? 0.378 : 0.253 + 0.251 * row)
      // The centre rosette has six swept petals inside the ring.
      if (crest && j === 1) {
        trace(k, front, 0.014, iron, 24, (f) => [
          u + 0.254 * Math.cos(f * 2 * Math.PI),
          v + 0.254 * Math.sin(f * 2 * Math.PI),
        ])
        for (let i = 0; i < 6; i++)
          trace(k, front, 0.012, iron, 7, (f) => {
            const a = (i * Math.PI) / 3 + 1.31 * f
            return [u + 0.254 * f * Math.cos(a), v + 0.254 * f * Math.sin(a)]
          })
        continue
      }
      trace(k, front + 0.009, 0.013, iron, crest ? 32 : 18, (f) => {
        const t = f * Math.PI * (crest ? 4.7 : 3.8)
        const r = 1 - Math.max(0, f - (crest ? 0.36 : 0.42)) * (crest ? 1.39 : 1.46)
        return [
          u + (j % 2 === row ? -1 : 1) * r * (0.774 / count) * Math.sin(t),
          v + r * (crest ? 0.258 : 0.129) * Math.cos(t),
        ]
      })
      if (crest)
        trace(k, front, 0.012, iron, 14, (f) => {
          const a = f * Math.PI * 3
          const r = 0.067 - f * 0.051
          return [u + (j === 0 ? 1 : -1) * (0.186 + r * Math.cos(a)), v + 0.177 + r * Math.sin(a)]
        })
    }
  }
}

function upper(k: Kit, w: number, gallery: boolean) {
  const wall = gallery ? 'render:#ded1bc' : 'stock:#e2ddce:#948778:0.8'
  const axes = gallery ? [0.397, 0.724] : [0.369, 0.743]
  const bottom = gallery ? 2.982 : 3.814
  const openings = axes.flatMap((f) => {
    const x = (f - 0.5) * w
    return gallery
      ? [opening(x, 1.112, 3.754, 5.68, 0.117), opening(x, 1.058, 7.033, 8.984, 0.117)]
      : [opening(x, 1.234, 4.245, 6.232, 0.123), opening(x, 1.202, 7.393, 8.789, 0.123)]
  })
  k.at(w / 2, 0, face, 0, () => {
    masonry(k, w, bottom, 9.626, wall, openings, gallery ? '#d8cdbd' : '#a68c6a')
    for (const [i, o] of openings.entries()) {
      const { x, sill, head, depth, w: width } = o
      if (gallery) {
        sashWindow(k, x, (head + sill) / 2, -depth, width, head - sill, 2, ivory)
        k.box(x, sill - 0.049, -0.011, width + 0.148, 0.092, 0.236, ivory)
        k.box(x, head + 0.034, -0.007, width + 0.117, 0.068, 0.146, ivory)
      } else {
        sash(k, o, ['#485459', '#85948f', '#627589', '#778f99'][i])
        // Short gathered nets, just visible over the top row of guards.
        if (i % 2 === 1) {
          for (let p = -4; p <= 4; p++) {
            const h = 0.794 + Math.cos(2 * p + i) * 0.033
            panel(k, x + p * 0.113, sill + h / 2, -depth + 0.008, 0.113, h, p % 2 ? '#d5d5c1' : '#b7bcae')
          }
        }
        gauged(k, x, head - 0.051, width, '#bd916d', '#cab798')
        basket(k, x, sill - 0.071, i % 2 === 0)
      }
    }
  })
  for (const s of both) {
    const end = s > 0 ? w : 0
    const recess = gallery && s < 0 ? 1.12 : 0.211
    k.at(end, 0, face - recess / 2, (s * Math.PI) / 2, () =>
      panel(k, 0, (9.626 + bottom) / 2, 0, recess, 9.626 - bottom, wall)
    )
  }
  k.box(w / 2, 9.631, 0.057, w, 0.117, 0.373, gallery ? ivory : 'portland:#e4d5bd')
  if (!gallery) k.box(w / 2, 9.166, 0.151, w, 0.183, 0.102, 'portland:#ddccb1')
  k.cyl(0.051, 4.792, 0.218, 0.048, 0.048, 9.628, lead, 8)
  for (const y of [0.26, 3.294, 6.162, 9.158]) k.cyl(0.051, y, 0.218, 0.066, 0.066, 0.087, lead, 8)
}

// The hostel roof is set back from the gallery. Carry the short front
// slope to the dormers without replacing the measured ridge behind.
function galleryEaves(k: Kit, w: number) {
  const clay = 'agedClay:#a58671'
  k.box(w / 2, 9.291, 0.196, w, 0.195, 0.194, '#d0c3aa')
  k.box(w / 2, 9.521, 0.041, w, 0.132, 0.838, ivory)
  for (let i = 0; i < 19; i++) k.box(((i + 0.5) * w) / 19, 9.401, 0.338, 0.087, 0.154, 0.198, '#e2dbcb', 0.33)
  k.cyl(w / 2, 9.682, 0.351, 0.064, 0.064, w, '#b6aba0', 8, 0, 0, Math.PI / 2)
  const dormers = [0.397 * w, 0.724 * w]
  // The tiled pitch shows between the dormers almost up to their caps.
  // Cut the three runs around their cheeks, then ease the lead back to
  // the existing ridge line. The break in slope is an estimate.
  sheet(k, [0, 9.663, 0.309], [w, 9.663, 0.309], [w, 10.034, 0.161], [0, 10.034, 0.161], clay)
  let left = 0
  for (const right of [dormers[0] - 0.606, dormers[1] - 0.606, w]) {
    sheet(k, [left, 10.034, 0.161], [right, 10.034, 0.161], [right, 10.91, -0.104], [left, 10.91, -0.104], clay)
    sheet(
      k,
      [left, 10.91, -0.104],
      [right, 10.91, -0.104],
      [right, 11.056, -1.422],
      [left, 11.056, -1.422],
      lead
    )
    left = right + 1.212
  }
  for (const end of [0, w]) {
    const outline: Point[] = [
      [end, 9.663, 0.309],
      [end, 10.034, 0.161],
      [end, 10.91, -0.104],
      [end, 11.056, -1.422],
    ]
    if (end > 0) outline.reverse()
    for (let i = 1; i < outline.length; i++) k.tri([end, 9.663, -1.422], outline[i - 1], outline[i], lead)
  }
  for (const x of dormers) {
    // The cheeks extend almost to the gutter. The caps sit below the
    // ridge and a folded apron seals the exposed edge of the tiles.
    k.box(x, 10.371, -0.684, 1.212, 1.265, 1.508, '#c8b99f')
    k.box(x, 11.042, -0.689, 1.332, 0.088, 1.686, 'metal:#8b8984')
    k.box(x, 10.961, 0.092, 1.284, 0.083, 0.135, ivory)
    k.box(x, 10.052, 0.102, 1.25, 0.083, 0.157, '#cdc6b7')
    for (const s of both) k.box(x + s * 0.589, 10.214, 0.111, 0.038, 0.281, 0.092, lead)
    sashWindow(k, x, 10.501, 0.074, 0.893, 0.837, 2, ivory)
  }
}

// Small ceramics and framed work behind the canted display returns.
function vessel(k: Kit, x: number, y: number, z: number, size: number, paint: string) {
  const r = size * 0.38
  k.ball(x, y + r, z, r, r, r, paint)
  k.cyl(x, y + 0.768 * size, z, r * 0.46, r * 0.46, 0.424 * size, paint, 8)
  k.cyl(x, y + 0.978 * size, z, r * 0.54, r * 0.54, 0.018, ivory, 8)
}

function framedPrint(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  sky: string,
  motif: 'hill' | 'weave' | 'moon'
) {
  k.box(x, y, 0.063, w, h, 0.042, '#755233')
  panel(k, x, y, 0.086, w - 0.04, h - 0.04, '#c2b596')
  panel(k, x, y, 0.09, w * 0.77, h * 0.772, sky)
  if (motif === 'moon') {
    const r = w * 0.121
    k.cyl(x - w * 0.113, y + h * 0.092, 0.095, r, r, 0.007, '#e2b678', 12, Math.PI / 2)
    panel(k, x, y - h * 0.281, 0.096, w * 0.77, h * 0.198, '#4b615c')
    return
  }
  if (motif === 'weave') {
    const colours = ['#aa805b', '#3e7065', '#8e573d', '#8b8c5b', '#4d6b74']
    for (let i = -2; i <= 2; i++) {
      const a = x + i * 0.118
      for (let j = -2; j <= 2; j++)
        panel(k, a + 0.019 * (j % 2), y + j * 0.153, 0.095, 0.089, 0.121, colours[(i * i + 2 * j + 5) % 5])
      stroke(k, a - 0.09, y - 0.398, a + 0.09, y + 0.398, 0.099, 0.014, '#d9b681')
    }
    return
  }
  for (const s of both) {
    const u = x + s * w * 0.172
    k.tri(
      [u - w * 0.208, y - h * 0.374, 0.093],
      [u + w * 0.208, y - h * 0.374, 0.093],
      [u + w * 0.08, y + h * (s < 0 ? 0.284 : 0.09), 0.093],
      s < 0 ? '#446963' : '#758550'
    )
  }
}

function galleryCase(k: Kit, a: number, b: number, left: boolean) {
  const x = (a + b) / 2,
    w = b - a
  const outer = left ? b : a
  const wing = left ? 1 : -1
  panel(k, x, 1.748, 0.026, w, 1.862, left ? '#302d26' : '#4e4439', 0.81, 0.32)
  k.box(x, 0.321, 0.138, w, 0.984, 0.275, blue)
  k.box(x, 0.77, 0.204, w + 0.055, 0.099, 0.271, blue)
  for (const u of [a + w / 4, b - w / 4]) {
    panel(k, u, 0.487, 0.28, w / 2 - 0.113, 0.348, bead)
    panel(k, u, 0.476, 0.285, w / 2 - 0.139, 0.327, blue)
  }
  for (const u of [a, b]) k.box(u, 1.409, 0.197, 0.086, 2.796, 0.264, blue)
  // Splayed reveals, leaving a narrow lobby on the shop's centreline.
  k.at(outer + wing * 0.1, 0, 0.188, wing * 0.843, () => {
    k.box(0, 0.368, 0, 0.302, 0.91, 0.085, blue)
    panel(k, 0, 1.73, 0.008, 0.304, 1.824, glass)
    for (const y of [0.8, 1.763]) k.box(0, y, 0.022, 0.334, 0.044, 0.052, blue)
  })
  k.box(x, 0.841, 0.155, w, 0.047, 0.28, '#beaf97')
  k.box(x, 0.695, 0.296, w, 0.028, 0.069, bead)
  if (left) {
    framedPrint(k, x + 0.468, 2.051, 0.497, 0.75, '#818875', 'hill')
    framedPrint(k, x - 0.638, 1.932, 0.329, 0.403, '#324856', 'moon')
    k.box(x - 0.369, 1.31, 0.153, 0.974, 0.031, 0.225, '#947653')
    for (const u of [-0.766, 0.034]) k.box(x + u, 1.081, 0.086, 0.035, 0.439, 0.045, '#b69872')
    vessel(k, x - 0.569, 1.325, 0.157, 0.287, '#d0c499')
    vessel(k, x - 0.231, 1.325, 0.166, 0.193, '#739591')
    k.box(x + 0.514, 1.219, 0.137, 0.64, 0.032, 0.179, '#7c5e46')
    for (let j = 0; j < 3; j++) {
      const u = x + 0.325 + j * 0.186
      k.box(u, 1.353, 0.127, 0.157, 0.239, 0.036, '#cbb798', -0.173)
      panel(k, u, 1.389, 0.159, 0.122, 0.128, ['#7f7464', '#4c666b', '#894937'][j])
    }
  } else {
    framedPrint(k, x - 0.088, 2.057, 0.846, 1.064, '#507473', 'weave')
    plant(k, x + 0.664, 0.864, 1.328, '#bf7645')
    k.box(x - 0.457, 1.006, 0.167, 0.544, 0.285, 0.202, '#a68357')
    vessel(k, x - 0.545, 1.148, 0.156, 0.222, '#91b4b0')
    framedPrint(k, x + 0.079, 1.314, 0.243, 0.292, '#844537', 'moon')
    panel(k, x + 0.061, 0.193, 0.279, 1.256, 0.108, '#2e414e')
    for (let i = -10; i <= 10; i++) panel(k, x + 0.061 + 0.059 * i, 0.193, 0.284, 0.014, 0.114, blue)
    panel(k, x + 0.061, 0.193, 0.285, 1.256, 0.011, blue)
  }
  for (let i = 0; i < (left ? 6 : 3); i++) {
    const u = x + (left ? -0.707 : -0.061) + 0.254 * i
    if (i % 3 === 2) {
      for (let j = 0; j < 2; j++)
        k.cyl(u, 0.904 + j * 0.062, 0.182, 0.094, 0.057, 0.079, j ? '#af8e62' : '#7a5551', 10)
    } else
      vessel(
        k,
        u,
        0.864,
        0.186,
        0.148 + ((3 * i + 1) % 5) * 0.031,
        ['#bc995e', '#75a8aa', '#8c7260', ivory][i % 4]
      )
    panel(k, u + 0.035, 0.902, 0.278, 0.064, 0.044, '#e9dfc6')
  }
  panel(k, x, 1.741, 0.289, w, 1.824, glass)
  for (const s of both) k.box(x + (s * w) / 6, 1.743, 0.308, 0.028, 1.831, 0.038, bead)
  k.box(x, 1.763, 0.313, w, 0.037, 0.041, blue)
}

export function benetCrafts(k: Kit, w: number) {
  upper(k, w, true)
  galleryEaves(k, w)
  const shop = w - 0.879
  const door = 2.85
  galleryCase(k, 0.203, door - 0.705, true)
  galleryCase(k, door + 0.705, shop, false)
  // The gallery returns onto the sloping southern face of the hostel,
  // which is set back by almost a metre at the gelato end.
  k.box(0.134, 1.314, -0.365, 0.163, 3.08, 1.407, blue)
  k.box(w - 0.43, 1.298, 0.046, 0.868, 3.144, 0.064, '#233238')
  for (const x of [shop + 0.074, w - 0.112]) k.box(x, 1.272, 0.151, 0.096, 2.835, 0.209, bead)
  k.box(w - 0.416, 0.012, 0.162, 0.824, 0.194, 0.286, 'stone:#aea390')

  // Use the available setback to keep a dark centre aisle beside
  // the right-hand display. At this jamb the hostel is 0.45 m back.
  panel(k, door, 1.396, -0.396, 1.069, 2.583, '#211a16', 0.48, 0.22)
  for (let i = -2; i <= 2; i++)
    k.box(door + i * 0.188, 0.194, -0.163, 0.186, 0.044, 0.472, i % 2 ? '#673924' : '#553122')
  k.box(door, 2.583, -0.159, 0.976, 0.072, 0.48, '#322c23')
  for (const s of both) {
    k.box(door + s * 0.492, 1.372, -0.154, 0.055, 2.619, 0.516, '#583f2c')
    k.box(door + s * 0.505, 1.391, 0.089, 0.083, 2.651, 0.103, blue)
    k.box(door + 0.264 + s * 0.148, 0.553, -0.111, 0.034, 0.684, 0.055, '#937557', 0, 0, s * 0.053)
    k.cyl(door + s * 0.219, 2.504, -0.221, 0.031, 0.044, 0.092, iron, 8)
    k.cyl(door + s * 0.219, 2.456, -0.221, 0.036, 0.036, 0.012, '!#ffdeb1', 8)
  }
  k.box(door + 0.264, 0.91, -0.164, 0.392, 0.049, 0.209, '#b39e80')
  k.box(door + 0.264, 0.454, -0.194, 0.331, 0.032, 0.164, '#87664a')
  k.at(door, 0, -0.396, 0, () => {
    for (const [i, y] of [1.314, 1.673, 1.974].entries()) {
      k.box(0.187, y, 0.066, 0.541, 0.019, 0.132, '#5c472e')
      vessel(k, 0.298 - 0.092 * i, y + 0.009, 0.072, 0.135 + i * 0.026, '#7e684a')
      for (let j = 0; j < 3; j++)
        k.box(
          (i ? 0.297 : 0.003) + j * 0.05,
          y + 0.098,
          0.065,
          0.047,
          0.179,
          0.088,
          ['#504236', '#6e492f', '#4c554f'][j]
        )
    }
    for (let i = 0; i < 5; i++) {
      const u = -0.356 + (i % 2) * 0.06
      const y = 0.841 + i * 0.288
      k.box(u, y, 0.078, 0.187, 0.237, 0.045, '#7b6147')
      panel(k, u, y, 0.103, 0.141, 0.194, ['#502620', '#374735', '#794d2f'][i % 3])
    }
    vessel(k, 0.156, 0.934, 0.212, 0.147, '#b9b392')
    vessel(k, 0.337, 0.934, 0.241, 0.223, '#727a6c')
    vessel(k, 0.218, 0.47, 0.197, 0.206, '#524c40')
  })
  k.box(door, 0.139, 0.066, 1.035, 0.146, 0.104, blue)
  k.box(door, 0.025, 0.181, 1.194, 0.198, 0.286, 'honedStone:#d2c5ab')
  k.box(door, 0.149, 0.088, 1.026, 0.059, 0.109, '#9cb6b8')
  panel(k, door, 1.414, 0.089, 0.941, 2.408, glass)
  k.rod(door + 0.398, 0.981, 0.142, door + 0.398, 1.329, 0.142, 0.014, 'metal:#a28758')
  k.box(w / 2, 2.824, 0.139, w, 0.417, 0.361, bead)
  k.box(w / 2, 3.042, 0.172, w, 0.047, 0.398, lead)
  k.box(shop / 2 + 0.059, 2.811, 0.318, shop - 0.073, 0.291, 0.061, blue)
  k.sign(door, 2.804, 0.357, 2.482, 0.219, 'cambridge contemporary crafts', 'transparent', '#26373e', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.879,
    pixelsPerMetre: 366,
    border: false,
  })
}

// The photograph ends in a narrow grille. The mapped private gate and
// its iron door are on w134519863. Only a fixed, barred recess with a
// solid foot occupies this end of the restaurant in the walking model.
function grille(k: Kit, x: number, w: number) {
  const trim = 'enamel:#666764'
  const y = 2.813
  k.box(x, 0.091, 0.128, w, 0.58, 0.262, navy)
  panel(k, x, 1.413, 0.013, w, 2.102, 'render:#333235', 0.48, 0.22)
  panel(k, x, y, 0.013, w, 0.698, '#1a1919', 0.99, 0.47)
  k.at(x + w * 0.293, 0, 0.061, -0.286, () =>
    panel(k, 0, 1.413, 0, 0.318, 2.103, 'stock:#8c8780:#837f77:0.8', 0.49, 0.34)
  )
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.02), 1.764, 0.113, 0.048, 2.873, 0.215, navyEdge)
    k.box(x, y + s * 0.353, 0.159, w, 0.055, 0.081, navyEdge)
  }
  for (let i = -5; i <= 5; i++) {
    const u = x + (i * w) / 12
    k.box(u, 1.413, 0.13, 0.018, 2.107, 0.029, iron)
    k.box(u, 0.548, 0.136, 0.033, 0.342, 0.028, iron)
    for (const v of [1.056, 1.267, 2.369]) {
      panel(k, u, v, 0.151, 0.038, 0.024, navyEdge)
      k.tri([u - 0.017, v + 0.012, 0.151], [u + 0.017, v + 0.012, 0.151], [u, v + 0.063, 0.151], iron)
    }
  }
  for (const v of [0.406, 1.096, 1.232, 2.408]) k.box(x, v, 0.157, w, 0.024, 0.041, iron)
  for (const s of both) {
    stroke(k, x - w * 0.31, 1.164 - s * 0.061, x + w * 0.31, 1.164 + s * 0.061, 0.166, 0.011, trim)
    trace(k, 0.168, 0.011, trim, 12, (f) => [
      x + s * w * 0.371 + 0.053 * Math.cos(2 * Math.PI * f),
      1.164 + 0.058 * Math.sin(2 * Math.PI * f),
    ])
    for (const v of both)
      trace(k, 0.164, 0.011, trim, 12, (f) => {
        const t = Math.PI * 2.56 * f
        const radius = 0.078 - f * 0.056
        return [x + s * (w * 0.344 - radius * Math.cos(t)), y + v * (0.231 + radius * Math.sin(t))]
      })
  }
  // The oval fan has a scalloped rim and a four-pointed central motif.
  function oval(f: number, scale: number): [number, number] {
    const t = 2 * Math.PI * f
    return [x + (w / 2 - 0.044) * scale * Math.cos(t), y + 0.318 * scale * Math.sin(t)]
  }
  for (const scale of [0.361, 1]) trace(k, 0.165, 0.012, trim, 32, (f) => oval(f, scale))
  trace(k, 0.167, 0.011, trim, 24, (f) => oval(f, 0.244 + 0.105 * Math.cos(8 * Math.PI * f)))
  for (let i = 0; i < 20; i++) {
    const [a, b] = oval(i / 20, 0.36),
      [u, v] = oval(i / 20, 1)
    stroke(k, a, b, u, v, 0.161, 0.011, trim)
    trace(k, 0.163, 0.01, trim, 5, (f) => oval((i + f) / 20, 1 - 0.114 * Math.sin(Math.PI * f)))
  }
}

function restaurantDoor(k: Kit, x: number) {
  const brass = 'metal:#b29667'
  k.box(x, 0.028, 0.178, 1.098, 0.27, 0.356, 'honedStone:#b6a48a')
  k.box(x, 0.212, 0.102, 1.003, 0.108, 0.214, 'stone:#b19d83')
  k.box(x, 1.701, 0.053, 0.99, 2.924, 0.081, navy)
  panel(k, x, 0.659, 0.101, 0.783, 0.528, '#191e25')
  panel(k, x, 0.658, 0.108, 0.723, 0.474, navyEdge)
  k.box(x, 0.898, 0.124, 0.325, 0.057, 0.038, brass)
  windowGlass(k, x, 1.716, 0.106, 0.827, 1.36, 5, true, 'glass:#494747')
  panel(k, x + 0.161, 1.235, 0.117, 0.196, 0.268, '#baa98d')
  for (let i = 0; i < 6; i++)
    panel(k, x + 0.161, 1.329 - i * 0.037, 0.121, i % 2 ? 0.135 : 0.102, i ? 0.006 : 0.016, '#615441')
  windowGlass(k, x, 2.806, 0.106, 0.851, 0.446, 3, true)
  for (const v of [1.018, 2.429, 2.562, 3.058]) k.box(x, v, 0.136, 0.954, 0.066, 0.071, navyEdge)
  for (const s of both) {
    k.box(x + s * 0.421, 1.728, 0.134, 0.052, 1.379, 0.061, navyEdge)
    for (const t of both)
      trace(k, 0.142, 0.018, navy, 8, (f) => [
        x + s * 0.416 * (1 - Math.sin((f * Math.PI) / 2)),
        2.809 + t * 0.215 * (1 - Math.cos((f * Math.PI) / 2)),
      ])
  }
  k.cyl(x - 0.424, 1.117, 0.191, 0.041, 0.041, 0.074, brass, 8, Math.PI / 2)
}

function restaurantWindow(k: Kit, left: number, right: number) {
  const w = right - left,
    x = (left + right) / 2
  const oak = '#997549'
  const dull = 'metal:#555c61'
  panel(k, x, 1.739, 0.016, w, 1.074, '#251f19', 0.69, 0.24)
  k.box(x, 0.229, 0.13, w, 0.846, 0.264, navy)
  k.box(x, 0.656, 0.17, w, 0.079, 0.319, navyEdge)
  // Two planks on trestles, stopping well short of the door.
  const bench = x - 0.159
  for (const z of [0.322, 0.441]) k.box(bench, 0.461, z, w - 0.366, 0.048, 0.112, oak)
  for (const u of [left + 0.171, bench, right - 0.492]) {
    k.box(u, 0.172, 0.415, 0.068, 0.547, 0.063, '#725537')
    k.box(u, 0.413, 0.383, 0.111, 0.044, 0.199, '#785934')
  }
  k.box(bench, 0.147, 0.394, w - 0.623, 0.079, 0.061, '#836238')

  // Counter, coffee tins and rear shelf. Use the same hanging shades
  // across the window, with the track reflected in one outer sheet.
  k.box(x, 0.929, 0.142, w, 0.483, 0.128, 'metal:#454b51')
  k.box(x, 1.181, 0.136, w, 0.064, 0.19, '#968b7e')
  k.box(x, 1.122, 0.204, w, 0.053, 0.032, lead)
  for (let i = 0; i < 4; i++) {
    const u = left + w * ((i + 0.5) / 4)
    panel(k, u, 0.926, 0.209, w / 4 - 0.038, 0.343, i % 2 ? '#485255' : '#3a454a', 0.59, 0.89)
    if (i === 3) continue
    for (let j = -2; j <= 2; j++) panel(k, u + j * 0.129, 0.857, 0.212, 0.022, 0.022, navy)
    for (const s of both) panel(k, u + s * 0.227, 1.017, 0.213, 0.183, 0.014, '#686765')
  }
  // The lower right carries a small illustrated placard alongside
  // printed menus. Keep price and promotion details out of the glass.
  const card = right - 0.365
  panel(k, card, 0.932, 0.231, 0.382, 0.364, '#a7977b', 0.66, 0.82)
  k.sign(card, 1.035, 0.236, 0.325, 0.067, 'SANDWICHES', 'transparent', navy, 0, {
    border: false,
    pixelsPerMetre: 504,
  })
  for (const [i, colour] of ['#86552e', '#653121', '#607351', '#9e7544'].entries())
    panel(k, card, 0.838 + 0.031 * i, 0.235, 0.241 - 0.014 * i, 0.03, colour)
  // Open gap into the darker middle, with stock at either end. Set
  // the preparation hatch behind the customer-facing counter.
  const hatch = x + 0.061
  panel(k, hatch, 1.708, 0.023, 1.218, 1.012, '#141a1b', 0.49, 0.92)
  for (const s of both) {
    k.box(hatch + s * 0.582, 1.746, 0.06, 0.046, 1.062, 0.075, '#534637')
    k.box(hatch, 1.711 + s * 0.443, 0.057, 1.154, 0.044, 0.059, dull)
  }
  // Left wall cupboard with a shaded shelf, opposite the open tins.
  const cupboard = left + 0.531
  k.box(cupboard, 1.789, 0.062, 0.825, 0.374, 0.08, '#463526')
  for (const s of both) {
    const u = cupboard + s * 0.193
    panel(k, u, 1.788, 0.105, 0.342, 0.29, 'glass:#26221e', 0.41, 0.66)
    panel(k, u, 1.743, 0.11, 0.351, 0.019, '#634730')
    panel(k, u - s * 0.133, 1.814, 0.114, 0.016, 0.095, '#967441')
  }
  const bay = x + 1.133
  k.box(bay, 1.641, 0.071, 0.922, 0.046, 0.106, '#634b37')
  for (let j = 0; j < 4; j++) {
    const h = [0.26, 0.143, 0.216, 0.176][j]
    const u = bay + (j - 1.5) * 0.174
    const tint = ['#774633', '#674a32', '#485752', '#937342'][j]
    k.cyl(u, 1.664 + h / 2, 0.079, 0.054, 0.054, h, tint, 8)
    k.cyl(u, 1.662 + h, 0.079, 0.056, 0.056, 0.015, dull, 8)
    panel(k, u, 1.751, 0.135, 0.061, 0.044, '#ac9976')
  }
  k.box(hatch - 0.154, 1.392, 0.049, 0.549, 0.205, 0.061, '#41474a')
  for (const u of [-0.348, -0.256, -0.023]) panel(k, hatch + u, 1.411, 0.083, 0.028, 0.018, '!#ff9549')
  k.box(hatch + 0.226, 1.889, 0.065, 0.185, 0.442, 0.072, '#503a2b')
  k.box(hatch + 0.226, 1.659, 0.082, 0.268, 0.045, 0.123, dull)
  for (const y of [1.744, 1.849, 1.954]) panel(k, hatch + 0.226, y, 0.104, 0.148, 0.026, '#382718')

  // The upper glass reads darker than the roller blind in the back.
  // Vary the reflected light across the four panes under the fascia.
  for (let j = 0; j < 4; j++) {
    const u = left + ((j + 0.5) * w) / 4
    const tint = ['#61605b', '#4d5151', '#515655', '#494c4a'][j]
    windowGlass(k, u, 2.732, 0.033, w / 4, 0.919, j, true, 'glass:' + tint)
    k.cyl(u, 2.635, 0.129, 0.009, 0.009, 1.042, iron, 6)
    k.cyl(u, 2.062, 0.129, 0.059, 0.118, 0.096, 'metal:#363b40', 8)
    k.cyl(u, 2.011, 0.129, 0.121, 0.121, 0.018, 'enamel:#2e3236', 8)
    k.cyl(u, 1.998, 0.129, 0.099, 0.099, 0.012, '!#ffcf85', 8)
    if (j === 3) continue
    const bar = left + ((j + 1) * w) / 4
    k.cyl(bar, 1.938, 0.283, 0.02, 0.02, 2.563, 'enamel:#383b41', 8)
    for (const v of [0.759, 3.098]) k.cyl(bar, v, 0.283, 0.032, 0.032, 0.048, iron, 8)
  }
  // Stacked cups and a low steel dispenser on the stone counter.
  for (const [u, count] of [
    [0.184, 5],
    [0.312, 8],
  ]) {
    const h = 0.091 + count * 0.022
    k.cyl(left + u, 1.213 + h / 2, 0.136, 0.052, 0.043, h, '#856345', 8)
    for (let i = 0; i < count; i++)
      k.cyl(left + u, 1.213 + h - i * 0.022, 0.136, 0.055, 0.055, 0.008, '#af9e82', 8)
  }
  k.box(left + 0.617, 1.385, 0.124, 0.313, 0.344, 0.198, dull)
  panel(k, left + 0.617, 1.361, 0.226, 0.246, 0.219, '#19191a')
  for (const u of [left + 0.563, left + 0.671]) k.box(u, 1.439, 0.234, 0.038, 0.078, 0.022, 'metal:#979284')
  k.box(left + 0.617, 1.244, 0.234, 0.271, 0.019, 0.029, 'metal:#817767')
  k.box(x + 0.375, 1.337, 0.133, 0.481, 0.249, 0.168, '#766d63')
  k.box(x + 0.375, 1.405, 0.221, 0.229, 0.086, 0.02, navy)
  for (const u of [right - 0.517, right - 0.238]) {
    const y = u > right - 0.4 ? 1.542 : 1.447
    k.box(u, y, 0.227, 0.217, 0.329, 0.017, '#aa9370')
    k.box(u, y + 0.157, 0.237, 0.062, 0.021, 0.013, dull)
    for (let i = 0; i < 6; i++)
      panel(k, u, y + 0.116 - i * 0.046, 0.238, i % 3 ? 0.165 : 0.113, i ? 0.008 : 0.017, '#553f2f')
  }
  k.box(x, 2.271, 0.048, w, 0.033, 0.045, '#534f48')
  const vent = x + w * 0.147
  k.box(vent, 2.819, 0.061, 0.396, 0.378, 0.043, dull)
  k.cyl(vent, 2.819, 0.088, 0.143, 0.143, 0.018, '#292b29', 16, Math.PI / 2)
  trace(k, 0.1, 0.018, '#75746d', 20, (f) => [
    vent + 0.138 * Math.cos(2 * Math.PI * f),
    2.819 + 0.138 * Math.sin(2 * Math.PI * f),
  ])
  for (let i = 0; i < 3; i++) {
    const a = (2 * Math.PI * i) / 3 + 0.435
    stroke(k, vent, 2.819, vent + 0.136 * Math.cos(a), 2.819 + 0.136 * Math.sin(a), 0.102, 0.019, '#75746d')
  }
  panel(k, x, 1.93, 0.251, w, 2.51, glass)
  // Small lettering on the pane. The large reversed word in the
  // photograph is a reflection of the shop across the street.
  k.sign(x + w / 8, 1.77, 0.257, 0.704, 0.083, 'breadandmeat.co.uk', 'transparent', '#b3b4ae', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    border: false,
    pixelsPerMetre: 448,
  })
}

export function benetMeat(k: Kit, w: number) {
  upper(k, w, false)
  const door = 4.19
  const left = 0.193,
    right = door - 0.579
  const grilleLeft = door + 0.581
  restaurantWindow(k, left, right)
  restaurantDoor(k, door)
  grille(k, (grilleLeft + w - 0.124) / 2, w - grilleLeft - 0.124)
  // Fluted timber pilasters, square capitals and a shadowed fascia.
  for (const x of [0.143, door - 0.537, door + 0.537, w - 0.083]) {
    k.box(x, 1.542, 0.131, 0.142, 3.389, 0.267, navy)
    k.box(x, 0.221, 0.194, 0.159, 0.627, 0.228, navyEdge)
    for (const s of [-1, 0, 1]) panel(k, x + s * 0.033, 1.779, 0.268, 0.012, 2.453, navyEdge)
    k.box(x, 3.076, 0.235, 0.161, 0.167, 0.128, navyEdge)
    k.cyl(x, 3.076, 0.306, 0.047, 0.047, 0.026, navy, 8, Math.PI / 2)
  }
  k.box(w / 2, 3.49, 0.086, w, 0.634, 0.248, navy)
  for (const [y, depth] of [
    [3.187, 0.304],
    [3.25, 0.269],
    [3.652, 0.335],
  ])
    k.box(w / 2, y, depth / 2, w, 0.046, depth, navyEdge)
  k.box(w / 2, 3.769, 0.133, w, 0.119, 0.244, '#d6c9b6')
  k.box(w / 2, 3.851, 0.147, w, 0.049, 0.293, 'portland:#e3d6bf')
  k.sign((left + right) / 2, 3.411, 0.222, 1.947, 0.251, 'BREAD & MEAT', 'transparent', '#f0d8aa', 0, {
    font: 'Georgia,serif',
    weight: 400,
    height: 0.919,
    border: false,
    pixelsPerMetre: 402,
  })
  const end = grilleLeft - 0.034
  k.rod(0.094, 3.628, 0.333, end, 3.612, 0.333, 0.011, lead, 6)
  for (let i = 0; i < 16; i++) {
    const x = 0.14 + ((end - 0.219) * i) / 15
    const y = 3.612 - (0.016 * i) / 15
    k.cyl(x, y, 0.338, 0.022, 0.022, 0.056, navyEdge, 6)
    k.ball(x, y - 0.054, 0.338, 0.032, 0.036, 0.032, '!#ffdc96')
  }
}
