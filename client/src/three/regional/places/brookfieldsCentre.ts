import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length } from '../../streetPlan'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { board, front, grit, kerbs, lines, tarmac, totem, yard } from './plans/brookfieldsCentre'

// Round Brookfields Health Centre.
// The front, its paved strip and kerb, grit bin, low hedge and the board on two posts:
// https://www.geograph.org.uk/photo/5366784 (27 April 2017). The words are those of that day.
// Limes, both hedges, the board and the narrow sign: https://www.geograph.org.uk/photo/7896769
// (10 October 2024) and https://www.geograph.org.uk/photo/6994180 (18 October 2021).
const tar = 'asphalt:#b9b4ac',
  slabs = 'flags:#c4bcae',
  stone = 'stone:#b1aca1',
  white = 'marking:#dcdacf',
  blue = '#2263b4'

const letters = { font: 'Arial,sans-serif', weight: 700, border: false }

function practiceBoard(k: Kit) {
  const { at, yaw, wide } = board
  stand(k, at, yaw, () => {
    for (const s of [-1, 1]) k.box((s * (wide - 0.22)) / 2, 1.15, 0, 0.12, 2.5, 0.09, '#1d3f78')
    k.box(0, 1.98, 0.02, wide, 0.92, 0.07, '#eceeef')
    k.sign(0, 1.72, 0.0575, wide - 0.02, 0.38, 'Brookfields Medical Practice', blue, '#ffffff', 0, {
      ...letters,
      height: 0.42,
    })
    k.box(wide * 0.31, 2.27, 0.058, 0.34, 0.14, 0.006, blue)
    k.sign(wide * 0.31, 2.27, 0.0625, 0.32, 0.13, 'NHS', blue, '#ffffff', 0, { ...letters, height: 0.8 })
  })
  stand(k, totem.at, totem.yaw, () => {
    k.box(0, 1.02, 0, 0.48, 2.1, 0.1, blue)
    k.box(0, 1.66, 0.052, 0.44, 0.6, 0.01, '#eceeef')
  })
  stand(k, grit.at, grit.yaw, () => {
    k.box(0, 0.36, 0, 1.1, 0.74, 0.74, '#c8a83a')
    k.box(0, 0.79, 0, 1.16, 0.14, 0.82, '#d3b444', 0.08)
  })
}

const place: Place = {
  *paint(k) {
    for (const ring of tarmac) {
      pave(k, ring, -0.012, tar)
      yield
    }
    pave(k, front, 0.004, slabs)
    for (const line of kerbs) along(k, line, 0.92, (size) => k.box(0, -0.02, 0, size - 0.01, 0.09, 0.13, stone))
    yield
    for (const [a, b] of lines) {
      const d = length(a, b),
        [u, v] = [((b[1] - a[1]) / d) * 0.045, ((a[0] - b[0]) / d) * 0.045]
      const ring: Vec2[] = [
        [a[0] - u, a[1] - v],
        [b[0] - u, b[1] - v],
        [b[0] + u, b[1] + v],
        [a[0] + u, a[1] + v],
      ]
      pave(k, ring, -0.006, white)
    }
    yield
    practiceBoard(k)
    yield* paintYard(k, yard)
  },
}
export default place
