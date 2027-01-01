import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../homeFinish'
import { casement, glassCanopy } from '../orchardAsterParts'
import { garageDoor, pipe, terrace } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { blue, chalk, entrance, keyed, red, slate, stock } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { pitched, sheet, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden } from './plans/orchardSweetpeaMews'

const iron = 'metal:#635e57'
const grey = '#3c4445'
const low = 5.481
const high = 8.366

// Nos. 23 and 25 turn towards the busway. The shorter leg lies
// perpendicular to the long roof and joins it at the back.
function corner(k: Kit, site: Feature) {
  const end = site.id === 'w262596718'
  const [a, b, c, d, e] = site.points
  if (end) bentRoof(k, [a, c, d, e], high, 10.936, stock.tint, slate, 'both')
  else bentRoof(k, [d, a, b, c], high, 10.873, stock.tint, slate, 'both')
  walls(k, site, high, ({ w }, base, i) => {
    if (!end && i === 0) return
    if (end && i === 3) {
      panel(k, -w / 2, -w / 2 + 3.843, base, high, 0, stock)
      return
    }
    panel(k, -w / 2, w / 2, base, 2.695, 0, end ? blue : chalk)
    panel(k, -w / 2, w / 2, 2.695, high, 0, stock)
    const main = end ? i <= 1 : i === 3
    if (main) {
      const door = end ? 1.099 : 2.612 - w / 2
      if (!end || i === 0) entrance(k, door, end ? '#695060' : grey, 1.972)
      const x = end ? (i === 0 ? -1.058 : 0.426) : 1.874
      for (const y of [1.399, 4.178, 6.926]) keyed(k, x, y, 1.167, 1.181)
      if (!end || i === 0) for (const y of [4.233, 6.983]) casement(k, door, y, 0.737, 1.166, 1)
      pipe(k, 0.112 - w / 2, high)
      if (!end || i === 1) stack(k, 0, -2.883, 10.289, 11.583, stock.tint, 1)
    } else {
      for (const y of [1.373, 4.201, 6.986]) for (const x of [-0.214 * w, 0.214 * w]) casement(k, x, y)
    }
  })
}

// One continuous lower roof follows three bearings between the tall
// pair and the short drive off the bend.
function bend(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const first = site.id === 'w262596749'
  if (first) {
    bentRoof(k, [d, e, b, c], low, 7.792, stock.tint, slate, 'left')
    bentRoof(k, [e, f, a, b], low, 7.792, stock.tint, slate)
  } else {
    bentRoof(k, [e, f, c, d], low, 7.792, stock.tint, slate)
    bentRoof(k, [f, a, b, c], low, 7.792, stock.tint, slate, 'right')
  }
  walls(k, site, low, ({ w }, base, i) => {
    if (first ? i === 2 || i === 5 : i === 3) return
    panel(k, -w / 2, w / 2, base, low, 0, stock)
    if (i === 4) {
      const door = first ? 1.415 - w / 2 : w / 2 - 1.684
      entrance(k, door, first ? '#36404a' : '#736156', 1.864)
      keyed(k, door, 4.21, 0.867, 1.171, 1)
      for (const y of [1.389, 4.108]) keyed(k, -door * 0.839, y, 1.366, 1.198)
      pipe(k, 0.142 - w / 2, low)
    } else if (first ? i === 3 : i === 5) {
      for (const y of [1.379, 4.164]) keyed(k, 0, y, 1.284, 1.185)
    } else if (i !== 0 || first) {
      for (const y of [1.416, 4.093]) casement(k, 0, y)
    }
  })
}

// These narrow, deep houses have steeper roofs front and back than
// the shorter bays on the bend. The party wall is shared by 13 and 15.
function pair(k: Kit, site: Feature) {
  const thirteen = site.id === 'w262596763',
    fifteen = site.id === 'w262596760'
  const [a, b, c, d, e] = site.points
  const h = 5.744,
    ridge = 9.95
  if (fifteen) bentRoof(k, [d, e, b, c], h, ridge, stock.tint, slate, 'right')
  else bentRoof(k, [c, d, a, b], h, ridge, stock.tint, slate, thirteen ? 'left' : 'both')
  walls(k, site, h, ({ w }, base, i) => {
    if ((fifteen && i === 2) || (thirteen && i === 3)) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === (fifteen ? 3 : 2)) {
      const door = thirteen ? -1.488 : 1.363
      entrance(k, door, fifteen ? '#44474b' : thirteen ? '#825a55' : '#394744')
      keyed(k, door, 4.219, 0.776, 1.154, 1)
      for (const y of [1.398, 4.165]) keyed(k, -door, y, 1.374, 1.229)
      pipe(k, (thirteen || fifteen ? -1 : 1) * (w / 2 - 0.146), h)
      const angle = Math.atan2(ridge - h, 5.817)
      k.box(-door, 7.244, -1.936, 1.129, 0.137, 1.426, iron, angle)
      k.box(-door, 7.321, -1.884, 0.982, 0.075, 1.316, 'glass:#6b7c83', angle)
      if (!fifteen) stack(k, w / 2 - 0.436, -5.719, 9.038, 10.741, stock.tint, 1)
    } else if (i === (fifteen ? 1 : 0)) {
      for (const y of [1.445, 4.281]) for (const x of [-1.395, 1.45]) casement(k, x, y)
    }
  })
}

function gable(k: Kit, site: Feature) {
  const [a, b, , d, e] = site.points
  const front = at(mix(d, e, 0.673), 8.733)
  const back = at(mix(b, a, 0.67), 8.733)
  sheet(k, [at(d, low), front, back, at(b, low)], slate)
  sheet(k, [at(a, low), back, front, at(e, low)], slate)
  sheet(k, [at(d, low), at(e, low), front], stock.tint)
  sheet(k, [at(a, low), at(b, low), back], stock.tint)
  k.rod(...front, ...back, 0.086, slate, 6)
  walls(k, site, low, ({ w }, base, i) => {
    if (i === 2) return
    panel(k, -w / 2, w / 2, base, low, 0, stock)
    if (i === 3) {
      entrance(k, 1.893 - w / 2, '#34393c')
      for (const x of [1.893 - w / 2, 1.432]) keyed(k, x, 4.196)
      keyed(k, 1.432, 1.351, 1.486, 1.429, 3)
      k.box(0, low - 0.044, 0.076, w + 0.041, 0.089, 0.143, iron)
      pipe(k, w / 2 - 0.147, low)
    } else if (i === 0) {
      for (const x of [-1.881, 1.877]) for (const y of [1.417, 4.22]) casement(k, x, y)
    }
  })
}

function ninth(k: Kit, site: Feature) {
  terrace(
    k,
    site,
    2,
    low,
    7.421,
    (w, base) => {
      panel(k, -w / 2, w / 2, base, low, 0, stock)
      entrance(k, 0, grey, 2.024)
      for (const x of [-2.426, 2.445]) for (const y of [1.379, 4.164]) keyed(k, x, y)
      casement(k, 0, 4.236, 0.725, 1.149, 1)
      pipe(k, -w / 2 + 0.182, low)
    },
    { colour: stock }
  )
}

function store(k: Kit, site: Feature) {
  walls(k, site, 5.264, ({ w }, base, i) => {
    if (i === 1) return
    panel(k, -w / 2, w / 2, base, 5.264, 0, stock)
    if (i !== 2) return
    garageDoor(k, 0, 2.398)
    casement(k, 0, 4.113, 1.161, 1.129)
    k.at(-0.059, 0, -2.954, Math.PI / 2, () =>
      pitched(k, {
        w: 2.953,
        d: w / 2,
        eaves: 5.264,
        ridge: 6.348,
        finish: slate,
        wall: stock.tint,
        over: 0.107,
        verge: 0.036,
      })
    )
  })
}

// The roof drops over the narrow red side wing near the high gable of no. 3.
function first(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const turn = mix(e, f, 0.624)
  bentRoof(k, [e, turn, c, d], high, 10.603, stock.tint, slate, 'both')
  bentRoof(k, [turn, f, a, b], low, 7.459, red.tint, slate, 'right')
  sheet(k, [at(turn, low), at(c, low), at(c, high), at(turn, high)], stock.tint)
  walls(k, site, high, ({ w }, base, i) => {
    if (i === 4) {
      const x = 0.124 * w
      panel(k, -w / 2, x, base, 5.631, 0, stock)
      panel(k, -w / 2, x, 5.631, high, 0, chalk)
      panel(k, x, w / 2, base, low, 0, red)
      glassCanopy(k, 4.087 - w / 2, grey)
      for (const y of [1.385, 4.171, 6.926]) for (const u of [1.428, 6.629]) casement(k, u - w / 2, y)
      for (const y of [4.246, 7.024]) casement(k, 4.077 - w / 2, y, 0.722, 1.073, 1)
      pipe(k, x + 0.133, low)
      for (const y of [1.368, 4.154]) casement(k, x + 2.384, y)
    } else {
      const wing = i === 0 || i === 5
      panel(k, -w / 2, w / 2, base, wing ? low : high, 0, wing ? red : stock)
      if (i !== 1)
        for (const y of wing ? [1.413, 4.191] : [1.413, 4.191, 6.925]) {
          for (const sign of [-1, 1]) casement(k, sign * w * 0.234, y)
        }
    }
  })
}

export default {
  homes: {
    w262596718: corner,
    w262596721: corner,
    w262596745: bend,
    w262596749: bend,
    w262596753: pair,
    w262596760: pair,
    w262596763: pair,
    w262596765: gable,
    w262596768: store,
    w262596796: first,
    w262596861: ninth,
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
