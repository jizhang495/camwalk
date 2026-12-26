import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { boards, hood, pipe, type Look } from '../regional/conistonHouses'
import { casement } from '../regional/homeFronts'
import { clip, roofHeight } from '../regional/homePlan'
import { door } from '../regional/perneHouses'
import {
  brickStack,
  coat,
  eavesBoard,
  groundAt,
  hole,
  pitched,
  wall,
  type Place,
  type Roof,
} from '../regional/vineryWork'

// Street elevations run west to east. Distances on a return or a garden
// wall also start at the left corner when facing the wall from outside.
type Light = [
  centre: number,
  width: number,
  sill: number,
  head: number,
  lights: number,
  glazing?: 'bars' | 'top' | 'plain',
]
type Entry = [centre: number, width: number, style: 'hood' | 'fanlight' | 'back', colour: string]
type Opening = Light | Entry

export const tiles = { cover: 'plain:#795445', crest: '#804d37', out: 0.19, verge: 0.055 }
export const olderTiles = { ...tiles, cover: 'plain:#64493f', crest: '#704235' }

// Clip a common roof to each model at the party wall. Each half can
// stream separately and the two retain the same courses and pitch.
function halfRoof(roof: Roof, x: number, east: boolean): Roof {
  return { ...roof, ring: clip(roof.ring, east ? [1, 0, -x] : [-1, 0, x]) }
}

export function avenue(k: Kit, place: Place, finish: string, frame: string, upper?: string) {
  const look: Look = {
    brick: coat(finish),
    frame,
    gutter: '#393b39',
    ...(upper ? olderTiles : tiles),
  }
  const top = upper ? coat(upper) : look.brick
  const plinth = coat(upper ? 'brick:#905741' : 'render:#857c6b')
  function face(
    p: Vec2,
    q: Vec2,
    roof: Roof,
    gaps: Opening[] = [],
    trim: 'eaves' | 'gable' | 'none' = 'eaves',
    drains: number[] = []
  ) {
    const length = Math.hypot(q[0] - p[0], q[1] - p[1])
    const dx = (q[0] - p[0]) / length,
      dv = (q[1] - p[1]) / length
    const holes = gaps.map((gap) => {
      const [x, w, sill] = gap
      if (gap.length !== 4) return hole(x, w, gap[2], gap[3], 0.115)
      const y = groundAt(place, p[0] + dx * x + dv * 0.31, p[1] + dv * x - dx * 0.31)
      return hole(x, w, y + 0.125, y + (sill === 'fanlight' ? 2.55 : 2.29), 0.17)
    })
    wall(
      k,
      place,
      p,
      q,
      {
        paint: (y) => (y < 0.31 ? plinth : y < 3.06 ? look.brick : top),
        holes,
        under: roof.planes,
      },
      () => {
        gaps.forEach((gap, i) => {
          const { x, w, low, top, deep } = holes[i]
          if (gap.length !== 4) {
            const [, , , , lights, glazing] = gap
            casement(k, x, low, w, top - low, -deep, lights, glazing ?? 'mixed', frame, Math.round(x * 4 + low))
            k.box(x, low - 0.041, 0.005, w + 0.14, 0.082, 0.255, upper ? 'stone:#dbcdb7' : '#e1dccf', 0.044)
            // Leave a 12 mm mortar bed above the head of the reveal.
            if (upper && low < 3) k.box(x, top + 0.086, 0.013, w + 0.24, 0.148, 0.08, 'brick:#b0765a')
            return
          }
          const [, , style, paint] = gap
          const fan = style === 'fanlight'
          door(k, x, low, w, top - low, -deep, { paint, frame, glass: [1.14, 1.83], light: fan ? 0.31 : 0 })
          k.box(x, low - 0.092, 0.025, w + 0.22, 0.184, 0.43, 'stone:#c5bba8')
          if (style === 'back') return
          for (const s of [-1, 1])
            k.box(x + (s * (w - 0.3)) / 4, low + 0.49, -0.083, (w - 0.43) / 2, 0.64, 0.03, paint)
          k.box(x, low + 0.96, -0.075, 0.29, 0.067, 0.052, 'metal:#b99a63')
          k.box(x, low + 1.485, -0.076, 0.036, 0.69, 0.043, frame)
          if (fan) k.box(x, top - 0.1, 0.28, w + 0.5, 0.136, 0.68, 'stone:#e3dac5')
          else hood(k, x, top + 0.26, w + 0.52, look, 0.72)
        })
        if (upper) k.box(length / 2, 3.06, 0.017, length, 0.09, 0.065, '#87533f')
      }
    )
    if (trim === 'gable') boards(k, p, q, roof.planes, frame, 0)
    if (trim === 'eaves') {
      const offset = ([u, v]: Vec2): Vec2 => [u + dv * tiles.out, v - dx * tiles.out]
      const y = roofHeight(roof.planes, offset([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]))
      eavesBoard(k, offset(p), offset(q), y, { board: frame, gutter: look.gutter, soffit: tiles.out })
      for (const x of drains) pipe(k, place, p, q, x, y - 0.14, look.gutter)
    }
  }
  return face
}

export function stack(k: Kit, u: number, v: number, top: number) {
  const tint = '#96573c'
  brickStack(
    k,
    u,
    v,
    [top - 2, top],
    [0.96, 0.54],
    coat('brick:#a06449'),
    [
      [top - 0.22, 0.08, 0.045],
      [top - 0.1, 0.1, 0.072],
    ],
    [
      [-0.3, 0, 0.42, tint],
      [0, 0, 0.36, tint],
      [0.3, 0, 0.42, tint],
    ]
  )
}

// The shallow western pair shares a single hipped roof. Its foundations
// differ by 35 mm. Use one world height for both halves, including gutters.
export const hipWidth = 19.04,
  hipJoint = 8.75,
  hipDepth = 6.31
export function westernHip(eaves: number, east: boolean) {
  return halfRoof(
    pitched({
      ...tiles,
      u: [0, hipWidth],
      v: [0, hipDepth],
      along: 'u',
      eaves,
      ridge: eaves + 2.08,
      hips: [0.72, 0.72],
    }),
    hipJoint,
    east
  )
}

// East pair. Twin gables at the road, a ridge across the recessed doorways,
// then one narrower north-going ridge split at the long common wall.
export const split = 4.295,
  gardenDepth = 17.58
export function eastRoofs(east: boolean) {
  const front = halfRoof(
    pitched({
      ...olderTiles,
      u: east ? [split, 8.59] : [0, split],
      v: [0, 8.46],
      along: 'v',
      eaves: 5.94,
      ridge: 7.99,
    }),
    split,
    east
  )
  const garden = halfRoof(
    pitched({ ...olderTiles, u: [1.32, 7.27], v: [8.46, gardenDepth], along: 'v', eaves: 5.94, ridge: 7.39 }),
    split,
    east
  )
  return { front, garden }
}
