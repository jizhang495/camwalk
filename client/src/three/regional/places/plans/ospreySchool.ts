import type { Vec2 } from '../../../../geo'
import { corner, gables, piers, pierWidth, porchAt, solar, towerDepth, towers } from '../../ospreySchoolPlots'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, parked, plot, post, type Edge, type Yard } from '../../yardPlan'

const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const bins: NonNullable<Yard['bins']> = []
const cars: NonNullable<Yard['cars']> = []
const trees: NonNullable<PlacePlan['trees']> = []
const columns: NonNullable<PlacePlan['solids']> = []
export const frontRails: Vec2[][] = []
const buff = 'flags:#c8bbae'
const walk = 'asphalt:#777572'
const soil = 'aggregate:#836f57'
const grass = 'grass:#879456'
const yaw = ([x, z]: Vec2, b: Vec2) => Math.atan2(z - b[1], b[0] - x)
const length = ([x, z]: Vec2, b: Vec2) => Math.hypot(x - b[0], z - b[1])
function strip(at: Frame, l: number, r: number, back: number, front: number, finish: string, y = -0.032) {
  paving.push({ ring: [at(l, back), at(r, back), at(r, front), at(l, front)], finish, y })
}
function border(at: Frame, l: number, r: number, start: number, end: number, railed = false) {
  strip(at, l, r, start, end, soil, -0.023)
  if (railed) frontRails.push([at(l, start), at(l, end), at(r, end), at(r, start)])
  const n = Math.max(1, Math.floor((r - l) / 0.54))
  for (let i = 0; i < n; i++)
    shrubs.push([
      ...at(l + ((i + 0.5) * (r - l)) / n, end - 0.438),
      0.632 + (i % 3) * 0.128,
      ['#516437', '#808247', '#657535'][i % 3],
    ])
}
function fence(a: Vec2, b: Vec2) {
  edges.push({ kind: 'board', line: [a, b], height: 1.974, tint: '#95826c' })
}

// Paved approaches and individual enclosed gardens stop short of
// the two public paths between the groups of gables.
// https://www.rightmove.co.uk/house-prices/details/85cbdaaf-ef8e-4d73-8386-f0eb6b0d64f0
for (const [i, [a, b, , d]] of gables.entries()) {
  const w = length(a, b),
    turn = yaw(a, b),
    at = frameAt(a, turn)
  const { side, post: stile } = porchAt(i, w)
  columns.push(['porch-' + i, plot(at(side, 0.408), turn, 0.565, 0.837), 2.431])
  if (stile !== undefined) columns.push(['post-' + i, plot(at(stile, 0.769), turn, 0.072, 0.074), 2.438])
  const cut = i === 1 ? 2.459 : w - 2.52
  strip(at, i === 1 ? 0 : cut, i === 1 ? cut : w, 0, 2.45, buff)
  border(at, i === 1 ? cut : 0.099, i === 1 ? w - 0.099 : cut, 0.169, 2.101, true)
  const back = -length(a, d)
  const far = i < 2 ? -18.119 : -21.12
  if (i === 0 || i === 2) fence(at(0.062, back), at(0.062, far))
  fence(at(w - 0.016, back), at(w - 0.016, far))
  fence(at(0, far), at(w, far))
  strip(at, 0.067, w - 0.06, back - 2.773, back + 0.033, buff)
  strip(at, 0.076, w - 0.069, far + 0.084, back - 2.763, grass, -0.048)
  if (i === 3) {
    strip(at, 0.658, 1.836, far + 0.087, back - 2.773, buff)
    strip(at, 1.836, w - 0.061, far + 0.087, far + 5.787, buff)
    const p = at(2.914, far + 4.311)
    edges.push({
      kind: 'palings',
      height: 1.016,
      tint: '#6c5c48',
      line: [at(1.883, far + 4.311), p, at(2.914, far + 2.48)],
    })
    for (const t of [2.954, 3.736]) bins.push([...at(2.351, far + t), turn, '#364840'])
  }
}

// House 83, looking from the back door towards the garage with
// the tall dormer. The lamp is outside the rear gate, on the court.
// https://images.portalimages.com/35351/30220856/brochure/s1/637417606865442237/d425a45d78eb59d9159e8b37af49c1530f2c0f25.pdf#page=4
const [left, right] = gables[3]
export const storeYaw = yaw(left, right)
const rear = frameAt(left, storeYaw)
export const gate = rear(1.404, -21.12)
export const storeAt = rear(4.411, -17.516)
export const storeWidth = 2.795,
  storeDepth = 2.413
columns.push(['store', plot(storeAt, storeYaw, storeWidth, storeDepth), 2.071])

// Piers stand clear of the entrance between the two central towers.
// Their base positions and measured masonry width drive both drawings.
for (const [i, [a, b, centres]] of towers.entries()) {
  const turn = yaw(a, b),
    at = frameAt(a, turn)
  for (const x of centres)
    for (const u of piers) {
      columns.push([
        'pier-' + columns.length,
        plot(at(x + u, towerDepth / 2), turn, pierWidth, towerDepth),
        9.24,
      ])
    }
  if (i === 3) strip(at, 0, length(a, b), 0, 2.835, buff, -0.038)
  if (i === 0) border(at, 0.03, 1.317, 0.182, 1.628)
  if (i === 1) {
    border(at, 2.424, 5.52, 1.013, 2.883, true)
    border(at, 7.9, 11.52, 1.013, 2.881, true)
    border(at, 11.52, 13.51, 0.487, 2.04)
  }
  if (i === 2) border(at, 0.448, 5.152, 1.015, 2.372, true)
  if (i === 3) {
    border(at, 6.324, 12.955, 1.012, 2.511, true)
    border(at, 14.827, 19.99, 1.011, 2.523, true)
  }
}
const front = frameAt(solar[0], yaw(solar[0], solar[1]))
strip(front, 0, 21.602, 0, 3.291, buff)
border(front, 4.128, 8.9, 0.051, 2.122)
border(front, 9.288, 21.451, 0.174, 2.226)
const flank = frameAt(solar[1], yaw(solar[1], solar[2]))
border(flank, 0.126, 8.719, 0.076, 1.127)

// Dated street views show the footway continuing behind the bays.
// At both through paths the kerb-side grass and paving break for
// the crossing. Keep the public width free of cars and tree stems.
// https://www.rightmove.co.uk/house-prices/details/203389c2-5e49-43ec-9618-bc1a7d9d80c1
const points: Vec2[] = [
  [-973.9, 3976.3],
  [-971.5, 3949.4],
  [-969.7, 3923.1],
  [-970, 3908.9],
  [-911.1, 3837.2],
]
const [dove, long, bend, short] = points.slice(0, 4).map((a, i) => frameAt(a, yaw(a, points[i + 1])))
const bay = 'flags:#b6a99d'
function parking(at: Frame, from: number, to: number) {
  strip(at, from, to, 4.408, 6.664, bay, -0.035)
}
function car(at: Frame, u: number, paint: number, forward: boolean, scale: number) {
  cars.push(parked(at(u, 5.534), at(u + (forward ? 1 : -1), 5.534), paint, scale))
}
function tree(at: Frame, u: number, d: number, h: number, w: number) {
  trees.push([...at(u, d), h, w])
}
for (const [at, from, to, surface] of [
  [dove, 4.318, 26.25, buff],
  [long, 0.715, 25.68, walk],
  [bend, 0.328, 11.083, buff],
  [short, 3.134, 57.047, walk],
] as const) {
  strip(at, from, to, 6.664, 8.459, surface, -0.029)
}
strip(dove, 5.706, 11.369, 4.391, 6.664, grass, -0.044)
tree(dove, 8.769, 5.292, 6.225, 3.629)
parking(dove, 11.369, 24.572)
strip(long, 1.193, 6.025, 4.373, 6.664, grass, -0.044)
tree(long, 2.981, 5.274, 5.988, 3.369)
parking(long, 6.025, 23.485)
car(long, 19.739, 4, false, 0.972)
parking(bend, 1.184, 11.675)
car(bend, 3.855, 2, true, 1.044)
car(bend, 9.179, 2, true, 1.043)
paving.push({
  ring: [...corner.slice(4), bend(0.247, 8.396), bend(11.097, 8.396), short(19.879, 8.396)],
  finish: buff,
  y: -0.039,
})
strip(short, 4.306, 20.371, 4.421, 6.664, buff, -0.033)
strip(short, 14.049, 20.334, 4.528, 6.574, grass, -0.021)
strip(short, 8.562, 10.957, 4.698, 6.56, soil, -0.022)
tree(short, 9.721, 5.341, 6.224, 3.74)
parking(short, 22.882, 28.769)
car(short, 25.754, 6, true, 1.032)
strip(short, 28.769, 33.197, 4.425, 6.665, grass, -0.044)
tree(short, 31.158, 5.21, 5.877, 3.201)
parking(short, 38.134, 46.625)
car(short, 41.625, 4, false, 0.983)
strip(short, 46.625, 51.349, 4.385, 6.665, grass, -0.044)
tree(short, 48.684, 5.537, 4.635, 2.151)
parking(short, 51.349, 56.822)

export const lamps: [point: Vec2, yaw: number, height: number][] = [
  [long(14.219, 7.614), -1.493, 7.332],
  [[-961.869, 3914.663], -1.468, 8.154],
  [rear(0.966, -22.484), storeYaw + Math.PI / 2, 6.558],
]
for (const [i, [p, , height]] of lamps.entries()) columns.push(['column-' + i, post(p, 0.175), height])

export const yards: Yard = { paving, edges, shrubs, bins, cars }
const { walls, solids } = guards(yards)
for (const [i, line] of frontRails.entries()) walls.push(['rail-' + i, line, 0.073, 1.019])
export default {
  bounds: [-970, 3867, -909, 3975],
  homes: ['w502718607', 'w502718608', 'w502718609', 'w502718611', 'w531236360', 'w531236361'],
  walls,
  solids: [...solids, ...columns],
  trees,
} satisfies PlacePlan
