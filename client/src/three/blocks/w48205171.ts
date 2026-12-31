import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, opening } from '../regional/accordiaParts'
import { door, light, pierced, type Opening } from '../regional/ironworksParts'
import { origin, turn } from '../regional/places/plans/revolutionFitness'
import { length, yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { gym } from './revolutionFitnessRoom'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// D09 B005. Environment Agency TL4560, 2022. One flat hall, with a
// shallow step in the drive elevation. Keep the mapped end contacts.
const eaves = 4.03,
  front = -1.51
const outline: Vec2[] = [
  [0, 0],
  [13.34, 0],
  [13.34, front],
  [38.03, front],
  [37.6, -15.16],
  [-0.04, -15.06],
]
const pearl = 'enamel:#d2d3cf',
  slate = 'enamel:#677283',
  black = 'metal:#2b3136',
  frame = 'enamel:#b1aca4',
  membrane = '#777976'

function window(x: number, w: number, cols: number, clear = false, sill = 0.888) {
  const tint = clear ? 'plateGlass:#95aeb1' : 'glass:#46535c'
  return opening(x, sill, w, 2.516 - sill, light({ cols, frame: black, tint }), 0.126, black)
}

// The park directions show the joints running down through the fascia
// and stopping on the top rails of the windows at the service end.
// https://www.cambridgesciencecentre.org/directions/
function skin(k: Kit, l: number, r: number, holes: Opening[], finish = pearl) {
  pierced(k, [l, r], [-0.59, eaves], finish, holes, [[-0.59, 0.055, black]])
  const w = r - l,
    n = Math.round(w / 0.714)
  for (let i = 1; i < n; i++) {
    const x = l + (w * i) / n
    const cut = holes.find((o) => Math.abs(x - o.x) < o.w / 2 + 0.012)
    const y = cut ? cut.y + cut.h : 0.055
    const tint = finish === pearl ? '#939b9d' : '#2a3039'
    panel(k, x, (eaves + y) / 2, 0.003, 0.012, eaves - y, tint)
    if (cut && cut.y > 0.1) panel(k, x, (0.055 + cut.y) / 2, 0.003, 0.012, cut.y - 0.055, tint)
  }
  k.box(l + w / 2, eaves, -0.062, w, 0.063, 0.178, 'metal:#878e8d')
}

// September 2026 opening photograph. Frame and sidelight widths follow
// the paired leaves. The position along the drive and the fascia lettering
// above the cropped part of the photograph are estimates.
// https://cambridgesciencepark.co.uk/revolution-fitness-co-unveils-revamped-gym-at-cambridge-science-park/
function entrance(k: Kit) {
  skin(
    k,
    13.34,
    18.31,
    [
      opening(15.01, 0.056, 1.883, 2.46, (k, w, h) => glazedEntrance(k, w, h, frame, true, true), 0.189, frame),
      opening(16.176, 0.862, 0.379, 1.654, light({ frame, tint: 'plateGlass:#92a3a3' }), 0.136, frame),
    ],
    slate
  )
  for (const x of [14.058, 15.962]) k.box(x, 1.285, -0.035, 0.093, 2.461, 0.136, frame)
  for (const x of [13.577, 16.459]) {
    k.box(x, 1.377, 0.021, 0.207, 2.694, 0.197, '#f6e6cc')
    for (const dx of [-0.071, -0.039, 0.016, 0.069]) panel(k, x + dx, 1.377, 0.122, 0.007, 2.694, '#dfc9b2')
  }
  k.box(15.018, 2.626, 0.022, 2.68, 0.19, 0.197, '#f3e2c9')
  // Estimated reader on the solid jamb, clear of the swinging leaves.
  k.box(13.858, 1.183, 0.021, 0.102, 0.177, 0.043, '#34373a')
  panel(k, 13.858, 1.168, 0.044, 0.079, 0.104, '#1d2423')
  panel(k, 13.858, 1.245, 0.045, 0.052, 0.007, 'light:#50bc77')
  k.cyl(16.299, 1.984, 0.123, 0.046, 0.048, 4.03, black, 9)
  for (const y of [0.293, 1.441, 2.934]) {
    k.cyl(16.299, y, 0.123, 0.054, 0.054, 0.038, black, 9)
    k.box(16.32, y, 0.061, 0.042, 0.041, 0.115, black)
  }
  k.sign(14.99, 3.246, 0.045, 2.579, 0.306, 'REVOLUTION FITNESS CO.', 'transparent', '#f6f5ef', 0, {
    font: 'Arial,sans-serif',
    weight: 800,
    height: 0.934,
    raised: true,
  })
  k.box(14.958, -0.101, 0.694, 3.236, 0.28, 1.627, 'castConcrete:#c5c1b8')
}

function walls(k: Kit) {
  skin(k, 0, 13.34, [window(5.424, 8.77, 8), window(11.593, 2.328, 2)])
  k.at(0, 0, front, 0, () => {
    entrance(k)
    skin(k, 18.31, 38.03, [
      window(21.77, 4.802, 4, false, 1.632),
      opening(26.655, 0.056, 1.25, 2.322, door(slate, black)),
      window(30.33, 4.581, 4, false, 1.632),
      opening(36.269, 0.056, 1.094, 2.46, (k, w, h) => glazedEntrance(k, w, h, black, false), 0.196, black),
      window(37.423, 1.118, 1, false, 0.06),
    ])
  })
  for (const i of [1, 3, 4, 5]) {
    const a = outline[i],
      b = outline[(i + 1) % outline.length]
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      const holes: Opening[] = []
      if (i === 3) holes.push(window(9.55, 4.668, 4))
      if (i === 4)
        holes.push(window(3.71, 5.931, 5, true), window(17.98, 21.39, 18, true), window(32.962, 7.212, 6, true))
      if (i === 5) holes.push(window(3.965, 5.51, 5), opening(9.639, 0.056, 1.242, 2.32, door(slate, black)))
      skin(k, 0, length(a, b), holes, i === 1 ? slate : pearl)
    })
  }
}

const model: BuildingDetail = {
  id: 'w48205171',
  name: 'Revolution Fitness Co.',
  aliases: ['Revolution Health and Fitness'],
  view: [1993.48, -3110.99, 1989.66, -3107.84, 1.81],
  wall: pearl,
  roof: membrane,
  eaves,
  roofRise: 0,
  mass(k) {
    k.at(origin[0], 0, origin[1], turn, () => {
      deck(k, outline, 0.056, '#565457')
      deck(k, outline, 2.812, '#27282c', true)
      deck(k, outline, eaves, membrane)
      k.box(27.14, 4.222, -11.364, 3.233, 0.387, 1.163, 'ribbedMetal:#989c99')
      walls(k)
      gym(k)
    })
    return true
  },
}
export default model
