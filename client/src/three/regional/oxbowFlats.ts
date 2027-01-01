import type { Feature, Vec2 } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { lobby, loggia, metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const stock = coat('gault:#dabc8e:#e3ce9d:0.491')
const pale = 'castConcrete:#edd4a5'
const slab = 2.962
const three = 9.074
const four = 12.034

function bands(k: Kit, w: number, floors: number) {
  for (let j = 0; j < floors; j++) k.box(w / 2, j * slab + 2.581, -0.042, w + 0.044, 0.146, 0.236, pale)
}

function lights(x: number, w: number, floors: number, base: number) {
  return Array.from({ length: floors }, (_, j) => {
    const sill = j ? j * slab - 0.026 : base
    return opening(x, w, sill, sill + 2.176)
  })
}

function balconies(x: number, w: number, floors: number, base: number) {
  return lights(x, w, floors, base).map((o): Hole => ({ ...o, kind: 'recess', deep: 1.449 }))
}

// Two short stair walls interrupt the parapet. The inside door stands
// behind a locked metal and glass screen under a narrow zinc hood.
function entrance(k: Kit, w: number, floors: number, base: number) {
  const door = { ...opening(w / 2, 2.128, base, 2.315, 'recess'), deep: 1.764 }
  const panes = lights(w / 2, 0.694, floors, base).slice(1)
  wall(k, w, floors === 3 ? three : four, stock, [door, ...panes], 11)
  k.box(w / 2, (floors - 1) * slab + 2.483, -0.077, w + 0.095, 0.095, 0.249, metal)
  lobby(k, door)
  k.box(w / 2, 2.384, 0.425, 2.358, 0.183, 0.943, metal)
  k.cyl(0.213, 1.885, 0.043, 0.101, 0.101, 0.139, 'light:#e6e3d4', 10, Math.PI / 2)
  pipe(k, w - 0.121, (floors - 1) * slab + 2.436)
}

function green(k: Kit, w: number) {
  const start = 9.343,
    stair = 2.722
  const main = w - start - stair
  const first = balconies(2.447, 3.321, 3, 0.164)
  wall(k, start, three, stock, [...first, ...lights(7.081, 1.603, 3, 0.171)], 7)
  first.forEach((o, j) => loggia(k, o, j + 6, false, j === 1))
  bands(k, start, 3)
  k.at(start, 0, 0, 0, () => entrance(k, stair, 3, 0.174))
  k.at(start + stair, 0, 0, 0, () => {
    const last = balconies(main - 1.972, 3.263, 3, 0.152).slice(1)
    const cupboard = opening(main - 1.97, 1.862, 0.152, 2.276, 'door')
    wall(k, main, three, stock, [...lights(2.113, 1.633, 3, 0.139), cupboard, ...last], 10)
    store(k, cupboard)
    k.cyl(main - 3.328, 1.915, 0.073, 0.116, 0.116, 0.133, 'light:#f5eace', 12, Math.PI / 2)
    last.forEach((o, j) => loggia(k, o, j + 1))
    bands(k, main, 3)
  })
}

// The projecting rails turn around the tall corner. Narrow brick
// piers separate the shaded bays from the longer garden elevation.
function gallery(k: Kit, w: number) {
  const pitch = (w - 0.713) / 3
  const holes = [0, 1, 2].flatMap((i) => balconies(0.357 + (i + 0.5) * pitch, pitch - 0.321, 4, 0.184))
  wall(k, w, four, stock, holes, 2)
  holes.forEach((o, i) => loggia(k, o, i + 7, false, i === 3))
  bands(k, w, 4)
}

function avenue(k: Kit, w: number) {
  const first = 9.63,
    stair = 3.066
  const wrap = balconies(0.814, 1.131, 4, 0.129)
  wall(
    k,
    first,
    four,
    stock,
    [...wrap, ...lights(4.373, 1.546, 4, 0.087), ...lights(7.526, 1.571, 4, 0.064)],
    2
  )
  wrap.forEach((o, i) => loggia(k, o, i + 5))
  bands(k, first, 4)
  k.at(first, 0, 0, 0, () => entrance(k, stair, 4, -0.036))
  k.at(first + stair, 0, 0, 0, () => {
    const part = w - first - stair
    const last = balconies(part - 2.076, 3.125, 4, -0.016).slice(1)
    const door = opening(part - 1.882, 1.884, -0.172, 1.969, 'door')
    wall(
      k,
      part,
      four,
      stock,
      [door, ...last, ...lights(2.306, 1.576, 4, -0.039).slice(1), ...lights(5.216, 1.35, 4, -0.035).slice(1)],
      9
    )
    last.forEach((o, j) => loggia(k, o, j + 3))
    store(k, door)
    bands(k, part, 4)
  })
}

function inner(k: Kit, w: number, floors: number) {
  const count = Math.max(2, Math.floor(w / 3))
  const holes: Hole[] = []
  for (let i = 0; i < count; i++)
    for (let j = 0; j < floors; j++) {
      const x = (w * (i + 0.45)) / count
      holes.push(opening(x, i % 3 === 2 ? 0.613 : 1.501, j * slab + 0.957, j * slab + 2.243))
    }
  wall(k, w, floors === 3 ? three : four, stock, holes, 10 + count)
  bands(k, w, floors)
  pipe(k, w - 0.234, floors === 3 ? three : four)
}

export function oxbowFlats(k: Kit, { points: p }: Feature) {
  const [a, b, c, d, e, f] = p
  const t = 0.701
  const corner: Vec2 = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
  const finish = 'metal:#82796a'
  flatRoof(k, [a, corner, e, f], three - 0.038, finish)
  flatRoof(k, [corner, b, c, d, e], four - 0.038, finish)
  edge(k, a, corner, (w) => green(k, w))
  edge(k, corner, b, (w) => gallery(k, w))
  edge(k, b, c, (w) => avenue(k, w))
  // The change of height divides the long courtyard wall into
  // two parts, with a high cheek visible above the lower roof.
  edge(k, c, d, (w) => inner(k, w, 4))
  edge(k, d, e, (w) => inner(k, w, 4))
  edge(k, e, corner, (w) => wall(k, w, four, stock, [], 7, three - 0.134))
  edge(k, e, f, (w) => inner(k, w, 3))
  edge(k, f, a, (w) => inner(k, w, 3))
}
