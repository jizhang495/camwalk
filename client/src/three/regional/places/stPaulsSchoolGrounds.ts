import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { bar } from '../hillsVillas'
import type { Place } from '../placePainters'
import { alongParts, boardFence, pave } from '../placeParts'
import plan, { at } from './plans/stPaulsSchoolGrounds'

// St Paul's CofE Primary School, Coronation Street. The 2012 appraisal
// places the playground by Russell Court. The school describes playground
// games in 2025–26. Estimate the hard surfaces, play markings, green
// railings and screened sides. The entrance lines up with the modelled
// canopy and stays separate from the play areas.
// https://www.greatercambridgeplanning.org/media/oi2fbcnx/new-town-and-glisson-road-conservation-area-appraisal.pdf#page=21
// https://www.stpauls.cambs.sch.uk/healthy-school/
const steel = 'metal:#31534d',
  asphalt = 'asphalt:#aaa6a0',
  white = 'marking:#e4e1cd',
  yellow = 'marking:#e2bc58'

// Grade each panel between its posts. Use the existing triangular
// bars without projecting every narrow face onto the terrain mesh.
function* railings(k: Kit, line: Vec2[], h: number) {
  yield* alongParts(k, line, 5.2, (w) => {
    const left = k.ground(-w / 2, 0),
      right = k.ground(w / 2, 0),
      slope = (right - left) / w
    rigid(k, (left + right) / 2, () => {
      const span = Math.hypot(w, right - left)
      for (const y of [0.14, h - 0.09]) k.box(0, y, 0, span, 0.047, 0.045, steel, 0, 0, Math.atan(slope))
      const panels = Math.max(1, Math.round(w / 2.6)),
        n = Math.round(w / panels / 0.16)
      for (let i = 0; i < panels * n; i++) {
        const x = w * (i / (panels * n) - 0.5),
          y = slope * x
        if (i % n === 0) k.box(x, y + h / 2 - 0.05, 0, 0.08, h + 0.1, 0.08, steel)
        else bar(k, x, y + 0.08, y + h - 0.035, 0, steel)
      }
    })
  })
}

function games(k: Kit) {
  const mark = (l: number, r: number, a: number, b: number, tint = white) =>
    pave(k, [at(l, a), at(r, a), at(r, b), at(l, b)], -0.016, tint)
  // Four square and a hopping grid behind the street railings.
  for (const u of [-19, -17, -15]) mark(u, u + 0.06, -21.3, -17.24, yellow)
  for (const v of [-21.3, -19.3, -17.3]) for (const u of [-19, -17]) mark(u + 0.06, u + 2, v, v + 0.06, yellow)
  for (let i = 0; i < 7; i++) {
    const x = -8.4 + i * 0.65
    if (i % 2) {
      mark(x, x + 0.58, -19.93, -19.35, 'marking:#719eae')
      mark(x, x + 0.58, -19.28, -18.7, 'marking:#bd7253')
    } else mark(x, x + 0.58, -19.61, -19.03, yellow)
  }

  // A simple divided court. Leave the separate mapped grass pitch alone.
  for (const x of [-18, -3.5, 11]) mark(x, x + 0.08, 27, 42.08)
  for (const v of [27, 42]) for (const x of [-18, -3.5]) mark(x + 0.08, x + 14.5, v, v + 0.08)
}

export default {
  *paint(k) {
    // Turn from the back of the footway to the existing pair of doors.
    pave(
      k,
      [
        at(7.59, -24.35),
        at(11.72, -24.62),
        at(11.55, -23.1),
        at(13.4, -21.21),
        at(13.4, -13.72),
        at(6.25, -13.72),
        at(6.25, -21.3),
        at(7.76, -23.15),
      ],
      -0.028,
      'flags:#cdc5b4'
    )
    pave(k, [at(-23.2, -22.25), at(5.6, -22), at(5.6, -16), at(-20.8, -16), at(-23.5, -17.6)], -0.03, asphalt)
    yield
    pave(
      k,
      [at(-22.3, 15), at(-16.1, 15), at(-16.1, 21.7), at(14.1, 21.7), at(14.1, 46.5), at(-22.3, 46.5)],
      -0.03,
      asphalt
    )
    games(k)
    yield
    for (const [name, line, , height] of plan.walls) {
      if (name === 'boards') boardFence(k, line, height - 0.1, '#80785e')
      else yield* railings(k, line, height)
      yield
    }
  },
} satisfies Place
