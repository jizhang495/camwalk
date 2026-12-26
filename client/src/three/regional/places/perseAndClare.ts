import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { deck, opening, windowBay, frame, sliders } from '../accordiaParts'
import { door, pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { sheet, threshold, walls, type P3 } from '../placeParts'
import { hip, mix } from '../shaftesburyVillas'

// Perse Almshouses, 1–6 Newnham Road. Historic England's 1972 entry records
// the three-light windows, drip moulds, triangular vents and turned stacks.
// https://historicengland.org.uk/listing/the-list/list-entry/1346204
// OSM sets the plan including the north return. No height sample here. The
// pitch, relative widths, stack positions and rear openings are estimates.
const stone = 'stone:#e0d5bc',
  red = 'brick:#d99179',
  slate = 'slate:#6b737c'
const oak = 'matte:#514538',
  leaf = 'matte:#635548'

function lancets(k: Kit, x: number, count: number): Opening {
  const span = 0.55,
    wide = span * count,
    sill = 0.72,
    high = 1.42
  k.box(x, sill - 0.08, 0.04, wide + 0.46, 0.16, 0.32, stone)
  // Three pointed lights sit behind a continuous stone surround.
  for (let j = 0; j < count; j++) {
    const u = x + (j - (count - 1) / 2) * span,
      y = sill + high
    for (const side of [-1, 1]) {
      const at = (s: number, h: number, z: number): P3 => [u + side * s, y + h, z]
      sheet(
        k,
        [at(0, 0, 0.012), at(0.245, 0, 0.012), at(0.18, 0.22, 0.012), at(0, 0.44, 0.012)],
        'glass:#46545b'
      )
      sheet(k, [at(0.245, 0, 0.049), at(0.32, 0, 0.049), at(0.26, 0.25, 0.049), at(0.18, 0.22, 0.049)], stone)
      sheet(k, [at(0.18, 0.22, 0.049), at(0.26, 0.25, 0.049), at(0, 0.58, 0.049), at(0, 0.44, 0.049)], stone)
    }
  }
  for (let j = 0; j <= count; j++) {
    const end = !j || j === count
    k.box(x + (j - count / 2) * span, sill + high / 2, -0.04, end ? 0.145 : 0.094, high + 0.02, 0.22, stone)
  }
  return opening(
    x,
    sill,
    wide,
    high,
    (k, w, h) => {
      panel(k, 0, h / 2, 0.011, w, h, 'glass:#4f5d60')
      for (const t of [0.25, 0.5, 0.75]) panel(k, 0, t * h, 0.017, w, 0.024, 'metal:#303636')
      for (let j = 0; j < count; j++)
        panel(k, (j - (count - 1) / 2) * span, h / 2, 0.02, 0.024, h, 'metal:#303636')
    },
    0.15,
    stone
  )
}

function perse(k: Kit, site: Feature) {
  const p = site.points,
    h = 3.32,
    ridge = 5.99
  deck(k, p, h - 0.015, slate)
  hip(k, [p[0], p[1], mix(p[6], p[7], 0.39), p[15]], h, ridge, slate, 0, 0, red)
  hip(k, [p[2], p[3], p[4], mix(p[6], p[7], 0.39)], h, 5.67, slate, 0, 0, red)
  for (const i of [8, 12]) hip(k, [p[i], p[i + 1], p[i + 2], p[i - 1]], h, 5.03, slate, 0, 0, red)
  walls(k, site, h, (face, base, i) => {
    const { w } = face,
      cuts: Opening[] = []
    if (i === 0) {
      const bay = w / 6
      for (let j = 0; j < 6; j++) {
        const middle = (j - 2.5) * bay,
          side = j % 2 ? -1 : 1,
          x = middle + side * 1.58
        cuts.push(lancets(k, middle - side * 0.85, 3))
        const foot = threshold(k, site, face, x) + 0.065
        cuts.push(
          opening(
            x,
            foot,
            1.035,
            2.22 - foot,
            (k, w, h, d) => {
              panel(k, 0, h / 2, 0.015, w, h, leaf)
              for (const s of [-1, 1])
                for (const r of [0.25, 0.74]) {
                  k.box(s * 0.206, h * r, 0.032, 0.34, h * 0.39, 0.03, oak)
                  panel(k, s * 0.206, h * r, 0.051, 0.29, h * 0.36, leaf)
                }
              k.box(0.34, 1, 0.09, 0.072, 0.072, 0.075, 'metal:#a88450')
              k.box(0, -0.044, d / 2 + 0.06, w + 0.1, 0.09, d + 0.16, stone)
            },
            0.22,
            stone
          )
        )
        for (const s of [-1, 1]) {
          k.box(x + s * 0.59, (foot + 2.22) / 2, 0.013, 0.145, 2.22 - foot, 0.105, stone)
          k.box(x + s * 0.766, 2.22, 0.067, 0.165, 0.24, 0.18, stone)
        }
        k.box(x, 2.315, 0.04, 1.46, 0.19, 0.19, stone)
        k.box(x, 2.443, 0.082, 1.77, 0.075, 0.245, stone)
        // Small gabled ventilators rising out of the front slope.
        const u = middle - side * 0.85,
          top: P3 = [u, 4.98, -0.89]
        k.tri([u - 0.45, 4.19, -0.79], [u + 0.45, 4.19, -0.79], top, 'matte:#363835')
        for (const s of [-1, 1]) sheet(k, [[u + s * 0.47, 4.17, -0.76], top, [u, 4.98, -1.69]], slate)
        for (let v = 0; v < 4; v++)
          panel(k, u, 4.27 + v * 0.125, -0.78 - v * 0.015, 0.69 - v * 0.14, 0.045, oak)
      }
      for (const j of [0, 2, 4, 6]) {
        const x = (j - 3) * bay + (j === 0 ? 0.56 : j === 6 ? -0.56 : 0),
          pair = j !== 0 && j !== 6
        k.box(x, 5.65, -2.5, pair ? 1.38 : 0.8, 1.26, 0.81, red)
        for (const dx of pair ? [-0.32, 0.32] : [0]) {
          k.at(x + dx, 6.23, -2.5, Math.PI / 4, () => {
            k.box(0, 0.61, 0, 0.404, 1.32, 0.404, red)
            k.box(0, 1.24, 0, 0.49, 0.14, 0.49, red)
            k.box(0, 1.317, 0, 0.32, 0.02, 0.32, oak)
          })
        }
      }
    } else if (i === 1 || i === 2 || i === 15) cuts.push(lancets(k, 0, i === 2 ? 3 : 2))
    else if (w > 4.4) for (const s of [-1, 1]) cuts.push(lancets(k, (s * w) / 4, 1))
    else if (w > 2.7) cuts.push(lancets(k, 0, 1))
    pierced(k, [-w / 2, w / 2], [base, h], red, cuts)
    k.box(0, h - 0.06, 0.058, w, 0.108, 0.159, 'metal:#474948')
  })
}

// The garden building behind 40–52 encloses a small open court. Barnes
// distinguishes the eighteen new rooms here from the converted street range.
// https://barnesconstruction.co.uk/portfolio/graduate-accommodation-newnham-road-cambridge/
// https://www.cambridge2000.com/cambridge2000/html/2014/P60619066.html
// EA 2022 spans 3.1–8.4 m across the stepped building. The division into
// lower links and a taller north range, screening, entrances and tints are estimates.
function clareCourt(k: Kit, site: Feature) {
  const holes = site.holes ?? [],
    rings = [site.points, ...holes],
    points = rings.flat()
  const vectors = (r: Vec2[]) => r.map(([x, z]) => new Vector2(x, z))
  const at = (i: number): P3 => [points[i][0], 3.1, points[i][1]]
  for (const [a, b, c] of ShapeUtils.triangulateShape(vectors(site.points), holes.map(vectors)))
    k.tri(at(a), at(c), at(b), 'matte:#868985')
  const buff = 'stock:#e3d6bd',
    cedar = 'matte:#ab8762'
  for (const ring of rings) {
    const inner = ring !== site.points
    walls(
      k,
      site,
      3.1,
      (face, base, i) => {
        const { w } = face,
          cuts: Opening[] = []
        const n = inner ? [1, 1, 3, 2, 2][i] : [4, 0, 3, 0, 3, 3, 3, 5, 3, 2, 2, 2, 4][i]
        for (let j = 0; j < n; j++) {
          const pos = (w / n) * (j + 0.5 - n / 2)
          const entry = inner
            ? (i === 2 && j === 1) || (i === 4 && j === 0)
            : (i === 0 && j === 1) || (i === 10 && j === 0)
          if (entry) {
            const foot = threshold(k, site, face, pos) + 0.024
            cuts.push(opening(pos, foot, 1.24, 2.42 - foot, door(cedar, frame), 0.37, frame))
            k.box(pos, 2.54, 0.38, 1.89, 0.105, 0.89, frame)
          } else {
            cuts.push(
              windowBay(
                pos,
                inner ? 0.22 : 0.58,
                Math.min(w / n - 0.62, inner ? 2.22 : 1.78),
                inner ? 2.18 : 1.82,
                2
              )
            )
            if (!inner && (i === 0 || i === 2 || i === 7))
              for (let s = 0; s < 5; s++) k.box(pos - 1.17 + s * 0.083, 1.5, 0.09, 0.053, 1.83, 0.145, cedar)
          }
        }
        pierced(k, [-w / 2, w / 2], [base, 3.1], buff, cuts)
        k.box(0, 3.1, 0, w + 0.015, 0.092, 0.34, frame)
      },
      ring
    )
  }
  const p = site.points
  const upper: Vec2[] = [
    [-321.1, 554.2],
    p[5],
    p[6],
    p[7],
    [-339.5, 553.1],
    [-334.4, 553.8],
    [-331, 553.8],
    [-326.6, 555.5],
  ]
  walls(
    k,
    site,
    6.22,
    ({ w }, _, i) => {
      const n = [1, 3, 3, 1, 2, 1, 1, 2][i],
        cuts: Opening[] = []
      for (let j = 0; j < n; j++)
        cuts.push(
          opening((w / n) * (j + 0.5 - n / 2), 3.51, Math.min(w / n - 0.57, 1.88), 2.15, sliders(2, 0, true))
        )
      pierced(k, [-w / 2, w / 2], [3.1, 6.22], i < 4 ? buff : cedar, cuts)
      k.box(0, 6.19, 0, w, 0.12, 0.22, frame)
    },
    upper
  )
  deck(k, upper, 6.2)
  hip(k, [p[5], p[7], upper[4], upper[0]], 6.22, 8.4, 'metal:#788180', 0.08, 0.08, buff)
}

export default { homes: { w192651927: perse, r13710410: clareCourt } } satisfies Place
