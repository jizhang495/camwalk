import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  apron,
  along,
  buff,
  doorway,
  downpipe,
  elevation,
  fascia,
  glazing,
  gutter,
  mainRange,
  masonry,
  mix,
  opening,
  panel,
  pendant,
  room,
  run,
  sash,
  slate,
  sooty,
  stack,
  white,
  wing,
  type Quad,
} from '../regional/millTenisonShops'
import { hairCare, planter, stylingChair, trailingVine } from '../regional/millTenisonDisplays'
import type { BuildingDetail } from './types'

// 76 Mill Road. Three storeys of dark gault between two-storey neighbours,
// each pair of sashes under one continuous white lintel. The December 2020
// view had a rust shopfront. The December 2023 photograph shows it repainted
// black and white, which is the scheme used here.
// https://www.geograph.org.uk/photo/6713675
// https://capturingcambridge.org/mill-road-area/mill-road/78-mill-road/
const black = '#1b1c1e',
  joinery = '#ebe9e3'
const eaves = 9,
  ridge = 11
const datum = 9.97

function shop(k: Kit, w: number) {
  const l = -w / 2 + 0.36,
    r = w / 2 - 0.36
  room(k, { l, r, depth: 4.16, head: 2.86, tint: '#554e46', floor: '#968674' })
  // Two full stations along the rear wall and a third facing across
  // the room. The chair in profile is visible through the left window.
  k.at(l, 0, -1.37, Math.PI / 2, () => stylingChair(k, true, 0.28))
  for (const x of [-1.37, 0.23]) k.at(x, 0, -4.16, 0, () => stylingChair(k, true, x * 0.22))
  k.at(1.57, 0, -4.02, 0, () => hairCare(k, true))
  // The 2020 window has an old wooden wheel against an open
  // shelving unit. Keep it entirely behind the later black frame.
  k.at(1.646, 0, -0.456, 0, () => {
    hairCare(k, true)
    for (const dx of [-0.456, 0.456]) k.box(dx, 1.21, 0, 0.032, 1.24, 0.272, joinery)
    for (const y of [1.13, 1.493, 1.84]) k.box(0, y, 0.139, 0.922, 0.026, 0.013, joinery)
    k.box(0, 1.83, 0, 0.892, 0.036, 0.263, joinery)
    for (let i = 0; i < 3; i++) {
      const x = i * 0.162 - 0.239
      k.cyl(x, 1.968, 0, 0.053, 0.057, 0.24, ['#b24631', '#df9247', '#b24631'][i], 7)
      k.cyl(x, 2.104, 0, 0.033, 0.033, 0.032, black, 6)
    }
  })
  k.at(0.584, 1.051, -0.287, 0, () => {
    k.box(0, -0.776, 0, 0.74, 0.5, 0.21, '#513826')
    k.box(0, -0.496, 0, 0.74, 0.048, 0.21, '#805938')
    k.cyl(0, 0, 0, 0.071, 0.071, 0.129, '#9d6e43', 8, Math.PI / 2)
    for (let j = 0; j < 24; j++) {
      const angle = (j * Math.PI) / 12
      const x = 0.452 * Math.cos(angle),
        y = 0.452 * Math.sin(angle)
      k.box(x, y, 0, 0.046, 0.123, 0.064, j % 2 ? '#9a704c' : '#805938', 0, 0, angle)
      if (j % 3 === 0) k.rod(0, 0, 0, x, y, 0, 0.014, '#805938', 5)
    }
  })
  // The front plant sits on a timber plinth. Two baskets hang against
  // the darker wall, clear of the lamps and the barbers' workstations.
  k.box(-1.68, 0.338, -0.392, 0.58, 0.626, 0.491, '#8f674a')
  planter(k, -1.68, 0.651, -0.392, 0.214, 1)
  for (const [x, drop] of [
    [0.39, 0.99],
    [1.96, 0.81],
  ]) {
    const y = 2.86 - drop
    for (const s of [-1, 1]) k.rod(x, 2.86, -1.56, x + s * 0.127, y + 0.14, -1.56, 0.008, '#c8ac76', 5)
    planter(k, x, y, -1.56, 0.154, 3)
    trailingVine(k, x, y + 0.245, -1.418, x > 1 ? -1 : 1)
  }
  for (const x of [-0.9, 0.9]) pendant(k, x, -1.1, 2.86, 0.55)
  const light = (s: number) => {
    k.box(0, 0.28, 0.0, s, 0.58, 0.14, black)
    glazing(k, s, 0.56, 2.86, joinery, { stile: 0.07, rail: 0.07 })
  }
  run(k, [l, 0.02], [-0.98, 0.02], light)
  run(k, [-0.02, 0.02], [r, 0.02], light)
  doorway(k, -0.5, 0.96, 2.86, joinery, { leaf: black, transom: 2.42, kick: 0.3, hand: -1 })
  fascia(k, l - 0.04, r + 0.04, 2.86, 3.5, joinery, { out: 0.12 })
  panel(k, 0, 3.18, 0.182, r - l - 0.22, 0.48, black)
  k.sign(0.02, 3.19, 0.187, 1.75, 0.36, 'TIDDIS', 'transparent', '#eceae4', 0, {
    font: '"Arial Rounded MT Bold","Trebuchet MS",Arial,sans-serif',
    weight: 700,
    height: 0.8,
    tracking: 0.08,
    border: false,
    pixelsPerMetre: 340,
  })
  // Fluted end piers, black in the grooves, each with a small box above.
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.18)
    k.box(x, 1.4, 0.03, 0.3, 2.8, 0.16, joinery)
    k.box(x - s * 0.165, 1.43, 0, 0.03, 2.86, 0.092, black)
    k.box(x, 0.24, 0.05, 0.34, 0.5, 0.2, black)
    for (const d of [-0.09, -0.03, 0.03, 0.09]) panel(k, x + d, 1.62, 0.112, 0.03, 2.05, '#2a2a2b')
    k.box(x, 2.79, 0.05, 0.34, 0.07, 0.22, joinery)
    k.box(x, 3.17, 0.08, 0.31, 0.7, 0.26, joinery)
    panel(k, x, 3.17, 0.212, 0.19, 0.5, black)
    k.box(x, 3.55, 0.09, 0.36, 0.07, 0.32, joinery)
  }
}

const model: BuildingDetail = {
  id: 'w135032822',
  name: 'Tiddis',
  aliases: ['76 Mill Road', 'Tiddis Barber'],
  view: [1294.15, 401.85, 1290.05, 408.15, 4.4],
  wall: sooty,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const main: Quad = [p[3], p[4], along(p[4], p[5], 8.9), p[2]]
    const up = datum - foundationLevel(site)
    const { left, right } = mainRange(k, site, main, {
      eaves: eaves + up,
      ridge: ridge + up,
      wall: sooty,
      gables: [buff, sooty],
      rear: [opening(0.9, 0.85, 4.2, 5.7, 0.1), opening(0.9, 0.75, 6.9, 8.1, 0.1)],
    })
    const yaw = yawOf(p[3], p[4])
    // Two brick stacks stand on the gable towards 78, one behind the ridge.
    const back = mix(p[2], main[2], 0.5)
    const spec = { w: 0.56, brick: sooty, pots: 4, pot: '#c9ad84' }
    stack(k, mix(mix(left, right, 0.06), mix(p[3], p[4], 0.06), 0.18), yaw, {
      ...spec,
      d: 1.3,
      foot: ridge - 1.1,
      top: ridge + 1.15,
    })
    stack(k, mix(mix(left, right, 0.06), mix(p[2], back, 0.12), 0.62), yaw, {
      ...spec,
      d: 0.9,
      foot: ridge - 1.9,
      top: ridge + 0.35,
      pots: 3,
    })
    wing(k, site, [p[1], main[2], p[5], p[0]], {
      eaves: 3.8,
      ridge: 5,
      brick: sooty,
      form: 'right',
      lights: [[], [[0.8, 0.95, 0.8, 1.2]], [[0.2, 0.95, 0.9, 1.2]]],
      doors: [-0.7],
    })
    elevation(k, site, p[3], p[4], (w) => {
      k.at(0, up, 0, 0, () => {
        const low = [-0.6, 0.62].map((x) => opening(x, 0.93, 4.05, 5.85, 0.1)),
          high = [-0.58, 0.6].map((x) => opening(x, 0.76, 6.95, 8.24, 0.1))
        masonry(k, w, 2.9, eaves, sooty, [...low, ...high], '#6d675e')
        for (const o of low) sash(k, o, 1, { head: 0 })
        for (const o of high) sash(k, o, 1, { head: 0, curtain: 0.7 })
        k.box(0.01, 5.96, -0.01, 2.6, 0.24, 0.12, white)
        k.box(0.01, 8.35, -0.01, 2.24, 0.24, 0.12, white)
        k.box(0, eaves - 0.1, 0.03, w, 0.12, 0.09, sooty)
        gutter(k, w, eaves - 0.03)
        downpipe(k, -w / 2 + 0.12, eaves - 0.03, 3.75)
        k.box(1.55, 4.95, 0.05, 0.24, 0.34, 0.1, '#e3e2dc')
        k.box(1.52, 4.9, 0.104, 0.14, 0.05, 0.01, '#8b2f2d')
      })
      shop(k, w)
    })
    apron(k, site, p[3], p[4], 'w1530338643')
    return true
  },
}
export default model
