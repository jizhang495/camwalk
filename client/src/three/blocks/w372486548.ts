import { bar, breweryMirror, cornerRoom, hearth, pendant, roundTable, settle } from './petersfieldBars'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// The Six Bells, corner of Covent Garden and Mill Street. The walls and roofs are a
// row in regional/streets/w3241037.ts. Here are the sashes over the low front, the
// chimney, the lettering and the hanging sign, all placed as in a street view of the
// 1970s. Colours of today are estimates.
// https://capturingcambridge.org/petersfield/covent-garden/
// https://camra.org.uk/pubs/six-bells-cambridge-131279
const frame = '#eeece4',
  glass = 'glass:#51524c',
  stock = 'gault:#9c8b69',
  pot = '#a4583f',
  iron = 'metal:#2f3132',
  board = '#26382f',
  gold = '#d8bd7c'

function sash(k: Kit, x: number, y: number) {
  k.box(x, y, 0.02, 0.98, 1.3, 0.06, frame)
  for (const s of [-1, 1]) k.box(x, y + s * 0.31, 0.055, 0.8, 0.53, 0.02, glass)
  k.box(x, y - 0.7, 0.07, 1.14, 0.09, 0.16, frame)
}

function street(k: Kit) {
  // A low panelled lounge and a separate games end. The dividing
  // wall stops short of the painted door on Mill Street.
  k.at(0, 0.07, 0, 0, () => {
    cornerRoom(
      k,
      [
        [7.72, -14.88],
        [0.05, -14.97],
        [0.04, -0.025],
        [7.72, -0.025],
      ],
      3,
      2.53,
      '#e1c393',
      '#765236'
    )
    k.at(3.15, 0, -6.32, 0, () => bar(k, 3.65, '#583325', 5, 'CASK ALES'))
    k.box(4.52, 1.265, -6.48, 6.21, 2.53, 0.14, '#bb905c')
    k.at(7.58, 0, -2.14, -Math.PI / 2, () => hearth(k, 2.53, '#985c42'))
    k.at(7.66, 1.724, -4.47, -Math.PI / 2, () => breweryMirror(k, 1.96, 'SIX BELLS'))
    // A small brass bell on a bracket by the fireplace, visible
    // through the sash nearest the neighbouring terrace.
    k.at(7.657, 1.795, -0.694, -Math.PI / 2, () => {
      k.box(0, 0, 0.023, 0.73, 0.849, 0.051, board)
      k.box(0, 0.28, 0.166, 0.047, 0.044, 0.333, iron)
      k.cyl(0, 0.169, 0.294, 0.025, 0.025, 0.204, iron, 6)
      k.cyl(0, -0.048, 0.294, 0.105, 0.187, 0.276, gold, 9)
      k.cyl(0, -0.195, 0.294, 0.186, 0.236, 0.069, gold, 9)
      k.ball(0, -0.264, 0.294, 0.054, 0.054, 0.054, gold)
    })
    k.at(0.21, 0, -2.56, Math.PI / 2, () => settle(k, 3.9, '#46533f'))
    for (const x of [1.46, 4.53, 6.26]) {
      k.at(x, 0, -1.47, Math.PI / 2, () => roundTable(k, '#733538'))
      pendant(k, x, -1.47, 2.53, board)
    }
    // Baize, cushions, pockets and a rack of balls below two brass lamps.
    k.at(3.18, 0, -11.35, 0, () => {
      for (const s of [-1, 1]) {
        for (const t of [-1, 1]) k.box(s * 0.77, 0.36, t * 0.39, 0.14, 0.72, 0.14, board)
        pendant(k, s * 0.6, 0, 2.53, 'metal:#c79c5a')
      }
      k.box(0, 0.72, 0, 2.25, 0.24, 1.27, '#58382a')
      k.box(0, 0.847, 0, 2.08, 0.02, 1.11, '#378064')
      for (const x of [-1, 0, 1]) for (const z of [-0.52, 0.52]) k.cyl(x, 0.86, z, 0.055, 0.055, 0.02, iron, 7)
      for (let i = 0; i < 3; i++)
        for (let j = 0; j <= i; j++)
          k.ball(
            0.52 + 0.06 * i,
            0.888,
            (j - i / 2) * 0.065,
            0.032,
            0.032,
            0.032,
            (i + j) % 2 ? '#c4442f' : gold
          )
      k.ball(-0.47, 0.888, 0.03, 0.032, 0.032, 0.032, frame)
    })
    k.at(7.57, 0, -11.32, -Math.PI / 2, () => settle(k, 4.4, '#4c6b56'))
    k.at(6.21, 0, -12.82, Math.PI / 2, () => roundTable(k, board))
  })
  for (const x of [0.78, 3.895, 7.01]) k.box(x, 1.55, -0.034, 1.095, 0.052, 0.083, frame)
  // The upper wall stands a metre behind the low front.
  k.at(0, 0, -1, 0, () => {
    for (const x of [1.5, 3.9, 6.3]) sash(k, x, 3.98)
  })
  k.box(3.9, 2.84, 0.03, 7.7, 0.13, 0.12, frame)
  // Sign on an iron arm at the corner.
  k.rod(0.35, 4.72, -1, 0.35, 4.72, 0.12, 0.022, iron, 6)
  k.rod(0.35, 4.3, -1, 0.35, 4.7, -0.55, 0.016, iron, 6)
  k.box(0.35, 4.13, -0.28, 0.05, 1, 0.72, board)
  for (const s of [-1, 1])
    k.at(0.35 + s * 0.028, 4.13, -0.28, (s * Math.PI) / 2, () => {
      k.sign(0, 0.33, 0.002, 0.62, 0.17, 'SIX BELLS', 'transparent', gold, 0, { weight: 700, height: 0.85 })
      for (let i = 0; i < 6; i++)
        k.cyl((i % 3) * 0.2 - 0.2, i < 3 ? 0.08 : -0.22, 0.01, 0.035, 0.08, 0.16, gold, 6)
    })
}

function gable(k: Kit, wide: number) {
  const x = wide - 2.95
  // Paving between the footway of Mill Street and the wall.
  k.box(wide / 2, -0.03, 0.62, wide, 0.09, 1.24, 'flags:#cfcac0')
  k.sign(x, 4.5, 0.015, 2.7, 0.4, 'SIX BELLS', 'transparent', '#3a3b3d', 0, {
    weight: 700,
    tracking: 0.05,
    height: 0.85,
  })
  k.box(x, 6.3, -0.42, 1.15, 1.5, 0.6, stock)
  k.box(x, 7.08, -0.42, 1.27, 0.13, 0.72, stock)
  for (const d of [-0.36, 0, 0.36]) k.cyl(x + d, 7.3, -0.42, 0.1, 0.12, 0.34, pot, 8)
}

export default {
  id: 'w372486548',
  name: 'Six Bells',
  aliases: ['The Six Bells', 'Six Bells Covent Garden'],
  view: [1147.2, 393.9, 1156.4, 401.6, 3],
  extra(k, { points }) {
    const [, east, north, south] = points
    k.at(north[0], 0, north[1], yawOf(north, south), () => street(k))
    k.at(east[0], 0, east[1], yawOf(east, north), () =>
      gable(k, Math.hypot(north[0] - east[0], north[1] - east[1]))
    )
  },
} satisfies BuildingDetail
