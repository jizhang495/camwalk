import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import { at, curve, door, high, line, low, pier, piers, sweep, thick } from './plans/brookfields'

// Garden wall of Brookfields Hospital: tall beside the Mill House with a red door, then
// a curve down to a low wall under the pines and two piers at the drive.
// From the west, 2013:
// https://capturingcambridge.org/mill-road-area/mill-road/isolation-hospital/
// David Gruar, 28 August 2005 (piers and tarmac), https://www.geograph.org.uk/photo/44555
// N Chadwick, 19 February 2016 (the board), https://www.geograph.org.uk/photo/4952427
// The lengths were measured along the wall in these views. The planting behind it is an
// estimate.
const brick = coat('gault:#a59674').tint,
  coping = coat('brick:#63544c').tint,
  blue = '#1f56a5'

const place: Place = {
  *paint(k: Kit) {
    for (const [from, to] of [
      [door.to, -0.02],
      [-7, door.from],
    ])
      gardenWall(k, line(from, to), high, brick, coping, thick)
    gardenWall(k, line(-24.45, sweep.at(-1)![0]), low, brick, coping, thick)
    yield
    // Each short piece of the sweep has a sloping cap.
    for (let i = 1; i < sweep.length; i++) {
      const [[u, y], [s, h]] = [sweep[i - 1], sweep[i]]
      along(k, line(s, u), 1, (size) => {
        const mean = Math.min(y, h)
        k.box(0, mean / 2 - 0.15, 0, size + 0.005, mean + 0.3, thick, brick)
        const rise = y - h
        // The high end lies to the east.
        k.box(0, (y + h) / 2 + 0.02, 0, Math.hypot(size, rise) + 0.02, 0.07 + rise * 0.3, thick + 0.06, coping, 0, 0, Math.atan2(rise, size))
      })
    }
    gardenWall(k, curve.map((p) => at(...p)), low, brick, coping, thick)
    yield
    for (const p of piers) {
      const [x, z] = at(...p)
      terrain(k, () =>
        k.at(x, 0, z, yawOf(at(0, 0), at(1, 0)), () => {
          k.box(0, 0.68, 0, 2 * pier, 1.66, 2 * pier, brick)
          k.box(0, 1.55, 0, 2 * pier + 0.1, 0.1, 2 * pier + 0.1, coping)
          k.box(0, 1.63, 0, 2 * pier + 0.02, 0.07, 2 * pier + 0.02, coping)
        })
      )
    }
    // Door flush with the wall under a brick lintel.
    along(k, line(door.from, door.to), 2, (size) => {
      k.box(0, door.high / 2, 0, size, door.high + 0.04, 0.07, '#5b2f2c')
      for (let i = 1; i < 6; i++) k.box(-size / 2 + (i * size) / 6, door.high / 2, 0.037, 0.012, door.high, 0.006, '#3d1f1d')
      k.box(size / 2 - 0.12, 1.02, 0.05, 0.05, 0.12, 0.04, '#23201f')
      k.box(0, (door.high + high) / 2 + 0.01, 0, size, high - door.high, thick, brick)
      k.box(0, high + 0.03, 0, size, 0.06, thick + 0.06, coping)
    })
    yield
    // Board on two posts behind the wall, facing the traffic from the town.
    const [x, z] = at(-25.9, 0.75)
    const front: Vec2 = at(-31, -5)
    const yaw = Math.atan2(front[0] - x, front[1] - z)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        for (const s of [-1, 1]) k.box(s * 0.52, 1.15, -0.03, 0.08, 2.4, 0.06, blue)
        k.box(0, 1.93, 0.02, 1.3, 0.34, 0.04, blue)
        k.box(0, 2.3, 0.02, 1.3, 0.4, 0.04, '#eef0f0')
        k.box(0.44, 2.36, 0.045, 0.24, 0.1, 0.01, blue)
        k.sign(0, 1.92, 0.046, 1.2, 0.2, 'Brookfields Hospital', 'transparent', '#f2f4f4', 0, {
          font: 'Arial,Helvetica,sans-serif',
          weight: 700,
          height: 0.82,
          border: false,
          pixelsPerMetre: 420,
        })
      })
    )
    // Grass under the pines.
    const strip = (v0: number, v1: number, u0: number, u1: number) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]
    const n = 6,
      long = 25
    for (let i = 0; i < n; i++)
      pave(k, strip(0.15, 4.3, -25.6 + (i * long) / n, -25.6 + ((i + 1) * long) / n), 0.012, 'grass:#8a8f5c')
    yield
    // Tarmac between the drive, the low building and the ward, as in 2005 and 2010.
    for (const ring of [
      [
        [-32, 2.4],
        [-24.3, 2.4],
        [-24.1, 13.4],
        [-32, 13.4],
      ],
      [
        [-32, 13.4],
        [-7, 13.1],
        [-7, 18.8],
        [-27, 18.8],
      ],
      [
        [-27, 18.8],
        [-20.3, 18.8],
        [-19.2, 26.6],
        [-23, 26.6],
      ],
    ] as Vec2[][])
      pave(k, ring.map((p) => at(...p)), -0.02, 'asphalt:#a9a59d')
  },
}
export default place
