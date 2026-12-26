import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  between,
  downpipe,
  edge,
  gault,
  iron,
  lead,
  light,
  pitch,
  sash,
  slate,
  stack,
  stock,
  stone,
  strip,
  wall,
} from './darwinCollege'
import type { BuildingDetail } from './types'

// The doorway sits back between the two ground-floor cants. Recess the
// threshold so all five risers end against the surveyed line of the wall.
function entrance(k: Kit) {
  const paint = 'enamel:#2f5848'
  k.at(0, 0, -0.55, 0, () => {
    wall(k, 3.76, 4.99, gault)
    for (const side of [-1, 1]) {
      k.box(side * 1.82, 2.25, 0.27, 0.19, 5.5, 0.6, gault)
      k.box(side * 1.07, 1.9, 0.035, 0.6, 2.5, 0.06, 'stock:#bbac95')
      k.box(side * 1.05, 3.11, 0.075, 0.63, 0.2, 0.16, stone)
    }
    for (const [r, z, tint] of [
      [1.38, 0.025, 'stock:#bfb49c'],
      [1.29, 0.05, '#736251'],
      [1.24, 0.073, 'stock:#b5a98e'],
      [0.78, 0.094, sash],
      [0.69, 0.123, 'glass:#465463'],
    ] as const)
      k.cyl(0, 3.11, z, r, r, 0.02, tint, 24, Math.PI / 2)
    for (let i = 1; i < 8; i++) {
      const t = (i * Math.PI) / 8
      k.rod(0, 3.11, 0.15, 0.68 * Math.cos(t), 3.11 + 0.68 * Math.sin(t), 0.15, 0.016, sash, 5)
    }
    k.box(0, 1.87, 0.144, 1.52, 2.53, 0.049, sash)
    k.box(0, 1.87, 0.177, 1.35, 2.37, 0.035, paint)
    for (const side of [-1, 1]) {
      for (const y of [1.15, 2.02, 2.76]) {
        const h = y === 2.76 ? 0.31 : 0.64
        k.box(side * 0.34, y, 0.2, 0.46, h, 0.024, '#1f4036')
        k.box(side * 0.34, y, 0.219, 0.399, h - 0.071, 0.035, paint)
      }
      k.box(side * 1.56, 2.29, 0.53, 0.4, 4.31, 0.35, 'foliage:#53613d')
      k.box(side * 1.29, 4.37, 0.53, 0.92, 0.52, 0.32, 'foliage:#495535', 0, 0, -side * 0.34)
      k.rod(side * 1.1, 1.58, 0.26, side * 1.1, 0.89, 0.76, 0.028, iron)
      k.box(side * 1.1, 0.45, 0.76, 0.048, 0.91, 0.048, iron)
    }
    k.box(0, 1.57, 0.214, 0.31, 0.084, 0.047, iron)
    k.ball(0, 2.42, 0.245, 0.079, 0.103, 0.068, iron)
    k.cyl(-1.063, 1.89, 0.1, 0.184, 0.184, 0.062, 'enamel:#3874a8', 20, Math.PI / 2)
    k.box(1.08, 1.89, 0.095, 0.32, 0.21, 0.072, iron)
    k.cyl(0, 4.12, 0.3, 0.176, 0.125, 0.32, 'glass:#bbb099', 4)
    k.cyl(0, 4.35, 0.3, 0.037, 0.245, 0.14, iron, 4)
    k.box(0, 4.02, 0.155, 0.08, 0.066, 0.37, iron)
    for (let i = 0; i < 5; i++) k.box(0, 0.57 - i * 0.15, 0.27 + i * 0.124, 2.1, 0.154, 0.154, stone)
  })
}

function cant(k: Kit, p: Vec2[], i: number) {
  const [a, b, c, d] = p.slice(i, i + 4).reverse()
  pitch(k, b, c, 4.92, a, d, 4.92, lead)
  for (const [u, v] of [
    [a, b],
    [b, c],
    [c, d],
  ])
    edge(k, u, v, (w) => {
      wall(k, w, 4.92, gault)
      k.box(0, 4.76, 0.01, w + 0.11, 0.147, 0.28, stone)
      k.box(0, 4.93, 0.018, w + 0.14, 0.08, 0.3, lead)
      if (u === b) {
        k.box(0, 4.17, 0.044, w - 0.67, 0.49, 0.105, stone)
        k.box(0, 4.17, 0.11, w - 0.85, 0.36, 0.039, '#343632')
        for (let j = -3; j <= 3; j++) strip(k, (j * (w - 0.85)) / 8, 4.17, 0.14, 0.036, 0.36, iron)
      } else {
        const opening = Math.min(w - 0.17, 1.38)
        light(k, 0, 2.69, opening, 2.91, 3, 5)
        k.box(0, 2.406, 0.085, opening - 0.05, 0.066, 0.044, sash)
        k.box(0, 4.33, 0.025, opening + 0.12, 0.276, 0.08, 'stone:#c8baa0')
        k.box(0, 0.58, 0.031, 0.49, 0.39, 0.08, '#38352f')
      }
      k.box(0, 0.06, 0.096, w + 0.04, 0.34, 0.21, stone)
      k.box(0, 1.11, 0.151, w + 0.04, 0.048, 0.055, iron)
      for (let j = 0; j < Math.round(w / 0.16); j++)
        strip(k, ((j + 0.5) / Math.round(w / 0.16) - 0.5) * w, 0.715, 0.155, 0.027, 0.97, iron)
    })
}

// The altered attic has a flat centre with short tiled slopes.
// The adjoining service wing has a lower, slated version.
function attic(k: Kit, corners: Vec2[], eave: number, count: number) {
  const [a, b, c, d] = corners
  const l = between(a, d, 0.19),
    r = between(b, c, 0.19),
    s = between(c, b, 0.19),
    t = between(d, a, 0.19)
  const top = eave + 1.89
  const finish = count === 5 ? 'slate:#897366' : slate
  pitch(k, a, b, eave, l, r, top, finish)
  pitch(k, c, d, eave, s, t, top, finish)
  pitch(k, l, r, top, t, s, top, lead)
  for (const [x, z] of [
    [a, b],
    [c, d],
  ])
    edge(k, x, z, (w) => {
      k.box(0, eave - 0.108, -0.046, w + 0.036, 0.32, 0.28, gault)
      k.box(0, eave + 0.063, -0.047, w + 0.06, 0.13, 0.34, stone)
      for (let i = 0; i < count; i++)
        k.at(((i + 0.5 - count / 2) * w) / count, eave, -0.45, 0, () => {
          k.box(0, 0.74, -0.97, 1.59, 1.4, 1.97, lead)
          k.box(0, 1.49, -1, 1.75, 0.115, 2.25, lead)
          light(k, 0, 0.84, 1.39, 1.08, 4, 2)
        })
    })
  for (const [x, z] of [
    [b, c],
    [d, a],
  ])
    edge(k, x, z, (w) => {
      wall(k, 0.62 * w, top, gault, eave)
      for (const sign of [-1, 1]) {
        k.tri([sign * 0.5 * w, eave, 0], [sign * 0.31 * w, eave, 0], [sign * 0.31 * w, top, 0], gault)
        if (count === 5) stack(k, sign * w * 0.308, -0.36, top + 0.87, 2)
      }
    })
}

function garden(k: Kit, p: Vec2[]) {
  edge(k, p[18], p[15], (w) => {
    wall(k, w, 9.42, gault, 4.56)
    for (const x of [-4.64, 0, 4.64]) {
      light(k, x, 6.71, 1.59, 2.72, 3, 4)
      if (x) for (const side of [-1, 1]) light(k, x + side * 1.126, 6.71, 0.5, 2.72, 1, 4)
      k.box(x, 8.25, 0.029, x ? 3.13 : 1.87, 0.241, 0.072, 'stock:#c7b593')
    }
  })
  // Bowed former veranda under the swept lead roof, beside the garden door.
  edge(k, p[18], p[16], (w) => {
    wall(k, w, 4.7, gault)
    k.box(0, 4.586, 0.411, w + 0.32, 0.111, 0.71, lead, 0.21)
    k.box(0, 4.846, -0.104, w + 0.21, 0.115, 0.613, lead, 0.759)
    for (const i of [-1, 0, 1])
      k.at(-1.76 + i * 1.135, 0, i === 0 ? 0.18 : 0.094, i * 0.159, () => {
        k.box(0, 2.77, -0.14, 1.158, 2.07, 0.28, gault)
        light(k, 0, 2.76, 1.119, 1.726, 2, 2)
      })
    for (const side of [-1, 1]) k.box(2.68 + side * 1.039, 2.26, 0.069, 0.163, 4.53, 0.186, sash)
    light(k, 2.68, 2.41, 1.9, 3.49, 4, 4)
    k.box(2.68, 0.613, 0.078, 2.4, 0.3, 0.28, stone)
  })
  edge(k, p[16], p[15], (w) => {
    wall(k, w, 4.79, gault)
    for (const x of [-1.28, 1.28]) light(k, x, 2.705, 1.59, 2.89, 3, 5)
    k.box(0, 4.74, 0.018, w + 0.15, 0.145, 0.315, stone)
  })
}

function balconies(k: Kit, w: number) {
  wall(k, w, 8.89, stock)
  k.box(0, 7.44, 0.003, w, 2.91, 0.034, '#593c32')
  for (let i = -2; i <= 2; i++) {
    const x = (i * w) / 5
    for (const y of [1.81, 4.5, 7.42])
      light(k, x, y, 1.52, y < 2 ? 1.97 : 2.36, 2, 1, i % 2 ? 'glass:#616b6f' : 'glass:#86898a')
  }
  const timber = '#553b30'
  for (let i = 0; i <= 5; i++) {
    const x = (i / 5 - 0.5) * w
    k.box(x, 6.02, 0.925, 0.104, 5.85, 0.125, timber)
    k.rod(x, 2.535, 0.048, x, 3.137, 0.926, 0.075, timber, 4)
    for (const y of [3.17, 6.12, 8.82]) k.box(x, y, 0.484, 0.1, 0.139, 0.982, timber)
  }
  k.box(0, 8.89, 0.422, w + 0.274, 0.142, 1.466, slate)
  k.box(0, 8.793, 1.069, w + 0.245, 0.117, 0.138, timber)
  for (const y of [3.17, 6.12]) {
    k.box(0, y, 0.51, w + 0.072, 0.15, 1.025, timber)
    for (const side of [-1, 1]) {
      k.box((side * w) / 2, y + 1.04, 0.518, 0.089, 0.072, 0.995, timber)
      for (let j = 1; j < 6; j++) k.box((side * w) / 2, y + 0.39, j * 0.157, 0.052, 1.291, 0.052, timber)
    }
    k.box(0, y + 1.04, 1, w + 0.09, 0.071, 0.089, timber)
    for (let i = 0; i < 100; i++) strip(k, ((i + 0.5) / 100 - 0.5) * w, y + 0.384, 1.04, 0.064, 1.304, timber)
  }
}

const model: BuildingDetail = {
  id: 'w143469258',
  name: 'Newnham Grange on Silver Street',
  view: [-251.7, 324, -240.61, 339.55, 4.3],
  mass(k, { points: p }) {
    const east = between(p[9], p[10], 0.035),
      annexe = between(p[9], p[10], 0.603)
    edge(k, east, p[0], (w) => {
      wall(k, w, 9.42, gault, 4.72)
      for (const side of [-1, 1]) k.box(side * (w / 4 + 0.88), 1.96, -0.084, w / 2 - 1.74, 5.64, 0.17, gault)
      entrance(k)
      for (let i = -2; i <= 2; i++) {
        const x = i * 2.97
        light(k, x, 6.814, 1.474, 2.77, 3, 4)
        k.box(x, 8.39, 0.019, 1.67, 0.269, 0.066, 'stock:#c5b498')
      }
      for (const y of [4.784, 8.997]) k.box(0, y, 0.022, w + 0.039, 0.149, 0.209, stone)
      downpipe(k, -w / 2 + 0.112, 9.28)
    })
    cant(k, p, 1)
    cant(k, p, 6)
    garden(k, p)
    edge(k, p[0], p[19], (w) => wall(k, w, 9.42, gault))
    edge(k, p[19], p[18], (w) => wall(k, w, 9.42, gault))
    attic(k, [east, p[0], p[18], p[15]], 9.42, 5)

    edge(k, annexe, east, (w) => {
      wall(k, w, 8.21, stock)
      for (const x of [-3.296, 0, 3.296])
        for (const y of [2.23, 5.58]) {
          const h = y < 3 ? 2.593 : 1.928
          light(k, x, y, 1.399, h, 3, 4)
          k.box(x, y + h / 2 + 0.146, 0.023, 1.54, 0.181, 0.069, stone)
        }
      k.box(0, 7.569, 0.021, w, 0.167, 0.206, stone)
    })
    edge(k, p[15], p[13], (w) => {
      wall(k, w, 8.21, stock)
      for (const x of [-3.35, 0.044, 3.38])
        for (const y of [2.32, 5.72]) light(k, x, y, x === 0.044 ? 2.116 : 1.267, 2.116, x === 0.044 ? 4 : 3, 4)
    })
    attic(k, [annexe, east, p[15], p[13]], 8.21, 3)
    edge(k, east, p[15], (w) => wall(k, w, 9.42, gault, 8.21))

    // Upper storey and both long galleries of the later east extension.
    edge(k, p[11], p[10], (w) => balconies(k, w))
    edge(k, p[13], p[12], (w) => wall(k, w, 8.89, stock))
    for (const [a, b] of [
      [p[10], annexe],
      [p[12], p[11]],
    ])
      edge(k, a, b, (w) => {
        wall(k, w, 8.89, stock)
        k.box(0, 7.44, 0.003, w, 2.89, 0.034, '#5c4236')
        for (const x of [-1.874, 1.874])
          for (const y of [1.826, 4.564, 7.517]) light(k, x, y, 1.134, 1.419, 2, 1)
        downpipe(k, w / 2 - 0.206, 8.89)
      })
    const a = between(annexe, p[10]),
      b = between(p[12], p[11])
    const u = between(a, b, 0.226),
      v = between(a, b, 0.776)
    pitch(k, p[10], annexe, 8.89, u, u, 10.48, slate)
    pitch(k, annexe, p[12], 8.89, u, v, 10.48, slate)
    pitch(k, p[12], p[11], 8.89, v, v, 10.48, slate)
    pitch(k, p[11], p[10], 8.89, v, u, 10.48, slate)
    edge(k, annexe, p[13], (w) => wall(k, w, 8.89, stock, 8.21))
    return true
  },
}
export default model
