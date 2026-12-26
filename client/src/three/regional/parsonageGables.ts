import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { twentyFive, twentyThree } from './parsonagePlan'
import { black, house, pipe, plainDoor, skylight, stand, welsh, white, type Pane } from './parsonageParts' // prettier-ignore
import { coat, panel, type Look } from './causewayParts' // prettier-ignore

// 23 and 25 Parsonage Street, a pair of tall houses under one steep roof. Only the first floor,
// the roof and the south gable show in photographs. The ground floor is an estimate.
const brick = coat('gault:#bcb096'),
  look: Look = { brick, red: coat('gault:#a89a7c'), stone: '#cfc8b8', frame: white }
const eaves = 6.3,
  ridge = 12.3,
  deep = 11.8,
  dark = '#33373b'
/** Both houses share one level, over the Cam. */
const level = 4.36

export function gabledHouse(k: Kit, b: Feature, first: boolean) {
  const site = first ? twentyThree : twentyFive,
    w = first ? 6.74 : 6.95
  // Each house has a foundation of its own. The floors and the roof meet at one height.
  stand(k, site, level - foundationLevel(b), () => {
    const soldier = (x: number, y: number, l: number) => panel(k, x - l / 2 - 0.1, x + l / 2 + 0.1, y, y + 0.22, 0.013, { ...look.red, turn: Math.PI / 2 }) // prettier-ignore
    const door = first ? 5.5 : 1.45,
      window = first ? 2.2 : 4.75
    const upper: Pane[] = [1.25, w / 2, w - 1.25].map((x) => ({ x, w: 1.05, low: 4.55, top: 5.95, lights: [1, 1], frame: dark, sill: '#cfc8b8' })) // prettier-ignore
    house(k, {
      u: [0, w],
      v: [0, deep],
      look,
      eaves,
      ridge,
      at: 6.2,
      ends: first ? ['gable', 'plain'] : ['plain', 'gable'],
      over: 0.35,
      cover: welsh,
      board: '#d8d5cc',
      gutter: black,
      base: -1,
      skip: [first ? 'right' : 'left'],
      panes: {
        front: [
          ...upper,
          { x: window, w: 2.3, low: 0.75, top: 2.45, lights: [1, 1, 1], frame: dark, sill: '#cfc8b8' },
        ],
        back: [
          ...[1.6, w - 1.6].map((x): Pane => ({ x, w: 1.3, low: 3.7, top: 5.1, lights: [1, 1], frame: dark })),
          { x: w / 2, w: 3, low: 0.15, top: 2.35, lights: [1, 1, 1], frame: dark },
        ],
        [first ? 'left' : 'right']: [5.2, 6.2].map((x) => ({ x: first ? deep - x : x, w: 0.62, low: 7.15, top: 8.25, frame: dark })), // prettier-ignore
      },
      doors: { front: [{ x: door, w: 1.05, foot: 0.08, top: 2.45, deep: 0.4 }] },
      more: {
        front: (l) => {
          for (const p of upper) soldier(p.x, 5.95, 1.05)
          soldier(window, 2.45, 2.3)
          soldier(door, 2.45, 1.05)
          k.box(l / 2, 3.25, 0.01, l, 0.16, 0.05, '#cbc2ab')
          plainDoor(k, door, 1.05, 0.08, 2.45, first ? '#4a5a52' : '#35475c', { z: -0.34, frame: dark, boards: 5, pane: [0.5, 0.88] }) // prettier-ignore
          pipe(k, first ? 0.15 : l - 0.15, 6, 0)
        },
      },
    })
    // Rooflights and vents on both slopes.
    for (const u of [1.35, w / 2, w - 1.35]) skylight(k, u, 2.5, [0, eaves], [6.2, ridge], 0.78, 1.18)
    for (const u of [1.8, w - 1.8]) skylight(k, u, 9.2, [deep, eaves], [6.2, ridge], 0.78, 1.18)
    for (const u of [2.3, w - 2.3]) k.at(u, eaves + (4.6 * (ridge - eaves)) / 6.2 + 0.1, -4.6, 0, () => k.box(0, 0, 0, 0.3, 0.14, 0.32, '#4a4f54', 0.77)) // prettier-ignore
    for (let u = 0.2; u < w; u += 0.4) k.box(u, ridge + 0.02, -6.2, 0.38, 0.09, 0.26, '#5d6266')
  })
}
