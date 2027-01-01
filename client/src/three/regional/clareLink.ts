import type { Feature, Vec2 } from '../../geo'
import { at, mix, opening as hole } from '../blocks/botolphMasonry'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { deck, opening } from './accordiaParts'
import { door, downpipe, pierced, type Opening } from './ironworksParts'
import { flat } from './maltingHouse'
import { curtained, iron, white } from './newnhamHouseParts'
import { pave, sheet, stack, threshold, walls } from './placeParts'
import { apron } from './romseyShopParts'

// Clare Court on Newnham Road. The 2014 link replaces Nos. 42–44.
// Cottrell & Vermeulen, with Tom Cronin's photographs from both sides.
// https://cv-arch.co.uk/clare-college-cambridge/
// https://www.geograph.org.uk/photo/5396670 (2017)
// https://democracy.cambridge.gov.uk/documents/s3497/Item%204a%2010-0908-FUL%20report.pdf
const porcelain = 'paintedStock:#e8e6df',
  lead = 'metal:#515461',
  oak = 'matte:#916f4f'
const high = 6.037,
  ridge = 7.954,
  lintel = 2.973
const left = 3.173,
  right = 8.101

function linkWindow(k: Kit, x: number, sill: number) {
  const w = 1.043,
    h = 1.792
  k.box(x, sill - 0.068, 0.021, w + 0.207, 0.125, 0.213, iron)
  return opening(
    x,
    sill,
    w,
    h,
    (k, w, h) => {
      panel(k, 0, h / 2, 0.004, w, h, 'glass:#777d7e')
      panel(k, -0.219, h / 2, 0.013, 0.453, h - 0.146, 'glass:#878b87')
      for (const t of [-1, 1]) {
        k.box(t * (w / 2 - 0.033), h / 2, 0.025, 0.066, h, 0.046, '#54524d')
        k.box(0, h / 2 + t * (h / 2 - 0.035), 0.025, w - 0.126, 0.069, 0.047, '#54524d')
      }
      k.box(0, h / 2, 0.05, 0.041, h - 0.128, 0.046, '#aeb2b2')
    },
    0.167,
    '#c0bdb4'
  )
}

// The real gate closes the private courtyard well inside the passage.
// The earlier site boundary continues to keep this off the public route.
function gate(k: Kit, base: number) {
  const floor: Vec2[] = [
    [left, 0],
    [right, 0],
    [right, -6.991],
    [left, -6.991],
  ]
  if (k.scope !== 'building') pave(k, floor, -0.008, 'setts:#94918a')
  deck(k, floor, lintel, 'matte:#b7b1a9', true)
  for (const u of [left, right]) {
    k.box(u, lintel / 2 - 0.177, -3.488, 0.072, lintel + 0.354, 6.946, porcelain)
    k.box(u, 1.345, -3.177, 0.142, 2.811, 0.146, iron)
  }
  k.box((left + right) / 2, lintel + 0.043, 0.014, right - left + 0.211, 0.108, 0.187, lead)
  for (const u of [left + 1.112, right - 1.112])
    k.cyl(u, lintel - 0.024, -1.132, 0.091, 0.091, 0.023, 'light:#e7e1d1', 9)
  for (const y of [0.075, 2.266]) k.box((left + right) / 2, y, -3.177, right - left, 0.081, 0.089, iron)
  for (let i = 1; i <= 32; i++)
    k.box(left + ((right - left) * i) / 33, 1.161, -3.174, 0.039, 2.169, 0.039, iron)
  k.box(4.018, 1.171, -3.761, 1.479, 2.403, 0.151, oak)
  for (let i = 0; i < 8; i++) k.box(3.373 + i * 0.181, 1.178, -3.681, 0.016, 2.307, 0.023, '#725940')
  return opening((left + right) / 2, base, right - left, lintel - base, undefined, 0.042, porcelain)
}

function frontage(k: Kit, site: Feature, face: Elevation, base: number, link: boolean) {
  const { w } = face,
    cuts: Opening[] = []
  const foot = (x: number) => threshold(k, site, face, x - w / 2)
  apron(k, [0, w], link ? 1.114 : 0.74)
  if (link) {
    // Meet the paving along the set-back gable of the last shop.
    if (k.scope !== 'building')
      pave(
        k,
        [
          [w, -0.3],
          [w, 1.114],
          [w + 0.406, 1.114],
          [w + 0.8, 0.829],
          [w + 0.8, -0.3],
        ],
        -0.034,
        'flags:#c9c5bb'
      )
    cuts.push(gate(k, base))
    for (const x of [1.555, 5.181, 8.268]) cuts.push(linkWindow(k, x, 3.69))
    // The lower opening is inferred from 16/0317/FUL §2.4. The 2014
    // architect photograph predates the proposed change from retail.
    cuts.push(linkWindow(k, 1.555, 0.732))
  } else {
    for (let i = 0; i < 4; i++) {
      const x = ((i + 0.5) * w) / 4,
        s = i % 2 === 0 ? 1 : -1
      for (const u of [x - 1.041, x + 1.041]) {
        k.box(u, 3.574, 0.035, 1.29, 0.098, 0.189, '#87847c')
        cuts.push(
          opening(
            u,
            3.621,
            1.046,
            1.676,
            (k, w, h) => curtained(k, hole(0, w, 0, h, 0), 2, 2, 0.37),
            0.157,
            porcelain
          )
        )
      }
      const u = x - s * 1.042,
        entry = x + s * 1.086
      k.box(u, 0.753, 0.018, 1.707, 0.102, 0.202, '#827d78')
      cuts.push(
        opening(
          u,
          0.802,
          1.509,
          1.743,
          (k, w, h) => curtained(k, hole(0, w, 0, h, 0), 2, 2, 0.89),
          0.198,
          porcelain
        )
      )
      cuts.push(
        opening(
          entry,
          foot(entry) + 0.033,
          0.961,
          2.323 - foot(entry),
          door(i === 1 ? '#696f68' : '#eee9de', white),
          0.183,
          porcelain
        )
      )
      k.box(entry, 2.451, 0.052, 1.187, 0.127, 0.187, 'stone:#e1dfdb')
    }
    for (const x of [0.117, w / 2, w - 0.159]) downpipe(k, x, foot(x), 5.87, iron)
  }
  pierced(k, [0, w], [base, high], porcelain, cuts, [[base, 0.223, '#464449']])
  k.box(w / 2, high - 0.017, 0.071, w, 0.129, 0.207, iron)
}

// The rear path is covered by a timber and steel gallery. The flat
// lead extension rises just above the ridge of the retained terrace.
function gallery(k: Kit, a: Vec2, b: Vec2, n: number) {
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    const cuts: Opening[] = []
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n
      // The rear wall opens between the same two piers. Retain a
      // sightline past the grilles to the daylight of the courtyard.
      if (n === 2 && i === 0)
        cuts.push(opening(3.043, -0.21, 4.892, lintel + 0.21, undefined, 0.041, porcelain))
      else
        cuts.push(
          opening(
            x,
            0.118,
            1.935,
            2.388,
            (k, w, h) => curtained(k, hole(0, w, 0, h, 0), 3, 1, 0.521),
            0.122,
            porcelain
          )
        )
      cuts.push(
        opening(
          x,
          3.148,
          1.895,
          2.46,
          (k, w, h) => curtained(k, hole(0, w, 0, h, 0), 3, 1, 0.663),
          0.122,
          porcelain
        )
      )
      cuts.push(linkWindow(k, x, 6.097))
    }
    pierced(
      k,
      [0, w],
      [-0.21, high],
      porcelain,
      cuts.filter((o) => o.y < high - 0.5)
    )
    pierced(
      k,
      [0, w],
      [high, ridge],
      lead,
      cuts.filter((o) => o.y >= high - 0.5)
    )
    k.box(w / 2, 3.014, 1.014, w, 0.179, 2.131, lead)
    k.box(w / 2, 4.137, 2.043, w, 0.067, 0.065, iron)
    for (let i = 0; i <= n; i++) k.box(0.091 + (i * (w - 0.182)) / n, 2.868, 1.996, 0.106, 5.704, 0.159, oak)
    k.box(w / 2, 5.736, 1.996, w, 0.176, 0.159, oak)
    const count = Math.ceil(w / 0.173)
    for (let i = 0; i < count; i++) k.box(((i + 0.5) * w) / count, 3.594, 2.041, 0.036, 1.076, 0.032, iron)
  })
}

export function clareTerrace(k: Kit, b: Feature, link: boolean) {
  const p = b.points,
    [l, r] = p,
    a = mix(l, p[p.length - 1], 0.648)
  const rightBack = link ? mix(p[3], p[4], 0.45) : mix(p[2], p[3], 0.696)
  const c = link ? mix(a, rightBack, 0.792) : rightBack
  const ring = [l, r, p[2], c, a]
  const m = mix(l, a, 0.489),
    n = mix(r, c, 0.489)
  walls(
    k,
    b,
    high,
    (face, base, i) => {
      const w = face.w
      if (i === 0) k.at(-w / 2, 0, 0, 0, () => frontage(k, b, face, base, link))
      else if (i !== ring.length - 2) {
        panel(k, 0, (base + high) / 2, 0, w, high - base, porcelain)
        k.box(0, (base + 0.226) / 2, 0.013, w, 0.226 - base, 0.033, '#676766')
      }
    },
    ring
  )
  deck(k, ring, high, porcelain, true)
  sheet(k, [at(l, high), at(r, high), at(n, ridge), at(m, ridge)], 'slate:#474e56')
  sheet(k, [at(m, ridge), at(n, ridge), at(c, ridge), at(a, ridge)], lead)
  for (const [start, peak, end, sign] of [
    [l, m, a, -1],
    [r, n, c, 1],
  ] as const) {
    flat(k, [at(start, high), at(end, high), at(end, ridge), at(peak, ridge)], porcelain, [
      sign * (r[0] - l[0]),
      0,
      sign * (r[1] - l[1]),
    ])
  }
  k.rod(...at(m, ridge), ...at(n, ridge), 0.081, lead, 6)
  gallery(k, c, a, link ? 2 : 5)
  if (!link) {
    const [x, z] = mix(m, n, 0.047)
    k.at(x, 0, z, yawOf(l, r), () => stack(k, 0, 0, 7.46, 8.781, 'paintedStock:#cdcabf', 2))
  }
}
