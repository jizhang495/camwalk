import type { Feature, Vec2 } from '../../geo'
import {
  at,
  elevation,
  masonry,
  mix,
  opening,
  panel,
  stroke,
  type Opening,
  type Point,
} from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { flat, joinery } from './maltingHouse'
import { arched, eaves, iron, painted, pipe, pitched, sillOf, stack, white, welsh } from './maltingLaneParts'
import { maltingMansard, venetian, voussoirs } from './millCornerHouses'
import { apron } from './romseyShopParts'

// The converted shop at No. 32 used to house the Academy of Ancient Music.
// The two street elevations in the particulars for No. 30 put their junction
// 0.82 m closer to Malting Lane. The outer perimeter and access stay as mapped.
const joint: Vec2 = [-280.098, 546.549]
const fresh = 'stock:#ece0ba',
  gault = 'mixedStock:#dec89c:#aba087:0.41',
  pale = '#d9d5c9',
  up: Point = [0, 1, 0]

function headed(k: Kit, o: Opening, tint: string, rise = 0.078) {
  arched(k, o, rise, tint, false, pale)
  voussoirs(k, o, rise, tint)
}

function greenDoor(k: Kit, o: Opening, step: number) {
  const { x, w, depth, sill, head } = o,
    z = -depth,
    top = head - 0.186,
    mint = 'enamel:#8caca1'
  k.box(x, (step + sill) / 2, z / 2, w, step - sill, depth, fresh)
  k.box(x, step - 0.019, z / 2, w + 0.057, 0.045, depth + 0.077, 'stone:#b39e87')
  k.box(x, (top + head) / 2, z, w, head - top, 0.057, 'glass:#363433')
  k.box(x, (step + top) / 2, z, w, top - step, 0.085, mint)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.026), (top + step) / 2, z + 0.049, 0.052, top - step, 0.046, white)
    for (const [height, h] of [
      [0.48, 0.563],
      [1.269, 0.667],
      [1.782, 0.184],
    ]) {
      const u = x + s * 0.174
      panel(k, u, step + height, z + 0.046, 0.215, h, '#627d74', 0.95, 0.56)
      panel(k, u, step + height - 0.007, z + 0.049, 0.182, h - 0.046, mint)
    }
  }
  k.box(x, top, z + 0.052, w, 0.068, 0.055, white)
  k.box(x, step + 0.845, z + 0.071, 0.279, 0.075, 0.042, 'metal:#aea895')
  k.box(x - 0.342, step + 0.988, z + 0.067, 0.043, 0.097, 0.066, 'metal:#999986')
}

// Small white-boarded gable set into the brighter, recently slated pitch.
function attic(k: Kit) {
  k.at(0.265, 0, -0.819, 0, () => {
    const h = 7.614,
      peak = 8.301,
      deep = -2.378
    for (const s of [-1, 1]) {
      const x = s * 0.582
      flat(
        k,
        [
          [x, 6.072, 0],
          [x, h, 0],
          [x, h, deep],
          [x, 6.072, deep],
        ],
        painted,
        [s, 0, 0]
      )
      k.rod(x * 1.108, h, 0.071, 0, peak, 0.071, 0.029, iron, 5)
      for (let i = 0; i < 8; i++) panel(k, s * 0.509, 6.4 + i * 0.159, 0.016, 0.146, 0.013, '#bfbdb2')
    }
    pitched(
      k,
      [
        [-0.645, h, 0.064],
        [-0.645, h, deep],
      ],
      [
        [0.645, h, 0.064],
        [0.645, h, deep],
      ],
      [
        [0, peak, 0.064],
        [0, 8.06, deep],
      ],
      welsh
    )
    k.tri([-0.645, h, 0.043], [0.645, h, 0.043], [0, peak, 0.043], white)
    for (let i = 1; i < 5; i++) panel(k, 0, h + i * 0.132, 0.049, 1.29 * (1 - i * 0.194), 0.014, '#b0afa6')
    const sash = opening(0, 0.887, 6.306, h, 0.088)
    masonry(k, 1.164, 6.055, h, white, [sash])
    joinery(k, sash, { cols: 1, rows: 2, sash: true })
    venetian(k, sash, '#babab9')
    sillOf(k, sash)
  })
}

function rear(k: Kit, b: Feature, a: Vec2, z: Vec2, top: number, paint: string, lower: boolean) {
  elevation(k, b, a, z, (w, base) => {
    const cuts = lower
      ? [opening(0, 0.911, 0.91, 2.324)]
      : [opening(0.216, 0.916, 0.937, 2.267), opening(-0.374, 0.874, 3.181, 4.563)]
    masonry(k, w, base, top, paint, cuts)
    for (const o of cuts) {
      joinery(k, o, { cols: 2, rows: 2, sash: true })
      sillOf(k, o)
    }
  })
  eaves(k, [a, z], top - 0.05, 0.092)
}

export function number32(k: Kit, b: Feature) {
  const [left, , r, l] = b.points,
    eave = 5.61,
    ridge = 8.06,
    low = 5.149
  elevation(k, b, left, joint, (w, base, grade) => {
    const ground = opening(-0.589, 0.886, 0.831, 2.422),
      step = grade(1.045) + 0.143,
      door = opening(1.045, 0.924, base, 2.456, 0.221),
      upper = [-0.867, 0.906].map((x) => opening(x, 0.864, 3.485, 5.108))
    apron(k, [-w / 2, w / 2], 0.946)
    masonry(k, w, base, 2.605, fresh, [door, ground])
    masonry(k, w, 2.605, eave, painted, upper, white)
    for (const o of [door, ground]) headed(k, o, fresh, 0.092)
    greenDoor(k, door, step)
    for (const o of [ground, ...upper]) {
      if (o !== ground) arched(k, o, 0.071, painted, false, pale)
      joinery(k, o, { cols: 1, rows: 2, sash: true, frame: 0.069 })
      venetian(k, o, o === ground ? '#888c89' : '#777874')
      sillOf(k, o, white, 0.077)
      k.box(o.x, o.sill - 0.114, 0.023, o.w + 0.225, 0.089, 0.153, o === ground ? 'stone:#c5ac87' : white)
    }
    // The infill sits within the frame of the former shop.
    for (const [x, width] of [
      [-w / 2 + 0.192, 0.384],
      [w / 2 - 0.205, 0.41],
    ]) {
      k.box(x, (2.612 + base) / 2, 0.016, width, 2.612 - base, 0.052, white)
      k.box(x, 2.735, 0.064, 0.118, 0.263, 0.115, '#e1dfd6')
      k.box(x, 2.81, 0.113, 0.165, 0.069, 0.103, white)
    }
    for (const x of [-0.988, 0.077]) k.box(x, 0.103, 0.017, 0.215, 0.063, 0.033, iron)
    k.box(0, 2.755, 0.034, w, 0.329, 0.135, white)
    k.box(0, 2.944, 0.086, w + 0.039, 0.089, 0.258, pale)
    k.box(0, 3.033, 0.065, w, 0.107, 0.227, 'metal:#8a867e')
    k.sign(1.042, 2.757, 0.106, 0.291, 0.184, '32', '#393736', white, 0, { border: false })
    pipe(k, w / 2 - 0.036, base, eave)
    k.box(0, eave - 0.067, 0.046, w, 0.117, 0.144, iron)
    attic(k)
  })
  const peak = (a: Vec2, z: Vec2) => at(mix(a, z, 0.432), ridge)
  pitched(
    k,
    [at(left, eave), at(joint, eave)],
    [at(l, low), at(r, low)],
    [peak(left, l), peak(joint, r)],
    welsh
  )
  eaves(k, [left, joint], eave - 0.099, 0.151)
  rear(k, b, r, l, low, painted, false)
  // Only a sliver of the party gable shows above the back addition of No. 30.
  k.at(-0.011, 0, 0.012, 0, () =>
    flat(k, [at(joint, 5), at(joint, eave), peak(joint, r), at(r, low), at(r, 5)], painted, [1, 0, -1])
  )
}

// Two courses of chequered tile follow the steep steps. The brown leaf
// sits well behind them, with a little diamond light and a low letterbox.
function tiledDoor(k: Kit, o: Opening, foot: number) {
  const { x, w, depth, sill, head } = o,
    z = -depth,
    rise = 0.138,
    top = foot + rise * 2,
    oak = 'weatheredOak:#864429',
    brass = 'metal:#c0a16c'
  k.box(x, (foot + sill) / 2, z / 2, w, foot - sill, -z, 'stone:#968570')
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 5; j++) {
      const tile = (i + j) % 2 ? '#bfa17d' : '#9e5340'
      k.box(
        x + ((j - 2) * w) / 5,
        foot + (rise * (i + 1)) / 2,
        -0.149 - 0.268 * i,
        w / 5 - 0.003,
        rise * (i + 1),
        0.266,
        tile
      )
    }
  k.box(x, (top + head) / 2, z, w, head - top, 0.071, oak)
  for (const y of [0.182, 0.286]) panel(k, x, top + y - 0.038, z + 0.046, 0.289, 0.016, brass)
  k.box(x, top + 0.201, z + 0.054, 0.261, 0.053, 0.047, 'metal:#c1a475')
  panel(k, x, top + 1.514, z + 0.046, 0.206, 0.423, 'glass:#333333')
  for (const s of [-1, 1]) {
    stroke(k, x, top + 1.335, x + s * 0.085, top + 1.514, z + 0.054, 0.009, brass)
    stroke(k, x, top + 1.693, x + s * 0.085, top + 1.514, z + 0.054, 0.009, brass)
  }
  k.sign(x, top + 1.181, z + 0.055, 0.178, 0.102, '30', '#d0b16c', '#87492a', 0, { border: false })
  k.box(x + 0.369, top + 1.156, z + 0.053, 0.039, 0.087, 0.036, brass)
}

function backAddition(k: Kit, b: Feature, back: Vec2, corner: Vec2, split: Vec2) {
  const [notch, r, , , end, far] = b.points,
    high = 5.102,
    eave = 3.033,
    peak = 3.622
  // Short stretch of flat roof, then the lower wing beside No. 28.
  flat(k, [at(back, high), at(corner, high), at(split, high), at(r, high)], 'metal:#736f6e', up)
  elevation(k, b, split, r, (w, base) => masonry(k, w, base, high, gault))
  elevation(k, b, corner, split, (w, base) => masonry(k, w, base, high, gault))
  rear(k, b, end, far, eave, gault, true)
  elevation(k, b, far, notch, (w, base) => {
    const hole = opening(0.163, 0.951, 1.044, 2.277)
    masonry(k, w, base, eave, gault, [hole])
    joinery(k, hole, { cols: 2, rows: 2, sash: true })
    sillOf(k, hole)
  })
  flat(k, [at(end, eave), at(end, peak), at(far, eave)], gault, [-1, 0, -1])
  flat(k, [at(split, peak), at(end, peak), at(far, eave), at(notch, eave)], welsh, up)
  eaves(k, [far, notch], eave - 0.036, 0.143)
}

export function number30(k: Kit, b: Feature) {
  const [, r, , north, end] = b.points,
    deep = Math.hypot(5.1, 4.3),
    back = mix(joint, r, deep / length(joint, r)),
    corner = mix(north, end, deep / length(north, end)),
    split = mix(north, end, 7.672 / length(north, end)),
    // The median foundation here sits 109 mm higher than at No. 28.
    delta = -0.109,
    eave = 5.55 + delta
  elevation(k, b, joint, north, (w, base, grade) => {
    const foot = grade(1.094) + 0.024,
      door = opening(1.094, 0.911, base, 2.275, 0.579),
      ground = opening(-0.607, 1.27, 0.764, 2.451, 0.167),
      above = opening(-0.603, 1.048, 3.354, 4.807)
    apron(k, [-w / 2, w / 2], 0.977)
    masonry(k, w, base, eave, gault, [ground, door, above], pale)
    for (const o of [ground, above]) {
      headed(k, o, 'stock:#d8be8a')
      joinery(k, o, { cols: 4, rows: o === above ? 3 : 2, sash: true, frame: 0.074 })
      sillOf(k, o, 'stone:#846856', 0.119)
    }
    venetian(k, ground, '#838680')
    k.box(above.x, 4.298, -above.depth + 0.052, 0.914, 0.048, 0.059, white)
    panel(k, above.x, 3.848, -above.depth + 0.027, 0.923, 0.824, '#aca898')
    headed(k, door, 'stock:#d8be8a', 0.112)
    tiledDoor(k, door, foot)
    // Fine vertical split and fixings on the edge of the recessed door.
    stroke(k, 0.391, 0.186, 0.413, 2.231, 0.006, 0.013, '#87705b')
    k.box(1.105, 4.974, 0.017, 0.122, 0.136, 0.043, '#a1917f')
    stack(k, [-1.756, -3.527], [0.404, 1.267], [7.378, 9.642], gault, [[0.41, '#cba777']])
    stack(k, [0.131, -4.704], [0.939, 0.614], [7.319, 9.707], gault, [
      [0.369, '#bf754d'],
      [0.384, '#a85940'],
    ])
  })
  k.at(0, delta, 0, 0, () => maltingMansard(k, joint, north, corner, back, true))
  backAddition(k, b, back, corner, split)
}
