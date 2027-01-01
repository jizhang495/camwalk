import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { light as framedLight } from './avalonWay'
import { along, garageDoor, pitched, sheet } from './placeParts'
import type { Entry, Range } from './places/plans/avalonMeadows'

export const silver = 'metal:#a1a4a2'
export const slate = 'slate:#545657'
export const stock = 'stock:#fff7dd:#cbbb92:0.46'
export const red = 'brick:#ab634c:#97705e:0.71'
export const pale = 'stock:#fffdf3:#d2c6aa:0.42'
export const iron = 'metal:#393a38'
const wood = 'wood:#915437'

// Wall coordinates are measured from the front face at ground level.
export function volume(k: Kit, wall: Range, brick: string, openings: () => void, finish = slate, join = 0) {
  const {
    origin: [x, z],
    yaw,
    width,
    depth,
    eaves,
    ridge,
    lift,
  } = wall
  k.at(x, lift, z, yaw, () => {
    k.box(0, eaves / 2 - 0.322, -depth / 2, width, eaves + 0.644, depth, brick)
    k.at(-join / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: (width + join) / 2,
        d: depth / 2,
        eaves,
        ridge,
        finish,
        wall: brick,
        over: 0.121,
        verge: 0.03,
        trim: iron,
      })
    )
    openings()
  })
}

export function light(k: Kit, x: number, bottom: number, w: number, h: number) {
  const seed = Math.round(x * 19 + bottom * 17 + w * 5)
  framedLight(k, x, bottom, w, h, seed)
}

// The top-floor window sits in a nearly flush metal box. Return
// its cheeks to the pitched roof.
export function dormer(k: Kit, wall: Range, x: number, w = 1.897) {
  const { eaves, ridge, depth } = wall
  const front = -0.182
  const top = eaves + 1.899
  const back = (-(top - eaves) * depth) / (2 * (ridge - eaves)) - 0.054
  for (const u of [x - w / 2, x + w / 2])
    sheet(
      k,
      [
        [u, eaves + 0.089, front],
        [u, top, front],
        [u, top, back],
      ],
      silver
    )
  k.box(x, top, (front + back) / 2, w + 0.043, 0.104, front - back + 0.075, 'metal:#797f80')
  k.box(x, eaves + 1.027, front, w, 1.71, 0.137, silver)
  k.at(0, 0, front + 0.074, 0, () => light(k, x, eaves + 0.294, w - 0.313, 1.412))
}

export function screen(k: Kit, door: Entry) {
  const {
    origin: [x, z],
    yaw,
    lift,
    side,
    width,
    reach,
  } = door
  k.at(x, lift, z, yaw, () => {
    k.box(0, 1.079, 0.027, width, 2.225, 0.078, 'wood:#593826')
    k.box(0, 1.067, 0.083, 0.934, 2.111, 0.054, wood)
    for (let i = 1; i < 7; i++) panel(k, 0, i * 0.301, 0.114, 0.912, 0.012, '#64432d')
    k.box(-side * 0.391, 1.041, 0.153, 0.028, 0.687, 0.057, silver)
    k.box(0, 1.247, 0.142, 0.316, 0.074, 0.028, 'metal:#a2a8a6')
    k.box(side * (width / 2 - 0.082), 1.029, reach / 2, 0.164, 2.283, reach, wood)
    k.box(0, 2.26, reach / 2, width + 0.055, 0.178, reach + 0.154, silver)
    k.box(0, 0.011, 0.231, 1.11, 0.213, 0.481, 'castConcrete:#b6b1a5')
  })
}

export function rail(k: Kit, x: number, y: number, w: number, z = 0.183) {
  const count = Math.ceil(w / 0.154)
  for (const h of [0.069, 1.046]) k.box(x, y + h, z, w, 0.051, 0.042, iron)
  for (let i = 0; i <= count; i++) k.box(x + w * (i / count - 0.5), y + 0.557, z, 0.023, 0.988, 0.024, iron)
}

export function lowerWing(k: Kit, wall: Range, brick: string) {
  volume(k, wall, brick, () => {
    for (const sign of [-1, 1])
      garageDoor(k, sign * wall.width * 0.223, 0, wall.width * 0.406, wood, 'wood:#5c3b25')
    dormer(k, wall, 0, 1.579)
  })
}

// Four horizontal bars between the slim uprights. Unlike a garden
// wall, the open rail lets the planted border show through.
export function estateFence(k: Kit, line: Vec2[]) {
  along(k, line, 1.132, (w, _, last) => {
    for (const h of [0.146, 0.378, 0.611, 0.846]) k.box(0, h, 0, w, 0.018, 0.018, iron)
    k.box(-w / 2, 0.355, 0, 0.051, 1.058, 0.051, iron)
    if (last) k.box(w / 2, 0.355, 0, 0.051, 1.058, 0.051, iron)
  })
}

export function panels(k: Kit, r: Range, x: number, n: number, rows = 1, face = -1) {
  const slope = ((r.ridge - r.eaves) * 2) / r.depth
  const rise = Math.atan(slope)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < rows; j++) {
      const z = 1.139 + 1.656 * j * Math.cos(rise)
      const px = x + (i - (n - 1) / 2) * 0.922
      const py = r.ridge - slope * z + 0.071
      k.box(px, py, -r.depth / 2 + face * z, 0.905, 0.058, 1.638, silver, face * rise)
      k.box(
        px,
        py + 0.029,
        -r.depth / 2 + face * (z + 0.027),
        0.859,
        0.022,
        1.579,
        'glass:#324258',
        face * rise
      )
    }
}

// A detached family house with an upper Juliet window and paired
// metal dormers. The low garage wing changes side at the north end.
export function detached(k: Kit, home: { roofs: Range[]; doors: Entry[] }, brick: string, stack: number) {
  const {
    roofs: [main, wing],
    doors: [door],
  } = home
  const centre = main.width * 0.276
  volume(k, main, brick, () => {
    for (const side of [-1, 1]) {
      const x = side * centre
      light(k, x, 0.506, 1.517, 1.627)
      light(k, x, side === 1 ? 3.361 : 2.794, 1.476, side === 1 ? 1.34 : 1.979)
      dormer(k, main, x, 1.927)
    }
    light(k, -0.456, 3.469, 0.435, 1.227)
    rail(k, -centre, 2.79, 1.591)
    const x = stack * (main.width * 0.5 - 0.36)
    k.box(x, main.ridge + 0.209, -main.depth / 2, 0.718, 2.202, 0.779, silver)
    k.box(x, main.ridge + 1.303, -main.depth / 2, 0.773, 0.077, 0.823, 'metal:#777a77')
    k.box(-x, 2.56, 0.088, 0.075, 5.683, 0.075, iron)
    k.at(0, 0, -main.depth, Math.PI, () => {
      for (const dx of [-centre, centre]) {
        light(k, dx, 0.133, 1.666, 2.077)
        light(k, dx, 3.37, 1.397, 1.267)
      }
    })
  })
  if (wing) lowerWing(k, wing, brick)
  screen(k, door)
}
