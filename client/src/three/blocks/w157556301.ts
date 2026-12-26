import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plane } from '../regional/conduitShell'
import {
  archway,
  chimney,
  dormer,
  downpipe,
  face,
  flush,
  fronted,
  head,
  leaf,
  pipe,
  slates,
  wall,
  white,
} from '../regional/trumpingtonRowParts'
import { at, mix, opening, panel, type Opening } from './botolphMasonry'
import { band, sash } from './cosinGables'
import type { BuildingDetail } from './types'

// The nine houses on the west side of the road. Tennis Court Terrace turns
// the corner at No 4 and is a separate row. Peterhouse's March 2025 roof
// photographs show both ends of this one, including the altered No 12.
const stock = 'stock:#e4dfd4',
  dress = 'stock:#f3eddc'
const eaves = 5.7,
  ridge = 8.1,
  depth = 8.8,
  base = -0.38
// Read from south to north. Nos 12 and 6 have an extra ground-floor sash.
const doors = [null, '#343b42', '#324c63', '#515759', '#313e56', '#364548', null, '#3e4557', '#273d62']

function shutter(k: Kit, x: number) {
  k.box(x, 1.66, 0.054, 0.48, 1.88, 0.09, white)
  panel(k, x, 1.66, 0.105, 0.39, 1.76, '#c4cac6')
  for (let i = 0; i < 12; i++) panel(k, x, 0.89 + i * 0.14, 0.111, 0.39, 0.044, white)
}

function street(k: Kit, w: number, grade: (x: number) => number) {
  const pitch = w / doors.length
  for (const [i, colour] of doors.entries()) {
    const left = pitch * i,
      right = left + pitch
    const a = left + 1.33,
      b = right - 1.43
    const finish = [stock, 'stock:#e2dece', 'stock:#dedbce'][i % 3]
    const lights = [opening(a, 1.1, 3.53, 5.27), opening(b, 1.1, 3.53, 5.27), opening(b, 1.18, 0.72, 2.6)]
    const holes: Opening[] = [...lights]
    if (colour === null) {
      const second = opening(a, 1.18, 0.72, 2.6)
      holes.push(second)
      lights.push(second)
    } else {
      const door = archway(a, 1.2, grade(a) + 0.08, 2.21, 0.25)
      holes.push(door.hole)
      door.draw(k, finish, dress, undefined, white, 0.18)
      leaf(k, a, door.hole.sill, -0.22, 1.04, 2.14 - door.hole.sill, colour, [0.38, 0.62])
      band(k, [a - 0.67, a + 0.67], [door.hole.sill - 0.22, door.hole.sill + 0.016], 0.2, 'stone:#d3c8b6', 0.26)
      panel(k, a, door.hole.sill + 0.83, -0.17, 0.27, 0.06, 'metal:#beab81')
    }
    wall(k, [left, right], [base, eaves], finish, holes, '#b8ab90')
    for (const [j, o] of lights.entries()) {
      sash(k, o, {
        sill: white,
        glass: ['glass:#465562', 'glass:#39495a', 'glass:#516172'][(i + j) % 3],
        blind: (2 * i + j) % 7 === 3 ? 0.24 : 0,
      })
      if ((i + j) % 3 === 0) {
        for (const side of [-1, 1])
          panel(
            k,
            o.x + side * 0.428,
            (o.sill + o.head) / 2,
            -o.depth + 0.026,
            0.139,
            o.head - o.sill - 0.15,
            '#bdbdb6',
            0.87,
            0.58
          )
      }
      head(k, o, 0.22, dress)
      if (j >= 2) for (const s of [-1, 1]) shutter(k, o.x + s * 0.89)
    }
    if (i && i % 2) downpipe(k, left, [base, eaves - 0.09], false)
  }
  band(k, [0, w], [5.52, eaves], 0.17, '#383836')
  band(k, [-0.04, w + 0.04], [5.6, eaves + 0.03], 0.23, pipe)
}

// The photograph from the service lane shows the stair light on the south
// gable. The partly rendered north end beside Tennis Court Terrace is blind.
function end(k: Kit, w: number, south: boolean) {
  const openings = south ? [opening(w * 0.32, 1.02, 0.85, 2.43), opening(w * 0.32, 1.02, 3.49, 5.05)] : []
  wall(k, [0, w], [base, eaves], stock, openings)
  for (const o of openings) sash(k, o, { sill: white })
  if (!south) panel(k, w / 2, 0.83, 0.012, w, 2.42, 'plaster:#c5baaa')
  k.tri([0, eaves, 0], [w, eaves, 0], [w / 2, ridge, 0], stock)
}

// The kitchens run right out to the back edge of the footprint. Above them
// narrower returns leave the landing windows visible between their slated roofs.
function gardens(k: Kit, south: Vec2, north: Vec2, backNorth: Vec2, backSouth: Vec2) {
  const roof = 'slate:#91939b'
  face(k, north, south, (w) => {
    wall(k, [0, w], [2.58, eaves], stock)
    for (let i = 0; i < 9; i++) {
      const pitch = w / 9
      const x = (i + 0.26) * pitch
      flush(k, x, 3.59, 1.02, 1.51)
      if (i < 5)
        dormer(k, x, [eaves, (ridge - eaves) / (depth / 2)], {
          w: 1.43,
          low: 6.58,
          high: 7.73,
          cap: 'flat',
          cheek: '#b8b8b2',
          frame: white,
          finish: roof,
        })
    }
    band(k, [0, w], [5.54, eaves], 0.13, pipe)
  })
  face(k, backNorth, backSouth, (w) => {
    wall(k, [0, w], [base, 2.54], dress)
    band(k, [0, w], [2.36, 2.54], 0.12, white)
    for (let i = 0; i < 9; i++) {
      const x = ((i + 0.5) * w) / 9
      flush(k, x + 0.87, 0.84, 1.74, 1.31)
      panel(k, x - 1.16, 1.13, 0.017, 1.04, 2.15, '#6d7775')
      panel(k, x - 1.16, 1.55, 0.029, 0.83, 1.1, 'glass:#495363')
    }
  })
  plane(k, [at(south, 2.96), at(north, 2.96), at(backNorth, 2.54), at(backSouth, 2.54)], roof)
  for (const [a, b, reverse] of [
    [south, backSouth, true],
    [north, backNorth, false],
  ] as const) {
    face(k, reverse ? b : a, reverse ? a : b, (w) => {
      wall(k, [0, w], [base, 2.54], dress)
      k.tri([0, 2.54, 0], [w, 2.54, 0], [reverse ? w : 0, 2.96, 0], dress)
    })
  }
  for (let i = 0; i < 9; i++) {
    const near = (i + 0.5) / 9,
      far = (i + 0.97) / 9
    const a = mix(north, south, near),
      b = mix(north, south, far)
    const c = mix(backNorth, backSouth, far),
      d = mix(backNorth, backSouth, near)
    face(k, d, c, (w) => {
      wall(k, [0, w], [2.52, 4.73], dress)
      band(k, [0, w], [4.58, 4.73], 0.1, white)
    })
    for (const [p, q, left] of [
      [a, d, true],
      [c, b, false],
    ] as const) {
      face(k, p, q, (w) => {
        wall(k, [0, w], [2.54, 4.73], dress)
        k.tri([0, 4.73, 0], [w, 4.73, 0], [left ? 0 : w, eaves, 0], dress)
      })
    }
    plane(k, [at(a, eaves), at(b, eaves), at(c, 4.73), at(d, 4.73)], roof)
  }
}

export default {
  id: 'w157556301',
  name: '4–12 Tennis Court Road',
  view: [286.4, 326.8, 268.7, 316.4, 3.6],
  mass(k, site) {
    fronted(k, site, 0, ([a, b, c, d], grade) => {
      const south = mix(a, d, -depth / d[1]),
        north = mix(b, c, -depth / c[1])
      street(k, b[0], grade)
      face(k, b, north, (w) => end(k, w, false))
      face(k, south, a, (w) => end(k, w, true))
      gardens(k, south, north, c, d)
      const p = at(mix(a, south, 0.5), ridge),
        q = at(mix(b, north, 0.5), ridge)
      plane(k, [at(a, eaves), at(b, eaves), q, p], slates)
      plane(k, [p, q, at(north, eaves), at(south, eaves)], slates)
      k.rod(...p, ...q, 0.085, 'slate:#62666c', 6)
      // Thin stacks across the ridge, ending on the gable at No 4.
      for (let i = 1; i <= 9; i++) {
        const x = (i * b[0]) / 9 - (i === 9 ? 0.24 : 0)
        chimney(k, [x, -depth / 2], [0.48, 1.77], [7.33, 8.94 + (i % 3) * 0.09], stock, ['#b3a183'], 0.29)
      }
    })
    return true
  },
} satisfies BuildingDetail
