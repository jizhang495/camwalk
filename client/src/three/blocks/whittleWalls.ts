import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, elevation, masonry, opening, panel, type Opening } from './botolphMasonry'

// The two test halls rise above a one-storey ring with two open light courts.
export const brick = 'stock:#d9ae82'
export const felt = 'metal:#807e77'
export type Wall = {
  k: Kit
  w: number
  holes: Opening[]
  grade: (x: number) => number
}

export function labRoof(k: Kit, outline: Vec2[], height: number, courts: Vec2[][] = []) {
  const [ring, ...holes] = [outline, ...courts].map((loop) => loop.map((p) => new Vector2(...p)))
  const vertices = [outline, ...courts].flat().map((p) => at(p, height))
  for (const [a, b, c] of ShapeUtils.triangulateShape(ring, holes))
    k.tri(vertices[a], vertices[c], vertices[b], felt)
}

export function labWalls(k: Kit, site: Feature, height: number, tint = brick) {
  return (a: Vec2, b: Vec2, detail?: (wall: Wall) => void, aboveRoof?: number) => {
    elevation(k, site, a, b, (w, base, grade) => {
      const holes: Opening[] = []
      detail?.({ k, w, grade, holes })
      masonry(k, w, aboveRoof ?? base, height, tint, holes, '#84654b')
      k.box(0, height + 0.034, -0.052, w - 0.042, 0.07, 0.2, 'metal:#686763')
    })
  }
}

export function serviceDoor({ k, grade, holes }: Wall, x: number, width: number, height: number, tint: string) {
  const step = grade(x) + 0.025
  const y = step + height / 2
  holes.push(opening(x, width, step, step + height, 0.12))
  panel(k, x, y, -0.12, width, height, '#302d29')
  panel(k, x, y, -0.107, width - 0.105, height - 0.09, tint, 0.83, 1)
  if (width > 1.8) panel(k, x, y, -0.093, 0.035, height - 0.09, '#433e3b')
  const handle = width > 1.8 ? x - 0.106 : x + width / 2 - 0.16
  k.box(handle, step + 1.09, -0.061, 0.04, 0.26, 0.095, 'metal:#505455')
  k.box(x, step - 0.079, 0, width + 0.06, 0.16, 0.29, 'stone:#b0a390')
}

export function louvres(k: Kit, x: number, y: number, z: number, width: number, height: number, n: number) {
  const pitch = height / n
  panel(k, x, y, z, width, height, '#364049')
  for (let i = 0; i < n; ++i)
    k.box(x, y + pitch * (i - (n - 1) / 2), z + 0.047, width, pitch * 0.64, 0.078, 'metal:#adb9bf', -0.39)
}
