import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side } from '../regional/catharineParts'
import { flatHood, floor, gutter, leaf, pane, roofs, shell, verge } from '../regional/coleridgeVillasParts'
import { frameOf, sweptHouse as plan } from '../regional/coleridgeVillasPlan'
import { onFront, ridge, stack, type Bands, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { gardenWall, shrub } from '../regional/placeParts'
import { at, P } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// 169 Coleridge Road, between the wars or a little later by its look: brown brick and tiles, a
// gable in the middle and a roof that sweeps down over a low room at the north end.
//   https://www.geograph.org.uk/photo/8056257 (John Sutton, 25 May 2025, CC BY-SA 2.0), from the north
// Ridge and eaves come from the height survey of 2019. Trees hide the south end of the front, so
// its windows are estimates, like the back and the south side.
const { wide, low: room, gable, front, deep, wall } = plan,
  brick = coat('brick:#8c624e'),
  head = coat('brick:#83503c'),
  tiles = coat('plain:#625549'),
  white = '#efeee8',
  crest = '#5d5046',
  dark = '#33322f'
const bands: Bands = [[99, brick]]
const eaves = 5.6,
  pitch = 0.66,
  hip = 0.62,
  back = deep - front,
  ridgeV = front + back / 2,
  top = eaves + (back / 2) * pitch,
  gm = (room + gable.to) / 2,
  rake = 0.86,
  apex = eaves + (gm - room) * rake
const win = { head, transom: 0.72, frame: white, sill: '#a9947f' }

function walls(k: Kit, s: Site) {
  const sweep: Vec2[] = [
    [0, 2.8],
    [front, eaves],
  ]
  shell(k, s, [0, room], [0, front], bands, {
    front: { tops: 2.72, items: [pane(1.72, 2.5, 0.85, 2.2, { ...win, parts: 3 })] },
    left: {
      tops: [
        [0, eaves],
        [front, 2.8],
      ],
    },
    right: { tops: sweep },
  })
  // Gable, a little in front of the wall beside it.
  side(
    k,
    s,
    P([room, gable.front]),
    P([gable.to, gable.front]),
    {
      tops: [
        [0, eaves],
        [gm - room, apex],
        [gable.to - room, eaves],
      ],
      bands,
      items: [
        pane(gm - room, 1.75, 4, 5.4, { ...win, transom: undefined, parts: 3 }),
        leaf(1.65, 0.86, 2.1, '#dda71f', { lights: 1, frame: white }),
      ],
    },
    () => {
      flatHood(k, 0.95, 2.35, 2.32, 0.65, '#8d7048')
      verge(
        k,
        [
          [-0.2, eaves - 0.2 * rake],
          [gm - room, apex],
          [gable.to - room + 0.2, eaves - 0.2 * rake],
        ],
        '#54443a'
      )
    }
  )
  side(k, s, P([gable.to, gable.front]), P([gable.to, front]), { tops: eaves, bands })
  side(k, s, P([gable.to, front]), P([wide, front]), {
    tops: eaves,
    bands,
    items: [
      pane(1.5, 1.95, 4.05, 5.35, { ...win, parts: 3 }),
      pane(1.5, 2.15, 0.8, 2.25, { ...win, parts: 3 }),
    ],
  })
  shell(k, s, [0, wide], [front, deep], bands, {
    right: {
      tops: eaves,
      items: [pane(2, 0.9, 4.1, 5.3, win), pane(4.8, 0.7, 1.2, 2.2, { ...win, parts: 1 })],
      paint: () => downpipe(k, 0.35, s.grade(wide + 0.2, -front - 0.35), eaves - 0.2, 0.08),
    },
    back: {
      tops: eaves,
      items: [
        pane(1.9, 1.8, 4.05, 5.35, { ...win, parts: 3 }),
        pane(5, 0.8, 4.3, 5.35, { ...win, parts: 1 }),
        pane(7.9, 1.8, 4.05, 5.35, { ...win, parts: 3 }),
        pane(2.4, 2.4, 0.12, 2.2, { frame: white, parts: 3, sill: false, head }),
        leaf(5.2, 0.85, 2.1, '#dfe0da', { lights: 1 }),
        pane(7.6, 1.7, 0.95, 2.2, { ...win, parts: 3 }),
      ],
    },
    left: {
      tops: eaves,
      items: [
        pane(4, 0.9, 4.1, 5.35, win),
        pane(2.2, 0.7, 1.2, 2.2, { ...win, parts: 1 }),
        leaf(4.6, 0.9, 2.1, '#dfe0da', { lights: 1 }),
      ],
      paint: () => downpipe(k, 0.4, s.grade(-0.2, -deep + 0.4), eaves - 0.2, 0.08),
    },
  })
}

export default {
  id: plan.id,
  name: '169 Coleridge Road',
  view: [1942.3, 1493.2, 1959.9, 1499.1, 3.4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      const e = 0.25
      roofs(k, s, [
        {
          u: [-e, wide + e],
          v: [front - e, deep + e],
          slopes: [
            [0, pitch, eaves - pitch * front],
            [0, -pitch, eaves + pitch * deep],
            [hip, 0, eaves],
            [-hip, 0, eaves + hip * wide],
          ],
          paint: tiles,
          eaves,
        },
        {
          u: [room - e, gable.to + e],
          v: [gable.front - 0.1, ridgeV],
          slopes: [
            [rake, 0, eaves - rake * room],
            [-rake, 0, eaves + rake * gable.to],
          ],
          paint: tiles,
          eaves,
        },
      ])
      // The long slope meets the main roof at its eaves and ends over the wide window.
      const drop = (eaves - 2.8) / front,
        foot = 2.8 - 0.22 * drop
      plane(
        k,
        s,
        tiles,
        2.75,
        at([-0.12, -0.22], foot),
        at([room + 0.02, -0.22], foot),
        at([room + 0.02, front], eaves),
        at([-0.12, front], eaves)
      )
      k.box(room / 2 - 0.05, foot - 0.05, 0.2, room + 0.1, 0.1, 0.08, dark)
      onVerge(k, foot)
      const inset = (top - eaves) / hip
      ridge(k, at([inset, ridgeV], top), at([wide - inset, ridgeV], top), crest)
      for (const [u, v] of [
        [-e, front - e],
        [wide + e, front - e],
        [wide + e, deep + e],
        [-e, deep + e],
      ])
        ridge(k, at([u, v], eaves - 0.16), at([u < 5 ? inset : wide - inset, ridgeV], top), crest, 0.08)
      ridge(k, at([gm, gable.front - 0.1], apex), at([gm, front + (apex - eaves) / pitch], apex), crest, 0.08)
      const trim = { trim: white, tint: dark, out: e }
      gutter(k, [gable.to + 0.2, front], [wide, front], eaves, pitch, { ...trim, ends: [0, e] })
      gutter(k, [wide, front], [wide, deep], eaves, hip, { ...trim, ends: [e, e] })
      gutter(k, [wide, deep], [0, deep], eaves, pitch, { ...trim, ends: [e, e] })
      gutter(k, [0, deep], [0, front], eaves, hip, { ...trim, ends: [e, e] })
      stack(k, {
        x: 1.6,
        z: -6.2,
        wide: 0.6,
        long: 0.75,
        low: 5.9,
        top: 8.3,
        pots: 1,
        brick: coat('brick:#8a553f'),
        across: true,
        tall: 0.24,
      })
      stack(k, {
        x: 8.1,
        z: -5.2,
        wide: 0.6,
        long: 0.95,
        low: 6.2,
        top: 8.6,
        pots: 2,
        brick: coat('brick:#8a553f'),
        across: true,
        tall: 0.26,
      })
      k.rod(7.75, 8.3, -5.2, 7.75, 10.1, -5.2, 0.018, '#6b6d6e', 4)
      for (let i = 0; i < 5; i++) k.box(7.75, 10.02, -5 - i * 0.12, 0.5 - i * 0.05, 0.014, 0.014, '#8b8d8e')
      k.box(7.75, 10, -5.24, 0.016, 0.016, 0.62, '#8b8d8e')
      if (k.scope === 'building') return
      floor(
        k,
        [
          [3.7, gable.front],
          [6.5, gable.front],
          [6.5, 11.3],
          [3.7, 11.3],
        ].map(([u, v], i): Vec2 => [u, i < 2 ? -v + 0.02 : v]),
        0.012,
        'pavers:#9b8b7c'
      )
    })
    const map = frameOf(plan)
    if (k.scope !== 'building' && map) {
      gardenWall(
        k,
        [map(wall.u[0], wall.line), map(wall.u[1], wall.line)],
        wall.high,
        brick.tint,
        coat('brick:#7f5744').tint
      )
      for (const [u, v, size, tint] of [
        [1.1, -1.1, 0.8, '#b3472f'],
        [2.4, -1.2, 0.7, '#7a9142'],
        [7.6, 0.2, 0.75, '#5d7f45'],
        [9, -0.2, 0.85, '#6b8a3c'],
      ] as const)
        shrub(k, ...map(u, v), size, tint)
    }
    return true
  },
} satisfies BuildingDetail
/** Tiled edge of the long slope at the north side. */
function onVerge(k: Kit, foot: number) {
  k.at(-0.12, 0, -front, -Math.PI / 2, () =>
    verge(
      k,
      [
        [0, eaves],
        [front + 0.22, foot],
      ],
      '#54443a',
      { z: 0.01 }
    )
  )
}
