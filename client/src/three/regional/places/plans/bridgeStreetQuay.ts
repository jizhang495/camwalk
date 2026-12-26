import type { PlacePlan } from '../../places'
import { backs, bollards, hoops, kerbs, kiosk, lamps, long, post, shelter } from '../../bridgeWestPlan'
import { boxAt, offsetAt, type Offsets } from '../../laidStreet'

// Bridge Street between Magdalene Bridge and Portugal Place. Its figures and
// their photographs stand in bridgeWestPlan.ts.
type Kerb = [s: number, kerb: number, back: number][]
// The mapped ways run in different directions, so each takes its part of the street.
const ways: [id: string, from: number, to: number][] = [
  ['w24443713', 81.3, 0],
  ['w4604368', 99.2, 81.3],
  ['w3992999', 99.2, long],
]
const nearest = (s: number): Offsets => (s > 80 ? backs.church : backs.shops)
const side = (from: number, to: number, left: boolean): Kerb => {
  const n = Math.max(2, Math.ceil(Math.abs(to - from) / 6))
  const shops = left === to > from
  return Array.from({ length: n + 1 }, (_, i) => {
    const s = from + ((to - from) * i) / n
    const [kerb, back] = shops ? [kerbs.shops, nearest(s)] : [kerbs.college, backs.college]
    return [Math.abs(s - from), Math.abs(offsetAt(kerb, s)), Math.abs(offsetAt(back, s))]
  })
}
const mid = (a: [number, number], b: [number, number]): [number, number] => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
]

export default {
  bounds: [-69, -642, 32, -543],
  ways: ways.map(([id]) => id),
  unraised: ways.map(([id]) => id),
  kerbs: Object.fromEntries(
    ways.map(([id, from, to]) => [id, { [-1]: side(from, to, true), 1: side(from, to, false) }])
  ) as PlacePlan['kerbs'],
  solids: [
    ...bollards.map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p, 0.18), 1.05]),
    ...lamps.map(({ at }, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(at, 0.2), 7]),
    ['shelter', boxAt(mid(...shelter), kiosk.yaw, 4.7, 0.9), 2.5],
    ['kiosk', post(kiosk.at, 0.95), 2.5],
    ...hoops.map(({ at, yaw, bikes }, i): [string, ReturnType<typeof post>, number] => [
      'hoop-' + i,
      boxAt(at, yaw, 1.75, bikes > 1 ? 0.8 : 0.6),
      0.95,
    ]),
  ],
} satisfies PlacePlan
