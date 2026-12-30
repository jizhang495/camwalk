import type { Kit } from '../kit'
import { masonry, opening, type Opening } from './botolphMasonry'
import { both, display, shopDoor, sill } from './peasHillFronts'
import { sashWindow } from './sashWindow'

const coping = 'portland:#dacbb5'

// Both wings of Spalding Hostel retain an independent upper range.
// Work from the left corner towards the right on the two bent walls.
export function hostel(k: Kit, w: number, h: number, bays: number, floors: number) {
  const pitch = w / bays
  const rise = (h - 3.14) / floors
  k.box(w / 2, 3.183, 0.051, w, 0.157, 0.231, coping)
  for (let j = 0; j < floors; j++) {
    const y = 3.14 + (j + 0.5) * rise
    for (let i = 0; i < bays; i++) {
      const x = (i + 0.5) * pitch
      const height = Math.min(2.042, rise * 0.593)
      sashWindow(k, x, y, 0.019, 1.345, height, 3)
      sill(k, x, y - height / 2, 1.345, coping)
      k.box(x, y + height / 2 + 0.103, 0.06, 1.652, 0.177, 0.166, 'stock:#bd9c71')
    }
    k.box(w / 2, y + rise / 2 - 0.083, 0.069, w, 0.146, 0.212, coping)
  }
  k.box(w / 2, h, 0.106, w, 0.111, 0.356, 'metal:#66655e')
  k.cyl(0.112, (h + 3.12) / 2, 0.133, 0.057, 0.057, h - 3.12, 'metal:#4a4743', 7)
}

export function shopBay(k: Kit, l: number, r: number, finish: string, bays: Opening[], door?: Opening) {
  const x = (l + r) / 2,
    w = r - l
  const holes = door ? [...bays, door] : bays
  k.at(x, 0, 0.066, 0, () =>
    masonry(
      k,
      w,
      -0.74,
      3.16,
      finish,
      holes.map((o) => ({ ...o, x: o.x - x })),
      finish
    )
  )
  for (const o of bays) {
    display(k, o.x, o.sill, o.w, o.head - o.sill, finish, o.w > 2.41 ? 3 : 1, true)
    k.box(o.x, o.head - 0.399, 0.186, o.w, 0.046, 0.072, finish)
    k.box(o.x, o.sill - 0.105, 0.109, o.w + 0.108, 0.092, 0.229, finish)
  }
  if (door) shopDoor(k, door.x, door.w, door.sill, door.head, finish, -1, true)
  for (const s of both) {
    const u = x + s * (w / 2 - 0.098)
    k.box(u, 1.325, 0.115, 0.183, 2.68, 0.183, finish)
    k.box(u, 0.139, 0.151, 0.218, 0.414, 0.208, finish)
  }
  k.box(x, 2.836, 0.111, w, 0.498, 0.252, finish)
  for (const y of [2.586, 3.077]) k.box(x, y, 0.148, w, 0.075, 0.343, finish)
}

export function shopLight(l: number, r: number) {
  return opening((l + r) / 2, r - l, 0.475, 2.537, 0.065)
}
