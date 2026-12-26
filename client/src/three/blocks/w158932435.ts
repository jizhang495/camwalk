import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { roof, sheet, wall, type Light, type Look } from '../regional/defrevilleParts'
import {
  boards,
  clean,
  flatArch,
  iron,
  pipe,
  sashes,
  shutters,
  sill,
  slates,
  white,
  type Sash,
} from '../regional/mertonParts'
import type { BuildingDetail } from './types'

// Coach house beside Merton House. Smb1001's view from the lawn of 16 October 2021
// shows its road side over the yard wall: clean gault brick with a few red ones, a
// louvred pair of shutters under the eaves, a wide dark opening below a white board
// and a black pipe at the end next to the house. The board and the opening are seen
// again in 2026. The survey of 2022 gives a gabled roof, 4 m at the eaves and 6.2 m
// at the ridge. The other three sides and what closes the opening are estimates.
// https://commons.wikimedia.org/wiki/File:Merton_House,_Queen's_Road,_Cambridge.jpg
// https://capturingcambridge.org/newnham/queens-road/merton-house/
const look: Look = { brick: clean, red: clean, stone: white }
const [eaves, ridge] = [4, 6.2]
const open = (x: number, w: number, low: number, top: number, deep = 0.1): Light => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  deep,
})

function paint(k: Kit, w: number, d: number) {
  const base = -0.45
  const gate: Vec2 = [w - 4.35, w - 0.75],
    hatch = w - 2.75
  wall(k, [0, 0], [w, 0], eaves, look, {
    base,
    lights: [open((gate[0] + gate[1]) / 2, gate[1] - gate[0], -0.15, 2.08, 0.55), open(hatch, 0.2, 3.2, 3.85)],
    more: () => {
      const [a, b] = gate
      // The doors stand in the dark behind the brick piers.
      boards(k, a, b, -0.15, 2.08, -0.53, '#2c302e', 0.2)
      k.box((a + b) / 2, 1.04, -0.5, 0.05, 2.08, 0.04, '#1d201f')
      k.box((a + b) / 2, 2.2, 0.025, b - a + 0.5, 0.27, 0.05, '#e9ebee')
      shutters(k, hatch, 0.02, 3.16, 3.86, 0.55)
      sheet(k, hatch - 0.1, hatch + 0.1, 3.2, 3.85, -0.09, '#1b2422')
      pipe(k, w - 0.3, 3.85, 0, 0.08, 0.045)
    },
  })
  wall(
    k,
    [w, 0],
    [w, d],
    [
      [0, eaves],
      [d / 2, ridge - 0.02],
      [d, eaves],
    ],
    look,
    { base }
  )
  const rear: Sash = { x: 2.6, w: 0.9, low: 1.1, top: 2.3, cols: 3, rows: [2, 2] }
  wall(k, [w, d], [0, d], eaves, look, {
    base,
    lights: [open(rear.x, rear.w, rear.low, rear.top)],
    more: () => {
      sashes(k, rear)
      flatArch(k, rear.x, rear.top, rear.w, clean, 0.22)
      sill(k, rear.x, rear.w, rear.low)
      pipe(k, w - 0.4, 3.85, 0, 0.08, 0.045)
    },
  })
  wall(
    k,
    [0, d],
    [0, 0],
    [
      [0, eaves],
      [d / 2, ridge - 0.02],
      [d, eaves],
    ],
    look,
    { base }
  )
  roof(k, {
    u: [-0.05, w + 0.05],
    v: [0, d],
    along: 'u',
    eaves,
    ridge,
    ends: ['plain', 'plain'],
    over: 0.16,
    cover: slates,
    board: '#4a4946',
    gutter: iron,
  })
  k.rod(-0.05, ridge + 0.02, -d / 2, w + 0.05, ridge + 0.02, -d / 2, 0.08, 'slate:#99949b', 6)
}

const model: BuildingDetail = {
  id: 'w158932435',
  name: 'Merton House, coach house',
  partOf: 'w158932436',
  view: [-388.5, -645.5, -372.4, -638.7, 3.4],
  wall: clean.tint,
  roof: slates.tint,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [a, b, c] = [site.points[2], site.points[3], site.points[0]]
    k.at(a[0], 0, a[1], yawOf(a, b), () => paint(k, length(a, b), length(b, c)))
    return true
  },
}
export default model
