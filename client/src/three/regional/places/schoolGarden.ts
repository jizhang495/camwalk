import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub, type Foliage } from '../../plants'
import type { Place } from '../placePainters'
import { at, beds, paths, slabs, type Area } from './plans/schoolGarden'

// The ground behind School Court. The council's picture of 8 April 2008 shows grey slabs before
// the navy doors, narrow beds with tulips, daisies and a yellow bush against the walls, and a
// tarmac path with an edge of red bricks laid flat:
// https://www.cambridge.gov.uk/school-court-sheltered-housing-scheme
// It shows one corner only. The course of the paths, the lawn between them and the beds at the
// other doors are estimates.
const tarmac = 'asphalt:#8d857b',
  edging = 'pavers:#94503f',
  slab = 'flags:#aaa69d',
  soil = 'soil:#5d4c3c'

const area = (k: Kit, [[u0, u1], [v0, v1]]: Area, y: number, finish: string, grow = 0) =>
  k.convexGround(
    [at(u0 - grow, v0 - grow), at(u1 + grow, v0 - grow), at(u1 + grow, v1 + grow), at(u0 - grow, v1 + grow)],
    y,
    finish
  )

const greens = ['#5f7a48', '#6d8450', '#50693f', '#7f8c60'].map((tint) => foliage(tint))
const petals = ['#c9a327', '#b03a34', '#d8d7cc', '#c97f2b'].map((tint) => foliage(tint))

function planting(k: Kit, [[u0, u1], [v0, v1]]: Area, seed: number) {
  const long = Math.max(u1 - u0, v1 - v0),
    wide = Math.min(u1 - u0, v1 - v0),
    along = u1 - u0 > v1 - v0
  const spot = (s: number, t: number) =>
    at(...((along ? [u0 + s, v0 + t] : [u0 + t, v0 + s]) as [number, number]))
  const plant = (s: number, t: number, w: number, h: number, leaf: Foliage, n: number, cards: number) => {
    const [x, z] = spot(s, t)
    rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0.02, z], w, h, leaf, { seed: n * 1.9, cards, sides: 5 }))
  }
  const n = Math.max(1, Math.round((long - 0.5) / 0.75))
  for (let i = 0; i < n; i++) {
    const s = 0.35 + ((long - 0.7) * (i + 0.5)) / n,
      j = i * 5 + seed * 3
    plant(s, wide * 0.38, 0.62 + (j % 4) * 0.07, 0.42 + (j % 3) * 0.09, greens[j % 4], j, 22)
    if (j % 3) plant(s + 0.3, wide * 0.72, 0.36, 0.28, petals[j % 4], j + 2, 12)
  }
}

const place: Place = {
  *paint(k) {
    terrain(k, () => {
      for (const p of paths) area(k, p, 0.008, edging, 0.11)
      for (const p of paths) area(k, p, 0.02, tarmac)
      for (const p of slabs) area(k, p, 0.03, slab)
      for (const p of beds) area(k, p, 0.03, soil)
    })
    yield
    for (const [i, bed] of beds.entries()) {
      planting(k, bed, i)
      yield
    }
    // The yellow bush beside a door.
    const [x, z] = at(12.1, 25)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 1.1, 1.05, foliage('#c3a02e'), { seed: 4, cards: 70, size: 0.24 })
    )
  },
}
export default place
