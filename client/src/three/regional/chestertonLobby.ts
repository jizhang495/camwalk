import { panel, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { even, light, like } from './unionRoadParts'

// The two glazed lobbies on the Chesterton forecourts are scenery. Keep
// the existing solid at the outer doors. Give the inner screen, mat and
// timber desk real depth, with one transparent sheet at the outer frame.
export function chestertonLobby(k: Kit, hole: Opening, use: 'school' | 'sports') {
  const school = use === 'school'
  const { x, w, sill, head, depth } = hole
  const h = head - sill,
    half = w / 2,
    frame = school ? 'enamel:#505655' : 'enamel:#f2f3ec',
    room = school ? 3.5 : 2.9,
    back = school ? like('brick:#825c46') : 'render:#969e98',
    door = school ? 0.99 : 0.9
  k.at(x, sill, -depth, 0, () => {
    k.box(0, -0.057, -room / 2, w, 0.11, room, 'flags:#979892')
    k.box(0, 0.008, -0.94, 2 * door + 0.23, 0.014, 1.68, 'aggregate:#424644')
    k.box(0, h + 0.042, -room / 2, w, 0.09, room, '#aaa89f')
    k.box(0, h - 0.019, -1.42, 1.35, 0.045, 0.28, '#f0eee0')
    for (const side of [-1, 1]) k.box(side * (half + 0.035), h / 2, -room / 2, 0.08, h, room, '#a29e91')
    panel(k, 0, h / 2, -room, w, h, back)
    k.at(school ? -0.16 : 0.26, 0, -room + 0.059, 0, () => {
      light(
        k,
        { x: 0, w: 1.92, sill: 0, head: 2.22, depth: 0 },
        {
          across: 2,
          bars: [0.09, 0.49],
          glass: 'glass:#39494d',
          frame,
        }
      )
    })
    // Only the end of a counter should be visible from the forecourt.
    const xDesk = (school ? -1 : 1) * (half - 0.45)
    k.box(xDesk, 0.49, -1.87, 0.85, 0.98, 1.06, '#906c54')
    k.box(xDesk, 1.012, -1.87, 0.91, 0.07, 1.17, '#d2c9ae')

    panel(k, 0, h / 2, 0, w, h, 'plateGlass:#9eafb2')
    for (const x of [-half + 0.04, -door, 0, door, half - 0.04]) k.box(x, h / 2, 0.035, 0.071, h, 0.082, frame)
    for (const y of [0.055, 2.16, h - 0.04]) k.box(0, y, 0.039, w, 0.085, 0.089, frame)
    if (school) {
      // Silver meeting stile and short paper notices across the pair of doors.
      k.box(0, 1.11, 0.08, 0.127, 2.02, 0.027, 'enamel:#deddd2')
      for (const side of [-1, 1]) panel(k, side * 0.16, 1.71, 0.014, 0.176, 0.135, '#e5e3d7')
    }
    for (const side of [-1, 1]) {
      k.box(side * 0.124, 1.06, 0.1, 0.034, 0.48, 0.091, 'metal:#a7a8a1')
      if (!school) k.box((side * (half + door)) / 2, 1, 0.027, half - door, 0.063, 0.08, frame)
    }
    // White manifestation bands and the handful of notices in the photographs.
    for (const y of [0.92, 1.53])
      for (const x of even(-half + 0.13, half - 0.13, 27)) panel(k, x, y, 0.01, 0.036, 0.033, '#bbc6c2')
    const pin = (x: number, y: number, fill: string) => {
      panel(k, x, y, 0.014, 0.26, 0.32, fill)
      panel(k, x, y + 0.092, 0.017, 0.18, 0.027, '#476471')
      panel(k, x, y + 0.021, 0.017, 0.17, 0.012, '#89857f')
    }
    pin(-door - 0.36, 1.78, '#e3dec8')
    pin(-door - 0.68, 1.78, '#a9c6bb')
    if (school) pin(-door - 0.36, 1.39, '#abc3b5')
    pin(door + 0.38, 1.78, school ? '#689475' : '#cba78b')
  })
}
