import { rigid, type Kit } from '../../kit'
import { archedSash, spandrels } from '../defrevilleParts'
import { blockPlans } from '../homeBlockPlan'
import { coat, face, flat } from '../homeFinish'
import type { Place } from '../placePainters'
import { alongParts, hedge } from '../placeParts'
import { arch, ring } from '../tenisonMasonry'
import { hedges } from './plans/brooklandsCourt'

// Brooklands Court, Mr Ignavy, 21 February 2009.
// https://www.geograph.org.uk/photo/1648294
// The low curved lead hood below the stair light projects over the door.
// Estimate its depth, brackets and the spacing of the landing rails.
function hood(k: Kit, x: number, spring: number) {
  const cap = { x, w: 2.2, sill: 0, head: spring + 0.51, rise: 0.51 }
  const inner = ring(cap).slice(2),
    outer = ring(cap, 0.072).slice(2)
  const lead = coat('zinc:#747a7d'),
    lining = flat('#c5bfb0')
  const out = 0.94
  for (let i = 1; i < outer.length; i++) {
    const a = outer[i - 1],
      b = outer[i],
      c = inner[i],
      d = inner[i - 1]
    const uv: [number, number][] = [
      [a[0], 0],
      [b[0], 0],
      [b[0], out],
      [a[0], out],
    ]
    face(
      k,
      [
        [...a, 0],
        [...b, 0],
        [...b, out],
        [...a, out],
      ],
      lead,
      uv
    )
    face(
      k,
      [
        [...c, 0],
        [...d, 0],
        [...d, out],
        [...c, out],
      ],
      lining,
      uv
    )
    face(
      k,
      [
        [...a, out],
        [...b, out],
        [...c, out],
        [...d, out],
      ],
      lead,
      [a, b, c, d]
    )
  }
  for (const u of [x - 1.12, x + 1.12]) {
    k.box(u, spring, out / 2, 0.106, 0.09, out, lead.tint)
    k.rod(u, spring - 0.39, 0, u, spring - 0.035, 0.75, 0.024, 'metal:#494943', 6)
  }
}

export default {
  *paint(k) {
    const { frame, datum, volumes, options } = blockPlans.get('w171042095')!
    const front = volumes[0].walls.find((w) => w.source.includes(14))!
    const stair = front.openings.find((o) => o.letter === 'g')!
    const door = front.openings.find((o) => o.letter === 'D')!
    const { x, low, top, w } = stair
    const hole = { x, w, sill: low, head: top, rise: w / 2 }
    const wood = options.frame!,
      wall = coat(options.wall!)
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        // Fit the arch inside the two-storey reveal of the shared stair bay.
        spandrels(k, hole, wall, 0.021)
        archedSash(k, hole, -0.021, wood, 3, false)
        arch(k, hole, 0.086, wall.tint)
        for (const y of [low + 1.33, low + 1.73, low + 3.08, top - w / 2])
          k.box(x, y, 0.012, w, 0.064, 0.052, wood)
        k.box(x, low - 0.06, 0.042, w + 0.16, 0.12, 0.15, options.sill!)
        hood(k, door.x, door.top + 0.025)
      })
    )
    yield
    const iron = 'enamel:#343631'
    for (const line of hedges) {
      hedge(k, line, 1.57, 0.84, '#606b3e')
      // The ironwork is mostly concealed by the hedge in summer. Run it
      // on the road side, inside the same boundary, with a gap at the drive.
      yield* alongParts(k, line, 2.25, (w) => {
        for (const y of [0.13, 0.91]) k.box(0, y, 0.44, w, 0.024, 0.023, iron)
        const count = Math.round(w / 0.157)
        for (let i = 0; i < count; i++) {
          const x = ((i + 0.5) / count - 0.5) * w
          k.box(x, 0.47, 0.44, 0.015, 1.04, 0.015, iron)
        }
      })
    }
  },
} satisfies Place
