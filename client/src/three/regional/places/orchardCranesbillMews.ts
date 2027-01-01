import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { panel, shaded } from '../homeFinish'
import { cream, frame } from '../orchardAsterParts'
import { cottage, hood, roller, unevenRoof } from '../orchardCranesbillParts'
import { light, pipe, stock } from '../orchardFacades'
import { at } from '../orchardSweetpeaBends'
import type { Place } from '../placePainters'
import { sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { ends, garden, head, main, sign, store, yaw } from './plans/orchardCranesbillMews'

const white = 'enamel:#edece4'
const covered = shaded(stock, 0.641)
const eaves = 8.088,
  rear = 5.748,
  deck = 5.964
const coping = 'castConcrete:#e3d9bf'

function end(k: Kit, site: Feature) {
  const left = site.id === 'w868696705'
  cottage(
    k,
    site,
    {
      ring: left ? ends.w868696705 : ends.w552133307,
      hand: left ? 1 : -1,
      colour: left ? 'enamel:#142949' : 'enamel:#284f42',
      edge: left ? 'left' : 'right',
    },
    true
  )
  if (!left)
    walls(
      k,
      site,
      5.713,
      (_, _base, i) => {
        if (i === 1) light(k, 0.618, 4.134, 0.794, 0.831, 1)
      },
      ends.w552133307
    )
}

function opening(k: Kit, x: number, y: number, w: number, n: number) {
  light(k, x, y, w, 1.604, n)
  k.box(x, y + 0.031, 0.149, w - 0.058, 0.057, 0.041, white)
}
// Paired garden rooms have a shared rendered front. Their little
// roof terraces have a central privacy screen behind the black rail.
function front(k: Kit, site: Feature, bay: Vec2[], hand: number) {
  walls(
    k,
    site,
    deck,
    ({ w }, base, i) => {
      if (i === 2 || i === (hand === 1 ? 1 : 3)) return
      panel(k, -w / 2, w / 2, base, deck, 0, cream)
      k.box(0, deck - 0.029, 0.041, w, 0.092, 0.154, coping)
      if (i !== 0) {
        k.box(0.217, 4.373, 0.082, 0.169, 0.326, 0.192, frame)
        return
      }
      for (let j = 0; j < 8; j++)
        k.box(0, 0.072 + j * 0.151, 0.049, 1.635, 0.146, 0.107, j % 2 ? 'matte:#846044' : 'matte:#936c4b')
      light(k, 0, 1.719, 1.596, 1.019, 2)
      light(k, 0, 4.338, 1.009, 1.051, 1)
      for (let y of [2.572, 5.211]) k.box(0, y, 0.041, 0.163, 0.147, 0.091, 'metal:#997849')
      const across = hand * (w / 2 - 0.021)
      for (const x of [-1.173, 1.173]) k.box(x, deck + 0.205, -0.268, 0.044, 0.414, 0.042, frame)
      k.box(0, deck + 0.416, -0.268, w - 0.126, 0.051, 0.043, frame)
      k.box(-hand * 1.173, deck + 0.416, -0.768, 0.043, 0.051, 1.03, frame)
      if (hand === 1) {
        k.box(across, deck + 0.547, -0.739, 0.042, 1.102, 1.144, 'glass:#adb4b2')
        k.box(across, deck + 1.107, -0.739, 0.078, 0.071, 1.176, frame)
        k.box(across, deck + 0.549, -0.196, 0.067, 1.121, 0.074, frame)
      }
    },
    bay
  )
  sheet(
    k,
    bay.map((p) => at(p, deck)),
    'metal:#8a8880'
  )
}

function loft(k: Kit, site: Feature) {
  const { shell, body, drive, bay, open, column, hand, colour } = main[site.id]
  const edge = site.id === 'w868696706' ? 'left' : site.id === 'w868696709' ? 'right' : undefined
  unevenRoof(k, shell, edge, eaves, rear, 9.678, 0.277)
  if (open) {
    sheet(k, drive.map((q) => at(q, head)).reverse(), '#948570')
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => panel(k, -w / 2, w / 2, base, head, 0, i === 0 ? stock : covered),
      column
    )
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => {
        if (i === (hand === 1 ? 3 : 1)) {
          panel(k, -w / 2, w / 2, base, head, 0, covered)
          k.box(hand * (w / 2 - 2.91), 1.072, 0.074, 0.398, 0.618, 0.157, white)
        }
      },
      body
    )
  }
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      if (i === 1 || i === 3) {
        if ((i === 1 && edge !== 'right') || (i === 3 && edge !== 'left')) return
        panel(k, -w / 2, w / 2, open ? head : base, rear, 0, stock)
        sheet(
          k,
          [
            [-w / 2, rear, 0],
            [w / 2, rear, 0],
            [(hand * w) / 2, eaves, 0],
          ],
          stock.tint
        )
        const x = (hand * w) / 2
        k.rod(x, eaves + 0.045, 0, x - hand * 2.296, 9.736, 0, 0.179, coping, 4)
        return
      }
      const t = i === 0 ? eaves : rear
      const u = (x: number) => (i === 0 ? hand : -hand) * (x - w / 2)
      if (open) {
        panel(k, -w / 2, w / 2, head, t, 0, stock)
        panel(k, Math.min(u(2.927), u(w)), Math.max(u(2.927), u(w)), base, head, 0, stock)
      } else panel(k, -w / 2, w / 2, base, t, 0, stock)
      k.box(0, t - 0.102, 0.046, w, 0.193, 0.173, white)
      k.box(0, t + 0.007, 0.118, w, 0.084, 0.159, frame)
      if (i === 2) {
        for (const x of [1.594, 5.753]) light(k, u(x), 4.031, 1.257, 1.147, 2)
        light(k, u(5.917), 1.147, 2.043, 2.058, 3)
        if (!open) light(k, u(1.737), 1.448, 1.224, 1.102, 2)
        return
      }
      if (!open) roller(k, u(1.583), false)
      k.box(u(1.549), head + 0.081, 0.034, 2.884, 0.178, 0.166, 'castConcrete:#d3b78d')
      if (edge || hand < 0) pipe(k, u(0.055), eaves)
      pipe(k, u(4.836), eaves)
      hood(k, u(3.923), colour)
      opening(k, u(1.584), 4.088, 1.625, 2)
      opening(k, u(3.925), 4.087, 0.811, 1)
      for (const x of [1.631, 3.985]) light(k, u(x), 7.094, 0.991, 1.041, 1)
      light(k, u(w - 1.445), 6.748, 1.376, 1.512, 2)
    },
    shell
  )
  front(k, site, bay, hand)
}
function hip(k: Kit) {
  const h = 2.421,
    slate = 'slate:#606267'
  k.box(0, 1.045, 0, 3.657, 2.741, 5.792, stock.tint)
  k.box(0, h - 0.043, 0, 3.879, 0.109, 5.975, white)
  const a: P3 = [0, 4.071, 1.055],
    b: P3 = [0, 4.071, -1.055]
  for (const s of [-1, 1]) {
    const left: P3 = [-s * 1.989, h, s * 3.046],
      right: P3 = [s * 1.989, h, s * 3.046]
    const next: P3 = [s * 1.989, h, -s * 3.046]
    const top = s === 1 ? a : b,
      end = s === 1 ? b : a
    sheet(k, [left, right, top], slate)
    sheet(k, [right, next, end, top], slate)
    k.rod(...left, ...top, 0.062, slate, 5)
    k.rod(...right, ...top, 0.062, slate, 5)
    k.box(0, h + 0.008, s * 2.998, 3.963, 0.084, 0.094, frame)
    k.box(s * 1.965, h + 0.008, 0, 0.078, 0.084, 6.017, frame)
  }
  k.rod(...a, ...b, 0.071, slate, 5)
  k.at(-1.833, 0, 0, -Math.PI / 2, () => {
    k.box(0, 1.033, 0.034, 1.447, 2.151, 0.091, 'matte:#876749')
    for (let i = -4; i <= 4; i++) k.box(0.153 * i, 1.038, 0.091, 0.011, 2.119, 0.019, 'matte:#574535')
    k.box(0.136, 1.074, 0.107, 0.191, 0.067, 0.041, frame)
  })
}
export default {
  homes: {
    w868696705: end,
    w868696706: loft,
    w868696707: loft,
    w868696708: loft,
    w868696709: loft,
    w552133307: end,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    onGround(k, store, yaw, () => hip(k))
    onGround(k, sign, yaw, () => {
      for (let s of [-1, 1]) k.box(0.583 * s, 0.451, 0, 0.061, 1.006, 0.084, frame)
      k.box(0, 0.731, 0, 1.147, 0.387, 0.054, '#ebe9df')
      k.sign(0, 0.847, 0.033, 1.108, 0.123, 'CRANESBILL CLOSE', '#ebe9df', '#24262a', 0, { weight: 600 })
    })
  },
} satisfies Place
