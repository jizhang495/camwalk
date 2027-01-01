import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, gardenWall, gravelUV, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { farmhouse } from '../ansteyFarmhouse'
import { courtyard, dovecote, longBarn, northBarn, southBarn } from '../ansteyBarns'
import {
  farm,
  court,
  houseWall,
  pots,
  wicket,
  curve,
  gateLeft,
  gateRight,
  laneWall,
  ivy,
  meadow,
  tubs,
  lowRail,
  barnScreen,
} from './plans/ansteyFarm'

const stock = 'stock:#d5d5ca:#8f826e:0.549'
const coping = 'honedStone:#9c907b'
const black = 'metal:#252a29'

function gate(k: Kit, line: Vec2[], h: number, wood: string) {
  along(k, line, 4, (w) => {
    k.box(0, h / 2 + 0.033, 0, w, h - 0.112, 0.071, wood)
    const n = Math.round(w / 0.112)
    for (const side of [-1, 1]) {
      k.at(0, 0, 0, side > 0 ? 0 : Math.PI, () => {
        for (let i = 1; i < n; i++)
          panel(k, w * (i / n - 0.5), h / 2 + 0.033, 0.039, 0.012, h - 0.123, '#736958')
      })
      for (const y of [0.253, h - 0.189]) k.box(-0.289 * w, y, side * 0.044, 0.413 * w, 0.061, 0.021, black)
      k.box((side * w) / 2, h / 2, 0, 0.119, h + 0.143, 0.123, '#a5a096')
    }
    k.box(0, h, 0, w + 0.086, 0.043, 0.097, wood)
  })
}

// The board is fixed beside the short oak wicket at the start of the
// curved wall. Its three lines and square numeral appear in both photos.
function sign(k: Kit) {
  along(k, curve.slice(0, 2), 1, () => {
    const pale = '#dbd9ca',
      base = '#373e3a'
    k.box(0.079, 0.928, 0.192, 0.699, 0.557, 0.071, base)
    k.box(0.079, 1.307, 0.186, 0.342, 0.139, 0.049, black)
    k.box(0.079, 1.307, 0.219, 0.274, 0.068, 0.018, '#141819')
    k.box(-0.077, 0.854, 0.23, 0.183, 0.22, 0.012, pale)
    k.sign(-0.077, 0.856, 0.242, 0.148, 0.207, '3', 'transparent', base, 0, { border: false, weight: 400 })
    for (const [i, word] of ['ANSTEY', 'HALL', 'FARM'].entries())
      k.sign(
        i ? 0.203 : 0.079,
        1.078 - i * 0.139,
        0.237,
        i ? 0.324 : 0.581,
        0.114,
        word,
        'transparent',
        pale,
        0,
        { border: false, weight: 400 }
      )
  })
}

function farmEdge(k: Kit) {
  const a = farm.at
  // Narrow flush asphalt strip beside the farmhouse. The pavement
  // and raised kerb stay on the far side of Grantchester Road.
  pave(
    k,
    [
      houseWall[0],
      a(-18.672, 8.713),
      a(-11.204, 5.613),
      a(-3.274, 2.643),
      a(9.343, -0.118),
      a(24.121, -2.824),
      a(34.123, -5.483),
      ...laneWall.slice().reverse(),
      ...curve.slice().reverse(),
      wicket[0],
      a(6.023, -3.245),
      a(6.023, -2.648),
      ...houseWall.slice(1).reverse(),
    ],
    -0.025,
    'asphalt:#a69c90'
  )
  gardenWall(k, houseWall, 1.534, stock, coping, 0.31)
  gate(k, wicket, 1.389, 'weatheredOak:#967552')
  gardenWall(k, curve, 1.394, stock, coping, 0.32)
  along(k, curve, 1, (w) => k.rod(-w / 2 - 0.018, 1.395, 0, w / 2 + 0.018, 1.395, 0, 0.153, coping, 8))
  sign(k)
  for (const [i, [x, z]] of pots.entries())
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, farm.yaw, () => {
        k.cyl(0, 0.184, 0, 0.253, 0.188, 0.42, '#46332b', 9)
        k.cyl(0, 0.368, 0, 0.27, 0.269, 0.096, '#3a2f2a', 9)
        leafyShrub(k, [0, 0.38, 0], 0.47, 0.276, foliage('#4d6738'), { seed: 302 + i, cards: 27, size: 0.139 })
        for (const s of [-1, 1])
          k.ball(s * 0.121, 0.568, 0.087, 0.064, 0.062, 0.058, i % 2 ? '#624a79' : '#f2ddbd')
      })
    )
}

function drive(k: Kit) {
  const a = farm.at
  pave(
    k,
    [
      curve[curve.length - 1],
      gateRight[0],
      court.at(5.68, -0.051),
      court.at(-9.56, -0.062),
      court.at(-23.74, 0.041),
      court.at(-23.74, 4.948),
      a(17.217, -23.47),
      a(17.548, -11.974),
      a(18.642, -8.029),
    ],
    -0.029,
    'aggregate:#baa382',
    gravelUV
  )
  for (const leaf of [gateLeft, gateRight]) gate(k, leaf, 1.473, '#c9c8c1')
  gardenWall(k, laneWall, 1.373, stock, coping, 0.31)
  thicket(k, ivy, 0.81, 2.56, { size: 0.487, sprays: 7 })
}

function returns(k: Kit) {
  const p = farm.at
  const gravel = 'looseGravel:#ceba9f'
  const blocks = 'herringbone:#b1a18d'
  pave(
    k,
    [
      p(23.677, -96.838),
      p(28.36, -96.838),
      p(28.36, -83.117),
      p(28.642, -81.528),
      p(28.642, -76.244),
      p(26.761, -75.041),
      p(26.761, -57.221),
      p(23.351, -57.221),
    ],
    0.026,
    gravel,
    gravelUV
  )
  pave(
    k,
    [p(23.516, -88.874), p(28.36, -88.874), p(28.36, -88.061), p(23.516, -88.061)],
    0.041,
    'flags:#ded9c8'
  )
  pave(
    k,
    [p(23.351, -62.657), p(26.761, -62.657), p(26.761, -61.981), p(23.351, -61.981)],
    0.041,
    'flags:#ded9c8'
  )
  // The paved throat stops either side of the mapped service drive.
  pave(k, [p(21.096, -74.71), p(23.351, -74.71), p(23.351, -65.112), p(21.096, -65.112)], 0.019, blocks)
  pave(
    k,
    [
      p(18.467, -60.112),
      p(23.351, -60.112),
      p(23.351, -57.221),
      court.at(-44.049, 1.493),
      court.at(-40.191, 1.493),
      barnScreen[1],
      p(18.467, -51.784),
    ],
    0.019,
    blocks
  )
  pave(
    k,
    [
      p(23.351, -57.221),
      p(26.761, -57.221),
      p(26.761, -56.019),
      court.at(-44.049, -0.472),
      court.at(-44.049, 1.493),
    ],
    0.041,
    'flags:#d9d3be'
  )
  pave(
    k,
    [
      court.at(-44.049, 1.493),
      court.at(-44.049, -0.472),
      court.at(-41.595, -0.472),
      court.at(-41.595, 0.234),
      barnScreen[0],
      court.at(-40.191, 1.493),
    ],
    0.041,
    'flags:#d9d3be'
  )
  along(k, barnScreen, 1.5, (w) => {
    for (const s of [-1, 1]) k.box((s * w) / 2, 0.859, 0, 0.076, 1.873, 0.132, 'weatheredOak:#958675')
    for (let i = 0; i < 15; i++) k.box(0, 0.122 + i * 0.11, 0, w - 0.068, 0.071, 0.037, 'weatheredOak:#8d7d64')
  })
  along(k, lowRail, 1.412, (w) => {
    for (const s of [-1, 1]) k.box((s * w) / 2, 0.354, 0, 0.061, 0.976, 0.094, 'weatheredOak:#c59462')
    for (const y of [0.317, 0.701]) k.box(0, y, 0.031, w - 0.059, 0.069, 0.036, 'weatheredOak:#be955a')
  })
  for (const [i, [x, z]] of tubs.entries()) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, farm.yaw, () => {
        k.box(0, 0.183, 0, 0.441, 0.412, 0.441, 'metal:#636462')
        leafyShrub(k, [0, 0.351, 0], 0.429, 0.241, foliage(i < 2 ? '#577133' : '#737941'), {
          seed: 117 + i,
          cards: 42,
          size: 0.125,
        })
      })
    )
  }
}

const inFrame = (frame: typeof farm, paint: (k: Kit) => void) => (k: Kit) =>
  k.at(frame.origin[0], 0, frame.origin[1], frame.yaw, () => paint(k))

export default {
  homes: {
    w150904761: inFrame(farm, farmhouse),
    w179316432: inFrame(court, courtyard),
    w179316401: inFrame(court, longBarn),
    w179316448: inFrame(farm, northBarn),
    w179316454: inFrame(farm, dovecote),
    w179316413: inFrame(farm, southBarn),
  },
  *paint(k) {
    farmEdge(k)
    yield
    drive(k)
    yield
    returns(k)
    yield
    thicket(k, meadow, 0.73, 1.28, { rough: 0.071, size: 0.408, sprays: 6 })
  },
} satisfies Place
