import type { Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { lampColumn, type P3 } from '../placeParts'
import { furniture } from './plans/peasHillFurniture'

// Looking south on Peas Hill. Mr Ignavy, 30 November 2024.
// https://www.geograph.org.uk/photo/7939435
const dark = 'enamel:#282c30'
const silver = 'metal:#c0c2be'

// Two courses of five silvered timber beams on recessed black feet. The little
// steel trays are attached to the beams and leave space for knees beneath.
function bench(k: Kit, w: number) {
  const wood = ['#958574', '#ae9a85', '#847363', '#a79482', '#9b8878']
  for (const u of [-1, 0, 1]) k.box(u * (w / 2 - 0.25), 0.03, 0, 0.16, 0.15, 0.35, dark)
  for (let i = 0; i < 5; i++) {
    const v = (i - 2) * 0.096
    k.box(0, 0.175, v, w, 0.172, 0.087, wood[(i + 2) % 5])
    k.box(0, 0.365, v, w, 0.19, 0.087, wood[i])
  }
  for (const s of [-1, 1]) {
    const u = s * (w / 2 - 0.79)
    k.cyl(u, 0.543, -s * 0.144, 0.012, 0.012, 0.18, dark, 8)
    k.cyl(u, 0.63, -s * 0.144, 0.166, 0.166, 0.019, silver, 16)
  }
}

// A moulded, round-shouldered shell. In the photograph two white labels face
// the walk alongside a green recycling aperture. The dark cabinet is separate.
function bin(k: Kit, green: boolean) {
  const black = '#343535'
  const accent = green ? '#88c52c' : '#f1ede2'
  k.box(0, 0.04, 0, 0.68, 0.11, 0.53, '#131416')
  k.box(0, 0.645, 0, 0.728, 1.18, 0.55, black)
  k.box(0, 1.313, 0, 0.38, 0.19, 0.55, black)
  for (const s of [-1, 1]) {
    k.cyl(0.187 * s, 1.232, 0, 0.178, 0.178, 0.548, black, 16, Math.PI / 2)
    k.box(0.323 * s, 0.58, 0.277, 0.046, 1.024, 0.018, '#414241')
    k.box(0.347 * s, 0.628, 0.258, 0.043, 1.114, 0.039, '#494946', 0, -s * 0.61)
  }
  // Extrude the chamfered rim around a recessed opening. Its broader top
  // curves up under the lid and carries the narrow white or lime label.
  const side = [
    [0, 0.074],
    [0.18, 0.074],
    [0.228, 0.062],
    [0.213, -0.01],
    [0.17, -0.051],
    [0.11, -0.064],
  ]
  const edge = [
    ...side,
    [0, -0.065],
    ...side
      .slice(1)
      .reverse()
      .map(([u, v]) => [-u, v]),
  ]
  const profile = (w: number, h: number, z: number) => edge.map(([x, y]): P3 => [w * x, 1.145 + h * y, z])
  const lip = profile(1, 1, 0.332)
  const rim = profile(1.2, 1.55, 0.332)
  const shell = profile(1.31, 1.76, 0.274)
  const inside = profile(0.95, 0.93, 0.281)
  const join = (a: P3[], b: P3[], tint: string) => {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length
      k.tri(a[i], b[j], a[j], tint)
      k.tri(a[i], b[i], b[j], tint)
    }
  }
  join(shell, rim, '#545450')
  join(rim, lip, green ? accent : '#484844')
  join(lip, inside, '#1b1a19')
  for (let i = 0; i < inside.length; i++)
    k.tri(inside[i], [0, 1.145, 0.278], inside[(i + 1) % inside.length], '#101111')
  k.box(0, 1.244, 0.334, 0.444, 0.052, 0.019, accent)
  k.sign(
    0,
    1.244,
    0.345,
    0.38,
    0.049,
    green ? 'recycling' : 'general waste',
    'transparent',
    green ? '#fcfcf3' : '#1c1d1d',
    0,
    { border: false, pixelsPerMetre: 640 }
  )
  // Nested pressed arches on the front panel.
  for (const r of [0.166, 0.218, 0.27]) {
    for (const s of [-1, 1]) k.box(s * r, 0.41, 0.278, 0.017, 0.64, 0.019, '#51514e')
    const arc = (i: number, d: number): P3 => [
      (r + d) * Math.cos((i * Math.PI) / 12),
      0.73 + (r + d) * Math.sin((i * Math.PI) / 12),
      0.287,
    ]
    for (let i = 0; i < 12; i++) {
      k.tri(arc(i, -0.009), arc(i, 0.009), arc(i + 1, 0.009), '#51514e')
      k.tri(arc(i, -0.009), arc(i + 1, 0.009), arc(i + 1, -0.009), '#51514e')
    }
  }
  k.box(0, 0.405, 0.279, 0.222, 0.35, 0.013, accent)
  const ink = green ? '#ebece3' : black
  k.box(0, 0.504, 0.29, 0.128, 0.016, 0.008, ink)
  for (const x of [-0.044, 0, 0.044]) k.box(x, 0.426, 0.29, 0.009, 0.136, 0.008, ink)
  k.box(0, 0.357, 0.29, 0.096, 0.012, 0.008, ink)
  k.box(0, 0.524, 0.29, 0.048, 0.014, 0.008, ink)
}

function cabinet(k: Kit, w: number, d: number, h: number) {
  const x = w / 2,
    z = d / 2,
    y = h - 0.078
  k.box(0, y / 2 - 0.02, 0, w - 0.035, y + 0.032, d - 0.035, '#2b2c2b')
  k.box(0, y - 0.012, 0, w, 0.024, d, dark)
  for (const s of [-1, 1]) {
    k.tri([-s * x, y, s * z], [s * x, y, s * z], [0, h, 0], '#424342')
    k.tri([-s * x, y, -s * z], [-s * x, y, s * z], [0, h, 0], '#424342')
    k.box(s * w * 0.236, y * 0.5, z - 0.013, w * 0.455, y - 0.105, 0.023, '#3e403d')
    k.box(s * 0.031, 0.675, z + 0.004, 0.013, 0.12, 0.013, silver)
  }
  k.box(0.19, 0.75, z + 0.003, 0.172, 0.33, 0.009, '#488d51')
  for (const v of [0.68, 0.72, 0.86]) k.box(0.19, v, z + 0.01, 0.118, 0.018, 0.006, '#d8d29a')
}

// Multi-stem silver birches in raised planters, identified in section 5.4 of
// https://www.cambridge.gov.uk/media/v53dpg2b/appendix-2-stage-2-report_minus-appendices-copypart-7.pdf#page=33
// A lighter, more open crown than the mature verge trees, in summer leaf.
function birch(k: Kit, h: number, seed: number) {
  for (let i = 0; i < 3; i++) {
    const a = 2.09 * i + seed,
      c = Math.cos(a),
      s = Math.sin(a)
    const top = h * (1 - 0.11 * i)
    const stem = (t: number): P3 => [c * (0.08 + t * 0.55), t * top, s * (0.08 + t * 0.55)]
    k.rod(...stem(0), ...stem(0.57), 0.035, '#c1b7a2', 6)
    k.rod(...stem(0.57), ...stem(1), 0.016, '#9e907c', 6)
    for (let j = 0; j < 8; j++) {
      const t = 0.34 + j * 0.088,
        b = a + j * 2.4,
        r = 0.63 - 0.064 * j
      const [x, y, z] = stem(t)
      const end: P3 = [x + r * Math.cos(b), y + 0.43, z + r * Math.sin(b)]
      k.rod(x, y, z, ...end, 0.012, '#7d6c53', 6)
      for (let m = 0; m < 15; m++) {
        const phi = b + m * 2.4,
          u = Math.cos(phi),
          v = Math.sin(phi)
        const fall = 0.2 - (m % 5) * 0.148
        const reach = 0.27 + Math.cos(phi * 3.2) * 0.087
        leafCard(
          k,
          (across, up) => [
            end[0] + reach * up * u - 0.124 * across * v,
            end[1] + fall * up + 0.081 * across * u,
            end[2] + reach * up * v + 0.124 * across * u,
          ],
          m % 3 ? '#cdd790' : '#e7e396',
          [0.75, 1.15]
        )
      }
    }
  }
}

function bed(k: Kit, w: number, d: number) {
  k.box(0, 0.05, 0, w - 0.17, 0.2, d - 0.17, '#282927')
  k.box(0, 0.445, 0, w - 0.04, 0.69, d - 0.04, '#3e4345')
  k.box(0, 0.795, 0, w, 0.03, d, dark)
  k.box(0, 0.802, 0, w - 0.074, 0.026, d - 0.074, '#443a2f')
  for (let j = 0; j < 17; j++) {
    const x = j < 12 ? (((j % 6) - 2.5) * (w - 0.55)) / 5 : ((j - 14) * (w - 0.47)) / 4
    const z = (j < 6 ? -1 : j < 12 ? 1 : 0) * (d / 2 - 0.23) + 0.11 * Math.sin(x * 2.95)
    leafyShrub(k, [x, 0.78, z], 0.92, 0.28 + 0.131 * (j % 3), foliage(j % 2 ? '#54803f' : '#718b47'), {
      seed: x + z,
      cards: 24,
    })
  }
  k.at(0, 0.79, 0, 0, () => birch(k, d > 2 ? 3.6 : 3.23, w * 2))
}

export default {
  *paint(k) {
    for (const { kind, at, yaw, w, d, h } of furniture) {
      if (kind === 'lamp') lampColumn(k, ...at, yaw, h, dark)
      else
        stand(k, at, yaw, () => {
          if (kind === 'seat') bench(k, w)
          else if (kind === 'bed') bed(k, w, d)
          else if (kind === 'cabinet') cabinet(k, w, d, h)
          else bin(k, kind === 'recycling')
        })
      yield
    }
  },
} satisfies Place
