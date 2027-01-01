import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { garageDoor, glazed, houseDoor, sheet } from './placeParts'
import { bay, green, steps, type Row } from './places/plans/winchmoreDrive'

const white = 'enamel:#e2e2da'
const stock = 'stock:#cfb586:#b39977:0.63'
const iron = 'metal:#3d3d3d'
const grey = 'enamel:#d8d6ce'

// A wide fixed lower pane and casements above it. The little opening
// light at the top left occurs on both storeys of the green-door house.
function window(k: Kit, u: number, bottom: number, seed: number, tint: string, fan: boolean) {
  const w = 1.818,
    h = 2.017,
    middle = bottom + h / 2
  const x = u - 0.31
  windowGlass(k, u, middle, 0.029, w, h, seed, false, tint)
  for (const s of [-1, 1]) k.box(u + (s * (w - 0.063)) / 2, middle, 0.064, 0.063, h, 0.092, white)
  for (const y of [bottom + 0.034, bottom + 0.817, bottom + h - 0.028])
    k.box(u, y, 0.071, w, 0.063, 0.092, white)
  k.box(x, bottom + 1.428, 0.071, 0.069, 1.2, 0.092, white)
  if (fan) k.box(u - 0.604, bottom + 1.658, 0.078, 0.575, 0.051, 0.081, white)
  k.box(u, bottom - 0.019, 0.095, 1.924, 0.061, 0.247, grey)
}

// The dark tile hanging stretches across two storeys between pale
// brick piers. The white boards above it stop short of the coping.
function upper(k: Kit, x: number, seed: number, dark: boolean, fan: boolean) {
  const tiles = seed % 3 === 1 ? 'plainClay:#6c5c54' : 'plainClay:#655350'
  sheet(
    k,
    [
      [0.075, 2.604, 0.009],
      [bay - 0.075, 2.604, 0.009],
      [bay - 0.075, 7.331, 0.009],
      [0.075, 7.331, 0.009],
    ],
    tiles
  )
  k.box(bay / 2, 2.615, 0.063, bay - 0.087, 0.084, 0.143, iron)
  k.box(bay / 2, 7.706, 0.024, bay - 0.124, 0.758, 0.088, white)
  for (const y of [7.491, 7.665, 7.839, 8.013]) panel(k, bay / 2, y, 0.074, bay - 0.199, 0.015, '#a3a49f')
  k.box(bay / 2, 8.126, 0.024, bay, 0.068, 0.162, iron)
  const glass = dark ? 'glass:#33373a' : seed % 2 ? 'glass:#b7c8c3' : 'glass:#a7b4bb'
  window(k, x, 2.764, seed, glass, fan)
  window(k, x, 5.333, seed + 12, glass, fan)
}

function base(k: Kit, door: string | null, leaf: string) {
  k.box(bay / 2, 2.38, 0.146, bay, 0.398, 0.351, white)
  k.box(bay - 0.488, 1.036, -0.089, 0.858, 2.32, 0.504, white)
  if (door) {
    garageDoor(k, 1.415, 0.034, 2.285, door, grey)
    for (let i = 1; i < 7; i++)
      panel(k, 1.415, 0.034 + 0.3 * i, 0.072, 2.21, 0.012, door === '#1f654c' ? '#43856a' : '#888e89')
  } else glazed(k, 1.505, 0.812, 2.511, 1.298, { lights: 1, glass: 'glass:#899592', sill: white })
  houseDoor(k, 3.474, 0.054, leaf, grey)
  k.box(1.402, 2.394, 0.349, 0.186, 0.108, 0.103, '#9f9d90')
  panel(k, 1.402, 2.394, 0.405, 0.136, 0.069, '#efecd8')
}

const doors = {
  green: ['#f1f2ed', '#e4e4da', '#1f654c', '#363c47'],
  five: ['#bdc2be', '#e5e3d8', '#e3dfd8', null, '#b5b5ad'],
  steps: [null, '#d4d7d6', '#394043', '#ced5d1', '#bec5c4', '#e8e5da', '#72736f'],
}
export function terrace(k: Kit, street: Row) {
  const first = street === green,
    long = street === steps
  const fronts = first ? doors.green : long ? doors.steps : doors.five
  k.at(street.origin[0], 0, street.origin[1], street.yaw, () => {
    street.houses.forEach(([l, r, b, f], i) => {
      const lift = first ? 0.092 : long ? 0.169 - 0.044 * i : 0.023
      const seed = first ? i : long ? i + 9 : i + 4
      masonry(k, [l, r, b, f - 0.239], lift + 2.213, stock)
      masonry(k, [l, r, b, f], lift + 8.103, stock, lift + 2.213)
      masonry(k, [l, r, b, f], lift + 8.161, 'matte:#524f48', lift + 8.103)
      k.at(l, lift, f, 0, () => {
        const dark = (long && i === 0) || (first && i === 3)
        upper(k, long ? 2.021 : 2.127, seed, dark, first && i === 2)
        for (const u of i === 0 ? [0.099, bay - 0.072] : [bay - 0.072]) {
          k.box(u, 5.387, 0.053, 0.251, 5.624, 0.205, stock)
          k.box(u, 8.212, 0.051, 0.331, 0.094, 0.244, iron)
        }
        k.at(0, 0, -0.239, 0, () =>
          base(k, fronts[i], first && i === 2 ? white : seed % 2 ? '#57483f' : '#797e80')
        )
      })
      k.at((l + r) / 2, lift, b, Math.PI, () => {
        for (const y of [0.768, 3.063, 5.656])
          glazed(k, 0.184, y, 2.264, 1.426, { lights: 3, frame: grey, transom: 0.672 })
      })
    })
    for (const part of street.returns) {
      masonry(k, part, 2.561, stock)
      masonry(k, part, 2.641, iron, 2.561)
    }
  })
}
