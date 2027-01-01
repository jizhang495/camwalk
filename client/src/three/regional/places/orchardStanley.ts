import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { door, dormer, gardenRails, garageDoor, light, pipe, slate, terrace } from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, pitched, sheet, stack, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  archRidge,
  avenue,
  clearance,
  drives,
  garden,
  lamps,
  lampHeights,
  rails,
  way,
} from './plans/orchardStanley'

const brick = coat('gault:#d9ad7d')
const cream = coat('render:#eee1ca')
const iron = 'metal:#363734'
const pale = 'enamel:#efece1'
const sand = 'castConcrete:#d2b589'

function pair(k: Kit, x: number, y: number, span = 1.36, high = 1.315) {
  light(k, x, y, span, high)
  k.box(x, y - high / 2 - 0.08, 0.084, span + 0.213, 0.119, 0.275, sand)
}

function cap(k: Kit, x: number, w: number, y: number) {
  k.box(x, y, 0.47, w, 0.059, 0.981, 'glass:#a9bfbe')
  for (const sign of [-1, 1]) {
    const u = x + sign * (w / 2 - 0.142)
    k.box(u, y - 0.047, 0.462, 0.052, 0.075, 1.014, iron)
    k.rod(u, y + 0.337, 0.04, u, y, 0.851, 0.022, iron, 5)
  }
}

// The two ridges meet on the angle of the pavement. The eaves and the
// valley behind reach the same seam as the two building outlines.
const joint = avenue(-2.23, -4.39)
const ridge = 11.126
const eaves = 7.636
function cornerRoof(k: Kit, site: Feature, front: boolean) {
  const apex = front ? way(0.211, -4.293) : avenue(9.19, -4.491)
  const tips = front ? [joint, apex, apex, joint, joint] : [apex, joint, joint, apex]
  const at = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  site.points.forEach((a, i) => {
    const j = (i + 1) % site.points.length,
      b = site.points[j]
    if (i === (front ? 4 : 1)) return
    if (i === (front ? 1 : 3)) {
      sheet(k, [at(a, eaves), at(b, eaves), at(apex, ridge)], brick.tint)
      for (const p of [a, b]) {
        k.rod(...at(p, eaves), ...at(apex, ridge), 0.142, brick.tint, 6)
        k.rod(...at(p, eaves + 0.123), ...at(apex, ridge + 0.13), 0.115, sand, 6)
      }
      return
    }
    sheet(k, [at(a, eaves), at(b, eaves), at(tips[j], ridge), at(tips[i], ridge)], slate)
    k.rod(...at(a, eaves), ...at(b, eaves), 0.089, iron, 6)
  })
  k.rod(...at(joint, ridge), ...at(apex, ridge), 0.096, 'slate:#545357', 6)
}

// The double lights project from an ivory panel, with a shallow parapet
// below the dark mullions. The wider pair is shared around the corner.
function dormerBay(k: Kit, x: number, w: number) {
  const low = 6.124,
    top = 8.388
  k.box(x, 2.981, 0.089, w, 6.307, 0.33, cream.tint)
  k.box(x, low + 0.017, 0.152, w + 0.196, 0.145, 0.427, 'metal:#858789')
  k.box(x, (low + top) / 2, -0.235, w - 0.214, top - low, 0.772, 'metal:#5d5d59')
  k.box(x, top, -0.36, w + 0.031, 0.116, 1.33, iron)
  const span = w * 0.413
  for (const sign of [-1, 1]) {
    const u = x + sign * w * 0.221
    k.at(0, 0, 0.258, 0, () => {
      pair(k, u, 1.437, span, 1.409)
      pair(k, u, 4.359, span, 1.463)
    })
    k.at(0, 0, 0.156, 0, () => light(k, u, 7.243, span, 1.987, 2, true))
  }
  balustrade(k, x - w * 0.462, x + w * 0.462, 6.241, 0.368, 'glass:#8d8c82', 0.894)
}

function shortDormer(k: Kit, x: number, w: number) {
  k.box(x, 7.285, -0.324, w + 0.206, 1.406, 0.938, 'metal:#686967')
  k.box(x, 8.018, -0.335, w + 0.448, 0.126, 1.197, 'metal:#52534e')
  k.at(0, 0, 0.148, 0, () => light(k, x, 7.264, w, 1.283))
}

function balcony(k: Kit, x: number) {
  for (const y of [1.3, 4.091]) light(k, x, y, 1.507, 2.079, 2, true)
  k.box(x, 2.812, 0.541, 2.363, 0.144, 1.223, 'metal:#777971')
  for (const sign of [-1, 1]) {
    const at = x + sign * 1.12
    k.box(at, 1.846, 1.083, 0.079, 3.934, 0.076, 'metal:#777971')
    k.at(at, 2.878, 0.041, (sign * Math.PI) / 2, () =>
      balustrade(k, Math.min(0, -sign * 1.06), Math.max(0, -sign * 1.06), 0, 0, 'glass:#686966', 0.97)
    )
  }
  balustrade(k, x - 1.12, x + 1.12, 2.878, 1.09, 'glass:#686966', 0.97)
}

function lobby(k: Kit, x: number) {
  k.box(x, 1.185, 0.07, 1.77, 2.446, 0.179, pale)
  for (const s of [-1, 1]) {
    for (const y of [0.592, 1.708]) windowGlass(k, x + s * 0.386, y, 0.167, 0.674, 1.011, 6)
    k.box(x + s * 0.96, 1.416, 0.113, 0.117, 0.339, 0.099, iron)
    k.box(x + s * 0.218, 1.116, 0.182, 0.161, 0.041, 0.069, iron)
  }
  for (const s of [-1, 1])
    k.box(x + s * 0.684, 2.628, 0.485, 1.449, 0.067, 1.086, 'metal:#787972', 0, 0, s * -0.087)
}

function corner(k: Kit, site: Feature) {
  const front = site.id === 'w262725345'
  cornerRoof(k, site, front)
  walls(k, site, eaves, ({ w }, base, i) => {
    if (i === (front ? 4 : 1)) return
    panel(k, -w / 2, w / 2, base, eaves, 0, brick)
    if (i === 0) {
      const n = front ? 4 : 3
      for (let j = 0; j < n; j++) for (const y of [1.37, 4.116, 6.859]) light(k, w * ((j + 0.5) / n - 0.5), y)
      return
    }
    if (i === 3 && front) {
      panel(k, -w / 2, w / 2, 5.851, eaves, 0.021, cream)
      dormerBay(k, 1.986, 4.58)
      return
    }
    if (i !== 2) return
    k.at(-w / 2, 0, 0, 0, () => {
      panel(k, 0, w, 5.855, eaves, 0.02, cream)
      if (front) {
        balcony(k, 2.444)
        dormerBay(k, 8.267, 5.514)
        dormerBay(k, 18.491, 5.356)
        lobby(k, 13.047)
        pair(k, 13.047, 4.341, 1.271, 1.151)
        shortDormer(k, 2.423, 1.928)
        for (const x of [0.522, 4.483, 14.859, 22.514]) pipe(k, x, eaves)
      } else {
        pair(k, 4.374, 4.218)
        pair(k, 6.989, 4.218)
        shortDormer(k, 6.994, 1.318)
        door(k, 4.167, pale, 'single', false)
        cap(k, 4.167, 1.852, 2.43)
        for (const x of [2.779, 5.636]) k.box(x, 1.114, 0.083, 0.391, 0.558, 0.173, pale)
        garageDoor(k, 7.234, 1.725, '#9b5632')
        pipe(k, 2.077, eaves)
        pipe(k, w - 0.343, eaves)
      }
    })
  })
}

function arch(k: Kit, site: Feature) {
  const garage = site.id === 'w869928286'
  const drive = drives[site.id as keyof typeof drives]
  const h = garage ? 2.527 : 5.396
  const span = site.id === 'w869928288' ? 5.28 : garage ? 6.625 : 5.5
  for (const jamb of [drive.left, drive.right]) {
    walls(
      k,
      site,
      clearance,
      ({ w }, base, i) => {
        panel(k, -w / 2, w / 2, base, clearance, 0, brick)
        if (garage && i === 0 && w > 4) {
          for (const sign of [-1, 1]) garageDoor(k, (sign * w) / 4, 2.743, 'enamel:#8c7764')
        }
      },
      jamb
    )
  }
  sheet(k, drive.upper.map(([x, z]): P3 => [x, clearance, z]).reverse(), '#88776a')
  walls(
    k,
    site,
    h,
    ({ w }, _, i) => {
      panel(k, -w / 2, w / 2, clearance, h, 0, brick)
      if (i % 2 === 1) return
      if (!garage) pair(k, 0, 4.114, 1.293, 1.197)
      if (i === 0)
        k.at(0, 0, -span / 2, 0, () =>
          pitched(k, {
            w: w / 2,
            d: span / 2,
            eaves: h,
            ridge: garage ? 4.373 : archRidge,
            finish: slate,
            wall: brick.tint,
            trim: iron,
            verge: 0.05,
            over: 0.105,
          })
        )
    },
    drive.upper
  )
}

// Nos. 44–50 face the trees on the cycle path between the arches.
// The cream panel projects through the eaves below the low paired dormer.
function semi(k: Kit, site: Feature) {
  const sign = site.id === 'w262725349' || site.id === 'w262725351' ? 1 : -1
  const low = 5.482,
    high = 9.189
  terrace(
    k,
    site,
    2,
    low,
    high,
    (w, base, d) => {
      panel(k, -w / 2, w / 2, base, low, 0, brick)
      const x = sign * 1.489
      k.box(x, 2.932, 0.063, 2.828, 6.093, 0.344, cream.tint)
      k.box(x, 6.014, 0.128, 2.903, 0.159, 0.396, sand)
      for (const y of [1.423, 4.189]) {
        k.at(x, 0, 0.246, 0, () => pair(k, 0, y, 1.475, 1.492))
      }
      dormer(k, x, low, high, d)
      const u = -sign * 1.636
      pair(k, u, 4.194, 1.275, 1.286)
      light(k, u - sign * 1.043, 1.827, 0.509, 0.568, 1)
      door(k, u, pale, 'single', false)
      cap(k, u - sign * 0.334, 2.254, 2.383)
      pipe(k, -sign * (w / 2 - 0.114), low)
    },
    { colour: brick }
  )
}

function boarded(k: Kit, x: number, b: number, t: number, w: number, tint: string) {
  k.box(x, (t + b) / 2, 0.084, w, t - b, 0.291, tint)
  const steps = Math.round((t - b) / 0.187)
  for (let i = 1; i < steps; i++) k.box(x, b + (i * (t - b)) / steps, 0.232, w, 0.017, 0.017, '#978b7f')
  k.box(x, t + 0.067, 0.056, w + 0.152, 0.142, 0.548, sand)
}

// The eastern row is set back from Chieftain Way. Its rendered and
// boarded bays step out under a shared slate ridge.
function flank(k: Kit, site: Feature) {
  const sign = site.id === 'w262725344' || site.id === 'w262725354' ? 1 : -1
  const low = 5.469
  terrace(
    k,
    site,
    1,
    low,
    9.147,
    (w, base, d) => {
      panel(k, -w / 2, w / 2, base, low, 0, brick)
      const bay = sign * 1.573
      boarded(k, bay, base, 6.132, 2.932, sign < 0 ? '#dfd3c4' : '#eeeae0')
      for (const y of [1.43, 4.067]) k.at(bay, 0, 0.236, 0, () => pair(k, 0, y, 1.363, 1.343))
      dormer(k, bay, low, 9.147, d)
      pair(k, -bay, 4.147)
      door(k, -bay, pale, 'single', false)
      cap(k, -bay, 1.948, 2.374)
      pipe(k, -sign * (w / 2 - 0.239), low)
    },
    { colour: brick, end: site.id === 'w262725355' ? 0 : undefined }
  )
}

// Glimpsed above the hall in Geograph 7578171. The darker boarded
// element and the cream horizontal band alternate with small dormers.
function court(k: Kit, site: Feature) {
  const end = site.id === 'w262723095' ? 2 : site.id === 'w262725873' ? 0 : undefined
  const hand = site.id === 'w262723095' || site.id === 'w262725872' ? 1 : -1
  const low = 6.241
  const high = site.id === 'w262725873' ? 9.677 : site.id === 'w262725872' ? 10.207 : 10.708
  terrace(
    k,
    site,
    3,
    low,
    high,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, 5.413, 0, brick)
      panel(k, -w / 2, w / 2, 5.413, low, 0, cream)
      const x = hand * 1.392
      if (hand === 1) {
        boarded(k, x, b, 7.998, 2.566, '#705342')
        k.box(x, 7.867, -0.885, 2.568, 0.29, 2.138, '#6b5144')
        for (const s of [-1, 1]) k.box(x + s * 1.276, 7.036, -0.903, 0.038, 1.739, 2.197, '#6b5144')
        k.at(x, 0, 0.235, 0, () => {
          for (const y of [1.392, 4.037, 6.937]) pair(k, 0, y, 1.27, 1.411)
        })
      } else {
        pair(k, x, 1.392)
        pair(k, x, 4.113)
        dormer(k, x, low, high, d)
      }
      pair(k, -x, 4.135, 1.061, 1.223)
      dormer(k, -x, low, high, d)
      door(k, -x, pale, 'single', false)
      cap(k, -x, 1.69, 2.348)
      pipe(k, hand * (w / 2 - 0.119), low)
      if (end !== undefined) stack(k, hand * (w / 2 - 0.678), -4.086, high - 1.158, high + 0.831, brick.tint, 2)
    },
    { colour: brick, end }
  )
}

export default {
  homes: {
    w262725345: corner,
    w262725346: corner,
    w262725344: flank,
    w262725353: flank,
    w262725354: flank,
    w262725355: flank,
    w262725348: semi,
    w262725349: semi,
    w262725350: semi,
    w262725351: semi,
    w869928286: arch,
    w869928288: arch,
    w869928289: arch,
    w262723095: court,
    w262725356: court,
    w262725872: court,
    w262725873: court,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    for (const [i, [x, z]] of lamps.entries())
      lampColumn(k, x, z, Math.atan2(7.7, -21.4), lampHeights[i], 'metal:#345378')
  },
} satisfies Place
