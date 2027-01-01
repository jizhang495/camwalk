import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { flatRoof } from '../bakerWindows'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { rect } from '../judgeParts'
import { carport, garageDoor, gardenRails, light, pipe, slate } from '../orchardFacades'
import type { Place } from '../placePainters'
import { along, lampColumn, pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { bayDepth, bays, garden, guard, lamps, oriel, rails, sign, under } from './plans/orchardCornell'

const white = coat('render:#eeeae1')
const buff = coat('render:#d4bc9f')
const stock = coat('gault:#d1af7b')
const rail = 'metal:#76746b'
const render = 8.545
const tall = 11.487
const ceiling = 8.905

function opening(k: Kit, x: number, y: number, slim = false, short = false) {
  light(k, x, y, slim ? 0.748 : 1.137, short ? 1.252 : 1.869, slim ? 1 : 2, !short)
}

function glass(k: Kit, l: number, r: number, y: number, depth = 0.061) {
  balustrade(k, l, r, y, depth, 'glass:#757a74', 1.045)
  const n = Math.ceil((r - l) / 1.416)
  for (let i = 0; i <= n; i++) k.box(l + ((r - l) * i) / n, y + 0.514, depth, 0.041, 1.076, 0.043, rail)
}

function lobby(k: Kit, x: number, z = 0, shade = true) {
  k.at(x, 0, z, 0, () => {
    k.box(0, 1.17, 0.046, 1.514, 2.387, 0.133, 'enamel:#eeeae3')
    windowGlass(k, -0.267, 1.268, 0.127, 0.612, 1.906, 4)
    windowGlass(k, 0.427, 1.268, 0.127, 0.421, 1.906, 3)
    k.box(0.114, 1.177, 0.164, 0.052, 0.359, 0.071, rail)
    k.box(0.982, 1.341, 0.062, 0.158, 0.314, 0.064, rail)
    if (shade) {
      k.box(0, 2.466, 0.494, 1.861, 0.054, 1.121, 'glass:#a0a59f')
      for (const s of [-1, 1]) k.box(0.762 * s, 2.421, 0.497, 0.058, 0.073, 1.17, rail)
    }
  })
}

function boards(k: Kit, l: number, r: number) {
  rect(k, l, r, under, ceiling, 0, '#3b3430')
  const colours = ['#6d5c4f', '#67584c', '#776958', '#685c51', '#685449']
  const strips = 39,
    step = (ceiling - under) / strips
  for (let j = 0; j < strips; j++) {
    const y = under + j * step
    rect(k, l, r, y + 0.016, y + step, 0.012, colours[j % colours.length])
  }
  k.box((l + r) / 2, ceiling + 0.044, 0.018, r - l + 0.031, 0.105, 0.163, rail)
}

function renderBand(k: Kit, l: number, r: number, base: number, high: boolean) {
  panel(k, l, r, base, high ? 2.817 : 5.652, 0, buff)
  panel(k, l, r, high ? 2.817 : 5.652, render, 0, white)
  if (high) panel(k, l, r, render, tall, 0, buff)
}

// At no. 7 the corner cuts back behind a glass rail on the fourth floor.
// On the three-storey ends the rails continue around the roof.
function crossing(k: Kit, i: number, w: number, b: number) {
  const l = -w / 2,
    r = w / 2
  if (i === 7) {
    panel(k, l, r, b, 2.79, 0, buff)
    panel(k, l, r, 2.79, render, 0, white)
    for (const y of [1.37, 4.214, 7.115]) light(k, 0, y, 1.78, 1.989, 3, y < 2)
    k.at(0, 0, -0.816, 0, () => {
      panel(k, l, r, render, tall, 0, buff)
      opening(k, 0, 10.07)
    })
    k.box(0, tall - 0.174, -0.413, w, 0.363, 0.859, buff.tint)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.046), 9.884, -0.424, 0.102, 2.711, 0.857, buff.tint)
    k.box(0, render, -0.361, w + 0.032, 0.158, 1.155, rail)
    glass(k, l, r, render + 0.084)
    return
  }
  const high = i === 8 || i === 6
  renderBand(k, l, r, b, high)
  if (!high) glass(k, l, r, render + 0.231)
  if (i === 10 || i === 11) {
    if (i === 10) for (const y of [1.372, 4.167, 7.073]) opening(k, 0, y)
    return
  }
  if (i === 8) {
    for (const [j, x] of [3.574, 6.69, 10.004, 12.637, 15.661, 17.557].entries()) {
      for (const y of [1.435, 4.206, 7.136, 10.039]) {
        opening(k, l + x, y, j > 0 && (j % 2 === 0 || y > 9), j % 2 === 1 && y > 2 && y < 9)
        if (j === 0 && y > 2) balustrade(k, l + x - 0.573, l + x + 0.573, y - 0.956, 0.216, 'bars', 0.857)
      }
    }
    pipe(k, l + 8.492, tall)
    return
  }
  if (i === 9) {
    lobby(k, l + 1.43)
    garageDoor(k, l + 3.512, 1.241, '#62584a')
    for (const u of [1.486, 4.981, 7.814, 10.623, 13.319]) {
      if (u > 4) opening(k, l + u, 1.336, u < 6)
      for (const y of [4.172, 7.106])
        opening(k, l + u, y, u < 2 || (u > 9 && u < 12), (u < 9 && u > 3) || u > 12)
    }
    pipe(k, l + 5.821, render)
    pipe(k, r - 0.185, render)
    return
  }
  if (i === 12) {
    lobby(k, l + 4.249)
    for (const [u, slim] of [
      [1.397, false],
      [6.441, true],
      [8.291, true],
    ] as const) {
      for (const y of [1.364, 4.187, 7.109]) opening(k, l + u, y, slim, (y > 6 && u < 2) || (y > 3 && u > 7))
    }
    for (const y of [4.079, 7.082]) opening(k, l + 4.237, y, true)
    return
  }
  if (i === 6) lobby(k, l + 1.451)
  for (let j = 0; j < 3; j++)
    for (const y of [1.43, 4.194, 7.15, 10.09]) {
      if ((i === 6 && j === 0 && y < 2) || (!high && y > 9)) continue
      opening(k, l + (w * (j + 0.5)) / 3, y, j % 2 === 1, y > 3 && j % 2 === 0)
    }
}

// The two dark upper rooms project on separate sides of the court.
// The western entrance is cut into the ground floor below the full bay.
function court(k: Kit, i: number, w: number, b: number) {
  const l = -w / 2,
    r = w / 2
  if (i === 14) {
    boards(k, l, r)
    panel(k, l, l + 0.219, b, under, 0, white)
    panel(k, l + 4.08, r, b, under, 0, white)
    carport(k, l + 0.219, l + 4.08, b, under, 1.622, white)
    lobby(k, 0, -1.621, false)
    light(k, 0, 4.057, 1.419, 1.258)
    opening(k, 0, 7.141, true)
    return
  }
  if (i === 15 || i === 0) {
    panel(k, l, r, b, under, 0, white)
    boards(k, l, r)
    for (const y of [4.129, 7.08]) {
      opening(k, -1.639, y, true)
      opening(k, 1.611, y, true)
    }
    if (i === 15) light(k, 1.482, 1.388, 0.642, 1.369, 1)
    return
  }
  if (i === 3) {
    let start = 0
    for (const [a, c] of bays) {
      panel(k, l + start, l + a, b, under, 0, white)
      carport(k, l + a, l + c, b, under, bayDepth, white)
      start = c
    }
    panel(k, l + start, r, b, under, 0, white)
    panel(k, l, r, under, render, 0, white)
    for (let j = 0; j < 6; j++)
      for (const y of [4.179, 7.183]) light(k, l + (w * (j + 0.5)) / 6, y, 1.211, 1.155)
    glass(k, l, r, render + 0.237)
    return
  }
  const high = i === 2
  panel(k, l, r, b, render, 0, white)
  if (high) panel(k, l, r, render, tall, 0, buff)
  if (i === 13) {
    for (const y of [2.903, 5.816]) {
      k.box(0, y, 0.618, w, 0.16, 1.351, rail)
      glass(k, l, r, y + 0.083, 1.293)
      light(k, 0, y + 1.121, 1.682, 1.974)
    }
    return
  }
  if (!high) glass(k, l, r, render + 0.238)
  if (i === 2) lobby(k, 3.664, 0, false)
  const n = high ? 4 : 2
  for (let j = 0; j < n; j++)
    for (const y of [1.394, 4.066, 7.091, 10.001]) {
      if ((high && j > 1 && y < 9) || (!high && y > 9)) continue
      opening(k, l + (w * (j + 0.5)) / n, y, j === 0, y > 3)
    }
}

function flats(k: Kit, site: Feature) {
  const p = site.points
  const tower = [p[2], p[3], p[6], p[7], p[8], p[9]]
  flatRoof(k, tower, tall, 0.051, '#998e7f')
  flatRoof(k, [...p.slice(9), ...p.slice(0, 3)], render, 0.05, '#dbd6cb')
  flatRoof(k, p.slice(3, 7), render, 0.057, '#d9d6c6')
  walls(
    k,
    site,
    tall,
    ({ w }, _, i) => {
      if (i === 1 || i === 5) panel(k, -w / 2, w / 2, render, tall, 0, buff)
    },
    tower
  )
  walls(k, site, tall, ({ w }, b, i) => {
    if (i >= 5 && i <= 12) crossing(k, i, w, b)
    else court(k, i, w, b)
  })

  flatRoof(k, oriel, ceiling, 0.074, rail)
  sheet(k, oriel.map(([x, z]): P3 => [x, under, z]).reverse(), '#7d756b')
  walls(
    k,
    site,
    ceiling,
    ({ w }, _, i) => {
      if (i === 3) return
      boards(k, -w / 2, w / 2)
      for (const y of [4.166, 7.104]) {
        if (i === 1) for (const x of [-1.338, 1.296]) opening(k, x, y, false, true)
        else opening(k, 0, y, true)
      }
      if (i === 1)
        for (const sign of [-1, 1]) k.box(sign * (w / 2 - 0.166), under / 2, -0.145, 0.161, under, 0.161, rail)
    },
    oriel
  )
}

// The vented double doors stand at the end of the small buff-brick hut.
// The longer building opposite has a red gable and a three-bay apron.
function outbuilding(k: Kit, site: Feature) {
  const hut = site.id === 'w262723097'
  const front = hut ? 2 : 0,
    h = hut ? 2.789 : 2.605
  const masonry = hut ? stock : coat('brick:#af6243')
  walls(k, site, h, ({ w }, b, i) => {
    panel(k, -w / 2, w / 2, b, h, 0, masonry)
    if (i !== front) return
    k.at(0, 0, hut ? -2.207 : -3.469, hut ? Math.PI / 2 : 0, () =>
      pitched(k, {
        w: hut ? 2.211 : w / 2,
        d: hut ? w / 2 : 3.477,
        eaves: h,
        ridge: hut ? 3.947 : 4.47,
        finish: slate,
        wall: masonry.tint,
        verge: 0.085,
        over: 0.157,
      })
    )
    if (!hut) {
      for (const x of [-3.436, 0, 3.447]) garageDoor(k, x, 2.762, '#8b6959')
      return
    }
    k.box(0, 1.263, 0.087, 2.781, 2.571, 0.211, 'metal:#6a6c73')
    for (const s of [-1, 1]) {
      k.box(s * 0.659, 1.231, 0.214, 1.304, 2.46, 0.055, 'metal:#757886')
      for (const y of [0.618, 1.866]) {
        k.box(s * 0.66, y, 0.247, 0.89, 0.591, 0.031, '#232624')
        for (let j = -2; j <= 2; j++)
          k.box(s * 0.66, y + j * 0.109, 0.271, 0.93, 0.038, 0.087, 'metal:#94949a', 0.262)
      }
    }
    k.box(0.144, 1.133, 0.284, 0.102, 0.248, 0.089, rail)
  })
}

export default {
  homes: { w870571523: flats, w262723097: outbuilding, w262725347: outbuilding },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    for (const [x, z] of lamps) lampColumn(k, x, z, Math.atan2(15.4, -9.8), 5.942, 'metal:#345477')
    along(k, guard, 1.829, (w, _, last) => {
      k.box(-w / 2, 0.426, 0, 0.069, 1.247, 0.071, rail)
      if (last) k.box(w / 2, 0.426, 0, 0.069, 1.247, 0.071, rail)
      for (const y of [0.149, 0.624, 1.015]) k.box(0, y, 0, w + 0.027, 0.062, 0.055, rail)
      for (let j = 0; j < 9; j++) k.box(w * ((j + 0.5) / 9 - 0.5), 0.431, 0.009, 0.021, 0.588, 0.023, rail)
    })
    onGround(k, sign, Math.atan2(15.4, -9.8), () => {
      k.box(0.78, 0.801, 0.039, 1.586, 0.189, 0.073, '#eceade')
      k.sign(0.78, 0.801, 0.084, 1.527, 0.179, 'CHIEFTAIN WAY', '#eceade', '#252824', 0, {
        weight: 600,
        border: true,
      })
    })
  },
} satisfies Place
