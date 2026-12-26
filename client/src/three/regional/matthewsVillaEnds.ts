import type { Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { foliage, leafyShrub } from '../plants'
import { dim, panel, sheet } from './defrevilleParts'
import { black, both, white } from './matthewsCornerParts'
import { box, deepBay, hipped, mirrored, type Body } from './matthewsRoofs'
import { buff, villa, type House } from './matthewsVillaHouse'
import { endBay, splay } from './matthewsVillaPlan'
import { leadHood, pipe, type Window } from './matthewsVillaParts'

// 27, 85 and 155 St Matthew's Gardens, the brick houses which end three of the rows with
// a hipped roof, a splayed bay through three storeys and a lead hood over a deep porch.
// 155 follows Geograph 8287672 (3 April 2026). 27 shows at the end of the row in an estate
// agent's photograph of April 2026, and 85 is taken as its mirror image. The bay of these
// two is as deep as their narrower front allows. Eaves at 7.9 m and ridge at 9.5 m come
// from the Environment Agency survey of 11 December 2019. The backs are estimates.

const edge = 7.9,
  over = 0.65,
  frame = '#f0efea'
const rows = [
  { low: 0.26, top: 2.2, head: 'arch' as const },
  { low: 3.28, top: 4.78, head: 'arch' as const },
  { low: 6.2, top: 7.38, head: 'soldiers' as const },
]
/** Colour of the front door. Only that of 155 is known. */
const doors: Record<string, string> = {
  w884149381: '#e3b485',
  w884149431: '#24352f',
  w884149396: '#26334d',
}

function paint(h: House): Body[] {
  const { k, w, d } = h
  const wide = w > 5.5
  const bay = endBay(w),
    edgeOfBay = bay.at + bay.half,
    pier = wide ? 0.5 : 0.42
  const flip = (p: Vec2) => h.flip(p)
  // Porch between the bay and the pier at the corner, with the door towards the corner.
  const gap = w - pier - edgeOfBay - 0.02,
    middle = edgeOfBay + 0.02 + gap / 2,
    deep = 1
  const g = h.ground([middle, -0.3]),
    under = Math.max(2.2, g + 2.13)
  const doorAt = w - pier - 0.52,
    windowAt = w - (wide ? 1.3 : 1.06)
  const hand = h.villa.turned ? -1 : 1
  h.side([0, 0], [w, 0], {
    top: edge,
    windows: rows.slice(1).map((r): Window => ({ kind: 'sash', at: windowAt, w: 0.84, ...r })),
    holes: [{ at: middle, w: gap, low: Math.min(0, g - 0.2), top: under, deep }],
    more(_, at) {
      const x = at(doorAt)
      k.at(at(middle), 0, -deep, 0, () => panel(k, -gap / 2, gap / 2, g - 0.2, under, 0, buff))
      k.at(x, g, -deep, 0, () => door(h, doors[h.villa.id], hand))
      // Hood from the side of the bay to the corner.
      const ends = [at(edgeOfBay - 0.42), at(w - 0.02)].sort((a, b) => a - b)
      leadHood(k, ends[0], ends[1], under + 0.02, bay.out + 0.02, Math.min(0.75, 2.92 - under))
      // Lantern on the pier.
      const u = at(w - pier / 2)
      k.box(u, under - 0.3, 0.09, 0.025, 0.34, 0.02, black)
      k.rod(u, under - 0.14, 0.02, u, under - 0.1, 0.24, 0.012, black, 5)
      k.box(u, under - 0.26, 0.24, 0.12, 0.2, 0.12, '#4d565b')
      pipe(k, at(0.1), edge - 0.06, h.ground([0.1, -0.2]), over + 0.02)
    },
  })
  const line = h.bay(
    bay,
    edge,
    rows.map((r) => ({ ...r, front: 0.84, side: wide ? 0.82 : 0.72 })),
    { bare: true }
  )
  for (const { low } of rows)
    for (let i = 1; i < 4; i++)
      h.wall(line[i - 1], line[i], (l, at) => {
        const [a, b] = [i === 1 ? 0.12 : -0.035, i === 3 ? l - 0.12 : l + 0.035]
        k.box(at((a + b) / 2), low - 0.055, 0.035, b - a, 0.115, 0.13, white)
      })
  // Free end without windows, with the two meter boxes.
  h.side([w, 0], [w, d], {
    top: edge,
    more(_, at) {
      const y = h.ground([w + 0.3, 1.9])
      for (const t of [1.6, 2.15]) {
        k.box(at(t), y + 0.98, 0.09, 0.42, 0.66, 0.18, '#dcdbd4')
        k.box(at(t), y + 0.98, 0.184, 0.36, 0.6, 0.01, '#e6e5df')
        k.cyl(at(t), y + 0.32, 0.08, 0.025, 0.025, 0.66, '#d6d5ce', 6)
      }
    },
  })
  h.side([0, d], [0, 0], { top: edge })
  h.side([w, d], [0, d], {
    top: edge,
    windows: [
      { kind: 'french', at: 1.75, ...rows[0], low: 0.8, foot: 0.1 },
      { kind: 'sash', at: w - 1.1, ...rows[0], low: 0.9 },
      ...rows
        .slice(1)
        .flatMap((r) => [1.4, w - 1.3].map((at): Window => ({ kind: 'sash', at, w: 0.84, ...r }))),
    ],
  })

  const pitch = wide ? 0.44 : 0.52,
    side = 0.5
  const bodies: Body[] = [
    { ring: box([0, w], [0, d], [over, over, over, 0.3]), pitch, edge, over: [over, over, over, 0.3] },
    {
      ring: deepBay(splay(bay, side), 4),
      pitch: [pitch, pitch, pitch, pitch, 0, pitch],
      edge,
      over: [side, side, side, side, 0, side],
    },
  ]
  hipped(k, h.villa.turned ? bodies.map((b) => mirrored(b, flip)) : bodies)

  // Bed in front of the bay and paving before the door.
  if (h.street) {
    const at = (list: Vec2[]) => list.map(flip)
    h.lay(at(box([0.1, edgeOfBay - 0.1], [-bay.out - 0.35, 0])), 'soil:#6d5f49')
    h.lay(at(box([edgeOfBay - 0.05, w], [-bay.out - 0.35, deep])), 'flags:#c3bba9')
    // Geograph 8287672: shrubs up to the sills, rosemary before the bay and a climber beside the door.
    for (const [u, v, wide, high, tint] of [
      [0.42, -0.5, 0.9, 1.1, '#5d7236'],
      [bay.at - 0.72, -bay.out - 0.08, 0.76, 0.8, '#6b7f45'],
      [bay.at - 0.05, -bay.out - 0.12, 0.74, 0.6, '#74857c'],
      [bay.at + 0.62, -bay.out - 0.08, 0.76, 0.72, '#4f6a34'],
      [edgeOfBay - 0.2, -0.58, 0.7, 0.62, '#5d7f45'],
      [edgeOfBay - 0.08, -0.24, 0.5, 2.2, '#6a4c3b'],
    ] as const)
      leafyShrub(k, [h.flip([u, v])[0], -0.02, -v], wide, high, foliage(tint), { seed: u * 3 })
  }
  return bodies
}

/** Panelled door with a tall glazed slot, in a white frame. */
function door({ k }: House, tint: string, hand: number) {
  for (const s of both) k.box(s * 0.485, 1.05, 0.05, 0.07, 2.1, 0.1, frame)
  k.box(0, 2.075, 0.05, 0.9, 0.07, 0.1, frame)
  k.box(0, 1.03, 0.03, 0.9, 2.02, 0.06, tint)
  sheet(k, -0.12, 0.12, 0.98, 1.86, 0.062, dim(tint, 0.75))
  sheet(k, -0.09, 0.09, 1.01, 1.83, 0.064, 'glass:#2f3a40')
  for (const s of both) sheet(k, s * 0.2 - 0.13, s * 0.2 + 0.13, 0.18, 0.72, 0.062, dim(tint, 0.9))
  k.box(0, 0.86, 0.068, 0.26, 0.06, 0.014, '#c9c7bd')
  k.box(-hand * 0.37, 1.02, 0.09, 0.025, 0.2, 0.04, '#c4c2ba')
  k.box(0, 0.0, 0.12, 1.06, 0.06, 0.34, 'concrete:#b9b3a6')
}

export const endVilla = (id: string, name: string, view: BuildingDetail['view']) =>
  villa(id, name, view, { eaves: edge, rise: 1.55 }, buff, paint)
