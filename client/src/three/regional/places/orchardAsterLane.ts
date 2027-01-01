import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../homeFinish'
import { attic, buff, casement, cream, frame, glassCanopy } from '../orchardAsterParts'
import { garage, garageDoor, pipe, slate, terrace } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { red, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { pitched, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden } from './plans/orchardAsterLane'

const dark = '#302b29'
const low = 5.509
const eaves = 5.803
const ridge = 9.274

// Two separate fronts meet at the angle of the side lane. Keep the
// lower roof set back from the raised gable at no. 7.
function five(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  bentRoof(k, [f, a, d, e], low, 7.916, buff.tint, slate, 'left')
  bentRoof(k, [a, b, c, d], low, 7.916, buff.tint, slate, 'right')
  walls(k, site, low, ({ w }, base, i) => {
    if (i === 1) return
    panel(k, -w / 2, w / 2, base, 2.794, 0, buff)
    panel(k, -w / 2, w / 2, 2.794, low, 0, i === 5 ? cream : buff)
    if (i === 0) {
      glassCanopy(k, 1.475 - w / 2, dark)
      casement(k, 1.473 - w / 2, 4.247, 0.759, 1.168, 1)
      for (const y of [1.391, 4.151]) casement(k, 1.286, y, 1.511, 1.237, 2, 'both')
      pipe(k, w / 2 - 0.151, low)
    } else if (i === 5) {
      for (const x of [-2.605, -0.248, 2.447]) for (const y of [1.422, 4.108]) casement(k, x, y, 1.179, 1.196)
      pipe(k, 0.131 - w / 2, low)
    } else if (i !== 4) {
      for (const y of [1.383, 4.146]) casement(k, 0, y)
    }
  })
}

function link(k: Kit, site: Feature) {
  terrace(
    k,
    site,
    0,
    eaves,
    8.964,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, eaves, 0, buff)
      const door = 1.306 - w / 2
      glassCanopy(k, door, '#5c5348')
      casement(k, door, 4.116, 0.751, 1.189, 1)
      for (const y of [1.392, 4.07]) casement(k, 1.341, y, 1.236, 1.205)
      attic(k, 1.341, eaves, 8.964, d)
      pipe(k, w / 2 - 0.156, eaves)
    },
    { colour: buff }
  )
}

function seven(k: Kit, site: Feature) {
  const [a, , c, d, e] = site.points
  bentRoof(k, [a, c, d, e], eaves, 9.431, buff.tint, slate, 'both')
  walls(k, site, eaves, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, eaves, 0, buff)
    if (i === 0) {
      glassCanopy(k, 0.948, '#443d39')
      for (const y of [1.389, 4.115]) casement(k, -0.426, y, 1.039, 1.206)
      pipe(k, 0.152 - w / 2, eaves)
    } else if (i === 1) {
      for (const y of [1.348, 4.223]) casement(k, 0.53, y, 1.384, 1.193, 2, 'both')
      attic(k, 0.53, eaves, 9.431, 8.45)
      pipe(k, w / 2 - 0.142, eaves)
    } else if (i === 3) {
      for (const x of [-1.743, 1.722]) for (const y of [1.391, 4.212]) casement(k, x, y)
    }
  })
}

function nine(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const turn = mix(c, d, 0.316)
  bentRoof(k, [d, e, f, turn], eaves, 9.089, buff.tint, slate, 'both')
  bentRoof(k, [b, c, turn, a], low, 7.25, cream.tint, slate, 'left')
  sheet(k, [at(a, low), at(turn, low), at(turn, eaves), at(a, eaves)], buff.tint)
  walls(k, site, eaves, ({ w }, base, i) => {
    if (i === 0 || i === 1) {
      panel(k, -w / 2, w / 2, base, low, 0, cream)
      if (i === 0) return
      glassCanopy(k, 1.312 - w / 2, '#352f2b')
      casement(k, 1.276 - w / 2, 4.149, 0.747, 1.151, 1)
      for (const y of [1.358, 4.116]) casement(k, 1.147, y, 1.284, 1.224)
      pipe(k, w / 2 - 0.133, low)
    } else if (i === 2) {
      panel(k, -w / 2, -w * 0.184, base, low, 0, cream)
      panel(k, -w * 0.184, w / 2, base, eaves, 0, buff)
      for (const x of [-0.459, 2.764]) for (const y of [1.371, 4.199]) casement(k, x, y)
      casement(k, 1.516, 7.033, 0.954, 1.191)
    } else {
      panel(k, -w / 2, w / 2, base, eaves, 0, buff)
      if (i === 4) {
        for (const y of [1.399, 4.124]) for (const x of [-1.686, 1.668]) casement(k, x, y)
        casement(k, 0, 7.056, 0.954, 1.184)
      }
    }
  })
}

function guard(k: Kit, x: number) {
  casement(k, x, 3.818, 1.578, 2.215, 2, 'none')
  k.box(x, 3.756, 0.354, 1.887, 0.055, 0.067, frame)
  for (let j = -6; j <= 6; j++) k.box(x + j * 0.149, 3.257, 0.345, 0.031, 0.991, 0.037, frame)
  for (const y of [2.774, 3.741])
    for (const s of [-1, 1]) k.box(x + s * 0.901, y, 0.194, 0.042, 0.053, 0.362, frame)
}

// Here the doors open onto the paved street. Keep the planting and
// utility cabinets away from the narrow strip outside these fronts.
function pair(k: Kit, site: Feature) {
  const eleven = site.id === 'w262596735'
  const [a, b, c, d] = site.points
  const depth = eleven ? 7.225 : 7.309
  bentRoof(k, [a, b, c, d], eaves, ridge, buff.tint, slate, eleven ? 'left' : 'right')
  walls(k, site, eaves, ({ w }, base, i) => {
    if (i === (eleven ? 1 : 3)) return
    panel(k, -w / 2, w / 2, base, eaves, 0, buff)
    if (i === 0) {
      glassCanopy(k, 0, eleven ? '#ded9c7' : '#373b40')
      casement(k, 0, 4.208, 0.762, 1.165, 1)
      for (const x of [-2.521, 2.481]) {
        casement(k, x, 1.36, 1.583, 1.259, 3, 'both')
        casement(k, x, 4.09, 1.238, 1.171, 2, 'both')
        attic(k, x, eaves, ridge, depth)
      }
      const end = (w / 2 - 0.154) * (eleven ? -1 : 1)
      pipe(k, end, eaves)
      verge(k, end, depth, eaves, ridge)
    } else if (i === 2) {
      casement(k, -2.018, 4.103, 1.216, 1.219)
      if (eleven) guard(k, 1.86)
      else casement(k, 1.883, 4.148, 1.212, 1.199)
      for (const x of [-2, 2]) casement(k, x, 1.397, 1.406, 1.277)
    }
  })
}

// The roof steps down to a single long span opposite the green.
function last(k: Kit, site: Feature) {
  terrace(
    k,
    site,
    0,
    5.324,
    7.139,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 2.732, 0, buff)
      panel(k, -w / 2, w / 2, 2.732, 5.324, 0, cream)
      glassCanopy(k, 4.847, dark)
      for (const x of [-4.49, -1.373, 1.722]) garageDoor(k, x, 2.385)
      for (const x of [-4.395, -1.392, 1.731, 4.772]) casement(k, x, 4.096, 1.171, 1.168)
      pipe(k, w / 2 - 0.136, 5.324)
    },
    { colour: buff }
  )
}

// This group is separate from the houses. Its ridge turns behind
// the inside corner and the two door runs face the same paved yard.
function yard(k: Kit, site: Feature) {
  const h = 2.484
  walls(k, site, h, ({ w }, b, i) => {
    panel(k, -w / 2, w / 2, b, h, 0, red)
    if (i === 5) {
      k.at(0, 0, -3.767, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 3.767,
          eaves: h,
          ridge: 4.326,
          finish: slate,
          wall: red.tint,
          over: 0.113,
          verge: 0.089,
        })
      )
    } else if (i === 3) {
      k.at(0, 0, -2.71, Math.PI / 2, () =>
        pitched(k, {
          w: 2.702,
          d: w / 2,
          eaves: h,
          ridge: 4.053,
          finish: slate,
          wall: red.tint,
          over: 0.095,
          verge: 0.064,
        })
      )
    }
    if (i === 1) for (const x of [-1.715, 1.716]) garageDoor(k, x, 2.498)
    if (i === 2) for (const x of [-1.349, 1.352]) garageDoor(k, x, 2.284)
  })
}

export default {
  homes: {
    w262596815: five,
    w262596817: link,
    w262596818: seven,
    w262596801: nine,
    w262596735: pair,
    w262596733: pair,
    w262596731: last,
    w262596799: (k, s) => garage(k, s, 0, 2, false),
    w262596803: (k, s) => garage(k, s, 1, 1),
    w262596805: (k, s) => garage(k, s, 3, 1),
    w262596814: (k, s) => garage(k, s, 1, 4),
    w262596820: yard,
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
