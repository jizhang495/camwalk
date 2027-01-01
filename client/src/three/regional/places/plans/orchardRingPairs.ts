import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Edge, type Yard } from '../../yardPlan'

// The footprint survey runs up to the pavement. All four pairs actually
// stand behind short drives. Work outwards from each shared downpipe.
export const yaw = Math.atan2(-2.3, 7)
const f = frameAt([-259.2, -3180.3], yaw)
export const head = 2.376
export const projection = 1.109
export const bayWidth = 2.636
export const passWidth = 2.961
export const pier = 0.316
const edges: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
function quad(a: number, b: number, z: number, end: number) {
  return [f(a, z), f(b, z), f(b, end), f(a, end)]
}
function span(a: number, b: number, z: number, end: number) {
  return quad(Math.min(a, b), Math.max(a, b), z, end)
}
function house(start: number, end: number, front: number, tall: boolean, open: boolean, colour: string) {
  const hand = Math.sign(end - start)
  const left = Math.min(start, end),
    right = Math.max(start, end)
  const back = front - (tall ? 8.089 : 8.471)
  const edge = end - hand * bayWidth
  const shell = quad(left, right, front, back)
  const bay = span(end, edge, front + projection, front)
  const main = start + (open ? passWidth * hand : 0)
  const mid = span(main, end, front, back)
  const ring =
    hand === 1
      ? [mid[0], bay[3], bay[0], bay[1], mid[2], mid[3]]
      : [bay[0], bay[1], bay[2], mid[1], mid[2], mid[3]]
  const drive = span(start, start + passWidth * hand, front, back)
  const column = span(start, start + pier * hand, front, back)
  const cut = {
    corners: 4,
    ring: ring.flat(),
    ...(open
      ? {
          parts: [column.flat()],
          above: [[head, 9.21, drive.flat()]] as [number, number, number[]][],
        }
      : {}),
  }
  const rear = -18.314
  const fence = (...line: Vec2[]) => edges.push({ kind: 'board', line, height: 1.828, tint: '#826753' })
  fence(f(end, back), f(end, rear), f(start, rear))
  if (open || (tall && hand === 1)) fence(f(start, rear), f(start, open ? back - 1.633 : back))
  if (open) {
    // The through bays stop at private rear gates. The approach and
    // soffit remain clear, including when vehicles are absent.
    const x = start + passWidth * hand
    fence(f(start, back), f(start, back - 1.633), f(x, back - 1.633), f(x, back))
    paving.push({ ring: span(start, x, front - 0.044, back - 1.784), finish: 'aggregate:#746861', y: -0.009 })
  }
  // The pavement fans away from the houses towards No. 21. Let the
  // aprons meet its back edge, including the two open drives.
  const verge = front + (start < 0 ? 2.496 : start === 0 ? 3.175 : 3.821)
  paving.push(
    {
      ring: span(start, start + 3.133 * hand, front - 0.044, verge),
      finish: 'aggregate:#937965',
      y: -0.007,
    },
    { ring: span(start + 3.133 * hand, end, front - 0.097, verge), finish: 'flags:#c3ad8a', y: -0.012 },
    {
      ring: span(main + hand * 0.089, end - hand * 0.089, back + 0.049, back - 1.914),
      finish: 'flags:#aa9880',
      y: -0.009,
    }
  )
  return { cut, shell, bay, column, drive, mid, hand, open, tall, colour }
}
export const homes: Record<string, ReturnType<typeof house>> = {
  w552133303: house(-16.761, -24.224, -3.826, true, false, 'enamel:#434d4e'),
  w721248101: house(-16.761, -9.393, -3.826, true, false, 'enamel:#e6e5d9'),
  w721248102: house(0, -7.463, -3.617, false, false, 'enamel:#182e51'),
  w721248103: house(0, 7.368, -3.617, false, true, 'enamel:#1c354f'),
  w721248104: house(16.95, 9.456, -3.627, false, true, 'enamel:#656e74'),
  w721248105: house(16.95, 24.413, -3.627, false, false, 'enamel:#2c2828'),
  w721248106: house(33.204, 25.835, -3.929, true, false, 'enamel:#212128'),
  w721248107: house(33.204, 40.698, -3.929, true, false, 'enamel:#eeeade'),
}
export const orchardRingDrives = Object.fromEntries(Object.entries(homes).map(([id, h]) => [id, h.cut]))
export const lamps = [f(7.69, -1.764), f(28.224, -1.393)]
export const garden: Yard = {
  paving,
  edges: [
    ...edges,
    {
      kind: 'privet',
      line: [f(-6.937, -2.182), f(-5.307, -2.179)],
      depth: 0.488,
      height: 0.613,
      tint: '#6f7634',
    },
    {
      kind: 'leaves',
      line: [f(5.421, -1.763), f(6.944, -1.767)],
      depth: 0.733,
      height: 0.773,
      tint: '#85803d',
    },
    {
      kind: 'leaves',
      line: [f(9.876, -1.742), f(11.447, -1.751)],
      depth: 0.726,
      height: 0.548,
      tint: '#747941',
    },
    {
      kind: 'privet',
      line: [f(13.855, -2.907), f(13.852, -1.964)],
      depth: 0.343,
      height: 0.69,
      tint: '#738347',
    },
    {
      kind: 'privet',
      line: [f(26.445, -2.161), f(27.048, -2.145)],
      depth: 0.591,
      height: 0.713,
      tint: '#714936',
    },
    {
      kind: 'leaves',
      line: [f(40.156, -2.191), f(39.28, -2.201)],
      depth: 0.61,
      height: 0.452,
      tint: '#56533d',
    },
  ],
  shrubs: [
    [...f(-7.097, -1.721), 0.49, '#b95f40'],
    [...f(28.318, -2.28), 0.502, '#694939'],
    [...f(30.145, -2.184), 0.553, '#495d37'],
  ],
  bins: [[...f(25.145, -3.037), yaw, '#3c4241']],
}
const { walls, solids } = guards(garden)
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.131), 5.643])
export default {
  homes: Object.keys(homes),
  walls,
  solids,
  bounds: [-283, -3206, -214, -3167],
} satisfies PlacePlan
