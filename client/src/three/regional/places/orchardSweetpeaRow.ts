import type { Feature } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { panel } from '../homeFinish'
import { dish } from '../matthewsVillaParts'
import { casement } from '../orchardAsterParts'
import { door, pipe, terrace } from '../orchardFacades'
import { blue, chalk, entrance, keyed, slate, stock, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, stack } from '../placeParts'
import { paintYard } from '../yardParts'
import { bench, facing, garden, lamp } from './plans/orchardSweetpeaRow'

function bay(k: Kit, x: number, w: number, pale = false) {
  const end = pale ? 5.654 : 5.353
  k.box(x, end / 2 - 0.02, 0.117, w, end + 0.213, 0.397, pale ? chalk.tint : blue.tint)
  k.box(x, end + 0.1, 0.173, w + 0.15, 0.104, 0.543, 'metal:#807c76')
  k.at(0, 0, 0.331, 0, () => {
    casement(k, x, pale ? 1.33 : 1.443, 1.296, pale ? 1.732 : 1.267)
    casement(k, x, 4.165, 1.306)
  })
}

// Slender timber lattice around the lower window beside the pink door.
function trellis(k: Kit, x: number) {
  const wood = '#986638'
  const square = (u: number, v: number) => {
    for (const s of [-1, 1]) k.box(u, v, 0.147, 0.025, 0.497, 0.041, wood, 0, 0, (s * Math.PI) / 4)
  }
  for (let i = 0; i < 6; i++) square(x + 0.353 * (i - 2.5), 2.525)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) square(x + s * 0.881, 0.412 + 0.352 * i)
    k.box(x + s * 1.052, 1.473, 0.154, 0.049, 2.478, 0.055, wood)
    k.box(x, 2.523 + s * 0.184, 0.151, 2.154, 0.041, 0.053, wood)
  }
}

// The pair at 27 and 29 are pale blue under the brick. The pair at
// the other end have ivory render at the third floor instead.
function paired(k: Kit, site: Feature) {
  const first = site.id === 'w262596719',
    pink = site.id === 'w262596720'
  const pale = !first && !pink
  const low = 8.375,
    high = pale ? 10.461 : 10.684
  terrace(
    k,
    site,
    0,
    low,
    high,
    (w, b, d) => {
      k.at(-w / 2, 0, 0, 0, () => {
        if (pale) {
          panel(k, 0, w, b, 5.893, 0, stock)
          panel(k, 0, w, 5.893, low, 0, chalk)
        } else {
          panel(k, 0, w, b, 2.887, 0, blue)
          panel(k, 0, w, 2.887, low, 0, stock)
        }
        const c = w / 2
        if (pale) {
          door(k, c, '#e8e7db', 'single', false)
          k.box(c, 2.392, 0.193, 1.606, 0.074, 0.446, 'glass:#a6aca7')
        } else entrance(k, c, pink ? '#a66379' : '#456580')
        keyed(k, c, 4.17, 0.774, 1.222, 1)
        casement(k, c, 7.015, 0.589, 0.681, 1)
        for (const s of [-1, 1]) {
          const x = c + s * w * 0.3
          if (s === (pink || site.id === 'w262596742' ? 1 : -1)) bay(k, x, pale ? 2.469 : 2.142, pale)
          else {
            keyed(k, x, 1.386, 1.268, 1.142)
            keyed(k, x, 4.132)
            if (pink) trellis(k, x)
          }
          casement(k, x, 7.086, 1.32, 1.205)
        }
        const left = first || site.id === 'w262596741'
        verge(k, 0.126, d, low, high)
        if (!left) verge(k, w - 0.134, d, low, high)
        pipe(k, left ? 0.422 : w - 0.434, low)
        if (pink) {
          stack(k, 3.848, -d / 2, high - 0.932, high + 0.734, stock.tint, 0)
          // Single flush collector on the right side of the slope.
          const a = Math.atan2(high - low, d / 2)
          k.box(7.789, low + (high - low) * 0.469 + 0.104, -d * 0.234, 1.772, 0.105, 2.414, 'metal:#6b6962', a)
          k.box(
            7.789,
            low + (high - low) * 0.469 + 0.183,
            -d * 0.234 + 0.067,
            1.691,
            0.034,
            2.311,
            'glass:#65747b',
            a
          )
        }
      })
    },
    { colour: stock, finish: slate }
  )
}

function short(k: Kit, site: Feature) {
  terrace(
    k,
    site,
    0,
    5.59,
    8.478,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 5.59, 0, stock)
      for (const x of [-w * 0.339, 0, w * 0.339]) casement(k, x, 4.156, 1.182, 1.129)
      keyed(k, 0, 1.437)
      keyed(k, w * 0.339, 1.437)
      entrance(k, -w * 0.339, '#6e5e45')
      pipe(k, -w / 2 + 0.135, 5.58)
      stack(k, -w / 2 + 0.426, -2.761, 7.151, 8.967, stock.tint, 0)
    },
    { colour: stock }
  )
}

const colours = {
  w262596723: '#724159',
  w262596724: '#34487a',
  w262596729: '#edbd25',
  w262596737: '#386382',
  w262598896: '#80483a',
  w262598895: '#526147',
  w262596739: '#993959',
}

function tall(k: Kit, site: Feature) {
  const yellow = site.id === 'w262596729',
    navy = site.id === 'w262596724'
  const right = yellow || navy || site.id === 'w262596739' || site.id === 'w262598896'
  const low = 8.381,
    high = yellow ? 10.908 : 11.01
  terrace(
    k,
    site,
    0,
    low,
    high,
    (w, b, d) => {
      if (yellow) {
        panel(k, -w / 2, w / 2, b, 2.893, 0, blue)
        panel(k, -w / 2, w / 2, 2.893, low, 0, stock)
      } else panel(k, -w / 2, w / 2, b, low, 0, stock)
      const hand = right ? 1 : -1,
        enter = hand * w * 0.247,
        x = -hand * w * 0.213
      entrance(k, enter, colours[site.id as keyof typeof colours], yellow ? 2.453 : 2.062)
      if (yellow || site.id === 'w262596739') {
        const u = enter + 0.708
        k.box(u, 1.136, 0.073, 0.394, 2.217, 0.175, '#443a35')
        windowGlass(k, u, 1.177, 0.178, 0.303, 2.038, 4)
      }
      for (const y of [4.193, 7.014]) keyed(k, enter, y, 0.717, 1.125, 1)
      if (navy || site.id === 'w262598895') {
        k.box(x, 4.124, 0.123, 1.841, 8.686, 0.451, blue.tint)
        k.box(x, 8.47, 0.117, 2.056, 0.104, 0.687, 'metal:#615e5b')
        k.at(0, 0, 0.346, 0, () => {
          for (const y of [1.378, 4.192, 7.026]) casement(k, x, y, 1.152, 1.25)
        })
      } else {
        keyed(k, x, 1.418, 1.365, 1.379)
        keyed(k, x, 4.155, 1.367)
        casement(k, x, 7.009, 1.329)
      }
      if (yellow || navy) dish(k, enter + hand * (yellow ? -0.817 : 0.631), 6.883)
      if (right) {
        verge(k, w / 2 - 0.13, d, low, high)
        pipe(k, w / 2 - 0.394, low)
        stack(k, w / 2 - 1.682, -d / 2, high - 0.963, high + 0.781, stock.tint, 0)
      } else {
        pipe(k, -w / 2 + 0.411, low)
        verge(k, -w / 2 + 0.148, d, low, high)
      }
    },
    { colour: stock }
  )
}

function seat(k: Kit) {
  const timber = 'enamel:#e6e3d9'
  k.at(bench[0], 0, bench[1], facing, () => {
    for (const x of [-0.729, 0.729]) {
      for (const z of [-0.214, 0.214]) k.box(x, 0.276, z, 0.072, 0.798, 0.079, timber)
      k.box(x, 0.675, 0, 0.101, 0.069, 0.589, timber)
    }
    for (let j = 0; j < 4; j++) k.box(0, 0.423, 0.144 * (j - 1.5), 1.526, 0.06, 0.119, timber)
    for (let i = -6; i <= 6; i++) k.box(i * 0.108, 0.721, -0.235, 0.063, 0.452, 0.064, timber, -0.164)
    k.box(0, 0.948, -0.282, 1.591, 0.083, 0.092, timber)
  })
}

export default {
  homes: {
    w262596719: paired,
    w262596720: paired,
    w262596722: short,
    w262596723: tall,
    w262596724: tall,
    w262596729: tall,
    w262596737: tall,
    w262598896: tall,
    w262598895: tall,
    w262596739: tall,
    w262596741: paired,
    w262596742: paired,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    rigid(k, k.ground(...bench), () => seat(k))
    lampColumn(k, ...lamp, facing, 5.979, 'metal:#2c363a')
  },
} satisfies Place
