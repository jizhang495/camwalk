import { rigid, type Kit } from '../../kit'
import { paintBirch } from '../birchVerges'
import { cornerKerb } from '../cornerKerb'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import { parked } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import {
  birch,
  cars,
  columns,
  elmCorner,
  gates,
  kerbs,
  lantern,
  lines,
  mouths,
  piers,
  posts,
  side,
  square,
  yard,
} from '../squareGardens'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { paintYard } from '../yardParts'

// The south and east sides of New Square and Jesus Terrace. The photographs stand in
// squareGardens.ts.
type Way = keyof typeof kerbs
const ways = Object.keys(kerbs) as Way[]
const sides = Object.fromEntries(
  ways.map((id) => [
    id,
    { [-1]: kerbOf(kerbs[id][-1], mouths[id][-1], []), 1: kerbOf(kerbs[id][1], mouths[id][1], []) },
  ])
) as Record<Way, Record<-1 | 1, ReturnType<typeof kerbOf>>>
const iron = 'metal:#1f2122'

/** Cast-iron post with a glazed lantern that widens upwards. */
function oldLamp(k: Kit) {
  const [x, z] = lantern
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, side.yaw(2), () => {
      k.cyl(0, 0.35, 0, 0.12, 0.15, 0.8, iron, 10)
      k.cyl(0, 0.78, 0, 0.15, 0.13, 0.08, iron, 10)
      k.cyl(0, 2.3, 0, 0.055, 0.085, 3, iron, 10)
      k.cyl(0, 3.82, 0, 0.1, 0.06, 0.12, iron, 10)
      k.box(0, 3.55, 0, 0.62, 0.035, 0.035, iron)
      k.cyl(0, 4.16, 0, 0.21, 0.12, 0.5, '#d9d6c4', 4)
      for (const a of [0, 1, 2, 3]) {
        const [u, v] = [Math.sin((a * Math.PI) / 2), Math.cos((a * Math.PI) / 2)]
        k.rod(u * 0.12, 3.9, v * 0.12, u * 0.215, 4.42, v * 0.215, 0.014, iron, 4)
      }
      k.cyl(0, 4.53, 0, 0.05, 0.27, 0.22, iron, 4)
      k.cyl(0, 4.72, 0, 0.005, 0.05, 0.18, iron, 6)
    })
  )
}

const place: Place = {
  ribbon(k, f, index, section) {
    const both = sides[f.id as Way]
    kerbside(k, f, index, section, -1, both[-1])
    kerbside(k, f, index, section, 1, both[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    for (const id of ways) kerbMarks(k, id, kerbs[id], lines[id], [], sides[id])
    yield* paintYard(k, yard)
    cornerKerb(k, elmCorner)
    for (const { at, yaw, high } of piers)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          k.box(0, high / 2 - 0.1, 0, 0.34, high + 0.1, 0.34, 'stock:#c6c5b4')
          k.box(0, high - 0.03, 0, 0.42, 0.08, 0.42, 'stone:#bdb5a3')
        })
      )
    yield
    for (const [x, z] of posts)
      rigid(k, k.ground(x, z), () => {
        k.box(x, 0.36, z, 0.12, 0.82, 0.12, 'matte:#25272a')
        k.box(x, 0.79, z, 0.085, 0.05, 0.085, 'matte:#2f3235')
      })
    for (const at of columns) lampColumn(k, ...at, square.yaw(100), 5.2)
    oldLamp(k)
    parked(k, cars)
    yield
    // The silver birch between 15 and 14 Elm Street is far taller than the homes.
    paintBirch(k, birch.at, birch.high)
    for (const { at, yaw, w } of gates)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          k.box(0, 1.03, 0, w - 0.03, 1.98, 0.05, 'enamel:#2b2f33')
          for (let i = 1; i < 18; i++)
            for (const s of [-1, 1])
              k.box(0, 0.06 + i * 0.11, s * 0.033, w - 0.12, 0.045, 0.02, 'enamel:#3b4045', s * 0.5)
        })
      )
  },
}
export default place
