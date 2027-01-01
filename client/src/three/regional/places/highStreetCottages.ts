import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { detachedCottage, pairCottage, tiledHouse } from '../highStreetCottages'
import type { Place } from '../placePainters'
import { along, boardFence, gardenWall, gravelUV, pave, shrub } from '../placeParts'
import {
  apron,
  shelter,
  uprights,
  boundary,
  brow,
  cross,
  detached,
  end,
  evergreen,
  garden,
  marker,
  north,
  pales,
  privet,
  pole,
  south,
  stone,
  storeys,
  sweep,
  tile,
  yard,
} from './plans/highStreetCottages'

const p = brow.at,
  q = sweep.at,
  r = tile.at
const wall = 'brick:#8b6851:#a28565:0.55'

// Half-round brick copings over the flint panels. Adjacent houses have
// different plinth heights and gate positions.
function flint(k: Kit, line: Vec2[], h: number, depth: number) {
  gardenWall(k, line, h - 0.186, 'flint:#d1b496', wall, depth)
  along(k, line, 2.873, (size) => {
    k.box(0, h - 0.112, 0, size + 0.006, 0.168, depth + 0.017, wall)
    k.rod(-size / 2 - 0.012, h - 0.096, 0, size / 2 + 0.012, h - 0.096, 0, depth * 0.494, wall, 10)
  })
}
function gate(k: Kit, line: Vec2[], h: number, wood: string) {
  along(k, line, 1.47, (w) => {
    k.box(0, h / 2 - 0.038, 0, w, h - 0.064, 0.106, wood)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.031), h / 2, 0, 0.074, h + 0.128, 0.164, wood)
    for (let i = 1; i < 8; i++) k.box((i / 8 - 0.5) * w, h / 2, 0.056, 0.01, h - 0.093, 0.021, '#4b3b2d')
    k.box(-w * 0.331, h * 0.542, 0.08, 0.044, 0.143, 0.051, 'metal:#b6aa8a')
  })
}

function courts(k: Kit) {
  clippedHedge(k, privet, 2.119, 0.639, '#697d54')
  flint(k, stone.slice(0, 2), 1.583, 0.334)
  gate(k, stone.slice(1, 3), 1.713, 'weatheredOak:#895b3d')
  flint(k, stone.slice(2), 1.583, 0.334)
  for (const at of [stone[1], stone[2], p(-5.63, 2.51)])
    k.box(at[0], 0.703, at[1], 0.311, 1.529, 0.337, wall, 0, brow.yaw)
  boardFence(k, boundary, 1.321, '#827968')
  // A single concrete bollard is clear in the undated agency photograph.
  k.cyl(marker[0], 0.312, marker[1], 0.102, 0.111, 0.862, 'castConcrete:#c9b99f', 9)
  k.cyl(marker[0], 0.757, marker[1], 0.061, 0.102, 0.077, 'castConcrete:#c9b99f', 9)
  for (const line of [pales.slice(0, 2), pales.slice(2)]) {
    flint(k, line, 1.074, 0.323)
    along(k, line, 1.86, (size) => {
      k.box(0, 1.517, -0.044, size, 0.989, 0.072, 'weatheredOak:#6c5c48')
      for (let i = 0; i < 15; i++) k.box(size * (i / 15 - 0.5), 1.512, 0.009, 0.026, 0.976, 0.044, '#564c3e')
    })
  }
  gate(k, pales.slice(1, 3), 1.922, 'weatheredOak:#6b624a')
  gate(k, garden.slice(0, 2), 1.918, 'weatheredOak:#352924')
  flint(k, garden.slice(1), 1.164, 0.315)
  clippedHedge(k, yard, 1.943, 0.874, '#788d5e')
  flint(k, cross.slice(0, 2), 1.399, 0.345)
  gardenWall(k, cross.slice(1), 1.28, wall, wall, 0.345)
  clippedHedge(k, evergreen, 2.758, 1.069, '#709145')
}

// Geograph 6531703. The tall post beyond this shelter is by No. 18.
function busStop(k: Kit) {
  const green = 'enamel:#244439'
  k.at(shelter.origin[0], 0, shelter.origin[1], shelter.yaw, () => {
    for (const x of uprights) {
      k.box(x, 1.146, 0.565, 0.102, 2.57, 0.112, green)
      k.rod(x, 2.114, 0.556, x, 2.324, -0.268, 0.042, green, 6)
      k.box(x, 2.343, 0, 0.103, 0.11, 1.403, green)
    }
    k.box(0, 2.454, 0, 3.43, 0.153, 1.512, green)
    k.box(0, 2.364, -0.701, 3.262, 0.039, 0.079, 'metal:#668479')
    k.box(-1.515, 0.394, 0.565, 0.188, 0.531, 0.26, 'enamel:#be4b29')
    k.box(-1.515, 1.594, 0.486, 0.269, 0.573, 0.047, green)
    k.box(-1.515, 1.594, 0.456, 0.226, 0.518, 0.017, '#d2cec3')
  })
}

function path(k: Kit) {
  // Continue the worn flags back to each door without painting over the
  // mapped pavement or its dropped crossings.
  const strip = (edge: Vec2[], back: Vec2[]) => {
    for (let i = 1; i < edge.length; i++)
      pave(k, [edge[i - 1], edge[i], back[i], back[i - 1]], 0.013, 'flags:#b6aa98')
  }
  const main = r(storeys[0], storeys[3]),
    southSide = q(south[0], south[3]),
    gateSide = q(end[1], end[3])
  strip(
    [cross[0], cross[1], main, garden[0], garden[1], pales[0], southSide],
    [
      r(-15.924, 4.994),
      r(-3.171, 5.104),
      r(storeys[0], 5.103),
      r(storeys[1], 5.161),
      r(14.533, 5.189),
      q(-6.349, 4.587),
      q(south[0], 4.681),
    ]
  )
  strip(
    [
      southSide,
      q(10.175, north[3]),
      gateSide,
      privet[1],
      stone[1],
      p(detached[0], detached[3]),
      p(detached[1], detached[3]),
      apron,
    ],
    [
      q(south[0], 4.681),
      q(10.175, 4.727),
      q(end[1], 5.381),
      p(-9.714, 7.198),
      p(-3.595, 6.574),
      p(detached[0], 6.389),
      p(detached[1], 5.383),
      p(15.996, 4.797),
    ]
  )
  pave(
    k,
    [p(detached[1], detached[3]), p(detached[1], -7.163), ...boundary, apron],
    0.011,
    'gravel:#776f69',
    gravelUV
  )
}
export default {
  homes: {
    w178831292(k) {
      k.at(brow.origin[0], 0, brow.origin[1], brow.yaw, () => detachedCottage(k))
    },
    w178831289(k) {
      // The two foundation samples differ by six centimetres. The long brick
      // band, plaster plinth and thatch are continuous through the party wall.
      k.at(sweep.origin[0], 0.06, sweep.origin[1], sweep.yaw, () => pairCottage(k, north))
    },
    w267263062(k) {
      k.at(sweep.origin[0], 0, sweep.origin[1], sweep.yaw, () => pairCottage(k, south))
    },
    w178831291(k) {
      k.at(tile.origin[0], 0, tile.origin[1], tile.yaw, () => tiledHouse(k))
    },
  },
  *paint(k) {
    path(k)
    yield
    shrub(k, ...p(10.051, -5.766), 3.726, '#64753f')
    shrub(k, ...p(11.832, -5.981), 2.463, '#586137')
    yield
    terrain(k, () => {
      courts(k)
      busStop(k)
      k.cyl(pole[0], 3.725, pole[1], 0.067, 0.106, 7.766, 'weatheredOak:#634e3e', 8)
      k.box(pole[0], 2.167, pole[1], 0.173, 0.318, 0.171, '#d8cfc0')
    })
  },
} satisfies Place
