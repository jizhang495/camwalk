import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { lobby, loggia, metal, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

// The corner in Geograph 7675770 shows a cornice and two continuous
// pale bands on the blocks south of the junction.
const buff = coat('gault:#c8a678:#dfccaa:0.486')
const stone = 'castConcrete:#ecd7b0'
const top = 9.035
const level = 2.814

function courses(k: Kit, w: number) {
  for (const y of [2.583, 5.401, 8.225]) k.box(w / 2, y, -0.04, w + 0.05, 0.121, 0.218, stone)
}

function window(x: number, w: number, f: number, base: number, tall = false) {
  const y = level * f + (f ? 0 : base)
  return opening(x, w, y + (tall ? 0.086 : 0.824), y + 2.126)
}

function end(k: Kit, w: number, east: boolean, base: number, north: boolean) {
  const holes: Hole[] = [],
    returns: Hole[] = []
  // The photograph across the garden of 146 shows the narrow opening
  // in the side of the balcony and two taller lights at the north end.
  const forward = east === north
  for (const f of [0, 1, 2]) {
    const y = (f ? 0.076 : base) + level * f
    const turn = forward ? 0.884 : 0.116
    returns.push({ ...opening(w * turn, 0.829, y, y + 2.218, 'recess'), deep: 0.453 })
    for (const x of forward ? [0.318, 0.619] : [0.381, 0.682]) holes.push(window(x * w, 1.169, f, base, true))
  }
  wall(k, w, top, buff, [...holes, ...returns], east ? 16 : 3)
  returns.forEach((o, i) => loggia(k, o, i * 3 + 1))
  courses(k, w)
}

function avenue(k: Kit, w: number, east: boolean) {
  const gallery: Hole[] = [],
    holes: Hole[] = []
  const grade = (u: number) => (east ? u * 0.011 - 0.112 : 0.28 - u * 0.011)
  for (const f of [0, 1, 2]) {
    for (const x of [1.947, 12.844, w - 12.844, w - 1.947]) {
      const y = level * f + (f ? 0.087 : grade(x))
      const o = { ...opening(x, 2.96, y, y + 2.193, 'recess'), deep: 1.612 }
      gallery.push(o)
      k.box(x, y + 2.323, -0.036, 3.006, 0.248, 0.138, stone)
    }
    for (const r of [5.244, 8.536, w - 8.536, w - 5.244]) holes.push(window(r, 1.528, f, grade(r), true))
    if (f) holes.push(window(w / 2, 1.698, f, 0, true))
  }
  const entry = { ...opening(w / 2, 2.26, grade(w / 2) + 0.026, 2.381, 'recess'), deep: 1.71 }
  wall(k, w, top, buff, [...gallery, ...holes, entry], east ? 4 : 12)
  gallery.forEach((o, i) => loggia(k, o, i + (east ? 4 : 9), false, i === (east ? 4 : 6)))
  courses(k, w)
  lobby(k, entry)
  k.box(w / 2, 2.431, 0.414, 2.675, 0.157, 0.924, metal)
  for (const x of [4.18, 10.651, w - 10.651, w - 4.18]) pipe(k, x, top)
}

function back(k: Kit, w: number, east: boolean) {
  const holes: Hole[] = []
  for (const side of [-1, 1])
    for (let j = 0; j < 5; j++) {
      const d = [1.471, 4.408, 7.722, 11.435, 14.714][j]
      const x = side > 0 ? w - d : d
      const base = east ? 0.36 - x * 0.011 : x * 0.011 - 0.096
      for (const f of [0, 1, 2]) holes.push(window(x, j % 2 ? 1.596 : 0.631, f, base))
      if (j === 0 || j === 3) pipe(k, side > 0 ? x - 0.932 : x + 0.932, top)
    }
  wall(k, w, top, buff, holes, 6)
  courses(k, w)
}

export function ospreyFlats(k: Kit, { points: p, id }: Feature) {
  const east = id === 'w650349231'
  flatRoof(k, p, top - 0.054, 'metal:#837e75')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % 4], (w) => {
      if (i % 2 === 1) end(k, w, east, i === 1 ? -0.099 : 0.274, i === 1)
      else if (i === (east ? 2 : 0)) avenue(k, w, east)
      else back(k, w, east)
    })
}
