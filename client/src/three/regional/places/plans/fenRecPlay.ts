import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// D08 B202, w367700642 on w94342170. FP 3 (w367700633) runs to
// the east of the hedge. The EA TL4560 1 m terrain and first returns
// locate the mound, climbing frame, log walk and the two hedge lines.
// https://worldofplaygrounds.com/playgrounds/united-kingdom/england/cambridge-6/fen-ditton-recreation-ground/
// The filenames suggest an August 2025 upload. Camera dates are unknown.
// Nos. 2–4 give the relative positions. 7–10 show three separate timber
// frames, 11–16 the trail, boat and slide, 17–18 the bars and net.
// The thinner posts, small seats and hedge ends are estimates.
// https://fenditton-pc.gov.uk/minutes-of-meeting-may-2025/
// Item 2025/103 approved a zip line and seesaw. Their positions are
// uncertain. Leave the field and its approach from the pavilion open.

type Solid = NonNullable<PlacePlan['solids']>[number]
const solids: Solid[] = []
export const yaw = Math.atan2(-37.48, -8.24)
const a = frameAt([3599.57, -2356.19], yaw)
const outline = (id: string, x: number, z: number, width: number, depth: number, height: number) => {
  solids.push([id, plot(a(x, z), yaw, width, depth), height])
}

export const hedge = [
  {
    line: [a(-1.919, 1.116), a(-1.778, -4.433), a(7.007, -4.911), a(23.334, -4.665), a(37.127, -4.235)],
    depth: 1.327,
    height: 1.86,
  },
  {
    line: [a(-1.919, 1.116), a(-1.888, 9.654), a(2.309, 16.97), a(4.304, 20.179), a(2.191, 24.304)],
    depth: 1.448,
    height: 1.827,
  },
]
const tree = a(-1.576, -1.876)
export const seats = [a(6.847, -0.907), a(25.213, -1.191)]
seats.forEach((p, i) => solids.push(['seat-' + i, plot(p, yaw, 1.795, 0.578), 0.916]))
export const table = a(2.113, 1.069)
outline('table', 2.113, 1.069, 1.676, 1.472, 0.78)
export const bin = a(30.51, -1.36)
solids.push(['bin', post(bin, 0.513), 0.945])

export const swings = [
  { at: a(7.145, 18.57), span: 3.451, high: 2.417, spread: 1.164 },
  { at: a(5.7, 13.506), span: 3.101, high: 2.37, spread: 1.12 },
  { at: a(4.302, 8.212), span: 3.39, high: 2.188, spread: 1.079 },
]
export const beam = yaw + 1.823
for (const [i, { at, span, high, spread }] of swings.entries()) {
  const end = frameAt(at, beam)
  for (const sign of [-1, 1]) {
    const label = i + (sign < 0 ? '-left' : '-right')
    solids.push(['pole-' + label, plot(end((sign * span) / 2, 0), beam, 0.159, spread * 2 + 0.128), high])
    if (i !== 1)
      solids.push(['swing-' + label, plot(end(sign * 0.815, 0), beam, 0.522, 0.425), i === 0 ? 0.56 : 0.939])
  }
  if (i === 1) solids.push(['basket', plot(at, beam, 1.16, 1.16), 0.721])
}

export const boat = a(16.52, 20.707)
export const keel = yaw - 0.218
solids.push(['boat', plot(boat, keel, 4.619, 1.184), 0.727], ['mast', post(boat, 0.127), 3.278])
const hull = frameAt(boat, keel)
for (const [i, x] of [-1.32, -0.44, 0.44, 1.32].entries())
  solids.push(['oars-' + i, plot(hull(x, 0), keel, 0.117, 2.935), 0.523])

export const mound = a(20.86, 7.77)
export const run = yaw - 0.829
const earth = frameAt(mound, run)
const wide = 2.681,
  taper = 1.057
solids.push(
  ['bank', plot(mound, run, 2 * wide, 2 * taper), 1.292],
  ['steps', [earth(-taper, -wide), earth(taper, -wide), earth(wide, -taper), earth(-wide, -taper)], 1.177],
  ['slope', [earth(-wide, taper), earth(wide, taper), earth(taper, wide), earth(-taper, wide)], 1.158]
)
solids.push(['slide', plot(earth(0, 3.094), run, 0.582, 1.732), 0.626])

export const bridge = a(10.88, 0.065)
export const logs = a(15.032, -0.047)
outline('rope', 10.88, 0.065, 2.598, 1.065, 1.351)
outline('logs', 15.032, -0.047, 3.519, 0.299, 2.029)
outline('balance', 15.463, 0.679, 2.281, 1.192, 0.527)
export const ramp = a(32.441, 7.279)
outline('platform', 32.441, 7.281, 1.288, 1.153, 2.421)
outline('ramp', 32.441, 8.114, 1.1, 1.129, 1.019)
outline('net', 34.007, 7.203, 2.07, 0.12, 1.801)
outline('pole', 31.333, 7.27, 0.096, 0.096, 2.465)
outline('bars', 32.46, 3.765, 1.287, 0.127, 2.381)
outline('rungs', 33.038, 5.109, 0.136, 2.789, 1.388)
outline('rail', 30.776, 4.195, 2.054, 0.144, 1.566)

export const rockers = [a(11.707, 9.99), a(10.834, 6.295)]
rockers.forEach((p, i) => solids.push(['rocker-' + i, plot(p, yaw, 0.412, 0.811), 0.943]))

export default {
  bounds: [3570, -2362, 3607, -2317],
  trees: [[tree[0], tree[1], 7.952, 5.271]],
  walls: hedge.map(({ line, depth, height }, i) => ['bush-' + i, line, depth, height]),
  solids,
} satisfies PlacePlan
