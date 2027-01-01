import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { panel, shaded } from '../homeFinish'
import { casement, cream, frame } from '../orchardAsterParts'
import { roller, unevenRoof, zincDormer } from '../orchardCranesbillParts'
import { door, pipe, stock } from '../orchardFacades'
import { at } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { bayWidth, garden, head, homes, lamps, passWidth, yaw } from './plans/orchardRingPairs'

const tin = 'metal:#757577'
const white = 'enamel:#eeeadd'
const dark = shaded(stock, 0.683)
const rear = 5.843

// The outer two pairs have a full third storey facing Ring Fort Road.
// The centre pairs have metal cheeks that break through the eaves.
function darkLight(k: Kit, x: number, y: number, w: number, h: number, n: number, crossbar = false) {
  casement(k, x, y, w, h, n, 'none')
  if (crossbar) k.box(x, y + 0.051, 0.147, w, 0.063, 0.052, frame)
  k.box(x, y - h / 2, 0.112, w + 0.054, 0.071, 0.202, frame)
}
function bayFace(k: Kit, site: Feature, bay: Vec2[], tall: boolean) {
  const top = 5.748
  walls(
    k,
    site,
    top,
    ({ w }, base, i) => {
      if (i === 2) return
      panel(k, -w / 2, w / 2, base, top, 0, tall ? cream : stock)
      k.box(0, top, 0.049, w + 0.084, 0.075, 0.181, 'castConcrete:#c8b38f')
      if (i !== 0) return
      for (let j = 0; j < 7; j++)
        k.box(0, j * 0.16 + 0.076, 0.056, 1.429, 0.156, 0.095, j % 3 ? 'matte:#794b30' : 'matte:#86553a')
      darkLight(k, 0, 1.622, 1.424, 1.055, 2)
      darkLight(k, 0, 4.266, 0.938, 1.006, 1)
      k.box(0, top + 0.093, 0.061, w - 0.429, 0.039, 0.047, frame)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.244), top + 0.057, 0.068, 0.042, 0.142, 0.041, frame)
    },
    bay
  )
  sheet(
    k,
    bay.map((q) => at(q, top)),
    tin
  )
}
function elevation(k: Kit, site: Feature) {
  const { mid, bay, shell, column, drive, open, hand, tall, colour } = homes[site.id]
  const h = tall ? 8.146 : 5.762,
    H = tall ? 9.682 : 9.179
  const outer = hand === 1 ? 1 : 3
  unevenRoof(k, shell, hand < 0 ? 'left' : 'right', h, rear, H, 0.465)
  if (open) {
    sheet(k, drive.map((q) => at(q, head)).reverse(), '#a0907c')
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => panel(k, -w / 2, w / 2, base, head, 0, i === 0 ? stock : dark),
      column
    )
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => {
        if (i === 4 - outer) panel(k, -w / 2, w / 2, base, head, 0, dark)
      },
      mid
    )
  }
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      if (i === outer) {
        const left = hand === 1 ? h : rear,
          right = hand === 1 ? rear : h
        panel(k, -w / 2, w / 2, base, Math.min(left, right), 0, stock)
        if (left !== right)
          sheet(
            k,
            [
              [-w / 2, Math.min(left, right), 0],
              [w / 2, Math.min(left, right), 0],
              left > right ? [-w / 2, left, 0] : [w / 2, right, 0],
            ],
            stock.tint
          )
        return
      }
      if (i !== 0 && i !== 2) return
      const u = (x: number) => (i === 0 ? hand : -hand) * (x - w / 2)
      const top = i === 0 ? h : rear
      if (open) {
        panel(k, -w / 2, w / 2, head, top, 0, stock)
        panel(k, Math.min(u(passWidth), u(w)), Math.max(u(passWidth), u(w)), base, head, 0, stock)
      } else panel(k, -w / 2, w / 2, base, top, 0, stock)
      if (i === 2) {
        darkLight(k, u(1.713), 4.048, 1.253, 1.229, 2)
        darkLight(k, u(5.967), 4.048, 1.233, 1.204, 2)
        darkLight(k, u(5.962), 1.182, 1.719, 2.027, 2)
        if (!open) darkLight(k, u(3.612), 1.467, 1.129, 1.168, 2)
        return
      }
      k.box(0, h - 0.061, 0.127, w, 0.125, 0.289, frame)
      if (hand === 1) pipe(k, u(0.036), h)
      pipe(k, u(3.207), h)
      if (!open) roller(k, u(1.586), site.id === 'w721248105')
      k.box(u(1.638), head + 0.075, 0.056, 2.966, 0.181, 0.164, 'castConcrete:#cfb18d')
      darkLight(k, u(1.725), 4.082, 1.488, 1.422, 2, true)
      darkLight(k, u(4.058), 4.11, 0.774, 1.408, 1, true)
      const x = u(4.091)
      door(k, x, colour, 'squares', false)
      k.box(x, 2.356, 0.468, 1.239, 0.109, 0.988, white)
      k.box(x, 2.427, 0.466, 1.354, 0.064, 1.082, tin)
      if (tall) {
        darkLight(k, u(1.705), 6.992, 0.998, 1.103, 1)
        darkLight(k, u(4.046), 6.989, 0.779, 1.146, 1)
        darkLight(k, u(w - bayWidth / 2), 6.994, 1.179, 1.189, 2)
      } else {
        zincDormer(k, u(1.716), false, h, H)
        zincDormer(k, u(w - bayWidth / 2), true, h, H)
      }
    },
    shell
  )
  bayFace(k, site, bay, tall)
}
export default {
  homes: {
    w552133303: elevation,
    w721248101: elevation,
    w721248102: elevation,
    w721248103: elevation,
    w721248104: elevation,
    w721248105: elevation,
    w721248106: elevation,
    w721248107: elevation,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const [x, z] of lamps) lampColumn(k, x, z, yaw, 5.592, 'metal:#757872')
  },
} satisfies Place
