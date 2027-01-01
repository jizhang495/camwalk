import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../homeFinish'
import { garageDoor, pipe } from '../orchardFacades'
import { bentRoof } from '../orchardSweetpeaBends'
import { stock } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, ranges } from './plans/orchardButtercupYards'

const clay = 'plain:#8d735b'
const boards = 'enamel:#3b3738'

function court(k: Kit, site: Feature) {
  const [front, bays, h, top, turn] = ranges[site.id]
  const start = turn ? (front + 1) % 4 : front
  const ordered = site.points.slice(start).concat(site.points.slice(0, start))
  bentRoof(k, ordered, h, top, stock.tint, clay, 'both')
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if ((i + start) % 2 === 0) k.box(0, h - 0.053, 0.086, w + 0.237, 0.107, 0.172, 'metal:#534941')
    if (i !== front) return
    const step = w / bays
    for (let j = 0; j < bays; j++)
      garageDoor(k, (j - (bays - 1) / 2) * step, Math.min(2.467, step - 0.456), boards)
    pipe(k, -w / 2 + 0.102, h)
    if (bays > 1) pipe(k, w / 2 - 0.107, h)
  })
}

export default {
  homes: Object.fromEntries(Object.keys(ranges).map((id) => [id, court])),
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
