import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { gables, porchAt } from './ospreySchoolPlots'
import { ploughWall } from './ploughmanHouses'
import { ploughRoof } from './ploughmanRoofs'
import { light, metal, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'

const buff = coat('gault:#d5c1a1:#e3d7bf:0.482')
const sand = coat('gault:#cfbb96:#dfd0af:0.496')
const eaves = 8.178

// No. 83 looks through two tall lights into a sitting room with an
// armchair against the sill. The two sofas face one another across
// a low table and the television stands in the corner.
// https://images.portalimages.com/35351/30220856/brochure/s1/637417606865442237/d425a45d78eb59d9159e8b37af49c1530f2c0f25.pdf#page=1
function lounge(k: Kit, lights: Hole[]) {
  const white = 'matte:#e0ded1',
    leather = 'matte:#c3bba3',
    wood = 'matte:#a57855'
  const side = 'metal:#7e7f77'
  for (const { x, w, low, top } of lights) {
    const y = (low + top) / 2
    panel(k, x, y, -0.115, w, top - low, clearPane)
    for (const u of [x - w / 2 + 0.039, x, x + w / 2 - 0.039])
      k.box(u, y, -0.089, 0.074, top - low, 0.103, side)
    for (const v of [low + 0.037, top - 0.037]) k.box(x, v, -0.098, w, 0.079, 0.119, side)
    k.box(x, low - 0.041, -0.049, w + 0.069, 0.062, 0.287, 'castConcrete:#9c9178')
  }
  for (const x of [0.605, 2.012, 3.387])
    for (const i of [-1, 0, 1]) {
      k.box(x + i * 0.101, 1.428, -0.189, 0.109, 1.996, 0.083, i ? 'matte:#807e64' : 'matte:#9a997f')
    }
  k.box(2, 0.012, -2.341, 3.619, 0.12, 4.501, wood)
  k.box(2, 1.306, -4.559, 3.619, 2.559, 0.086, white)
  k.box(2, 2.556, -2.337, 3.619, 0.122, 4.496, white)
  for (const s of [-1, 1]) {
    k.box(2 + s * 1.799, 1.298, -2.331, 0.096, 2.519, 4.453, white)
    k.box(2 + s * 1.331, 0.317, -2.669, 0.786, 0.415, 2.039, leather)
    k.box(2 + s * 1.602, 0.671, -2.669, 0.206, 0.748, 2.098, leather)
    for (const u of [-1, 1]) k.box(2 + s * 1.294, 0.552, -2.669 + u * 0.934, 0.734, 0.332, 0.177, leather)
  }
  k.box(2, 0.326, -0.776, 0.914, 0.436, 0.791, leather)
  k.box(2, 0.724, -0.491, 0.876, 0.628, 0.194, leather)
  k.box(2, 0.349, -2.646, 0.622, 0.059, 1.024, metal)
  k.box(2, 0.216, -2.646, 0.252, 0.225, 0.55, metal)
  k.box(0.856, 0.336, -0.746, 0.784, 0.482, 0.351, metal)
  k.box(0.847, 0.916, -0.711, 0.842, 0.577, 0.079, 'glass:#343735')
  k.cyl(2, 2.341, -2.635, 0.101, 0.168, 0.322, 'light:#f3debe', 8)
}

function porch(k: Kit, index: number, w: number, door: Hole) {
  const shade = 'matte:#905736'
  const { sign, side, post } = porchAt(index, w)
  const x = door.x - sign * 0.118
  panel(k, door.x, 1.175, -0.133, door.w, 2.152, 'matte:#6d4937')
  panel(k, x, 1.167, -0.109, 0.919, 2.077, shade, 0.981, 0.649)
  panel(k, x, 1.664, -0.096, 0.641, 0.157, 'glass:#686866')
  k.box(x, 0.565, -0.073, 0.294, 0.054, 0.06, 'metal:#b1aea1')
  k.box(x + sign * 0.339, 1.044, -0.067, 0.026, 0.742, 0.092, 'metal:#bbb4a4')
  k.sign(x, 1.925, -0.098, 0.149, 0.081, String([87, 89, 81, 83, 85][index]), 'transparent', '#e6ddd1')
  k.box(door.x, 0.071, 0.174, door.w + 0.144, 0.131, 0.483, 'castConcrete:#ad9e8a')
  k.box(door.x - sign * 0.946, 1.723, 0.064, 0.179, 0.13, 0.133, metal)
  k.box(door.x - sign * 0.946, 1.715, 0.139, 0.156, 0.056, 0.023, 'light:#f1daae')
  const hood = door.x + sign * 0.181
  k.box(hood, 2.397, 0.438, 2.386, 0.205, 0.948, 'metal:#a19c96')
  k.box(hood, 2.512, 0.441, 2.409, 0.054, 0.966, 'metal:#6f7072')
  if (post !== undefined) k.box(post, 1.126, 0.77, 0.062, 2.352, 0.071, 'metal:#a2a199')
  for (let i = 0; i < 5; i++)
    k.box(side + (i - 2) * 0.114, 1.147, 0.408, 0.109, 2.335, 0.837, i % 3 ? 'matte:#a56e43' : shade)
}

// Two gables nearest the bend, then three more beyond the footpath.
// Tall paired doors in front of shallow steel guards and a slot at
// the apex. The narrow light over the entrance is set a little higher.
// https://www.rightmove.co.uk/house-prices/details/85cbdaaf-ef8e-4d73-8386-f0eb6b0d64f0
function frontage(k: Kit, index: number, w: number, ridge: number) {
  const left = index === 1
  const x = (s: number) => (left ? w * s : w * (1 - s))
  const stock = index < 2 ? buff : sand
  const door = opening(porchAt(index, w).door, 1.287, 0.099, 2.251, 'door')
  const view = index < 2 ? [0.562, 0.826] : [0.533, 0.784]
  const holes = [door]
  for (const i of [0, 1, 2]) {
    const y = i * 2.689
    for (const f of view)
      holes.push(
        opening(
          x(f),
          index < 2 ? 0.968 : 1.056,
          y + (i ? 0.161 : 0.571),
          y + 2.328,
          i || index === 3 ? 'recess' : 'window'
        )
      )
    if (i) holes.push(opening(x(index < 2 ? 0.216 : 0.176), 0.454, y + 0.835, y + 2.028))
  }
  ploughWall(k, w, eaves, stock, holes, index + 3, ridge)
  if (index === 3) lounge(k, holes.slice(1, 3))
  for (const o of holes) {
    if (o.kind !== 'recess' || o.low < 2) continue
    light(k, o, index + Math.round(o.low), true)
    k.at(o.x, o.low, 0.097, 0, () => rail(k, o.w + 0.031, 0, metal))
  }
  porch(k, index, w, door)
  panel(k, w / 2, eaves + 0.665, 0.012, 0.139, 1.254, 'matte:#785d47')
  pipe(k, left ? 0.111 : w - 0.107, eaves)
}

export function gableHouse(k: Kit, index: number) {
  const ring = gables[index],
    [a, b, c, d] = ring
  const ridge = index === 1 ? 10.739 : 10.828
  const stock = index < 2 ? buff : sand
  ploughRoof(k, ring, eaves, ridge, true, index === 1 ? 3 : 0)
  edge(k, a, b, (w) => frontage(k, index, w, ridge))
  if (index === 0 || index === 2) edge(k, d, a, (w) => wall(k, w, eaves, stock, [], 1))
  if (index === 1 || index === 4) edge(k, b, c, (w) => wall(k, w, eaves, stock, [], 1))
  edge(k, c, d, (w) => {
    const door = opening(w * 0.349, 1.891, 0.124, 2.287, 'recess')
    const holes = [door, opening(w * 0.763, 1.139, 0.928, 2.279)]
    for (const j of [1, 2])
      for (const u of [0.276, 0.728]) {
        const y = 2.689 * j
        holes.push(opening(u * w, 1.186, y + 0.837, y + 2.227))
      }
    ploughWall(k, w, eaves, stock, holes, index + 6, ridge)
    light(k, door, index + 4, true)
    pipe(k, 0.127, eaves)
  })
}
