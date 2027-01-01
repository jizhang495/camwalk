import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel, shaded } from '../homeFinish'
import { frame } from '../orchardAsterParts'
import { light, pipe, stock } from '../orchardFacades'
import { canopy, grid, solar } from '../orchardCranesbillParts'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { chalk, slate } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { archHead, awning, garden, head, homes, width } from './plans/orchardCranesbillPairs'

const white = 'enamel:#eee8db',
  timber = 'matte:#67472f'
const eaves = 5.617,
  ridge = 8.206
const dark = shaded(stock, 0.631)

function carport(k: Kit) {
  // No. 2 has a visible timber truss over the wall in the cross street.
  const [a, b, c, d] = awning
  const top = at([(a[0] + d[0]) / 2, (a[1] + d[1]) / 2], 4.147)
  const end = at([(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], 4.147)
  const [A, B, C, D] = awning.map((p) => at(p, archHead + 0.137))
  sheet(k, [A, B, end, top], slate)
  sheet(k, [C, D, top, end], slate)
  sheet(k, [A, top, end, B], timber)
  sheet(k, [C, end, top, D], timber)
  for (const p of awning) k.rod(...at(p, -0.13), ...at(p, archHead + 0.153), 0.099, timber, 4)
  for (const [u, v] of [
    [A, B],
    [B, C],
    [C, D],
    [D, A],
    [A, top],
    [D, top],
    [B, end],
    [C, end],
    [top, end],
  ])
    k.rod(...u, ...v, 0.111, timber, 5)
}
function paint(k: Kit, site: Feature) {
  const home = homes[site.id]
  const { shell, hand, main, drive, column, white: pale, bay } = home
  const d = Math.hypot(shell[0][0] - shell[3][0], shell[0][1] - shell[3][1])
  const outside = hand === 1 ? 1 : 3
  const gable =
    site.id === 'w552133314'
      ? 'left'
      : home.carport
        ? 'right'
        : pale
          ? undefined
          : hand === 1
            ? 'right'
            : 'left'
  bentRoof(k, shell, eaves, ridge, stock.tint, slate, gable)
  if (!pale) {
    // The rendered return stops below the raised coping on the end gable.
    const [a, b] = outside === 1 ? [1, 2] : [0, 3]
    const top = at(mix(shell[a], shell[b]), ridge + 0.102)
    for (const i of [a, b]) {
      const foot = at(shell[i], eaves + 0.067)
      k.rod(...foot, ...top, 0.228, 'castConcrete:#ac9b85', 4)
    }
  }
  if (home.carport) carport(k)
  else {
    sheet(k, drive.map((pt) => at(pt, head)).reverse(), '#9c876b')
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => {
        if (i !== (hand === 1 ? 3 : 1)) panel(k, -w / 2, w / 2, base, head, 0, i === 0 ? stock : dark)
      },
      column
    )
    walls(
      k,
      site,
      head,
      ({ w }, base, i) => {
        if (i !== 4 - outside) return
        panel(k, -w / 2, w / 2, base, head, 0, dark)
        if (pale) {
          const x = hand * (w / 2 - 1.631)
          k.box(x, 0.826, 0.079, 0.421, 0.513, 0.129, 'metal:#b2afa2')
          k.box(x, 0.224, 0.076, 0.053, 0.739, 0.042, 'metal:#807e71')
        }
      },
      main
    )
  }
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      if (i === 1 || i === 3) {
        if ((i === 1 && gable === 'right') || (i === 3 && gable === 'left'))
          panel(k, -w / 2, w / 2, base, eaves, 0, stock)
        return
      }
      const x = (u: number) => (i === 0 ? hand : -hand) * (u - w / 2)
      if (home.carport) panel(k, -w / 2, w / 2, base, eaves, 0, stock)
      else {
        panel(k, -w / 2, w / 2, head, eaves, 0, stock)
        panel(k, Math.min(x(width), x(w)), Math.max(x(width), x(w)), base, head, 0, stock)
      }
      k.box(0, eaves - 0.047, 0.152, w, 0.123, 0.317, pale ? white : frame)
      k.box(0, eaves + 0.021, 0.272, w + 0.047, 0.082, 0.132, frame)
      if (i === 2) {
        grid(k, x(1.623), 4.177, 1.444, pale, true)
        grid(k, x(w - 1.527), 4.177, 1.417, pale, true)
        light(k, x(w - 1.824), 1.175, 2.377, 2.109, 4)
        pipe(k, x(w - 0.212), eaves)
        return
      }
      if (!pale) solar(k, d)
      if (!home.carport) {
        grid(k, x(1.604), 4.096, 1.693, pale, true)
        k.box(x(1.636), head + 0.113, 0.044, 2.977, 0.215, 0.171, 'castConcrete:#d0b18e')
        if (w > 9.1) grid(k, x(5.917), 4.094, 1.072, pale, false)
      }
      canopy(k, x(home.door), home.colour)
      pipe(k, x(w - home.project - 0.077), eaves)
    },
    shell
  )
  const h = 5.589
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      if (i === 2) return
      panel(k, -w / 2, w / 2, base, h, 0, chalk)
      k.box(0, h - 0.023, 0.057, w + 0.129, 0.162, 0.207, pale ? white : frame)
      if (i !== 0) return
      for (let j = 0; j < 7; j++)
        k.box(
          0,
          0.069 + 0.144 * j,
          0.038,
          1.436,
          0.139,
          0.128,
          pale ? 'matte:#b3b4af' : j % 3 ? 'matte:#895f40' : 'matte:#725039'
        )
      grid(k, 0, 1.514, 1.387, pale, false)
      grid(k, 0, 4.136, 1.399, pale, true)
    },
    bay
  )
  sheet(
    k,
    bay.map((p) => at(p, h)),
    slate
  )
}
export default {
  homes: {
    w552133314: paint,
    w868696696: paint,
    w868696697: paint,
    w552133315: paint,
    w868696695: paint,
    w552133316: paint,
    w868696694: paint,
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
