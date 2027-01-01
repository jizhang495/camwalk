import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { panel } from '../homeFinish'
import { dish } from '../matthewsVillaParts'
import {
  band,
  carport,
  door,
  gardenRails,
  juliet,
  light,
  paired,
  pipe,
  rear,
  roof,
  sky,
  slate,
  stair,
  stock,
  turnFlats,
} from '../orchardFacades'
import type { Place } from '../placePainters'
import { pitched, walls } from '../placeParts'
import { frameAt } from '../solidSpans'
import { paintYard } from '../yardParts'
import { board, garden, railRuns, soffit, thirtyOne, thirtyThree } from './plans/orchardEast'

function townhouse(k: Kit, site: Feature) {
  const bay = site.id === 'w430553336' ? thirtyThree : site.id === 'w206839968' ? thirtyOne : undefined
  const buff =
    site.id === 'w869928200' || site.id === 'w869928201' || site.id === 'w869928204' || site.id === 'w869928205'
  const front = bay ? 2 : 0
  const end = site.id === 'w430553336' || site.id === 'w206839968' || site.id === 'w869928204'
  const depth = bay ? 6.946 : buff ? 6.735 : 6.568
  walls(k, site, 8.317, ({ w }, base, i) => {
    if (i !== front) {
      if (i % 2 === 0) {
        band(k, w, base, stock)
        rear(k, w, 3)
      } else band(k, w, base, buff ? stock : sky)
      return
    }
    if (bay) {
      panel(k, -w / 2, bay.left - w / 2, base, soffit, 0, sky)
      panel(k, bay.right - w / 2, w / 2, base, soffit, 0, sky)
      band(k, w, soffit)
      carport(k, bay.left - w / 2, bay.right - w / 2, base, soffit, 4.793, sky)
    } else band(k, w, base, buff ? stock : sky)
    const dx = w * 0.321
    for (const s of [-1, 1]) {
      if (bay && s < 0 === (bay === thirtyThree)) {
        light(k, s * dx, 4.115, 1.215, 1.885, 2, true)
        k.box(s * dx, 5.149, 0.014, 1.53, 0.157, 0.103, 'castConcrete:#d7c09a')
      } else paired(k, s * dx, buff ? sky : stock, true, true)
    }
    for (const x of [-dx, 0, dx]) light(k, x, 7.046, 1.176, 1.178)
    light(k, 0, 4.389, 1.055, 1.221)
    door(k, 0)
    if (site.id === 'w869928201') dish(k, -1.616, 3.071)
    if (site.id === 'w869928200' || site.id === 'w869928203') dish(k, 0.643 - w / 2, 3.086)
    pipe(k, w / 2 - 0.191)
    if (site.id === 'w869928204' || site.id === 'w206839968') pipe(k, 0.192 - w / 2)
    const hip = end ? depth / 2 : 0
    k.at(0, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: w / 2 + 0.022,
        d: depth / 2,
        eaves: 8.317,
        ridge: bay ? 9.81 : 9.732,
        hips: site.id === 'w430553336' ? [0, hip] : [hip, 0],
        verge: 0.026,
        over: 0.166,
        finish: slate,
        wall: stock.tint,
      })
    )
  })
}

// The blue entrance rises through the folded roof. The two returns run
// along different streets, one facing Graham Road and one the busway.
function angular(k: Kit, site: Feature) {
  const at = frameAt(site.points[1], Math.atan2(13.3, 10.3))
  const left = at(-2.051, -6.206),
    a = at(1.356, -3.302),
    b = at(15.497, -3.309),
    right = at(20.227, -7.49)
  roof(k, site.points, [left, a, b, right, right, b, a, left], 9.809)
  walls(k, site, 8.317, ({ w }, base, i) => {
    if (i === 3 || i === 7) {
      panel(k, -w / 2, w / 2, base, 8.317, 0, stock)
      return
    }
    if (i > 3) {
      band(k, w, base, stock)
      rear(k, w, Math.round(w / 3.271))
      return
    }
    band(k, w, base)
    if (i === 1) {
      stair(k, 0, 0.716, true)
      for (const x of [-6.692, -4.542, 4.482, 6.696]) {
        paired(k, x, stock)
        light(k, x, 7.114)
      }
      for (const x of [-7.984, -2.843, 2.844, 7.974]) pipe(k, x)
    } else if (i === 2) {
      paired(k, -1.172, stock)
      light(k, -1.172, 7.113)
      panel(k, 0.927, w / 2, base, 6.047, 0.023, stock)
      juliet(k, 2.261)
    } else {
      for (const x of [-1.153, 1.181]) {
        paired(k, x, stock)
        light(k, x, 7.111)
      }
    }
  })
}

export default {
  homes: {
    w869928204: townhouse,
    w869928205: townhouse,
    w869928202: townhouse,
    w869928203: townhouse,
    w869928201: townhouse,
    w869928200: townhouse,
    w206839968: townhouse,
    w430553336: townhouse,
    w869928197: angular,
    w869928211: turnFlats,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, railRuns)
    onGround(k, board, Math.atan2(19.5, -2.5), () => {
      for (const s of [-1, 1]) k.box(s * 0.798, 0.431, 0, 0.066, 1.091, 0.066, '#323637')
      k.box(0, 0.853, 0.015, 1.652, 0.181, 0.071, '#e8e6da')
      k.sign(0, 0.853, 0.058, 1.619, 0.172, 'GRAHAM ROAD', '#efede2', '#272727', 0, {
        weight: 600,
        border: true,
      })
    })
  },
} satisfies Place
