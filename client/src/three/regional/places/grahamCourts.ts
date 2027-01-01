import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { dish } from '../matthewsVillaParts'
import {
  band,
  blueFront,
  door,
  dormer,
  doubleFront,
  garage,
  garageDoor,
  gardenRails,
  light,
  paired,
  pipe,
  sky,
  slate,
  stock,
  terrace,
} from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, pitched } from '../placeParts'
import { paintYard } from '../yardParts'
import { garageYaw, garden, hut, pole, pots, railRuns, row, streetYaw } from './plans/grahamCourts'

// The front of the short terrace faces the end of the paved court.
// Both hips are visible behind the dormers of the two end houses.
function shortRow(k: Kit, site: Feature) {
  const first = site.id === 'w869928192',
    last = site.id === 'w206839961'
  const eaves = 5.663,
    ridge = 9.372
  terrace(
    k,
    site,
    1,
    eaves,
    ridge,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, eaves, 0, stock)
      k.box(0, 5.277, 0.042, w + 0.012, 0.158, 0.116, 'castConcrete:#dcc79f')
      const sign = last ? 1 : -1,
        x = sign * (w / 2 - 1.684)
      paired(k, -sign * 1.048, first ? coat('render:#cbc6b5') : sky, true, true)
      door(k, x, first ? 'enamel:#3b3b46' : 'enamel:#9a2433')
      light(k, x, 4.497, 0.571, 0.729, 1)
      light(k, x + 1.087 * sign, 1.414, 0.523, 0.629, 1)
      dormer(k, 0, eaves, ridge, d)
      if (first || last) pipe(k, sign * (w / 2 - 0.188), eaves)
      if (last) dish(k, w / 2 - 0.428, 4.144)
    },
    { hips: first ? [3.329, 0] : last ? [0, 3.319] : [0, 0] }
  )
}

function coach(k: Kit, site: Feature) {
  const fortyOne = site.id === 'w206839967',
    end = site.id === 'w430553387'
  terrace(
    k,
    site,
    fortyOne ? 0 : 3,
    5.301,
    fortyOne ? 6.984 : 7.269,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 5.301, 0, stock)
      if (fortyOne) {
        const x = 1.413 - w / 2
        door(k, x, 'enamel:#647c92')
        for (const y of [-0.207, 0.327]) light(k, y * w, 1.461, 1.289, 1.228)
        for (const y of [-0.31, 0, 0.31]) light(k, y * w, 4.172, 1.302, 1.187)
      } else {
        const sign = end ? -1 : 1
        for (const d of [1.439, 4.078, 6.714]) {
          garageDoor(k, sign * (d - w / 2), 2.252)
          light(k, sign * (d - w / 2), 4.176, 1.268, 1.194)
        }
        door(k, sign * (w / 2 - 1.106), 'enamel:#43566a')
      }
      for (const s of [-1, 1]) pipe(k, (w / 2 - 0.131) * s, 5.29)
    },
    {
      rearBays: 3,
      garage: fortyOne ? 'enamel:#98b4cb' : undefined,
      hips: fortyOne ? [1.761, 1.761] : end ? [0, 2.301] : [2.303, 0],
    }
  )
}

function tallPair(k: Kit, site: Feature) {
  const lane = site.id === 'w869928208' || site.id === 'w869928209'
  const blue = lane ? sky : coat('render:#8db0c4')
  const hand = site.id === 'w869928208' || site.id === 'w869928199' ? 1 : -1
  // No. 7 has one additional node on the east party wall.
  const straight = site.points.length === 5 ? { ...site, points: site.points.filter((_, i) => i !== 2) } : site
  blueFront(k, straight, lane ? 1 : 0, hand, blue, 'enamel:#596a78', 10.373)
}

function fiftyThree(k: Kit, site: Feature) {
  terrace(k, site, 1, 8.317, 10.312, (w, b) => {
    band(k, w, b, stock)
    door(k, 0)
    for (const s of [-1, 1]) {
      paired(k, s * 2.483, sky, true, true)
      pipe(k, s * (w / 2 - 0.119))
    }
    light(k, 0, 4.435, 1.087, 1.199)
    for (const x of [-2.5, 0, 2.5]) light(k, x, 7.012)
  })
}

function wideHouse(k: Kit, site: Feature) {
  doubleFront(k, site, 1, site.id === 'w869928207' ? 'enamel:#222756' : 'enamel:#344556')
}

function store(k: Kit) {
  onGround(k, hut, garageYaw, () => {
    k.box(0, 0.298, 0, 3.217, 0.846, 2.398, stock.tint)
    k.box(0, 1.362, 0, 3.217, 1.302, 2.398, 'matte:#674534')
    for (let i = 0; i < 8; i++) {
      k.box(0, 0.751 + i * 0.152, 0, 3.234, 0.026, 2.417, 'matte:#493125')
    }
    for (const s of [-1, 1]) {
      k.box(0.277 + s * 0.359, 1.013, 1.214, 0.702, 2.028, 0.062, 'enamel:#98b4cb')
      k.box(0.277 + s * 0.359, 1.68, 1.253, 0.535, 0.349, 0.049, '#414a4b')
    }
    pitched(k, {
      w: 1.607,
      d: 1.202,
      eaves: 2.106,
      ridge: 2.941,
      hips: [1.187, 1.187],
      finish: slate,
      wall: stock.tint,
      over: 0.136,
    })
  })
}

export default {
  homes: {
    w869928192: shortRow,
    w869928193: shortRow,
    w206839961: shortRow,
    w206839967: coach,
    w206839955: coach,
    w430553387: coach,
    w869928207: wideHouse,
    w869928208: tallPair,
    w869928209: tallPair,
    w869928210: fiftyThree,
    w869928196: wideHouse,
    w869928198: tallPair,
    w869928199: tallPair,
    w206839957: (k, s) => garage(k, s, 0, 2, false, false, true),
    w206839958: (k, s) => garage(k, s, 3, 3, true, true),
    w206839960: (k, s) => garage(k, s, 3, 2, true, true, true),
    w206839962: (k, s) => garage(k, s, 1, 4),
    w206839963: (k, s) => garage(k, s, 0, 2, true, true),
    w206839964: (k, s) => garage(k, s, 0, 2, true, true),
    w206839966: (k, s) => garage(k, s, 2, 2),
  },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...pole, garageYaw, 4.729)
    store(k)
    yield
    yield* gardenRails(k, railRuns)
    for (const [x, z, size, tint] of pots) {
      onGround(k, row(x, z), streetYaw, () => {
        k.cyl(0, size / 2 - 0.018, 0, size * 0.598, size * 0.45, size, 'matte:#825343', 8)
        k.cyl(0, size, 0, size * 0.646, size * 0.646, 0.052, '#b87b50', 8)
        leafyShrub(k, [0, size + 0.014, 0], size * 1.371, size * 1.94, foliage(tint), {
          seed: Math.round(x * 23),
        })
      })
      yield
    }
  },
} satisfies Place
