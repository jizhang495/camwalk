import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { metal, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const pale = coat('gault:#e2c294:#ecdbb4:0.544')
const sand = coat('gault:#d2ac7c:#ddc39f:0.578')
const honey = coat('brick:#c69761:#d8b784:0.427')
const lintel = 'castConcrete:#e9d2a6'
const cap = 'metal:#474648'

function casements(k: Kit, x: number, w: number) {
  return [0, 1].map((i) => {
    const sill = 2.857 + 2.724 * i
    k.box(x, sill - 0.005, -0.043, w + 0.077, 0.099, 0.224, lintel)
    k.box(x, sill + 2.336, -0.03, w + 0.022, 0.287, 0.149, lintel)
    return opening(x, w, sill + 0.031, sill + 2.191)
  })
}

// The plate hoods shelter both the entrance and a tall sidelight.
// 145 has a broad opening in the same screen as its door.
export function hoodedEntry(
  k: Kit,
  o: Hole,
  label: number | undefined,
  side: number,
  span: number,
  hood = o.x,
  lamp = o.x - side * (o.w / 2 + 0.206)
) {
  const { x, low, top, deep, w } = o
  const z = -deep
  const h = top - low,
    y = (top + low) / 2
  const leaf = x - side * (w / 2 - 0.527)
  panel(k, x, y, z, w, h, metal)
  panel(k, leaf, y, z + 0.013, 0.916, h - 0.132, 'metal:#364149', 0.926, 0.701)
  const glass = w - 1.122,
    centre = x + (side * (w - glass - 0.12)) / 2
  panel(k, centre, y, z + 0.018, glass, h - 0.156, 'glass:#83877f', 0.913, 0.477)
  if (glass > 1.13) panel(k, centre, y, z + 0.033, 0.061, h - 0.099, metal)
  k.box(leaf, 0.846 + low, z + 0.047, 0.293, 0.075, 0.037, 'metal:#b4af9d')
  panel(k, leaf, 0.846 + low, z + 0.069, 0.246, 0.026, '#343539')
  k.box(leaf - side * 0.332, 1.011 + low, z + 0.072, 0.112, 0.042, 0.081, 'metal:#c6bfad')
  if (label !== undefined)
    k.sign(leaf, low + 1.824, z + 0.031, 0.214, 0.118, String(label), 'transparent', '#e9e1d4')
  k.box(x, low - 0.044, 0.009, w + 0.163, 0.14, 0.518, 'castConcrete:#c9bdac')
  k.cyl(lamp, 1.826, 0.082, 0.078, 0.078, 0.264, metal, 8)
  k.cyl(lamp, 1.831, 0.088, 0.08, 0.08, 0.151, 'light:#eedcbc', 8)
  k.box(hood, 2.457, 0.431, span, 0.213, 0.932, cap)
  k.box(hood, 2.59, 0.462, span + 0.045, 0.064, 1.012, 'metal:#646465')
  for (const u of [-1, 1]) k.box(hood + u * span * 0.4, 2.316, 0.36, 0.057, 0.098, 0.746, metal)
}

function front(k: Kit, w: number, top: number, coat: Coat, label: number, left: boolean) {
  const side = left ? 1 : -1
  const x = (ratio: number) => w * (left ? ratio : 1 - ratio)
  const narrow = w < 4.5,
    lone = label === 145
  const high = x(narrow ? 0.239 : 0.263),
    other = x(narrow ? 0.657 : 0.676)
  const glass = narrow ? 1.222 : 1.591
  const door = opening(x(lone ? 0.503 : 0.313), lone ? 3.933 : narrow ? 1.408 : 1.547, 0.094, 2.286, 'door')
  const holes: Hole[] = [...casements(k, high, 0.804), ...casements(k, other, glass), door]
  if (!lone) holes.push(opening(other, narrow ? 1.049 : 1.371, 0.172, 2.297))
  wall(k, w, top, coat, holes, label)
  hoodedEntry(k, door, label, side, lone ? 4.184 : narrow ? 2.253 : 3.014, door.x + (lone ? 0 : side * 0.455))
  if (!lone) {
    const centre = (door.x + other) / 2
    k.box(centre, 2.353, -0.037, Math.abs(door.x - other) + 1.84, 0.093, 0.161, lintel)
  }
  k.box(w / 2, top - 0.712, -0.027, w + 0.057, 0.105, 0.152, lintel)
}

function flank(k: Kit, w: number, high: number, brick: Coat, label: number, fromFront: boolean) {
  const streetEnd = label === 146 || label === 153 || label === 145
  const x = w * (fromFront ? 0.319 : 0.681)
  const windows = streetEnd ? [0, 1, 2].map((f) => opening(x, 0.619, f * 2.769 + 0.964, f * 2.769 + 2.211)) : []
  wall(k, w, high, brick, windows, label + 4)
  k.box(w / 2, 2.561, -0.041, w + 0.04, 0.077, 0.147, lintel)
  k.box(w / 2, high - 0.715, -0.042, w + 0.043, 0.098, 0.166, lintel)
  pipe(k, fromFront ? w - 0.239 : 0.239, high)
}

function back(k: Kit, w: number, top: number, brick: Coat, label: number, left: boolean) {
  const x = (v: number) => w * (left ? 1 - v : v)
  const door = opening(x(0.251), 1.041, 0.16, 2.283, 'door')
  const holes: Hole[] = [door, opening(x(0.677), 1.451, 0.913, 2.271)]
  for (const f of [1, 2]) {
    const y = f * 2.756
    holes.push(opening(x(0.249), 0.883, y + 1.044, y + 2.178), opening(x(0.702), 1.352, y + 0.872, y + 2.172))
  }
  wall(k, w, top, brick, holes, label * 3)
  panel(k, door.x, 1.219, -door.deep, door.w, 2.14, metal)
  panel(k, door.x, 1.555, 0.014 - door.deep, 0.755, 1.052, 'glass:#566069', 0.926, 0.557)
  k.box(door.x + 0.353, 0.91, 0.046 - door.deep, 0.148, 0.044, 0.075, 'metal:#b7bcba')
  k.box(w / 2, top - 0.715, -0.026, w + 0.043, 0.098, 0.132, lintel)
  k.box(w / 2, 2.561, -0.041, w + 0.04, 0.077, 0.147, lintel)
  for (const u of [0.271, 0.688]) {
    k.box(x(u), 2.735, 0.009, 0.178, 0.137, 0.037, 'castConcrete:#d3c3ae')
    for (const i of [-1, 0, 1]) panel(k, x(u), 2.735 + i * 0.026, 0.03, 0.119, 0.011, '#716961')
  }
  k.cyl(x(0.914), 2.336, 0.028, 0.092, 0.092, 0.073, metal, 10, Math.PI / 2)
  k.cyl(x(0.914), 2.336, 0.069, 0.064, 0.064, 0.022, '#242429', 10, Math.PI / 2)
  const lamp = door.x + (left ? -1 : 1) * 0.801
  k.box(lamp, 1.814, 0.083, 0.049, 0.234, 0.223, metal)
  k.cyl(lamp, 1.955, 0.186, 0.069, 0.048, 0.143, 'light:#dad4c4', 6)
  k.cyl(lamp, 2.044, 0.186, 0.019, 0.103, 0.093, metal, 6)
  if (label === 146) {
    k.cyl(w * 0.483, top - 0.224, 0.077, 0.011, 0.012, 2.312, metal, 6)
    k.cyl(w * 0.483, top - 2.257, 0.036, 0.006, 0.007, 2.919, metal, 5)
    k.box(w * 0.483, top - 3.729, 0.043, 0.078, 0.111, 0.066, metal)
    k.rod(w * 0.483, top + 0.803, -0.237, w * 0.483, top + 0.803, 0.435, 0.011, metal, 6)
    for (let j = 0; j < 6; j++) k.box(w * 0.483, top + 0.805, -0.197 + 0.121 * j, 0.263, 0.017, 0.017, metal)
  }
}

// Attached pairs have one continuous coping. The edge on the party
// line has no windows, downpipe or second exterior wall.
export function ospreyHouse(
  k: Kit,
  { points: p }: Feature,
  label: number,
  left: boolean,
  face = label % 2 ? 2 : 0
) {
  const top = [140, 142].includes(label) ? 8.858 : 8.741
  const brick = label === 147 || label === 149 ? honey : label >= 151 || label < 140 ? sand : pale
  flatRoof(k, p, top - 0.025, 'metal:#817b73')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % 4], (w) => {
      if (i === face) front(k, w, top, brick, label, left)
      else if (i === (face + 2) % 4) back(k, w, top, brick, label, left)
      else if (label === 145 || label === 171 || i === (face + (left ? 3 : 1)) % 4)
        flank(k, w, top, brick, label, i === (face + 1) % 4)
    })
}
