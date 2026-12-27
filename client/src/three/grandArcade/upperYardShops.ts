import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { first } from './levels'
import { churchLanding, kitRail, sportsSign } from './lionChurch'
import { print } from './lionShops'
import type { Shop } from './retailTypes'
import { outfit } from './uniqlo'
import { ellis, newLookBay, outdoorBay, sportsBay } from './yardUpperRetail'

const dark = 'metal:#303136'
const white = '#f1eeea'
const alloy = 'metal:#bfbcb4'
const lamp = '!#fff0ce'
const pane = 'plateGlass:#bbd5dd'

// Leave the full opening and a pocket behind each pane for the moving
// leaves. The Sports Direct return over the bridge is a display only.
function windowWall(k: Kit, width: number, surround: string, room?: Shop) {
  const half = width / 2
  k.box(0, 3.23, -0.457, width, 0.808, 0.986, surround)
  k.box(0, 2.8, -0.526, width - 0.12, 0.048, 0.104, lamp)
  for (const side of [-1, 1]) {
    k.box(side * (half - 0.063), 1.407, -0.439, 0.126, 2.846, 0.966, surround)
  }
  function display(a: number, b: number) {
    const span = b - a
    const x = (a + b) / 2
    k.box(x, 1.418, 0, span, 2.835, 0.012, pane)
    k.box(x, 0.061, -0.023, span, 0.126, 0.093, surround)
    // The rear edge of the window plinth is visible from the sales floor.
    if (room) k.box(x, 0.055, -0.749, span, 0.1, 1.146, surround)
    const count = Math.ceil(span / 2.17)
    for (let i = 1; i < count; i++) k.box(a + (i * span) / count, 1.421, 0.006, 0.024, 2.819, 0.039, alloy)
  }
  if (!room) {
    k.box(0, 1.8, -0.954, width, 3.68, 0.046, '#a59681')
    k.box(0, -0.018, -0.465, width, 0.058, 0.93, '#c8a67c')
    display(-half + 0.124, half - 0.124)
    return
  }
  const { door, opening, head } = room
  display(-half + 0.124, door - opening / 2)
  display(door + opening / 2, half - 0.124)
  k.box(door, (2.84 + head) / 2, -0.052, opening + 0.1, 2.84 - head, 0.18, surround)
  for (const side of [-1, 1]) {
    k.box(door + side * (opening / 2 + 0.026), 1.42, -0.009, 0.052, 2.84, 0.092, surround)
  }
}

// Ellis Brigham expanded in May 2026. The neighbouring former North
// Face bay on the older plan keeps its equipment display unlettered.
// https://online.bright-publishing.com/view/583210925/15/
// https://www.geograph.org.uk/photo/7102341
function outdoor(k: Kit, room: Shop) {
  const branded = room === ellis
  const width = room.width + 0.26
  windowWall(k, width, dark, room)
  if (branded) {
    const style = { font: 'Arial,sans-serif', weight: 800, tracking: -0.035, border: false, height: 1 }
    k.sign(-0.968, 3.351, 0.055, 1.234, 0.492, 'ellis', 'transparent', '#fb5736', 0, style)
    k.sign(0.65, 3.351, 0.055, 1.985, 0.492, 'brigham', 'transparent', '#fffaf1', 0, style)
    k.sign(0, 3.006, 0.055, 3.203, 0.187, 'MOUNTAIN SPORTS', 'transparent', '#fffaf1', 0, {
      ...style,
      tracking: 0.29,
      weight: 500,
    })
  } else {
    // Continue the outdoor display across the unlettered fascia.
    for (let i = -2; i <= 2; i++) {
      const x = i * 1.78
      k.tri([x - 1.22, 2.834, 0.048], [x + 1, 2.834, 0.048], [x, i % 2 ? 3.17 : 3.48, 0.048], '#536361')
      k.tri(
        [x - 0.81, 2.834, 0.054],
        [x + 1.22, 2.834, 0.054],
        [x + 0.31, i % 2 ? 3.31 : 3.12, 0.054],
        '#3b4a4b'
      )
    }
  }
  for (const side of [-1, 1]) {
    const x = (side * (room.width + room.opening)) / 4
    k.at(x, 0, -0.075, 0, () => {
      const stage = 3.43
      k.box(0, 0.152, -0.495, stage, 0.3, 0.728, '#202635')
      print(k, 0, 0.24, -0.123, stage - 0.12, 0.027, lamp)
      k.tri([-1.72, 0.3, -0.915], [1.72, 0.3, -0.915], [-0.42, 2.58, -0.915], '#65808a')
      k.tri([-0.42, 2.58, -0.91], [-0.81, 1.88, -0.91], [0.018, 2.116, -0.91], '#d5e1dd')
      k.tri([-1.17, 0.3, -0.905], [1.59, 0.3, -0.905], [0.66, 2.122, -0.905], '#293643')
      if (branded) {
        k.at(0.39 * side, 0.304, -0.492, -side * 0.235, () =>
          outfit(k, side < 0 ? '#e95324' : '#75a557', '#252f42', 'zip', '#f9b344')
        )
      }
      // Packs on stepped stands, with a webbing handle and pocket seam.
      for (const i of [-1, 0, 1]) {
        const u = side * (branded ? -1.22 + i * 0.35 : i * 0.907)
        const v = i === 0 ? 1.27 : 0.735
        const colour = ['#aa4239', '#356e74', '#eb9d32'][i + 1]
        k.box(u, v, -0.64, 0.323, 0.479, 0.267, colour)
        print(k, u, v + 0.163, -0.5, 0.102, 0.039, white)
        k.box(u, v - 0.084, -0.459, 0.299, 0.233, 0.105, colour)
        print(k, u, v + 0.006, -0.399, 0.28, 0.015, '#232832')
        k.box(u, v - 0.26, -0.598, 0.344, 0.036, 0.437, alloy)
        k.box(u, (v + 0.031) / 2, -0.626, 0.092, v - 0.556, 0.092, alloy)
        k.box(u, v + 0.245, -0.643, 0.156, 0.057, 0.035, dark)
      }
    })
  }
}

// n14028804609 faces the upper landing. The second white sign aligns
// with the blue corner display above H.Samuel.
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=1
function newLook(k: Kit) {
  const { door, width } = newLookBay
  windowWall(k, width + 0.26, white, newLookBay)
  for (let i = -4; i <= 4; i++) {
    k.box(i * 1.333, 3.241, 0.047, 1.229, 0.662, 0.025, i % 2 ? '!#eab77a' : '!#cf975a')
    print(k, i * 1.333, 3.509, 0.067, 0.722, 0.043, lamp)
  }
  k.box(door, 2.597, 0.02, 2.54, 0.476, 0.052, white)
  k.sign(door, 2.597, 0.051, 2.19, 0.479, 'NEW LOOK', '#f1eeea', '#202229', 0, {
    font: 'Arial',
    tracking: 0.31,
    weight: 400,
    height: 0.62,
    pixelsPerMetre: 134,
  })
  for (const x of [-4.53, 1.19]) {
    k.box(x, 0.159, -0.503, 2.425, 0.307, 0.717, white)
    print(k, x, 1.503, -0.921, 2.41, 2.537, x < 0 ? '#ea9e87' : '#bc754b')
    k.at(x, 0.313, -0.701, 0, () => {
      mannequin(k, -0.509, x < 0 ? '#b83353' : '#445263', true, 0)
      mannequin(k, 0.477, x < 0 ? '#43566d' : '#f8d990', false, 0)
    })
  }
  k.box(4.31, 1.846, -0.522, 2.95, 0.038, 0.048, alloy)
  for (let i = -5; i <= 5; i++) {
    const x = 4.31 + i * 0.24
    k.box(x, 1.729, -0.521, 0.013, 0.259, 0.015, alloy)
    k.box(x, 1.103, -0.521, 0.114, 1.076, 0.438, i < -2 ? '#cf947a' : i < 3 ? '#59687e' : '#ece5d9', 0, 0.136)
  }
}

function sports(k: Kit) {
  k.at(98.525, first, -61.2, Math.PI, () => {
    windowWall(k, 9.45, dark)
    kitRail(k, 4.9)
    k.at(0, 3.212, 0.072, 0, () => sportsSign(k))
  })
  k.at(sportsBay.x, first, -sportsBay.s, sportsBay.yaw, () => {
    windowWall(k, sportsBay.width + 0.26, dark, sportsBay)
    k.box(-3.275, 0.186, -0.601, 0.79, 0.361, 0.829, '#2454aa')
    k.at(-3.275, 0.367, -0.822, 0.11, () => mannequin(k, 0, '#ce3835', false, 0))
    k.at(1.429, 0, 0, 0, () => kitRail(k, 4.49))
    k.at(sportsBay.door, 3.325, 0.072, 0, () => sportsSign(k, 3.34))
    print(k, 0, 3.014, 0.048, 7.52, 0.068, '#2454aa')
    print(k, 0, 2.942, 0.048, 7.52, 0.031, '#cb3341')
  })
  k.box(102.25, first + 1.8, -69.09, 2, 3.64, 0.187, white)
}

// The narrow walk from the bridge passes the return of the outdoor
// display and the lift. Leave the stair at s61.2..64.7 unobstructed.
function promenade(k: Kit) {
  churchLanding(k, 1)
  k.box(93.75, first + 1.8, -65.09, 0.105, 3.64, 0.78, white)
  k.at(93.8, first, -67.56, Math.PI / 2, () => {
    const w = 87.9 - 67.56
    k.box(w / 2, 1.8, -0.06, w, 3.64, 0.121, white)
    k.box(w / 2, 0.089, 0.009, w, 0.18, 0.034, alloy)
    for (let i = 0; i < 6; i++) {
      const x = ((i + 0.5) * w) / 6
      k.box(x, 1.66, 0.018, 3.068, 2.758, 0.04, dark)
      print(k, x, 1.66, 0.047, 2.977, 2.664, i % 2 ? 'glass:#5a6672' : 'glass:#697178')
      for (const side of [-1, 1]) k.box(x + 0.512 * side, 1.66, 0.049, 0.055, 2.696, 0.042, dark)
      k.box(x, 2.441, 0.051, 3.039, 0.068, 0.039, dark)
      print(k, x, 2.848, 0.053, 0.756, 0.052, lamp)
    }
  })
}

export function upperYardShops(k: Kit, _night: boolean, _rain: boolean) {
  // Return at the party wall with Grand Arcade.
  k.box(72.295, first + 1.8, -87.84, 0.59, 3.64, 0.12, white)
  for (const room of [ellis, outdoorBay]) k.at(room.x, first, -room.s, room.yaw, () => outdoor(k, room))
  k.at(newLookBay.x, first, -newLookBay.s, newLookBay.yaw, () => newLook(k))
}

// These fronts remain visible from inside Sports Direct even when
// looking away from the connecting bridge to the central square.
export function upperChurchShops(k: Kit) {
  sports(k)
  promenade(k)
}
