import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { stack } from './avocetVillas'
import { coat, type Coat } from './homeFinish'
import { bend, corner, east, gable, west, type Plot } from './jupiterPlots'
import { hoodedEntry } from './ospreyHouses'
import { ploughBack, ploughFront, ploughWall } from './ploughmanHouses'
import { ploughRoof } from './ploughmanRoofs'
import { metal } from './railwayLights'
import { opening, pipe } from './renardLights'

const straw = coat('gault:#cdaf79:#ddca98:0.471')
const pale = coat('gault:#d1b987:#e6d8b5:0.445')
const sand = coat('brick:#be8f64:#d6bb92:0.456')
const terracotta = coat('brick:#af634c:#c19e89:0.414')
const lintel = 'castConcrete:#dfc8a3'
const h = 8.82

// Full-height double opening over the entrance and a narrower
// casement over the study. The pale bands stop at the jambs.
function front(k: Kit, p: Plot, brick: Coat, seed: number) {
  const { w, n } = p
  const right = n !== 10 && n !== 8 && n !== 4 && p !== bend[1] && p !== east[1]
  const x = (f: number) => w * (right ? 1 - f : f)
  const door = opening(x(0.294), 1.319, 0.098, 2.258, 'door')
  const study = opening(x(0.703), 0.813, 0.839, 2.243)
  const holes =
    n === 10 ? [opening(x(0.298), 1.391, 0.131, 2.236), opening(x(0.706), 0.774, 0.131, 2.236)] : [door, study]
  for (let i = 1; i <= 2; i++)
    for (const wide of [true, false]) {
      const base = 2.866 * i
      const o = opening(x(wide ? 0.298 : 0.706), wide ? 1.391 : 0.774, base, base + 2.183)
      holes.push(o)
      k.box(o.x, o.low - 0.071, -0.051, o.w + 0.046, 0.164, 0.228, lintel)
      k.box(o.x, o.top + 0.141, -0.039, o.w + 0.027, 0.284, 0.189, lintel)
    }
  ploughWall(k, w, h, brick, holes, seed)
  if (n === 10) return
  k.box(study.x, study.low - 0.078, -0.046, study.w + 0.039, 0.163, 0.226, lintel)
  const lamp = (door.x + study.x) / 2 + (right ? -0.113 : 0.113)
  const gap = Math.abs(study.x - door.x) - (door.w + study.w) / 2
  stack(k, (study.x + door.x) / 2 + ((right ? -1 : 1) * (door.w - study.w)) / 4, gap)
  hoodedEntry(k, door, n, right ? -1 : 1, w * 0.719, (door.x + study.x) / 2, lamp)
}

function meters(k: Kit, w: number) {
  for (let i = 0; i < 3; i++) {
    const x = w - 0.805 - i * 0.531
    k.box(x, 0.883, 0.037, 0.449, 0.584, 0.111, metal)
    panel(k, x, 0.885, 0.095, 0.392, 0.534, 'metal:#393c42')
    panel(k, x + 0.139, 0.991, 0.101, 0.037, 0.041, '#71716e')
    if (i !== 1) k.cyl(x, 0.273, 0.079, 0.036, 0.036, 0.704, metal, 6)
  }
}

// The open end of the row faces the fields. The two upper slit
// windows and the two taller lights on each floor show in the 2026 view.
function endLights(w: number) {
  return [
    opening(w * 0.784, 1.273, 0.121, 2.223),
    ...[1, 2].flatMap((i) => [
      opening(w * 0.229, 1.176, 2.866 * i, 2.866 * i + 2.183),
      opening(w * 0.495, 0.464, 2.866 * i + 1.06, 2.866 * i + 2.178),
      opening(w * 0.784, 1.273, 2.866 * i, 2.866 * i + 2.183),
    ]),
  ]
}

export function jupiterHouse(k: Kit, p: Plot) {
  const g = p === gable,
    peak = g ? 10.142 : undefined,
    top = g ? 7.927 : h
  const brick = g
    ? terracotta
    : p === east[0] || p === west[3]
      ? sand
      : p === west[1] || p === west[4] || p === bend[1]
        ? pale
        : straw
  const [a, b, c, d] = p.ring
  const seed = p.n ?? Math.round(-a[0])
  if (g) ploughRoof(k, p.ring, top, 10.142, true, 0)
  else flatRoof(k, p.ring, top - 0.043, 'metal:#78766e')
  edge(k, a, b, (w) => {
    if (g) ploughFront(k, w, brick, 1, true, top, false, peak)
    else front(k, p, brick, seed)
  })
  edge(k, c, d, (w) => ploughBack(k, w, brick, seed, true, top, false, peak))
  function side(w: number, left: boolean) {
    const end = left && p === west[0]
    const flank = (left && p === bend[0]) || (!left && (p === east[2] || p === west[4] || p === corner))
    const windows = end
      ? endLights(w)
      : flank
        ? [1, 2].map((i) => opening(w * (left ? 0.56 : 0.44), 0.543, 2.866 * i + 1.124, 2.866 * i + 2.162))
        : []
    // Both street lights of No. 10 reach the ground. Place its
    // closed entrance on the sheltered side of the parking gap.
    const entry = !left && p === west[0] ? opening(2.451, 1.319, 0.098, 2.258, 'door') : undefined
    if (entry) windows.push(entry)
    ploughWall(k, w, top, brick, windows, seed + 5)
    if (entry) hoodedEntry(k, entry, p.n, 1, 1.891)
    if (end)
      for (const o of windows)
        if (o.w > 1) {
          k.box(o.x, o.low - 0.071, -0.051, o.w + 0.046, 0.164, 0.228, lintel)
          k.box(o.x, o.top + 0.141, -0.039, o.w + 0.027, 0.284, 0.189, lintel)
        }
    if (left && (p === west[2] || p === west[4] || p === east[2])) meters(k, w)
    if (left && p === west[2]) {
      panel(k, w - 0.069, 1.434, 0.011, 0.126, 0.228, '#e7e1cb')
      panel(k, w - 0.069, 1.517, 0.017, 0.126, 0.053, '#863838')
    }
    if (!left || (p !== west[0] && p !== west[1])) pipe(k, left ? w - 0.281 : 0.224, top)
  }
  edge(k, d, a, (w) => side(w, true))
  edge(k, b, c, (w) => side(w, false))
}
