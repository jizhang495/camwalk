import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { lobby, loggia, metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

// The two facing bricks change at the inset lobby. Pale courses
// turn the corners above the open galleries and below the coping.
const buff = coat('gault:#dfc18a:#e5d3aa:0.555')
const taupe = coat('brick:#aa9581:#c6b7a6:0.411')
const trim = 'castConcrete:#e3cdab'
const roof = 9.081
const course = 2.786
function bands(k: Kit, w: number) {
  for (const y of [2.721, 5.507, 8.293]) k.box(w / 2, y, -0.022, w + 0.052, 0.103, 0.156, trim)
}

function tall(x: number, w: number, f: number) {
  const y = 0.14 + course * f
  return opening(x, w, y + 0.032, y + 2.194)
}

function gallery(x: number, w: number, f: number) {
  const y = 0.147 + f * course
  return { ...opening(x, w, y, y + 2.193, 'recess'), deep: 1.527 }
}

function stores(k: Kit, o: Hole) {
  store(k, o)
  const x = o.x - o.w / 2 - 0.206
  k.cyl(x, o.top - 0.268, 0.049, 0.156, 0.156, 0.083, metal, 10, Math.PI / 2)
  panel(k, x, o.top - 0.268, 0.109, 0.184, 0.158, 'light:#f1e6d1')
}

function greenSide(k: Kit, w: number) {
  const bay = 11.194
  const door = opening(2.023, 2.044, 0.012, 2.314, 'door')
  const east: Hole[] = [door]
  const lg = [1, 2].map((f) => gallery(2.249, 3.549, f))
  for (const x of [6.066, 9.208]) for (const f of [1, 2]) east.push(tall(x, 1.545, f))
  wall(k, bay, roof, buff, east.concat(lg), 6)
  bands(k, bay)
  stores(k, door)
  lg.forEach((o, i) => loggia(k, o, i + 3, false, i === 0))
  for (const x of [4.185, 7.77, 10.177]) panel(k, x, 1.116, 0.005, 0.015, 3.067, '#837054')
  for (const f of [0, 1, 2])
    k.box(2.249, 2.508 + f * course, -0.038, 3.551, 0.279, 0.123, f === 1 ? trim : 'stock:#ebd6a2')
  const gap = 2.352
  k.at(bay, 0, 0, 0, () => {
    const stair = { ...opening(gap / 2, gap, -0.466, roof, 'recess'), deep: 1.035 }
    wall(k, gap, roof, taupe, [stair], 12, -0.466)
    k.at(0, 0, -1.034, 0, () => {
      const entry = { ...opening(gap / 2, 1.614, 0.068, 2.412, 'recess'), deep: 1.797 }
      const windows = [1, 2].map((f) => tall(gap / 2, 1.49, f))
      wall(k, gap, roof - 0.27, taupe, [entry, ...windows], 13)
      lobby(k, entry)
    })
  })
  k.at(bay + gap, 0, 0, 0, () => {
    const span = w - bay - gap
    const holes: Hole[] = []
    for (const x of [1.497, 4.986, 8.208]) for (const f of [0, 1, 2]) holes.push(tall(x, 1.44, f))
    const turn = [0, 1, 2].map((f) => ({ ...gallery(span - 1.118, 0.848, f), deep: 0.358 }))
    wall(k, span, roof, taupe, holes.concat(turn), 11)
    bands(k, span)
    // The narrow openings look sideways into the corner loggia.
    turn.forEach((o, i) => loggia(k, o, 19 + i))
    pipe(k, 3.313, roof)
  })
}

function serviceEnd(k: Kit, w: number) {
  const holes: Hole[] = []
  for (const x of [2.26, 4.864]) for (const f of [1, 2]) holes.push(tall(x, 0.826, f))
  const end = [1, 2].map((f) => ({ ...gallery(w - 1.077, 0.856, f), deep: 0.363 }))
  wall(k, w, roof, buff, holes.concat(end), 1)
  bands(k, w)
  end.forEach((o, i) => loggia(k, o, 12 + i))
  for (const x of [1.82, 4.415, 6.86]) panel(k, x, 1.147, 0.006, 0.022, 2.996, '#918060')
}

function parkSide(k: Kit, w: number, wing: boolean) {
  const balconies: Hole[] = []
  const holes: Hole[] = []
  const shutters = opening(2.169, 1.807, 0.102, 2.285, 'door')
  if (wing) {
    holes.push(shutters)
    for (const f of [0, 1, 2]) {
      if (f !== 0) holes.push(tall(1.905, 1.552, f))
      holes.push(tall(5.146, 1.551, f))
      balconies.push(gallery(w - 2.81, 4.261, f))
    }
  } else {
    for (const f of [0, 1, 2]) for (const x of [0.19, 0.5, 0.81]) balconies.push(gallery(w * x, w * 0.244, f))
  }
  wall(k, w, roof, wing ? buff : taupe, holes.concat(balconies), 23)
  bands(k, w)
  balconies.forEach((o, i) => loggia(k, o, i + 17, !wing && i % 3 !== 2, wing && i === 1))
  if (wing) stores(k, shutters)
}

function back(k: Kit, w: number, brick: Coat, seed: number) {
  const holes: Hole[] = []
  const n = Math.floor(w / 2.718)
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    for (const f of [0, 1, 2]) holes.push(tall(x, i % 2 === 1 ? 0.889 : 1.442, f))
  }
  wall(k, w, roof, brick, holes, seed)
  bands(k, w)
}

export function railwayFlats(k: Kit, { points: p }: Feature) {
  flatRoof(k, p, roof - 0.032, 'metal:#807d73')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % p.length], (w) => {
      if (i === 6) greenSide(k, w)
      else if (i === 7 || i === 1) parkSide(k, w, i === 1)
      else if (i === 5) serviceEnd(k, w)
      else back(k, w, i === 0 ? taupe : buff, i)
    })
}
