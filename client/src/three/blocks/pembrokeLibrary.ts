import type { Kit } from '../kit'
import { panel, rakes } from './pembrokeCourts'
import { iron, sill, slate, stone, worn } from './pembrokeWaterhouse'

// The four projecting pediments frame dark gilt dials below the octagonal
// belfry. The hands are fixed like the other architectural clocks.
function dial(k: Kit) {
  const y = 13.73
  k.box(0, y, 1.949, 3.16, 2.974, 0.347, stone)
  k.box(0, y, 2.139, 2.836, 2.68, 0.122, worn)
  k.cyl(0, y, 2.213, 1.31, 1.31, 0.131, sill, 24, Math.PI / 2)
  k.cyl(0, y, 2.297, 1.17, 1.17, 0.059, 'metal:#374941', 24, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box(0.988 * Math.sin(a), y + 0.988 * Math.cos(a), 2.344, 0.063, 0.243, 0.043, 'metal:#dec085', 0, 0, -a)
  }
  for (const [a, r] of [
    [0.91, 0.65],
    [-2.76, 0.868],
  ]) {
    k.box((Math.sin(a) * r) / 2, y + (Math.cos(a) * r) / 2, 2.384, 0.088, r, 0.052, 'metal:#efce83', 0, 0, -a)
  }
  k.cyl(0, y, 2.409, 0.122, 0.122, 0.067, 'metal:#c79e55', 8, Math.PI / 2)
  k.tri([-1.6, 15.188, 2.111], [1.6, 15.188, 2.111], [0, 16.994, 2.111], stone)
  rakes(k, 0, 15.166, 3.24, 1.836, 1.21, 1.61, 0.154, sill)
  k.cyl(0, 15.817, 2.147, 0.432, 0.432, 0.147, worn, 12, Math.PI / 2)
  k.cyl(0, 15.817, 2.239, 0.323, 0.323, 0.094, stone, 12, Math.PI / 2)
  k.box(0, 17.071, 2.11, 0.161, 0.348, 0.178, worn)
}

export function clock(k: Kit, h: number) {
  // Midpoint of the two short returns, square to the Library Court face.
  k.at(118.406, 0, 272.251, Math.atan2(-0.442, -0.897), () => {
    k.box(0, (h + 15.1) / 2, 0, 4.11, 15.1 - h, 3.914, stone)
    for (const [y, w, t, finish] of [
      [h, 4.32, 0.184, worn],
      [11.922, 4.429, 0.122, worn],
      [12.101, 4.505, 0.247, stone],
      [12.263, 4.652, 0.107, iron],
    ] as const)
      k.box(0, y, 0, w, t, w - 0.24, finish)
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        k.box(s * 1.792, 7.414, t * 1.641, 0.693, 13.868, 0.609, sill, 0, Math.PI / 4)
        for (const y of [5.64, 9.085, 12.085, 14.248])
          k.box(s * 1.78, y, t * 1.631, 0.884, 0.172, 0.762, worn, 0, Math.PI / 4)
      }
    for (let j = 0; j < 4; j++)
      k.at(0, 0, 0, (j * Math.PI) / 2, () => {
        // The broader east and west faces already meet the outer box.
        k.at(0, 0, j % 2 ? 0.108 : 0, 0, () => {
          k.box(0, 10.544, 1.984, 2.745, 2.786, 0.167, worn)
          panel(k, 0, 10.524, 2.074, 2.306, 2.387, 'leaded:#394648')
          for (const s of [-1, 1]) k.box(0.387 * s, 10.512, 2.118, 0.109, 2.515, 0.119, stone)
          dial(k)
        })
      })
    const oct = Math.PI / 8
    k.cyl(0, 16.3, 0, 1.679, 1.798, 2.72, stone, 8, 0, oct)
    k.cyl(0, 17.643, 0, 1.828, 1.828, 0.204, worn, 8, 0, oct)
    for (let j = 0; j < 8; j++)
      k.at(0, 0, 0, (j * Math.PI) / 4, () => {
        for (const s of [-1, 1]) panel(k, s * 0.215, 16.793, 1.638, 0.274, 1.148, '#36332e')
      })
    k.cyl(0, 18.812, 0, 0.97, 1.822, 2.216, slate, 8, 0, oct)
    k.cyl(0, 19.941, 0, 1.05, 1.05, 0.151, stone, 8, 0, oct)
    k.cyl(0, 21.207, 0, 0.132, 1.068, 2.422, slate, 8, 0, oct)
    k.cyl(0, 22.59, 0, 0.058, 0.213, 0.76, sill, 8)
    k.ball(0, 22.996, 0, 0.148, 0.157, 0.148, iron)
    k.cyl(0, 23.204, 0, 0.028, 0.047, 0.622, iron, 6)
  })
}

// Freeland Rees Roberts' blue glazed stair runs across the 2001 addition
// and the recessed part of the earlier range. The canopy faces the court.
export const powder = 'metal:#35464f'
export const limestone = 'portland:#eddcc1'
export const extensionBrick = 'brick:#ac8069'

export function screen(k: Kit, x: number, y: number, w: number, h: number, panes: number, art = false) {
  panel(k, x, y, 0.041, w, h, powder)
  const step = w / panes
  for (let i = 0; i < panes; i++) {
    const u = x + (i + 0.5) * step - w / 2
    panel(
      k,
      u,
      y,
      0.055,
      step - 0.055,
      h - 0.113,
      art ? 'leaded:#69788c' : i % 3 === 0 ? 'glass:#485d72' : 'glass:#5c7893'
    )
  }
  k.box(x, y + h / 2, 0.108, w + 0.035, 0.105, 0.202, powder)
}
