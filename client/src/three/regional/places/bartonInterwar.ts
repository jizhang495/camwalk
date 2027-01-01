import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { opening } from '../accordiaParts'
import { atFront, roof } from '../bartonCloseParts'
import { coat } from '../homeFinish'
import { pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { houseDoor, lampColumn, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { gardens, lamp } from './plans/bartonInterwar'

// Barton Road, nos. 21 and 19. John Sutton's view through the gap before
// Stephen Taylor Court was built shows both sets of hips, the long west
// wall, tall stacks and white casements. https://www.geograph.org.uk/photo/6539797
// The 1 m EA survey TL4055 puts the short front ridges below the longer
// transverse ridges. The sheltered doorways and rear windows are estimates.
const brick = coat('brick:#aa7055:#c39a78:0.62').tint,
  paler = coat('brick:#af795e:#ccb599:0.63').tint,
  tiles = coat('agedClay:#815b49').tint,
  trim = '#493a31',
  dark = 'metal:#3e3835',
  white = '#f0ebdf'

/** Each white casement has a finer central bar and three rows of panes. */
function light(k: Kit, x: number, high: boolean, count = 3): Opening {
  const base = high ? 4.034 : 0.963,
    h = high ? 1.292 : 1.478,
    w = count * 0.623 + 0.128
  k.box(x, base - 0.048, 0.026, w + 0.132, 0.092, 0.253, 'castConcrete:#ded5bf')
  return opening(
    x,
    base,
    w,
    h,
    (k, w, h) => {
      windowGlass(k, 0, h / 2, 0.008, w - 0.057, h - 0.057, x + base * 4)
      for (let i = 0; i <= count * 2; i++) {
        const broad = i % 2 === 0
        k.box(
          (i / (count * 2) - 0.5) * (w - 0.059),
          h / 2,
          0.038,
          broad ? 0.063 : 0.021,
          h,
          broad ? 0.068 : 0.026,
          white
        )
      }
      for (const y of [0.031, h - 0.031]) k.box(0, y, 0.038, w, 0.062, 0.072, white)
      for (const y of [h / 3, (h * 2) / 3]) panel(k, 0, y, 0.056, w, 0.024, white)
    },
    0.108
  )
}

function entry(k: Kit, w: number, west: boolean): Opening[] {
  const x = (west ? -0.1 : 0.1) * w,
    side = west ? 1 : -1,
    leaf = west ? '#39503b' : '#444e5b'
  k.box(x, 2.378, 0.311, 2.01, 0.117, 0.89, tiles, 0.31)
  k.box(x, 2.242, 0.727, 2.036, 0.087, 0.095, trim)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.751, 2.099, 0.078, 0.076, 0.537, 0.149, trim)
    k.rod(x + s * 0.751, 1.849, 0.118, x + s * 0.751, 2.302, 0.633, 0.053, trim, 5)
  }
  return [
    opening(x, 0.078, 1.045, 2.091, (kit) => houseDoor(kit, 0, 0, leaf, white), 0.182),
    light(k, x + side * 1.445, false, 1),
    light(k, x, true, 2),
  ]
}

function chimneys(k: Kit, west: boolean, finish: string) {
  const tall = (x: number, d: number, top: number, broad: number) => {
    k.box(x, (5.11 + top) / 2, -d, broad, top - 5.11, 0.738, finish)
    k.box(x, top, -d, broad + 0.098, 0.096, 0.812, 'castConcrete:#c5b399')
    k.cyl(x, top + 0.226, -d, 0.081, 0.106, 0.391, '#87523b', 8)
    k.box(x, 5.984, -d, broad + 0.085, 0.153, 0.79, 'metal:#a59f99')
  }
  if (west) {
    k.box(3.535, 2.466, -0.048, 1.116, 5.432, 0.177, finish)
    tall(3.535, 0.33, 9.64, 1.105)
  }
  k.at(west ? 5.905 : 0.347, 0, -8.616, Math.PI / 2, () => tall(0, 0, 9.378, 1.189))
  stack(k, west ? -2.59 : 9.43, -9.463, 6.11, 8.89, finish, 2)
}

function house(k: Kit, site: Feature, west: boolean) {
  const finish = west ? brick : paler,
    eaves = west ? 5.79 : 5.961
  walls(k, site, eaves, ({ w }, base, i) => {
    const holes: Opening[] = []
    if (i === (west ? 1 : 3)) holes.push(...entry(k, w, west))
    else if (i === (west ? 3 : 1)) {
      // The tall stack occupies the otherwise plain front of 21.
      // In the same picture the projecting front of 19 has a triplet.
      if (!west) for (const high of [false, true]) holes.push(light(k, 0.16, high))
    } else if (i === (west ? 4 : 0)) {
      const side = west ? 1 : -1
      for (const high of [false, true]) {
        holes.push(light(k, side * (2.064 - w / 2), high))
        holes.push(light(k, side * (5.117 - w / 2), high, 1))
      }
      k.cyl(side * (5.821 - w / 2), 2.752, 0.058, 0.045, 0.045, 5.752, dark, 6)
    } else if (i === 5) {
      for (const x of [-3.141, 0, 3.141]) for (const high of [false, true]) holes.push(light(k, x, high, 2))
    } else if (i === 2) {
      for (const high of [false, true]) holes.push(light(k, 0.051, high, 2))
    }
    pierced(k, [-w / 2, w / 2], [base, eaves], finish, holes, [[0, 0.314, 'brick:#76503e']])
  })
  atFront(k, site, west ? 3 : 1, () => {
    const top = { eaves, wall: finish, finish: tiles, trim, over: 0.335 }
    roof(k, west ? [-4.14, 6.114, 3.624, 12.004] : [0, 10.746, 3.663, 12.031], {
      ...top,
      ridge: 8.563,
      hips: [3.238, 3.238],
    })
    roof(k, [0, west ? 6.22 : 6.516, 0, 7.22], { ...top, ridge: west ? 7.746 : 7.908, hips: [2.879, 0] }, true)
    for (const x of [0.071, west ? 6.15 : 6.44]) k.cyl(x, 2.776, 0.059, 0.048, 0.048, 5.872, dark, 7)
    chimneys(k, west, finish)
  })
}

export default {
  homes: {
    w175292538: (k, site) => house(k, site, true),
    w175292552: (k, site) => house(k, site, false),
  },
  *paint(k) {
    yield* paintYard(k, gardens)
    lampColumn(k, ...lamp, Math.PI - 0.071, 9.25)
  },
} satisfies Place
