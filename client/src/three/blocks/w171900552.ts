import type { Vec2 } from '../../geo'
import { coat, onWall, panel, stack, type Look } from '../regional/causewayParts' // prettier-ignore
import { course } from '../regional/defrevilleParts'
import { black, house, land, pipe, plainDoor, skylight, slate, stand, white, yardWall } from '../regional/parsonageParts' // prettier-ignore
import { vicarage, vicarageWall } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

// 21 Parsonage Street, a vicarage of the later twentieth century behind a tall garden wall.
// The house stands out of sight of the photographs, so its front is an estimate.
const brick = coat('gault:#b59f78'),
  look: Look = { brick, red: coat('gault:#a48e68'), stone: '#cfc6b2', frame: white },
  bond = coat('gault:#b9a988')

export default {
  id: vicarage.id,
  name: '21 Parsonage Street, the Vicarage',
  view: [981.2, -508.8, 967.7, -514.2, 2.9],
  mass: (k, b) => {
    const g = land(k, b, vicarage),
      lift = g(5.3, -0.4)
    stand(k, vicarage, lift, () => {
      house(k, {
        u: [0, 10.63],
        v: [0, 9.6],
        look,
        eaves: 5,
        ridge: 7.5,
        at: 4.6,
        ends: ['gable', 'hip'],
        hip: 3.6,
        over: 0.4,
        cover: slate,
        board: '#e9e6de',
        gutter: black,
        base: -1,
        panes: {
          front: [
            { x: 1.9, w: 1.9, low: 0.85, top: 2.15, lights: [1, 1, 1] },
            { x: 8.4, w: 1.9, low: 0.85, top: 2.15, lights: [1, 1, 1] },
            { x: 1.9, w: 1.7, low: 3.4, top: 4.55, lights: [1, 1, 1] },
            { x: 5.15, w: 0.9, low: 3.4, top: 4.55 },
            { x: 8.4, w: 1.7, low: 3.4, top: 4.55, lights: [1, 1, 1] },
          ],
          back: [
            { x: 2.2, w: 1.7, low: 3.4, top: 4.55, lights: [1, 1, 1] },
            { x: 7.6, w: 1.7, low: 3.4, top: 4.55, lights: [1, 1, 1] },
            { x: 2.4, w: 2.4, low: 0.15, top: 2.15, lights: [1, 1, 1] },
            { x: 7.4, w: 1.7, low: 0.9, top: 2.15, lights: [1, 1, 1] },
          ],
          left: [{ x: 5, w: 0.8, low: 3.5, top: 4.5 }],
        },
        doors: { front: [{ x: 5.15, w: 1, foot: 0.1, top: 2.15, deep: 0.35 }] },
        more: {
          front: (w) => {
            course(k, w, 2.85, 0.15, look.red)
            for (const [x, y, l] of [[1.9, 2.15, 1.9], [5.15, 2.15, 1], [8.4, 2.15, 1.9]]) panel(k, x - l / 2 - 0.1, x + l / 2 + 0.1, y, y + 0.22, 0.013, { ...look.red, turn: Math.PI / 2 }) // prettier-ignore
            plainDoor(k, 5.15, 1, 0.1, 2.15, '#33465a', { z: -0.28, pane: [0.55, 0.88], boards: 4 })
            k.box(5.15, 2.42, 0.4, 1.9, 0.12, 0.8, '#e6e3da')
            pipe(k, 0.15, 4.85, 0)
          },
        },
      })
      for (const u of [3, 7]) skylight(k, u, 6.9, [9.6, 5], [4.6, 7.5])
      stack(k, { u: [2.6, 3.4], v: [4.2, 5], foot: 6.8, top: 8.5, brick, flare: 0, pots: 2, tint: '#b5573d', high: 0.35 }) // prettier-ignore
      // Lower north part with its own roof.
      house(k, {
        u: [10.63, 14.6],
        v: [2.6, 9.2],
        look,
        eaves: 2.5,
        ridge: 3.9,
        along: 'v',
        ends: ['gable', 'gable'],
        over: 0.3,
        cover: slate,
        board: '#e9e6de',
        gutter: black,
        base: -1,
        panes: { front: [{ x: 1.98, w: 2.4, low: 0.05, top: 2.15, lights: [1, 1], glass: '#dcd9d0' }], back: [{ x: 2, w: 1.2, low: 1, top: 2.1, lights: [1, 1] }] }, // prettier-ignore
      })
    })
    if (k.scope === 'building') return true
    // Garden wall in rat-trap bond with a brick coping. The pier at its south end has the name.
    const ground = land(k, b, { id: '', left: [0, 0], right: [1, 0] })
    const line = vicarageWall.map(([x, z]): Vec2 => [x, -z])
    yardWall(k, line, ground, (x, v) => ground(x, v) + 1.72, bond, 'brick:#8c7355', 0.23)
    onWall(k, line[0], line[1], () => {
      const y = ground(...line[0])
      k.box(0.02, y + 0.85, 0, 0.5, 2.1, 0.46, bond.tint)
      k.box(0.02, y + 1.94, 0, 0.6, 0.1, 0.56, '#b7ab93')
      k.box(0.02, y + 2.03, 0, 0.44, 0.1, 0.4, '#a99d86')
      k.box(0.02, y + 1.35, 0.24, 0.42, 0.28, 0.03, '#2f3439')
      k.sign(0.02, y + 1.42, 0.258, 0.2, 0.1, '21', '#2f3439', '#f0eee6')
      k.sign(0.02, y + 1.29, 0.258, 0.36, 0.09, 'VICARAGE', '#2f3439', '#f0eee6')
    })
    return true
  },
} satisfies BuildingDetail
