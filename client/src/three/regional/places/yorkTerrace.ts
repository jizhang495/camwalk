import type { Kit } from '../../kit'
import { terrain } from '../../kit'
import { coat } from '../homeFinish'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, gardenWall, lampColumn, shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { drive, gate, kerbs, lamp, line, lines, mouth, wall, wallEnd } from './plans/yorkTerrace'

// York Terrace: kerbs, yellow lines on the west side, the garden wall south of 2, and the
// shrubs in front of 23 to 35.
//
// The wall, a lamp in front of it and the lines: https://www.geograph.org.uk/photo/6682819
// (2020). The shrubs beside the doors of 23 to 29 and the bins between them:
// https://www.rightmove.co.uk/properties/168476345 (2025) and .../150158363 (2024).
// Estimated: the kerbs to about 0.3 m, the gate in the wall, and the shrubs at 31 to 35.
const sides = {
  [-1]: kerbOf(kerbs[-1], [mouth], [drive]),
  1: kerbOf(kerbs[1], [], []),
} as Record<-1 | 1, ReturnType<typeof kerbOf>>

const brick = coat('gault:#b3a071').tint,
  worn = coat('gault:#a08d62').tint

/** Metres along the way and the size of each shrub. The doors stand between them. */
const shrubs: [s: number, size: number][] = [
  [85.6, 1.25],
  [90, 1.3],
  [91.6, 1.1],
  [95.6, 1.2],
  [101, 1.35],
  [107.6, 1.2],
  [114.6, 1.1],
  [123.6, 1.25],
]

function boards(k: Kit) {
  along(k, gate, 3, (size) => {
    k.box(0, 0.95, 0, size, 1.86, 0.05, 'plank:#7a6750')
    for (const x of [-size / 2, size / 2]) k.box(x, 0.98, 0, 0.1, 2.1, 0.12, 'matte:#6b5a46')
  })
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, sides[1])
    kerbside(k, f, index, section, -1, sides[-1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, 'w3987067', kerbs, lines, [], sides)
    yield
    terrain(k, () => {
      for (const part of [wall, wallEnd]) gardenWall(k, part, 2, brick, worn)
      boards(k)
    })
    // The arm reaches over the road, which is west.
    lampColumn(k, ...lamp.at, Math.atan2(lamp.along[1], -lamp.along[0]), 6)
    yield
    for (const [s, size] of shrubs) shrub(k, ...line(s, -5.2).at, size, s % 2 > 1 ? '#5d7f45' : '#6d8a4a')
  },
}
export default place
