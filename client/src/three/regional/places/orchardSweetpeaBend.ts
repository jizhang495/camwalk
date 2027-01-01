import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { casement, glassCanopy } from '../orchardAsterParts'
import { garage, garageDoor, pipe } from '../orchardFacades'
import { chalk, red, stock } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { pitched, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden } from './plans/orchardSweetpeaBend'

const clay = coat('plain:#8d4938').tint
const boards = 'enamel:#e3e5dd'
const capping = 'metal:#6c6760'

function bay(k: Kit, x: number) {
  k.box(x, 2.67, -0.038, 2.34, 5.681, 0.418, boards)
  for (let j = 1; j < 30; j++) k.box(x, j * 0.18, 0.172, 2.342, 0.019, 0.025, '#b9b3a8')
  k.box(x, 5.516, -0.046, 2.462, 0.126, 0.597, capping)
  k.at(0, 0, 0.19, 0, () => {
    for (const y of [1.432, 4.027]) casement(k, x, y, 1.164, 1.232)
  })
}

function two(k: Kit, site: Feature) {
  const h = 5.452
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, red)
    if (i === 0) {
      k.at(-0.163, 0, -4.145, 0, () =>
        pitched(k, {
          w: w / 2 + 0.146,
          d: 4.145,
          eaves: h,
          ridge: 7.736,
          finish: clay,
          wall: red.tint,
          over: 0.139,
          verge: 0.068,
          trim: boards,
        })
      )
      glassCanopy(k, 0, '#4b463b')
      casement(k, 0, 4.432, 0.526, 0.728, 1)
      bay(k, 4.168)
      for (const y of [1.363, 4.147]) {
        casement(k, -4.331, y, 1.225, 1.192)
        casement(k, -1.858, y, 1.184, 1.207)
        casement(k, 1.752, y, 0.711, 1.157, 1)
      }
      for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.168), h)
    } else if (i === 1) {
      k.box(0, 0.988, 0.041, w, 2.331, 0.094, chalk.tint)
    } else if (i === 2) {
      for (const x of [-3.917, -0.253, 3.988]) for (const y of [1.362, 4.106]) casement(k, x, y)
    }
  })
}

function four(k: Kit, site: Feature) {
  const h = 5.509
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, i === 0 ? chalk : red)
    if (i === 0) {
      k.at(-0.105, 0, -5.829, Math.PI / 2, () =>
        pitched(k, {
          w: 5.829,
          d: w / 2 + 0.048,
          eaves: h,
          ridge: 7.759,
          finish: clay,
          wall: chalk.tint,
          over: 0.088,
          verge: 0.107,
          trim: boards,
        })
      )
      glassCanopy(k, 2.025 - w / 2, '#303941')
      casement(k, 2.023 - w / 2, 4.232, 1.085, 1.201)
      bay(k, 5.543 - w / 2)
    } else if (i === 1) {
      for (const x of [-3.053, 1.763]) for (const y of [1.394, 4.207]) casement(k, x, y)
      pipe(k, 0.164 - w / 2, h)
    } else if (i === 2) {
      for (const x of [-1.799, 1.754]) for (const y of [1.421, 4.079]) casement(k, x, y)
    }
  })
}

// The two garage blocks are nearly back to back but face different
// approaches. Keep the short return along the service court.
function court(k: Kit, site: Feature) {
  const long = site.id === 'w262427082'
  const d = long ? 6.213 : 6.364,
    h = 2.459
  const front = long ? 3 : 1,
    n = long ? 4 : 2
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i !== front) return
    k.at(0, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves: h,
        ridge: long ? 4.226 : 4.313,
        finish: 'slate:#616264',
        wall: stock.tint,
        over: 0.126,
        verge: 0.094,
      })
    )
    for (let j = 0; j < n; j++) garageDoor(k, w * ((j + 0.5) / n - 0.5), 2.365)
  })
}

function store(k: Kit, site: Feature) {
  const h = 2.362
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, red)
    if (i === 0) {
      k.at(0, 0, -2.689, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 2.689,
          eaves: h,
          ridge: 4.199,
          finish: clay,
          wall: red.tint,
          over: 0.129,
          verge: 0.087,
        })
      )
    } else if (i === 1) {
      for (const x of [-1.319, 1.319]) garageDoor(k, x, 2.274)
    } else if (i === 3) {
      k.at(0, 0, -1.716, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 1.716,
          eaves: h,
          ridge: 3.431,
          finish: clay,
          wall: red.tint,
          over: 0.087,
          verge: 0.063,
        })
      )
    }
  })
}

export default {
  homes: {
    w262596837: two,
    w262520956: four,
    w262596835: (k, s) => garage(k, s, 0, 1, true, false, true),
    w262596836: store,
    w262427082: court,
    w262427083: court,
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
