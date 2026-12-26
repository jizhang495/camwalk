import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { both } from './brunswickParts'
import { gauged, sash, slate } from './dollsCloseParts'
import { ridgeTiles } from './earlStreetParts'
import { brick, door, gable, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// Small brick buildings in the yards behind Brunswick Terrace. Only their outlines and the heights of
// the 2022 survey by the Environment Agency are known. All openings are estimates.
const tone = 'stock:#c2c3b2'
type Hole = Opening & { kind?: 'door' | 'wide' }
type Shed = { edge: number; deep: number; eaves: number; ridge: number; near: Hole[]; far: Hole[]; paint: string }

function shed(k: Kit, site: Feature, s: Shed) {
  onFront(k, site, s.edge, (w, base, grade) => {
    const g = grade(w / 2, 0.5),
      E = g + s.eaves,
      R = g + s.ridge,
      m = s.deep / 2,
      P = (x: number, y: number, z: number): Point => [x, y, z],
      raise = (list: Hole[]) => list.map((o) => ({ ...o, sill: g + o.sill, head: g + o.head }))
    const draw = (o: Hole) => {
      if (o.kind === 'door') door(k, o, 'enamel:' + s.paint, { light: 0.3, bars: 2 })
      else if (o.kind === 'wide') {
        // A pair of boarded coach doors.
        const y = (o.sill + o.head) / 2
        for (const t of both) {
          k.box(o.x + (t * o.w) / 4, y, -0.06, o.w / 2 - 0.03, o.head - o.sill - 0.04, 0.06, 'enamel:' + s.paint)
          for (let i = 1; i < 7; i++) panel(k, o.x + t * ((i * o.w) / 14), y, -0.026, 0.016, o.head - o.sill - 0.1, '#23292a')
          for (const v of [0.18, 0.82]) k.box(o.x + (t * o.w) / 4, o.sill + v * (o.head - o.sill), -0.022, o.w / 2 - 0.12, 0.05, 0.012, '#26282a') // prettier-ignore
        }
      } else sash(k, o, 1, 2, 1)
      gauged(k, o)
    }
    brick(k, [0, 0], [w, 0], base, E, tone, raise(s.near), draw)
    brick(k, [w, -s.deep], [0, -s.deep], base, E, tone, raise(s.far), draw)
    const O = 0.16,
      fall = ((R - E) / m) * O
    slope(k, slate, P(-O, E - fall, O), P(w + O, E - fall, O), P(w + O, R, -m), P(-O, R, -m))
    slope(k, slate, P(w + O, E - fall, -s.deep - O), P(-O, E - fall, -s.deep - O), P(-O, R, -m), P(w + O, R, -m))
    ridgeTiles(k, -O, w + O, m, R)
    const line: Vec2[] = [[0, E - 0.04], [m, R - 0.05], [s.deep, E - 0.04]] // prettier-ignore
    gable(k, [w, 0], [w, -s.deep], base, line, tone)
    gable(k, [0, -s.deep], [0, 0], base, line, tone)
    for (const z of [O, -s.deep - O]) k.box(w / 2, E - fall - 0.04, z, w + 0.3, 0.1, 0.11, '#26282a')
  })
  return true
}
const at = (x: number, w: number, sill: number, head: number, kind?: Hole['kind']): Hole => ({ ...opening(x, w, sill, head, 0.1), kind }) // prettier-ignore

/** 1a Brunswick Terrace, a low house with its long side to the terrace. */
export const oneA = (k: Kit, site: Feature) =>
  shed(k, site, {
    edge: 1,
    deep: 6.38,
    eaves: 3.7,
    ridge: 5.2,
    near: [at(1.8, 1.05, 0.9, 2.3), at(4.3, 0.95, 0.1, 2.35, 'door'), at(7, 1.05, 0.9, 2.3), at(9.8, 1.05, 0.9, 2.3)],
    far: [at(2.4, 1.05, 0.9, 2.3), at(5.8, 1.6, 0.1, 2.3), at(9.3, 1.05, 0.9, 2.3)],
    paint: '#3a4b52',
  })
/** The low building behind the yards of 59 to 67 Maids' Causeway, drawn as a coach house. */
export const coachHouse = (k: Kit, site: Feature) =>
  shed(k, site, {
    edge: 0,
    deep: 6.12,
    eaves: 3.5,
    ridge: 5.6,
    near: [at(2.2, 2.5, 0.05, 2.45, 'wide'), at(5.8, 0.95, 0.08, 2.3, 'door'), at(8, 1, 1, 2.3), at(10.2, 1, 1, 2.3)],
    far: [at(3, 1, 1, 2.3), at(8.5, 1, 1, 2.3)],
    paint: '#39493f',
  })
