import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lights, opening, ridge, room, sash, slope, wall, type Bands, type Site } from './gwydirParts'
import { coat, dim, flat, sheet, type Point } from './homeFinish'
import { capOver, parapetOver } from './homeFronts'

export type BayStyle = {
  head: number
  rise: number
  stone: string
  windows: [low: number, top: number][]
  casement?: boolean
  /** Plain white parapet over two-over-two sashes on Grantchester Terrace. */
  parapet?: boolean
  brick?: string
  seed?: number
  /** Distance up the main slate pitch to the end of the short ridge. */
  run?: number
  crest?: string
}

// The same four points describe the street wall and its solid. The two
// splays have individual openings. A narrow moulding returns all the way
// around the stone panel between the storeys. Grantchester Street:
// https://www.geograph.org.uk/photo/5681762
export function cantedBay(k: Kit, s: Site, line: Vec2[], style: BayStyle) {
  const { head, rise, stone, windows, brick, casement, seed = 0 } = style
  const bands: Bands = []
  if (brick) bands.push([windows[0][0] - 0.096, coat(brick)])
  bands.push([head + 1, flat(stone)])
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ops = windows.map(([low, top]) =>
      opening(w / 2, w - (i === 2 ? 0.302 : 0.241), low, top, 0.143, stone)
    )
    wall(k, s, a, b, { tops: head, bands, ops }, () => {
      for (const [j, o] of ops.entries()) {
        const glass = room(seed + j * 7 + i)
        if (casement) lights(k, o, { parts: 1, transom: o.top - 0.407, glass })
        else
          sash(k, o, {
            lights: style.parapet ? 2 : 1,
            glass,
            blind: (seed + j + i) % 7 === 0 ? 0.338 : undefined,
          })
        k.box(w / 2, o.low - 0.056, 0.019, w + 0.028, 0.107, 0.105, stone)
        if (j > 0) {
          const y = windows[j - 1][1] + 0.152
          // A shallow recessed panel beneath the upper sash. The individual
          // house names on the older examples are illegible in the view.
          sheet(k, 0.119, w - 0.119, y, o.low - 0.229, 0.004, dim(stone, 0.946))
          k.box(w / 2, y - 0.041, 0.027, w + 0.052, 0.078, 0.085, stone)
        }
      }
    })
  }
  if (style.parapet) {
    const z = line[0][1]
    const wide = line[3][0] - line[0][0]
    const plan = line.map(([x, t]): Vec2 => [x, t - z])
    k.at(0, 0, z, 0, () =>
      parapetOver(
        k,
        {
          shape: 'canted',
          storeys: 1,
          top: 'parapet',
          roundels: false,
          centre: line[0][0] + wide / 2,
          wide,
          out: plan[1][1],
        },
        plan,
        head,
        stone
      )
    )
    return
  }
  capOver(k, line, head - 0.084, 0.051, 0.085, stone)
  capOver(k, line, head, 0.091, 0.096, '#383539')
  const slate = coat('slate:#515259'),
    centre = (line[0][0] + line[3][0]) / 2
  const peak: Point = [centre, head + rise, 0]
  const eave = ([x, z]: Vec2): Point => [x, head + 0.096, z]
  for (let i = 1; i < line.length; i++) slope(k, s, [eave(line[i - 1]), eave(line[i]), peak], slate, head)
  for (const p of [line[1], line[2]]) ridge(k, eave(p), peak, '#59585a', 0.032)
  if (style.run) {
    const back: Point = [centre, peak[1], -style.run]
    for (const p of [line[0], line[3]]) slope(k, s, [eave(p), peak, back], slate, head)
    ridge(k, peak, back, style.crest, 0.057)
  }
}
