import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { road } from '../kerbside'
import { narrowRibbon } from '../narrowRibbon'
import { stand } from '../parkerFurniture'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bench as timberBench } from '../wychfieldParts'
import {
  adam,
  bays,
  bench,
  bollards,
  cars,
  corner,
  cycle,
  cycleBlocks,
  drives,
  greenBench,
  greenShrubs,
  john,
  junction,
  kerbs,
  lamps,
  mouths,
  strips,
  warning,
  yellow,
  zone,
} from './plans/adamEveStreet'

// Roads, kerbs, bays and furniture of Adam and Eve Street and Dover Street. plans/adamEveStreet.ts has the sources.
const streets = narrowRibbon(kerbs, mouths, drives)
const blocks = 'setts:#aa9f90',
  tarmac = 'asphalt:#a39d94',
  grey = 'metal:#8f9495'

/** Paints with stone blocks in place of tarmac, a little higher where both meet. */
function inBlocks(k: Kit, rise: number, paint: () => void) {
  const plain = k.tri,
    own = Object.hasOwn(k, 'tri')
  k.tri = (a, b, c, finish, uv, shade) => {
    const laid = finish === road
    const up = ([x, y, z]: typeof a): typeof a => [x, y + rise, z]
    plain.call(k, up(a), up(b), up(c), laid ? blocks : finish, laid ? [a, b, c].map(([x, , z]): Vec2 => [x, z]) as typeof uv : uv, shade)
  }
  try {
    paint()
  } finally {
    if (own) k.tri = plain
    else delete (k as { tri?: Kit['tri'] }).tri
  }
}

export default {
  ribbon(k, f, index, section) {
    if (f.id === john) inBlocks(k, 0.004, () => streets.ribbon(k, f, index, section))
    else if (f.id !== cycle) streets.ribbon(k, f, index, section)
  },
  *paint(k) {
    for (const [way, lines] of Object.entries(yellow)) {
      const sides = {
        [-1]: kerbOf(kerbs[way][-1], mouths[way][-1], drives[way]?.[-1] ?? []),
        1: kerbOf(kerbs[way][1], mouths[way][1], drives[way]?.[1] ?? []),
      } as Record<-1 | 1, ReturnType<typeof kerbOf>>
      kerbMarks(k, way, kerbs[way], lines, way === adam ? bays : [], sides)
      yield
    }
    pave(k, junction, -0.02, tarmac)
    for (const strip of strips) pave(k, strip, 0.028, tarmac)
    pave(k, cycleBlocks, 0.027, blocks)
    pave(k, corner, 0.012, 'flags:#b5afa6')
    yield
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
    for (const { at, yaw } of lamps) lampColumn(k, ...at, yaw, 6)
    yield
    for (const [x, z] of bollards)
      terrain(k, () =>
        k.at(x, 0, z, 0, () => {
          k.cyl(0, 0.45, 0, 0.065, 0.075, 1.02, 'metal:#222325', 10)
          k.cyl(0, 0.97, 0, 0.05, 0.075, 0.06, 'metal:#222325', 10)
        })
      )
    stand(k, bench.at, bench.yaw, () => timberBench(k, 1.7, 'matte:#8b7355'))
    stand(k, greenBench.at, greenBench.yaw, () => timberBench(k, 1.7, 'matte:#6f5c46'))
    for (const bush of greenShrubs) shrub(k, ...bush)
    yield
    stand(k, warning.at, warning.yaw, () => triangle(k))
    stand(k, zone.at, zone.yaw, () => zonePost(k))
  },
} satisfies Place

/** White triangle in a red border over a small plate. Its picture and words cannot be read in the photograph. */
function triangle(k: Kit) {
  k.cyl(0, 1.3, 0, 0.034, 0.034, 2.7, grey, 10)
  k.cyl(0, 2.38, 0.045, 0.36, 0.36, 0.012, '#b9202b', 3, -Math.PI / 2, 0, 0)
  k.cyl(0, 2.38, 0.036, 0.36, 0.36, 0.006, grey, 3, -Math.PI / 2, 0, 0)
  k.cyl(0, 2.38, 0.054, 0.235, 0.235, 0.01, '#efefea', 3, -Math.PI / 2, 0, 0)
  k.box(0, 2.0, 0.045, 0.5, 0.24, 0.014, '#e9e8e2')
}
/** The disc of the 20 mph limit over the plate of the parking zone, on both sides of the post. */
function zonePost(k: Kit) {
  k.cyl(0, 1.5, 0, 0.038, 0.038, 3.1, grey, 10)
  k.rod(0, 2.82, 0.04, 0, 2.82, 0.052, 0.23, '#b9202b', 24)
  k.rod(0, 2.82, 0.052, 0, 2.82, 0.058, 0.175, '#efefea', 24)
  k.sign(0, 2.82, 0.064, 0.24, 0.18, '20', '#efefea', '#17181a', 0, { font: 'Arial,sans-serif', weight: 700, height: 0.95, border: false })
  k.box(0, 2.24, 0.046, 0.44, 0.6, 0.014, '#e9e8e2')
  k.rod(0, 2.3, 0.053, 0, 2.3, 0.058, 0.15, '#b9202b', 20)
  k.rod(0, 2.3, 0.058, 0, 2.3, 0.062, 0.11, '#234a94', 20)
}
