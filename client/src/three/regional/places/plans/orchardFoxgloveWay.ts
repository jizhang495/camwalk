import { house } from '../../orchardFoxgloveBay'
import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// The mapped street edge includes the shallow front gardens. Keep the
// approaches in front of the off-white bays, including the bend at No. 11.
const turn = frameAt([-17.899, -3276.687], 1.078)
const verge = frameAt([-12.369, -3286.541], 1.773)
const end = frameAt([-17.85, -3314.255], 1.632)
const lane = frameAt([-17.346, -3325.004], 1.692)
const seam = turn(11.556, 0),
  inner = turn(9.131, -6.7)
const step = lane(0, -1.18)
const annex = [lane(15.15, -6.7), lane(19.69, -6.7), lane(19.69, -9.14), lane(15.15, -9.14)]
export const plots: Record<string, ReturnType<typeof house>> = {
  w262206607: house([turn(0, 0), seam, inner, turn(0, -6.7)], 1, 'left'),
  w262206608: house([seam, verge(10.54, 0), verge(10.54, -6.7), inner], -1),
  w262206609: house([verge(10.54, 0), verge(21.19, 0), verge(21.19, -6.7), verge(10.54, -6.7)], 1, 'right'),
  w262206610: house([end(0, 0), step, lane(0, -7.88), end(0, -6.7)], -1, 'left'),
  w262206611: house([lane(0, 0), lane(10.03, 0), lane(10.03, -6.7), lane(0, -6.7)], 1, 'left'),
  w262294710: house([lane(10.03, 0), lane(20.54, 0), lane(20.54, -6.7), lane(10.03, -6.7)], -1, 'right', annex),
}
export const orchardFoxgloveWayWalls = Object.fromEntries(
  Object.entries(plots).map(([id, p]) => [id, { corners: 4, ring: p.ring.flat() }])
)

const paving: NonNullable<Yard['paving']> = []
const edges: NonNullable<Yard['edges']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
function court(
  f: Frame,
  l: number,
  r: number,
  far: number,
  near = 0,
  finish = 'herringbone:#b4a082',
  y = -0.012
) {
  paving.push({ ring: [f(l, far), f(r, far), f(r, near), f(l, near)], finish, y })
}
function fence(...line: Vec2[]) {
  edges.push({ kind: 'board', line, height: 1.79, tint: '#90684d' })
}
function bed(f: Frame, l: number, r: number, z: number, h = 0.63, tint = '#597146') {
  edges.push({ kind: 'leaves', line: [f(l, z), f(r, z)], height: h, depth: 0.691, tint })
}
function cluster(f: Frame, u: number, z: number, col: string) {
  shrubs.push(
    [...f(u - 0.51, z), 0.77, col],
    [...f(u, z + 0.26), 0.842, '#8c9f4c'],
    [...f(u + 0.48, z - 0.12), 0.69, col]
  )
}
court(turn, 0, 11.56, 0.93)
court(verge, 0.34, 21.18, 1.21)
court(verge, 4.71, 6.08, 2.82, 1.17)
court(verge, 7.86, 17.19, 5.2, 1.16)
court(verge, 21.17, 23.32, 6.61, -3.91, 'flags:#baad95')
court(end, 0, 10.56, 2.82)
court(end, 7.05, 10.45, 6.24, 2.76)
court(lane, 0.05, 10.27, 2.76)
court(lane, 10.27, 20.55, 0.967)
court(lane, 13.4, 14.89, 1.73, 0.934)
paving.push({
  ring: [
    end(-0.01, 2.81),
    end(10.54, 2.81),
    lane(6.3, 2.76),
    lane(6.3, 4.23),
    end(10.5, 6.48),
    end(-0.01, 6.43),
  ],
  finish: 'herringbone:#af9d83',
  y: -0.02,
})

// Enclosed rear gardens. The narrow public-facing path at No. 15
// reaches the black gate, with the red bridge visible beyond it.
export const rails = [
  [turn(0, 0.04), turn(-3.66, 0.04), turn(-3.66, -5.42)],
  [verge(21.22, -3.88), verge(23.28, -3.88), verge(23.28, -6.32)],
  [verge(23.28, -6.32), end(0, -6.31)],
]
fence(
  turn(0, -6.7),
  turn(0, -12.7),
  turn(7.08, -12.7),
  verge(10.54, -12.53),
  verge(21.19, -12.53),
  verge(21.19, -6.7)
)
fence(turn(7.08, -12.7), inner)
fence(verge(10.54, -6.7), verge(10.54, -12.53))
fence(
  end(0, -6.7),
  end(0, -11.92),
  lane(0, -12.87),
  lane(10.03, -12.87),
  lane(20.54, -12.87),
  lane(20.54, -6.7)
)
fence(lane(0, -7.88), lane(0, -12.87))
fence(lane(10.03, -6.7), lane(10.03, -12.87))
bed(turn, -3.28, -0.3, -0.47, 0.91)
bed(verge, 1.81, 3.571, 1.52)
bed(verge, 8.12, 13.36, 5.44, 0.48)
bed(verge, 13.44, 21.54, 5.53, 0.52, '#64783c')
bed(verge, 17.721, 20.87, 1.38, 0.52, '#8d5239')
bed(end, 0.51, 3.484, 1.63, 0.69)
edges.push({
  kind: 'leaves',
  line: [lane(6.811, 1.014), lane(10.726, 0.791), lane(13.355, 0.739)],
  height: 0.665,
  depth: 0.378,
  tint: '#627744',
})
cluster(lane, 16.05, 0.386, '#859749')
cluster(verge, 3.45, 1.62, '#688245')
cluster(verge, 17.88, 4.92, '#844d3b')
export const lamps = [verge(1.17, 1.43), verge(25.28, 2.01), lane(9.12, 2.01)]
export const garden: Yard = {
  edges,
  paving,
  shrubs,
  bins: [
    [...turn(-0.456, 0.547), 1.078, '#42433a'],
    [...turn(-1.22, 0.521), 1.078, '#354f79'],
    [...verge(13.57, 0.488), 1.773, '#45433b'],
    [...verge(14.257, 0.498), 1.773, '#354f79'],
    [...verge(14.96, 0.485), 1.773, '#416044'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, line] of rails.entries()) walls.push(['fence-' + i, line, 0.074, 1.54])
for (const [i, at] of lamps.entries()) solids.push(['lamp-' + i, post(at, 0.117), 5.21])
export default {
  homes: Object.keys(plots),
  bounds: [-33, -3346, -7, -3272],
  walls,
  solids,
  trees: [
    [...verge(8.51, 5.65), 4.32, 2.8],
    [...verge(21.08, 4.68), 4.34, 2.74],
  ],
} satisfies PlacePlan
