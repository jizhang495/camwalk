import type { Vec2 } from '../../../geo'
import { spray } from '../../blocks/planting'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, gardenWall, lampColumn, pave } from '../placeParts'
import { taper } from '../westminsterParts'
import { stand } from '../yardParts'
import {
  at,
  back,
  boardYaw,
  boards,
  chests,
  east,
  lamp,
  lantern,
  main,
  north,
  openGate,
  poles,
  southSide,
  stones,
  street,
  yaw,
} from './plans/stMaryDitton'

// John Sutton, Church Street in January 2024 and the south wall in February 2022.
// https://www.geograph.org.uk/photo/7692046 and https://www.geograph.org.uk/photo/7106564
// The two heights include the coping. Patches and ivy vary along each run.
const cap = 'stone:#aba288',
  brick = 'mixedStock:#b3ada2:#948c79:0.38',
  wood = 'weatheredOak:#98876b',
  black = 'enamel:#272b2b'

function wall(k: Kit, line: Vec2[], high: number, depth: number, patched: boolean) {
  gardenWall(k, line, high - 0.063, patched ? 'flint:#cec9b2' : brick, cap, depth)
  along(k, line, 3.74, (w, i) => {
    k.box(0, high - 0.193, 0, w + 0.013, 0.231, depth + 0.052, brick)
    if (patched || i % 3 === 1) {
      const h = 0.386 + (i % 4) * 0.175
      panel(
        k,
        0,
        h / 2 - 0.044,
        depth / 2 + 0.016,
        w * 0.776,
        h + 0.166,
        patched ? brick : 'roughRubble:#b3ad91'
      )
      panel(k, w * 0.114, h + 0.075, depth / 2 + 0.017, w * 0.452, 0.079, brick)
    }
    if (!patched || i % 4 === 2) {
      k.box(0, 0.591, depth * 0.6, 0.439, 1.384, 0.402, brick, 0.19)
      k.box(0, 1.276, depth * 0.59, 0.492, 0.106, 0.429, cap, 0.322)
    }
    if (i % 3 === 1 || (patched && i % 2 === 0)) {
      for (let j = 0; j < 6; j++) {
        const u = -w * 0.31 + Math.cos(j * 1.34) * j * 0.102
        spray(k, u, high - j * 0.185, depth / 2 + 0.064, 0.32 - j * 0.029)
      }
    }
  })
}

// The northern gate and the lamp beyond it are visible from Bakery Close.
// https://www.geograph.org.uk/photo/2533157, 10 June 2011
function gateways(k: Kit) {
  for (const p of [main, east, north])
    stand(k, p, yaw, () => {
      const high = p === north ? 1.42 : 1.866
      k.box(0, high / 2 - 0.061, 0, 0.496, high + 0.12, 0.496, brick)
      k.box(0, high, 0, 0.569, 0.113, 0.569, cap)
      taper(k, 0, 0, high + 0.054, high + 0.177, 0.277, 0.164, cap)
    })
  along(k, openGate, 2, (w) => {
    for (const y of [0.191, 1.073]) k.box(0, y, 0, w, 0.038, 0.051, black)
    for (let i = 0; i <= 9; i++) {
      const x = w * (i / 9 - 0.5)
      k.box(x, 0.671, 0, i === 0 || i === 9 ? 0.039 : 0.019, 1.119, 0.023, black)
      k.cyl(x, 1.214, 0, 0.002, 0.037, 0.084, black, 4)
    }
  })
  stand(k, lantern, yaw, () => {
    const green = 'metal:#556451'
    k.cyl(0, 1.166, 0, 0.052, 0.083, 2.431, green, 8)
    k.cyl(0, 2.304, 0, 0.174, 0.078, 0.199, green, 6)
    k.cyl(0, 2.623, 0, 0.236, 0.163, 0.471, 'matte:#c9c29e', 6)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      k.rod(
        0.164 * Math.sin(a),
        2.39,
        0.164 * Math.cos(a),
        0.238 * Math.sin(a),
        2.858,
        0.238 * Math.cos(a),
        0.019,
        green,
        4
      )
    }
    k.cyl(0, 2.936, 0, 0.027, 0.305, 0.219, green, 6)
    k.cyl(0, 3.071, 0, 0.017, 0.041, 0.118, green, 6)
  })
}

function notices(k: Kit, parish: boolean) {
  for (const x of [-0.519, 0.519]) k.box(x, 0.91, 0, 0.072, 2.061, 0.105, wood)
  k.box(0, 1.588, 0, 1.339, 0.964, 0.138, wood)
  panel(k, 0, 1.588, 0.074, 1.219, 0.85, parish ? '#735a42' : '#edeadc')
  if (parish) {
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.281
      panel(k, x, 1.671, 0.078, 0.243, 0.455, i === 2 ? '#d6ad56' : '#f3eee2')
      panel(k, x, 1.828, 0.081, 0.192, 0.047, i % 2 ? '#295b68' : '#9f3934')
      panel(k, x, 1.307, 0.078, 0.241, 0.169, i % 2 ? '#954635' : '#b69b74')
    }
  } else {
    for (let j = 0; j < 6; j++)
      panel(k, -0.177, 1.843 - j * 0.076, 0.081, j === 0 ? 0.666 : 0.527, j ? 0.013 : 0.044, '#625a50')
  }
  k.box(0, 2.073, 0, 1.39, 0.071, 0.232, wood, 0.145)
}

// Chest tombs and an obelisk just outside the aisle. Small stones have
// different shoulders and leans. No names are inferred from this view.
// https://www.geograph.org.uk/photo/2452653
function tombs(k: Kit) {
  const ashlar = 'stone:#c2b99f'
  chests.forEach((p, i) =>
    stand(k, p, yaw, () => {
      k.box(0, 0.399, 0, 1.847, 0.949, 0.826, ashlar)
      for (const y of [0.076, 0.881]) k.box(0, y, 0, 1.983, 0.126, 0.95, cap)
      if (i) {
        k.box(0, 1.027, 0, 0.992, 0.185, 0.919, cap)
        taper(k, 0, 0, 1.118, 2.582, 0.467, 0.052, 'roughRubble:#bab3a6')
        for (let j = 0; j < 5; j++) spray(k, 0.487 - 0.064 * j, 0.98 + 0.25 * j, 0.295, 0.239 - 0.023 * j)
      }
    })
  )
  stones.forEach(([p, h], i) =>
    stand(k, p, yaw + Math.PI / 2, () => {
      const tint = ['stone:#b6b4a7', 'roughRubble:#b9ac99', 'portland:#b1aca3'][i % 3]
      const tilt = ((i % 5) - 2) * 0.065
      k.box(0, h / 2 - 0.123, 0, 0.566, h - 0.004, 0.156, tint, tilt, 0, tilt * 0.55)
      if (i % 4 !== 2)
        k.cyl(-0.23 * h * tilt, h - 0.168, 0.44 * h * tilt, 0.19, 0.274, 0.162, tint, 7, Math.PI / 2 + tilt)
    })
  )
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(9.55, 0.167),
        at(13.61, 0.167),
        at(13.61, 4.309),
        at(12.66, 4.309),
        at(12.66, 5.114),
        at(10.51, 5.114),
        at(10.51, 4.309),
        at(9.55, 4.309),
      ],
      0.008,
      'flags:#aba28e'
    )
    wall(k, southSide, 1.851, 0.465, true)
    yield
    wall(k, street, 1.792, 0.452, false)
    gardenWall(k, back, 1.21, brick, cap, 0.378)
    gateways(k)
    yield
    tombs(k)
    boards.forEach((p, i) => stand(k, p, boardYaw, () => notices(k, i === 1)))
    lampColumn(k, ...lamp, boardYaw, 6.623, 'metal:#888e8a')
    for (const p of poles)
      stand(k, p, yaw, () => {
        k.cyl(0, 3.936, 0, 0.089, 0.135, 8.311, wood, 9)
        k.cyl(0, 1.472, 0, 0.132, 0.142, 2.99, 'weatheredOak:#574634', 9)
        for (const y of [2.665, 6.912, 7.904]) k.box(0, y, 0, 0.271, 0.038, 0.232, black)
      })
  },
} satisfies Place
