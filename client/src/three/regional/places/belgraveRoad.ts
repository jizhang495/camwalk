import { terrain, type Kit } from '../../kit'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import { boardFence, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { boardedDoor, roadside } from '../roadside'
import { strip } from '../ruralParts'
import { kerbAt } from '../sturtonEdges'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { masonry } from '../yardParts'
import { archway, at, boards, axis, bays, drives, eastDrives, garage, kerbs, lines, mouths, piers, store, table } from './plans/belgraveRoad'

// The road, the kerbs and both pavements of Belgrave Road, with its yellow lines and bays.
const [edges] = Object.values(kerbs)
const sides = { [-1]: kerbOf(edges[-1], mouths[-1], drives), 1: kerbOf(edges[1], mouths[1], eastDrives) }

type Ribbon = NonNullable<Place['ribbon']>
/** Raised brick table across the mouth, between the yellow lines, with a white arrow on each lane. */
function brickTable(k: Parameters<Ribbon>[0], section: Parameters<Ribbon>[3]) {
  const [from, to] = table,
    beside = (side: -1 | 1, s: number) => side * (kerbAt(edges[side], s) - 0.45),
    west = beside(-1, from),
    east = beside(1, from)
  const t = (s: number) => s / section.d
  strip(k, section, [west, beside(-1, to)], [east, beside(1, to)], 'pavers:#a39a90', -0.002, t(from), t(to))
  for (const share of [0.27, 0.77]) {
    const u = west + (east - west) * share
    strip(k, section, [u - 0.36, u], [u + 0.36, u], 'marking:#dcdad2', -0.002, t(from - 1.4), t(from - 0.2))
  }
}
/** White teeth on the ramp before St Philip's Road, for those who come up to it on the left. */
function ramp(k: Parameters<Ribbon>[0], section: Parameters<Ribbon>[3]) {
  for (const u of [-2.4, -1.45, -0.5])
    strip(k, section, [u - 0.3, u], [u + 0.3, u], 'marking:#dcdad2', -0.002, 141.6 / section.d, 142.7 / section.d)
}
/** Tarmac under the archway of No. 35, from the forecourt to the back wall. It ends below the walls beside it. */
function archWay(k: Parameters<Ribbon>[0], section: Parameters<Ribbon>[3]) {
  const [from, to] = archway
  strip(k, section, -13.7, -6.85, 'asphalt:#8f8c88', 0.012, from / section.d, to / section.d)
}

const brick = masonry('brick:#806a55'),
  buff = masonry('gault:#a08c68'),
  tile = 'stone:#8f8779',
  blue = 'matte:#6f9ab0'

/** Brown brick under a stepped parapet: a pair of doors, a window and a single door, all in faded blue. */
function brickStore(k: Kit) {
  const { from, to, near, far, high } = store,
    wide = to - from,
    deep = near - far
  roadside(k, axis, (from + to) / 2, near, () => {
    const l = -wide / 2
    k.box(0, high / 2 - 0.35, -deep / 2, wide, high + 0.3, deep, brick)
    // The parapet is higher over the southern half.
    k.box(l + 2.3, high - 0.02, -0.12, 4.6, 0.44, 0.24, brick)
    k.box(l + 2.3, high + 0.22, -0.12, 4.66, 0.07, 0.32, tile)
    k.box(wide / 2 - (wide - 4.6) / 2, high - 0.15, -0.12, wide - 4.6, 0.17, 0.3, tile)
    k.box(0, high - 0.19, -deep / 2 - 0.1, wide - 0.1, 0.05, deep - 0.3, 'matte:#565451')
    k.at(0, 0, 0.012, 0, () => {
      boardedDoor(k, l + 1.15, 1.75, 2.25, blue, 2)
      boardedDoor(k, l + 6.6, 0.95, 2.1, blue)
    })
    k.box(l + 4.1, 2.29, 0.015, 1.5, 0.2, 0.06, tile)
    k.box(l + 4.1, 1.62, 0.012, 1.3, 1.14, 0.02, 'glass:#4a5559')
    for (const [x, y, w, h] of [
      [l + 3.46, 1.62, 0.07, 1.2],
      [l + 4.74, 1.62, 0.07, 1.2],
      [l + 4.1, 1.62, 0.05, 1.2],
      [l + 4.1, 2.18, 1.34, 0.07],
      [l + 4.1, 1.06, 1.34, 0.07],
    ])
      k.box(x, y, 0.03, w, h, 0.05, '#8d9ba0')
    k.box(l + 4.1, 0.98, 0.06, 1.55, 0.08, 0.14, tile)
  })
}

/** White garage with an up-and-over door behind its drive between two brick piers. */
function whiteGarage(k: Kit) {
  const { from, to, near, far, high } = garage,
    wide = to - from,
    deep = far - near
  pave(k, [at(34.25, 1.6), at(37.2, 1.7), at(38.75, 4.5), at(38.75, near), at(34.25, near)], 0.004, 'asphalt:#aaa69e')
  roadside(k, axis, (from + to) / 2, near, () => {
    k.box(0, high / 2 - 0.2, -deep / 2, wide, high + 0.3, deep, 'painted:#e8e5dc')
    k.box(0, high + 0.01, -deep / 2 + 0.06, wide + 0.14, 0.14, deep + 0.22, 'enamel:#e9e7df')
    k.box(0, high + 0.09, -deep / 2 + 0.06, wide + 0.06, 0.03, deep + 0.14, 'matte:#5d5c59')
    k.box(0, 0.94, 0.012, 2.3, 1.92, 0.03, 'enamel:#c9cbc6')
    for (let i = 1; i < 8; i++) k.box(0, i * 0.235, 0.03, 2.26, 0.012, 0.006, 'matte:#8f918c')
    k.box(0, 0.7, 0.04, 0.16, 0.05, 0.04, 'metal:#5c5f5e')
  })
  for (const [x, z] of piers)
    terrain(k, () =>
      k.at(x, 0, z, 0.31, () => {
        k.box(0, 0.6, 0, 0.36, 1.4, 0.36, buff)
        k.box(0, 1.33, 0, 0.44, 0.07, 0.44, tile)
      })
    )
}

export default {
  *paint(k) {
    brickStore(k)
    yield
    whiteGarage(k)
    boardFence(k, boards, 1.7, '#877056')
  },
  ribbon(k, f, index, section) {
    if (!index) {
      kerbMarks(k, f.id, edges, lines, bays, sides)
      brickTable(k, section)
      archWay(k, section)
      ramp(k, section)
    }
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
} satisfies Place
