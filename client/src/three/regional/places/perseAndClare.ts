import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { deck, opening, windowBay, frame, sliders } from '../accordiaParts'
import { archLine, plate, ribbon } from '../bodleyMasonry'
import { door, pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { gardenWall, lampColumn, pave, sheet, shrub, threshold, walls, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { hip, mix } from '../shaftesburyVillas'
import { borders, brickwork, front, gates, lamp, shrubs } from './plans/perseAndClare'

// Perse Almshouses, 1–6 Newnham Road. Historic England's 1972 entry records
// the three-light windows, drip moulds, triangular vents and turned stacks.
// https://historicengland.org.uk/listing/the-list/list-entry/1346204
// N Chadwick, 27 Oct 2013, https://www.geograph.org.uk/photo/3888575
// Six stacks mark five equal bays before the projecting gable. A seventh
// stands behind its right slope. OSM sets the plan. No height sample here.
const stone = 'stone:#e0d5bc',
  red = 'brick:#af9086:#876d60:0.92',
  darkRed = 'brick:#8b7167:#745b4c:0.93',
  slate = 'slate:#6b737c',
  lead = 'metal:#706d69',
  iron = 'metal:#474948'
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

const h = 3.32,
  ridge = 5.99

function perseRoof(k: Kit, p: Vec2[]) {
  deck(k, p, h - 0.015, slate)
  const eave = (i: number): P3 => [p[i][0], h, p[i][1]]
  const top = ([x, z]: Vec2): P3 => [x, ridge, z]
  const south = top(mix(p[15], p[0], 0.5)),
    north = top(mix(p[5], p[6], 0.26)),
    turn = top(p[5]),
    gable = top(mix(p[2], p[3], 0.5))
  // The two pitches share a valley from the inside corner to the
  // main ridge. Follow the short step at the back of the cross wing.
  sheet(k, [eave(0), eave(1), north, south], slate)
  sheet(k, [eave(6), eave(15), south, north], slate)
  sheet(k, [eave(15), eave(0), south], red)
  sheet(k, [eave(1), eave(2), gable, turn, north], slate)
  sheet(k, [eave(3), eave(4), turn, gable], slate)
  sheet(k, [eave(2), eave(3), gable], red)
  sheet(k, [eave(4), eave(5), turn], red)
  sheet(k, [eave(5), eave(6), north, turn], red)
  k.rod(...south, ...north, 0.088, slate, 6)
  k.rod(...north, ...gable, 0.088, slate, 6)
  for (const i of [8, 12]) hip(k, [p[i], p[i + 1], p[i + 2], p[i - 1]], h, 5.03, slate, 0, 0, red)
}

function flashing(k: Kit, x: number, run: number, width: number) {
  const pitch = (ridge - h) / 2.53
  k.box(x, h + run * pitch + 0.052, -run, width, 0.027, 0.18, lead, Math.atan(pitch))
}

function chimney(k: Kit, x: number, z: number, kind: 'pair' | 'end' | 'wing') {
  // The paired diamond shafts stand one behind the other from the road.
  // The singles at the two ends of the main ridge have slimmer pale caps.
  const slim = kind === 'end',
    paired = kind === 'pair',
    base = kind === 'wing' ? 3.78 : 4.9,
    depth = paired ? 1.48 : 0.84,
    width = slim ? 0.65 : 0.87,
    shaft = slim ? 0.34 : 0.46
  k.box(x, (base + 6.44) / 2, z, width, 6.44 - base, depth, darkRed)
  k.box(x, 6.4, z, width + 0.15, 0.16, depth + 0.14, red)
  k.box(x, 6.51, z, width + 0.21, 0.078, depth + 0.21, darkRed)
  if (paired) flashing(k, x, -z - depth / 2 - 0.04, width + 0.16)
  for (const dz of paired ? [-0.4, 0.4] : [0]) {
    k.at(x, 6.55, z + dz, Math.PI / 4, () => {
      k.box(0, 0.8, 0, shaft, 1.61, shaft, red)
      k.box(0, 1.59, 0, shaft + 0.07, 0.14, shaft + 0.07, slim ? stone : darkRed)
      k.box(0, 1.7, 0, shaft + 0.09, 0.09, shaft + 0.09, stone)
      k.box(0, 1.75, 0, shaft - 0.13, 0.015, shaft - 0.13, 'matte:#292322')
    })
  }
}

function vent(k: Kit, x: number) {
  // Small louvres high up the slate pitch, with a lead apron.
  const apex: P3 = [x, 5.86, -1.68],
    back: P3 = [x, 5.86, -2.5]
  k.tri([x - 0.41, 5.03, -1.68], [x + 0.41, 5.03, -1.68], apex, 'matte:#383632')
  for (const s of [-1, 1]) {
    const foot: P3 = [x + s * 0.41, 5.03, -1.68]
    sheet(k, s === 1 ? [foot, back, apex] : [foot, apex, back], slate)
    k.rod(...foot, ...apex, 0.044, lead, 5)
  }
  for (let v = 0; v < 4; v++) panel(k, x, 5.17 + v * 0.14, -1.664, 0.64 - v * 0.14, 0.05, oak)
  flashing(k, x, 1.64, 0.94)
}

// Narrow pointed hoods are visible over the openings below the first
// and fourth vents. The moulding profile and stops are approximate.
function doorway(k: Kit, x: number, foot: number) {
  const shape = { x, w: 1.035, sill: foot, spring: 2.12, apex: 2.82 },
    cap = 2.94,
    half = shape.w / 2
  plate(k, [...archLine(shape, 0, 5), [x - half, cap], [x + half, cap]], [], 0, red)
  ribbon(k, archLine(shape, 0.063, 5), 0.153, -0.213, 0.066, stone)
  ribbon(k, archLine(shape, 0.166, 5), 0.067, 0, 0.132, 'stone:#c4b59e')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.59, (foot + shape.spring) / 2, 0.013, 0.145, shape.spring - foot, 0.105, stone)
    k.box(x + s * 0.69, shape.spring, 0.067, 0.165, 0.2, 0.18, stone)
  }
  return opening(
    x,
    foot,
    shape.w,
    cap - foot,
    (k, w, h, d) => {
      const panelHeight = shape.spring - foot
      panel(k, 0, h / 2, 0.015, w, h, leaf)
      for (const s of [-1, 1])
        for (const r of [0.25, 0.74]) {
          k.box(s * 0.206, panelHeight * r, 0.032, 0.34, panelHeight * 0.39, 0.03, oak)
          panel(k, s * 0.206, panelHeight * r, 0.051, 0.29, panelHeight * 0.36, leaf)
        }
      k.box(0.34, 1, 0.09, 0.072, 0.072, 0.075, 'metal:#a88450')
      k.box(0, -0.044, d / 2 + 0.06, w + 0.1, 0.09, d + 0.16, stone)
    },
    0.22,
    stone
  )
}

function verge(k: Kit, width: number) {
  const pitch = Math.atan2(ridge - h, width / 2),
    run = Math.hypot(ridge - h, width / 2)
  for (const s of [-1, 1]) {
    const x = (s * width) / 4
    k.box(x, (h + ridge) / 2, 0, run + 0.14, 0.25, 0.3, darkRed, 0, 0, -s * pitch)
    k.box(x, (h + ridge) / 2 + 0.18, 0, run + 0.11, 0.087, 0.37, red, 0, 0, -s * pitch)
    k.box(2 * x - s * 0.08, h, 0.02, 0.27, 0.29, 0.34, stone)
  }
}

function perse(k: Kit, site: Feature) {
  perseRoof(k, site.points)
  walls(k, site, h, (face, base, i) => {
    const { w } = face,
      cuts: Opening[] = []
    if (i === 0 || i === 1) {
      const homes = i === 0 ? 5 : 1,
        bay = w / homes
      for (let j = 0; j < homes; j++) {
        const middle = (j + 0.5 - homes / 2) * bay,
          side = j % 2 ? -1 : 1,
          x = middle + side * 1.58
        cuts.push(lancets(k, middle - side * 0.85, 3))
        cuts.push(doorway(k, x, threshold(k, site, face, x) + 0.065))
        if (i === 0) vent(k, middle)
      }
      if (i === 0) {
        for (let j = 0; j <= homes; j++) {
          const inset = j === 0 ? 0.32 : j === homes ? -0.32 : 0
          const x = (j - homes / 2) * bay + inset
          chimney(k, x, -2.53, j > 0 && j < homes ? 'pair' : 'end')
          if (j === 2 || j === 4) {
            k.box(x, h - 0.18, 0.109, 0.31, 0.19, 0.22, iron)
            k.box(x, h - 0.12, 0.124, 0.354, 0.04, 0.25, iron)
            k.rod(x, h - 0.26, 0.09, x, base, 0.09, 0.054, iron, 6)
          }
        }
      }
    } else if (i === 2 || i === 15) {
      cuts.push(lancets(k, 0, i === 2 ? 3 : 2))
      verge(k, w)
      if (i === 2) {
        chimney(k, 1.46, -1.75, 'wing')
        // The pale inset under the peak is visible across the roundabout.
        k.box(0, 4.02, 0.027, 0.81, 0.78, 0.16, stone)
        k.box(0, 4.45, 0.068, 1.05, 0.12, 0.27, darkRed)
        k.box(0, 3.61, 0.078, 0.93, 0.091, 0.26, darkRed)
      }
    } else if (w > 4.4) for (const s of [-1, 1]) cuts.push(lancets(k, (s * w) / 4, 1))
    else if (w > 2.7) cuts.push(lancets(k, 0, 1))
    pierced(k, [-w / 2, w / 2], [base, h], red, cuts)
    if (i !== 2 && i !== 15 && i !== 4 && i !== 5) k.box(0, h - 0.06, 0.058, w, 0.108, 0.159, iron)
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

function* perseGarden(k: Kit) {
  for (const [, line, depth, height] of brickwork) {
    gardenWall(k, line, height - 0.06, darkRed, 'brick:#795f54', depth)
    yield
  }
  for (const [, line, depth, height] of borders) {
    thicket(k, line, depth, height, {
      rough: 0.21,
      size: 0.53,
      sprays: 16,
      core: ['#4c692f', '#567338', '#536834'],
      tints: ['#a3b67a', '#afbb79', '#9eb084', '#8da467'],
    })
    yield
  }
  for (const plant of shrubs) {
    shrub(k, ...plant)
    yield
  }
  lampColumn(k, ...lamp, 0.95, 9.9, 'metal:#797d79')
  // The narrow yellow notice is visible, but its text is illegible.
  terrain(k, () =>
    k.at(lamp[0], 0, lamp[1], 0.95, () => {
      k.box(0, 3.16, 0.083, 0.43, 0.3, 0.04, 'enamel:#bba038')
    })
  )
  // The path through the last gate forks towards the door on the return.
  for (const x of gates) {
    const l = x - 0.57,
      r = x + 0.57,
      path = [front(l, 0), front(r, 0)]
    if (x === gates.at(-1)) path.push(front(r, 3.87), front(35.1, 3.87), front(35.1, 5.01), front(r, 5.01))
    path.push(front(r, 8.22), front(l, 8.22))
    pave(k, path, 0.012, 'flags:#b9afa1')
    yield
  }
}

export default { paint: perseGarden, homes: { w192651927: perse, r13710410: clareCourt } } satisfies Place
