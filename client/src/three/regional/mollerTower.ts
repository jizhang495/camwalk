import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { quad } from './churchillGlass'
import { sheet, type P3 } from './placeParts'

// Jim Barton, 2 February 2017, Geograph 5274037. The two gridded storeys
// catch different reflections. Pale screens behind the ground floor stop
// just above a row of darker panes on the playing-field side.
const screens = ['glass:#959c96', 'glass:#8e9d97', 'glass:#a2a79f', 'glass:#899b9a']
const clear = ['glass:#666d68', 'glass:#758381', 'glass:#818c85', 'glass:#727e79']
const panes = ['glass:#828882', 'glass:#919989', 'glass:#939897', 'glass:#86938a']
const trim = 'metal:#b7bbb1'
export function towerLights(k: Kit, r: number, sill: number, head: number, side: number) {
  const h = (head - sill) / 7
  for (let i = 0; i < 4; i++) {
    const left = r * (i / 2 - 1)
    for (let j = 0; j < 7; j++) {
      const low = sill + j * h
      const drawn = sill < 1 && (j > 0 || i === 0)
      const tints = drawn ? screens : side === 6 || side === 7 ? panes : clear
      const tint = tints[(side + i * 3 + j * (i + 1)) % tints.length]
      quad(k, left, left + r / 2, low, low + h, -0.17, tint)
    }
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * (r / 2 - 0.014)
    k.box(x, (sill + head) / 2, -0.115, 0.061, head - sill, 0.111, trim)
  }
  for (let j = 0; j <= 7; j++)
    k.box(0, sill + 0.03 + ((head - sill - 0.06) * j) / 7, -0.111, 2 * r, 0.058, 0.09, trim)
}

// In the field photograph the exposed pyramid is about a fifth of the
// tower width at parapet height. A short glazed drum sits on the terrace.
// The peak returns reach 21.8 m, with the narrow tip estimated by eye.
export function lantern(k: Kit, ring: Vec2[], floor: number) {
  const centre: Vec2 = [-1278.4, -1124.55]
  const sill = floor + 0.75,
    base = 15.95,
    cap = 23.8,
    tip = 24.5
  const rib = 'metal:#4b5756'
  const glass = ['glass:#609595', 'glass:#587c7c', 'glass:#5c8b8a', 'glass:#638979']
  const point = (i: number, y: number): P3 => {
    const [x, z] = ring[i % 8]
    const factor = (0.49 * (tip - Math.max(base, y))) / (tip - base)
    return [centre[0] + factor * (x - centre[0]), y, centre[1] + factor * (z - centre[1])]
  }
  for (let i = 0; i < 8; i++) {
    const a = (y: number) => point(i, y)
    const b = (y: number) => point(i + 1, y)
    sheet(k, [a(floor), b(floor), b(sill), a(sill)], 'enamel:#a7b9ae')
    sheet(k, [a(sill), b(sill), b(base), a(base)], 'glass:#758d86')
    sheet(k, [a(base), b(base), b(cap), a(cap)], glass[i % 4])
    sheet(k, [a(cap), b(cap), a(tip)], 'metal:#999992')
    k.rod(...a(sill), ...a(base), 0.057, rib, 6)
    k.rod(...a(base), ...a(cap), 0.057, rib, 6)
    for (const y of [sill, base, 18.02, 21.8, cap]) k.rod(...a(y), ...b(y), 0.046, rib, 5)
  }
}
