import type { Feature, Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { row, type Row } from './maythorpePlots'
import { hoodedEntry } from './ospreyHouses'
import { ploughBack, ploughWall } from './ploughmanHouses'
import { ploughRoof } from './ploughmanRoofs'
import { light, metal, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const ochre = coat('gault:#d3b388:#e7d3a5:0.459')
const buff = coat('gault:#d3b177:#e8cf9d:0.478')
const copper = coat('brick:#b47555:#dcad86:0.462')
const belt = 'castConcrete:#dfc69d'
const top = 8.585

// The broad upper casement sits towards the party wall. At 14 and
// 16 it is above the entrance, with a narrower light over the study.
export function maythorpeFront(
  k: Kit,
  w: number,
  brick: Coat,
  n: number | undefined,
  form: Row[3],
  left: boolean,
  h: number
) {
  const small = form === 'low',
    tall = form === 'avenue',
    wide = form === 'wide'
  const x = (u: number) => w * (left ? u : 1 - u)
  const broad = x(wide ? 0.484 : 0.671),
    slim = x(wide ? 0.196 : 0.225)
  const right = tall ? (n === 281 || n === 283 || n === 271 ? !left : left) : small ? !left || n === 12 : left
  const entrance = wide ? w * 0.488 : right ? w * (small ? 0.718 : 0.668) : w * (small ? 0.282 : 0.332)
  const study = wide ? w * 0.797 : w * (right ? 0.253 : 0.747)
  const door = opening(entrance, tall ? 1.516 : 1.211, 0.103, 2.273, 'door')
  const lightWidth = wide ? 1.591 : small ? 1.066 : tall ? 1.489 : 0.701
  const view = opening(study, lightWidth, tall ? 0.132 : 0.871, 2.266)
  const seed = n ?? Math.round(w * 7)
  const holes: Hole[] = [door, view]
  if (wide) holes.push(opening(w * 0.196, 1.331, 0.874, 2.266))
  for (let j = 0; j < (small ? 1 : 2); j++) {
    const y = 2.811 + 2.689 * j
    const windows = [
      opening(slim, tall ? 0.826 : 0.576, y, y + 2.126),
      opening(broad, tall ? 1.537 : 1.125, y, y + 2.126),
    ]
    if (wide) windows.push(opening(w * 0.797, 1.407, y, y + 2.126))
    for (const o of windows) {
      holes.push(o)
      k.box(o.x, y - 0.049, -0.042, o.w + 0.053, 0.111, 0.211, belt)
      k.box(o.x, o.top + 0.104, -0.031, o.w + 0.061, 0.209, 0.153, belt)
    }
  }
  wall(k, w, h, brick, holes, seed)
  const span = wide ? 1.764 : Math.abs(study - entrance) + (lightWidth + door.w) * 0.5 + 0.317
  const centre = wide ? entrance : (study + entrance) * 0.5 + ((right ? 1 : -1) * (door.w - lightWidth)) / 4
  hoodedEntry(k, door, n, right ? -1 : 1, span, centre, wide ? entrance + 0.928 : (study + entrance) * 0.5)
  if (!small) k.box(w / 2, h - 0.643, -0.031, w, 0.106, 0.159, belt)
  if (!tall) pipe(k, x(0.031), h)
}

// Pairs share the same parapet and omit the party elevation. The
// small bathroom openings at the junction are visible above the drive.
function build(k: Kit, p: Vec2[], n: Row[1], form: Row[3], join?: Row[4]) {
  const small = form === 'low',
    tall = form === 'avenue',
    left = join === 'right' || (!join && n !== 271)
  const brick = small ? copper : tall ? ochre : buff
  const high = small ? 5.392 : tall ? top : 8.261
  const ridge = 7.461
  if (small) ploughRoof(k, p, high, ridge, false, n === 26 ? 0 : 2)
  else flatRoof(k, p, high - 0.047, 'metal:#837e72')
  const [a, b, c, d] = p
  edge(k, a, b, (w) => maythorpeFront(k, w, brick, n, form, left, high))
  edge(k, c, d, (w) => {
    if (!tall) return ploughBack(k, w, brick, n ?? 1, left, high, small)
    const sliders = opening(w * 0.46, Math.min(w * 0.5, 2.634), 0.134, 2.223, 'recess')
    const holes: Hole[] = [sliders, opening(w * 0.846, 0.659, 0.995, 2.186)]
    for (let j = 1; j < 3; j++)
      for (const x of [0.236, 0.691]) holes.push(opening(x * w, 1.215, j * 2.697 + 0.923, j * 2.697 + 2.183))
    wall(k, w, high, brick, holes, n ?? 2)
    light(k, sliders, n ?? 3, true)
    pipe(k, left ? w - 0.151 : 0.151, high)
  })
  function flank(w: number, start: boolean) {
    const x = n === 271 && start ? 7.677 : w * (start ? 0.481 : 0.519)
    const holes =
      small || form === 'wide'
        ? []
        : (tall ? [0, 1, 2] : [1, 2]).map((j) => opening(x, 0.522, j * 2.693 + 1.113, j * 2.693 + 2.182))
    ploughWall(k, w, high, brick, holes, n ?? 1, small ? ridge : undefined)
    if (tall) {
      k.box(w / 2, high - 0.641, -0.036, w, 0.101, 0.161, belt)
      k.box(w / 2, 2.438, -0.041, w, 0.092, 0.151, belt)
    }
    if (!small) pipe(k, start ? w - 0.14 : 0.14, high)
    if (n === 16 || n === 14 || n === 271 || n === 12) {
      for (let i = 0; i < 2; i++) {
        const u = start ? 0.567 + i * 0.476 : w - 0.567 - i * 0.476
        k.box(u, 0.884, 0.037, 0.435, 0.651, 0.111, metal)
        panel(k, u, 0.884, 0.098, 0.386, 0.596, 'metal:#48484a')
      }
    }
  }
  if (join !== 'right') edge(k, b, c, (w) => flank(w, true))
  if (join !== 'left') edge(k, d, a, (w) => flank(w, false))
}

export function house(k: Kit, f: Feature, [, n, i, kind, party]: Row) {
  build(k, [...f.points.slice(i), ...f.points.slice(0, i)], n, kind, party)
}

export function avenueHouses(k: Kit) {
  for (const [i, { ring, n, single }] of row.entries()) {
    build(k, ring, n, 'avenue', single ? undefined : i % 2 ? 'right' : 'left')
    if (n === 271)
      edge(k, ring[0], ring[1], (w) => {
        const surface = 'glass:#324156'
        for (let j = 0; j < 4; j++) k.box(w / 2, top + 0.058, -2.056 - j * 1.084, 3.308, 0.074, 1.031, surface)
      })
  }
}
