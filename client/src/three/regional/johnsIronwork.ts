import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { johnsCoping, johnsRails } from './johnsRails'

const iron = 'metal:#303533'
const base = 'portland:#a69e87'
const cap = 'portland:#d9cdb8'

// Approximate the pierced tracery with a few repeated lengths of iron.
// All the bars, small arches and posts share the street's metal box batch.
function arch(k: Kit, x: number, y: number, half: number, rise: number, thickness: number) {
  for (const s of [-1, 1])
    k.box(
      x + (s * half) / 2,
      y + rise / 2,
      0,
      Math.hypot(half, rise) + thickness / 2,
      thickness,
      thickness,
      iron,
      0,
      0,
      -s * Math.atan2(rise, half)
    )
}

// The screen in the lawn between the east range and the chapel.
// Historic England 1125485, Historic Core Appraisal, St John's Street
// (2016), pp. 2, 4. The three bays and band heights follow the photograph.
function firstCourt(k: Kit, w: number) {
  k.box(0, 0.055, 0, w, 0.402, 0.24, base)
  k.box(0, 0.279, 0, w, 0.065, 0.302, cap)
  for (const y of [0.486, 1.235, 1.931, 2.442, 2.984, 3.105])
    k.box(0, y, 0, w, y === 1.931 ? 0.076 : 0.036, 0.064, iron)
  const pitch = w / 42
  for (let i = 0; i <= 42; i++) {
    const x = i * pitch - w / 2
    const post = i % 14 === 0
    const top = post ? 3.33 : i % 2 ? 3.22 : 3.153
    k.box(x, (top + 0.3) / 2, 0, post ? 0.063 : 0.024, top - 0.3, post ? 0.118 : 0.028, iron)
    if (i % 2) arch(k, x, 2.442, pitch, 0.307, 0.027)
    if (post) {
      k.box(x, 0.158, 0, 0.236, 0.393, 0.326, base)
      k.box(x, 3.201, 0, 0.114, 0.075, 0.12, iron)
    }
  }
}

function bars(k: Kit, w: number, low: number, top: number, spacing: number) {
  const count = Math.ceil(w / spacing)
  for (const h of [low + 0.105, top - 0.248, top - 0.116]) k.box(0, h, 0, w, 0.042, 0.06, iron)
  for (let i = 0; i < count; i++)
    k.box(w * ((i + 0.5) / count - 0.5), (low + top) / 2, 0, 0.027, top - low, 0.032, iron)
}

// The gateway of 1940 into the Forecourt. Historic England 1332952 describes the red
// brick, capped piers and Yales of Beaufort. The ironwork was green in 2009
// (https://www.geograph.org.uk/photo/1257529) and black with gilt by 2021
// (https://www.geograph.org.uk/photo/7193884).
const gilt = 'metal:#d9a93a',
  worn = 'stone:#a39a87'
/** Seated beast behind an oval shield. `turn` points to the gate. */
function yale(k: Kit, turn: number) {
  k.at(0, 0, 0, turn * 0.7, () => {
    k.box(0, 0.05, 0, 0.7, 0.14, 0.62, worn)
    // Haunches, back and chest
    k.ball(0, 0.34, -0.12, 0.24, 0.27, 0.3, worn)
    for (const s of [-1, 1]) {
      k.ball(s * 0.17, 0.27, 0.02, 0.12, 0.18, 0.22, worn)
      k.rod(s * 0.17, 0.14, 0.02, s * 0.17, 0.14, 0.28, 0.055, worn, 7)
      k.rod(s * 0.11, 0.86, 0.12, s * 0.12, 0.44, 0.3, 0.06, worn, 7)
      k.rod(s * 0.12, 0.46, 0.3, s * 0.12, 0.14, 0.26, 0.052, worn, 7)
    }
    k.rod(0, 0.36, -0.14, 0, 0.9, 0.04, 0.19, worn, 9)
    k.ball(0, 0.82, 0.06, 0.2, 0.25, 0.2, worn)
    // Neck, head with its muzzle, ears and the two horns that turn opposite ways
    k.rod(0, 0.92, 0.04, 0, 1.2, 0.1, 0.115, worn, 8)
    k.ball(0, 1.27, 0.12, 0.115, 0.13, 0.15, worn)
    k.rod(0, 1.26, 0.18, 0, 1.2, 0.33, 0.07, worn, 7)
    for (const s of [-1, 1]) {
      k.rod(s * 0.09, 1.34, 0.06, s * 0.2, 1.38, 0.02, 0.028, worn, 5)
      k.rod(s * 0.05, 1.36, 0.1, s * 0.07, 1.5, s * 0.12, 0.026, worn, 5)
      k.rod(s * 0.07, 1.5, s * 0.12, s * 0.05, 1.58, s * 0.2, 0.018, worn, 5)
    }
    // Shield, rounded below
    k.box(0, 0.56, 0.36, 0.36, 0.3, 0.06, worn, -0.12)
    k.cyl(0, 0.42, 0.375, 0.18, 0.18, 0.06, worn, 16, Math.PI / 2 - 0.12)
  })
}
function pier(k: Kit, w: number, turn: number) {
  k.box(0, 1.7, 0, w, 3.1, w, 'brick:#a87b62')
  k.box(0, 0.12, 0, w + 0.1, 0.7, w + 0.1, base)
  k.box(0, 0.49, 0, w + 0.05, 0.05, w + 0.05, cap)
  k.box(0, 3.28, 0, w + 0.06, 0.1, w + 0.06, worn)
  k.box(0, 3.37, 0, w + 0.2, 0.1, w + 0.2, worn)
  k.box(0, 3.49, 0, w + 0.3, 0.15, w + 0.3, worn)
  k.box(0, 3.61, 0, w + 0.12, 0.1, w + 0.12, worn)
  k.box(0, 3.74, 0, w - 0.12, 0.2, w - 0.12, worn)
  k.at(0, 3.84, 0, 0, () => yale(k, turn))
}

function gate(k: Kit, w: number) {
  const top = 2.86,
    posts = [-w / 2 + 0.045, -1.82, -1.62, 1.62, 1.82, w / 2 - 0.045]
  // Standards, close bars and the two leaves with their middle stile
  for (const x of posts) k.box(x, top / 2 + 0.02, 0, 0.09, top, 0.1, iron)
  for (const x of [-0.035, 0.035]) k.box(x, top / 2, 0, 0.055, top - 0.1, 0.075, iron)
  const bays: Vec2[] = [
    [posts[0], posts[1]],
    [posts[2], -0.035],
    [0.035, posts[3]],
    [posts[4], posts[5]],
  ]
  for (const [l, r] of bays) {
    const n = Math.round((r - l) / 0.135),
      m = (l + r) / 2,
      d = r - l
    for (let i = 1; i < n; i++) k.box(l + (d * i) / n, top / 2, 0, 0.022, top - 0.14, 0.026, iron)
    // Dog bars stand between the others up to the lower rail.
    for (let i = 0; i < n; i++) k.box(l + (d * (i + 0.5)) / n, 0.36, 0, 0.018, 0.56, 0.02, iron)
    for (const y of [0.11, 0.62, 1.02, 1.17, 2.72]) k.box(m, y, 0, d, 0.034, 0.05, iron)
    // White rosettes on the band at waist height
    const roses = Math.max(2, Math.round(d / 0.3))
    for (let i = 0; i < roses; i++)
      for (const s of [-1, 1])
        k.cyl(l + (d * (i + 0.5)) / roses, 1.095, s * 0.024, 0.042, 0.042, 0.016, '#ece9df', 10, Math.PI / 2)
  }
  // Overthrow with its motto, then a crest of small spears
  k.box(0, top + 0.1, 0, w, 0.21, 0.09, iron)
  for (const y of [top - 0.01, top + 0.215]) k.box(0, y, 0, w, 0.03, 0.13, iron)
  for (const s of [-1, 1])
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.sign(0, top + 0.1, 0.048, 2.7, 0.15, 'S O U V E N T   M E   S O U V E N T', '#1c1e1f', '#d9ae48', 0, {
        border: false,
        height: 0.72,
        font: 'Georgia, serif',
        pixelsPerMetre: 400,
      })
      for (const x of [-1.72, 1.72])
        k.sign(x, top + 0.1, 0.048, 0.34, 0.1, 'MCMXL', '#1c1e1f', '#d9ae48', 0, {
          border: false,
          height: 0.72,
          font: 'Georgia, serif',
          pixelsPerMetre: 400,
        })
      for (const x of [-2.55, -2.3, -2.05, 2.05, 2.3, 2.55])
        k.cyl(x, top + 0.1, 0.05, 0.036, 0.036, 0.014, '#ece9df', 10, Math.PI / 2)
    })
  const n = Math.round(w / 0.15)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    if (Math.abs(x) < 0.34) continue
    k.box(x, top + 0.29, 0, 0.018, 0.14, 0.02, iron)
    k.box(x, top + 0.37, 0, 0.034, 0.034, 0.02, iron, 0, 0, Math.PI / 4)
  }
  // Gilt lilies over the inner standards
  for (const x of [-1.72, 1.72]) {
    k.box(x, top + 0.35, 0, 0.035, 0.28, 0.03, gilt)
    k.box(x, top + 0.51, 0, 0.075, 0.075, 0.03, gilt, 0, 0, Math.PI / 4)
    for (const s of [-1, 1]) {
      k.rod(x, top + 0.3, 0, x + s * 0.1, top + 0.42, 0, 0.018, gilt, 5)
      k.rod(x + s * 0.1, top + 0.42, 0, x + s * 0.13, top + 0.34, 0, 0.014, gilt, 5)
    }
  }
  // Oval arms of Lady Margaret Beaufort between scrolls, under a gilt eagle
  const y = top + 0.52
  for (const s of [-1, 1]) {
    k.rod(s * 0.52, top + 0.23, 0, s * 0.36, top + 0.42, 0, 0.018, iron, 5)
    k.rod(s * 0.36, top + 0.42, 0, s * 0.46, top + 0.52, 0, 0.018, iron, 5)
    k.at(0, y, 0, s > 0 ? 0 : Math.PI, () => {
      k.at(0, 0, 0.022, 0, () => {
        const oval = (r: number, h: number, z: number, tint: string) => {
          const ring = Array.from({ length: 16 }, (_, i): [number, number, number] => {
            const t = (i * Math.PI) / 8
            return [r * Math.cos(t), h * Math.sin(t), z]
          })
          for (let i = 1; i < 15; i++) k.tri(ring[0], ring[i], ring[i + 1], tint)
        }
        oval(0.25, 0.32, 0, gilt)
        oval(0.225, 0.295, 0.006, '#f0ede2')
        // Quarters of France and England
        for (const [u, v, tint] of [
          [-1, 1, '#27519b'],
          [1, 1, '#b32c2c'],
          [-1, -1, '#b32c2c'],
          [1, -1, '#27519b'],
        ] as const) {
          k.box(u * 0.085, v * 0.105, 0.012, 0.145, 0.185, 0.008, tint)
          for (const [p, q] of [
            [-0.035, 0.045],
            [0.035, 0.045],
            [0, -0.035],
          ])
            k.box(u * 0.085 + p, v * 0.105 + q, 0.018, 0.034, 0.036, 0.005, '#e3b545')
        }
      })
    })
  }
  k.ball(0, y + 0.42, 0, 0.055, 0.1, 0.06, gilt)
  k.ball(0.03, y + 0.54, 0, 0.035, 0.035, 0.04, gilt)
  k.rod(0.05, y + 0.54, 0, 0.1, y + 0.52, 0, 0.012, gilt, 5)
  for (const s of [-1, 1]) {
    k.rod(s * 0.04, y + 0.45, 0, s * 0.2, y + 0.55, 0, 0.034, gilt, 5)
    k.rod(s * 0.2, y + 0.55, 0, s * 0.23, y + 0.37, 0, 0.03, gilt, 5)
  }
  // Red notices of the college on the leaves
  for (const [x, at, wide, high, lines] of [
    [-0.75, 1.72, 0.5, 0.56, []],
    [0.62, 1.42, 0.52, 0.28, ['NO PARKING', 'EMERGENCY', 'VEHICLE ACCESS']],
  ] as const) {
    k.box(x, at, 0.045, wide, high, 0.012, '#b3252b')
    lines.forEach((text, i) =>
      k.sign(x, at + 0.085 - i * 0.08, 0.053, wide - 0.04, i ? 0.06 : 0.085, text, '#b3252b', '#f3efe6', 0, {
        border: false,
        height: 0.86,
        pixelsPerMetre: 420,
      })
    )
    if (!lines.length)
      for (let i = 0; i < 9; i++)
        k.box(x, at + 0.21 - i * 0.052, 0.053, 0.4 - (i % 3) * 0.05, i ? 0.014 : 0.03, 0.004, '#f3efe6')
  }
}

// The low stone wall is w158932507 on the street, 9 m in front of the
// screen. Keep its uninterrupted collision line. Both the wall and cap
// follow the same terrain chord, with enough foot for the shallow dip.
export function johnsBoundary(k: Kit, a: Vec2, b: Vec2, width: number, yaw: number) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
    k.box(0, 0.236, 0, width, 0.806, 0.285, 'stone:#8e8373')
    const { top, height } = johnsCoping
    k.box(0, top - height / 2, 0, width, height, 0.32, 'portland:#b1a793')
  })
  for (const {
    id,
    centre: [x, z],
    width: w,
    yaw,
    part,
    height,
  } of johnsRails)
    rigid(k, walkHeight(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        if (part === 'screen') return firstCourt(k, w)
        if (part === 'pier') return pier(k, w, id.endsWith('p0') ? 1 : -1)
        if (part === 'gate') return gate(k, w)
        k.box(0, 0.028, 0, w + 0.053, 0.319, 0.18, base)
        k.box(-w / 2, 1.095, 0, 0.077, 1.859, 0.085, iron)
        bars(k, w, 0.155, height, 0.198)
      })
    )
}
