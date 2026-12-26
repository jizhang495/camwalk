import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, ground, plane, side, type Item } from './catharineParts'
import { eavesBoard, lights, onFront, ridge, sill, verge } from './gwydirParts'
import { coat, dim, panel, sheet, type Coat } from './homeFinish'
import { at, P } from './rossParts'

// Former laundry in the yard behind 121 Hemingford Road, two low storeys under one slate roof.
// Wide openings on its south side were closed with newer brick. The sources are in blocks/w256225582.ts.

const brick = coat('gault:#a3946f'),
  newer = coat('gault:#bd9a66'),
  slate = coat('slate:#53565a')
const white = '#eceded',
  black = '#26282a'
const W = 9.42,
  deep = 4.24,
  eaves = 4.6,
  top = 5.9,
  mid = deep / 2,
  rise = (top - eaves) / mid
const bands: [number, Coat][] = [[99, brick]]

/** White window of one light, or of two or three. */
const pane = (
  from: number,
  to: number,
  low: number,
  head: number,
  { parts = 1, transom = 0, glass = '' } = {}
): Item => ({
  from,
  to,
  low,
  top: head,
  deep: 0.07,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts, transom: transom || undefined, glass: glass || undefined })
    sill(k, o, '#dfddd6', 0.05, 0.07, 0.05)
  },
})
/** White door with glass over and under its rail, or with nine panes and a panel. */
const glazedDoor = (from: number, to: number, head: number, panes: boolean): Item => ({
  from,
  to,
  top: head,
  deep: 0.07,
  paint: (k, { x, w, low, top: h, deep: d }) => {
    const z = -d,
      half = w / 2
    for (const t of [-1, 1]) k.box(x + t * (half - 0.035), (low + h) / 2, z + 0.045, 0.07, h - low, 0.09, white)
    k.box(x, h - 0.035, z + 0.045, w - 0.14, 0.07, 0.09, white)
    k.box(x, (low + h) / 2 - 0.03, z + 0.02, w - 0.15, h - low - 0.08, 0.04, white)
    const [l, r] = [x - half + 0.19, x + half - 0.19],
      split = low + (panes ? 1.02 : 0.86)
    sheet(k, l, r, split + 0.08, h - 0.2, z + 0.044, 'glass:#2b3238')
    if (panes) {
      for (let i = 1; i < 3; i++) {
        sheet(
          k,
          l + ((r - l) * i) / 3 - 0.014,
          l + ((r - l) * i) / 3 + 0.014,
          split + 0.08,
          h - 0.2,
          z + 0.05,
          white
        )
        const y = split + 0.08 + ((h - 0.28 - split) * i) / 3
        sheet(k, l, r, y - 0.014, y + 0.014, z + 0.05, white)
      }
      sheet(k, l, r, low + 0.2, split - 0.08, z + 0.044, dim(white, 0.8))
      sheet(k, l + 0.02, r - 0.015, low + 0.215, split - 0.1, z + 0.047, white)
    } else sheet(k, l, r, low + 0.2, split - 0.06, z + 0.044, 'glass:#30373c')
    k.box(x + half - 0.13, low + 1.02, z + 0.07, 0.03, 0.14, 0.05, '#b9bcbc')
    k.box(x, low - 0.06, 0.03, w + 0.06, 0.12, 0.2, '#a9a598')
  },
})

export function paintLaundry(k: Kit, site: Feature) {
  onFront(k, site, 3, (s) => {
    const uppers: [number, number, number][] = [
      [0.5, 1.47, 3.66],
      [2.24, 3.2, 3.68],
      [4.56, 5.2, 3.9],
      [6.72, 7.3, 3.86],
      [7.95, 8.66, 3.86],
    ]
    const head = 4.46
    side(
      k,
      s,
      [0, 0],
      [W, 0],
      {
        tops: eaves,
        bands,
        items: [
          glazedDoor(0.52, 1.6, 2.16, false),
          pane(3.68, 4.8, 0.8, 2.5, { transom: 2.16, glass: 'glass:#8f9698' }),
          pane(5.16, 6.2, 0.8, 2.5, { transom: 2.16, glass: 'glass:#8f9698' }),
          glazedDoor(6.78, 7.7, 2.3, true),
          pane(8.2, 8.72, 1.7, 2.18),
          ...uppers.map(([a, b, low], i) =>
            pane(a, b, low, head, { glass: i === 1 ? 'glass:#a9adac' : '', transom: i > 1 ? 4.14 : 0 })
          ),
        ],
      },
      (w) => {
        // Newer brick in the old openings, round the windows that were left.
        const patch = (l: number, r: number, low: number, high: number) =>
          panel(k, l, r, low, high, 0.005, newer)
        patch(1.62, 3.66, -0.1, 2.56)
        patch(3.66, 6.22, 2.51, 2.6)
        patch(4.82, 5.14, 0.75, 2.51)
        patch(2.02, 2.2, 3.4, 4.55)
        patch(2.2, 3.24, 3.4, 3.6)
        patch(3.24, 4.52, 3.4, 4.55)
        patch(4.52, 5.24, 3.4, 3.82)
        patch(5.24, 6.3, 3.4, 4.55)
        patch(0.06, 0.46, 0, 2.2)
        // Lintel of the old openings, a dark line in the wall.
        k.box(3.7, 3.33, 0.004, 5.2, 0.05, 0.02, '#7a6e54')
        // Waste pipes of the rooms above.
        const white2 = '#e4e5e3'
        k.cyl(6.5, 2.9, 0.09, 0.055, 0.055, 5.8, white2, 8)
        k.rod(3.7, 3.1, 0.07, 6.5, 2.93, 0.07, 0.024, white2, 6)
        k.rod(5.7, 3.2, 0.07, 6.5, 3.15, 0.07, 0.024, white2, 6)
        downpipe(k, 0.1, 0.03, eaves - 0.2, 0.08, black, 0.045)
        downpipe(k, w - 0.1, 0.03, eaves - 0.2, 0.08, black, 0.045)
        // Basket of flowers by the door.
        k.rod(0.28, 2.1, 0.02, 0.28, 2.1, 0.3, 0.012, black, 4)
        k.ball(0.28, 1.72, 0.28, 0.17, 0.16, 0.17, 'foliage:#6f7f3f')
        for (let i = 0; i < 7; i++)
          k.box(
            0.28 + 0.13 * Math.cos(i * 2.4),
            1.7 + (i % 3) * 0.06,
            0.32 + 0.13 * Math.sin(i * 2.4),
            0.05,
            0.05,
            0.05,
            ['#e0c34c', '#e8d777'][i % 2]
          )
      }
    )
    const gable: Vec2[] = [
      [0, eaves],
      [mid, top],
      [deep, eaves],
    ]
    const edge = (line: Vec2[]) =>
      verge(
        k,
        line.map(([x, y]): Vec2 => [x, y + 0.03]),
        0.04,
        '#3a3a3b',
        0.08,
        0.08
      )
    side(k, s, [W, 0], [W, -deep], { tops: gable, bands }, () => edge(gable))
    side(
      k,
      s,
      [0, -deep],
      [0, 0],
      { tops: gable, bands, items: [pane(1.5, 2.72, 0.9, 1.76, { parts: 3 })] },
      () => {
        edge(gable)
        // Paler bricks where the wall was mended.
        const pale = coat('gault:#bfb08b')
        panel(k, 0.05, 1.15, 2.3, 3.7, 0.004, pale)
        panel(k, 0.05, 0.75, 0.3, 2.3, 0.004, pale)
        panel(k, 1.95, 2.35, 2.9, 5.2, 0.004, pale)
      }
    )
    side(k, s, [W, -deep], [0, -deep], {
      tops: eaves,
      bands,
      items: [pane(2.4, 3.1, 3.7, head), pane(6.3, 7, 3.7, head)],
    })
    const y = (n: number) => eaves + rise * n,
      lap = 0.06,
      out = 0.12
    plane(
      k,
      s,
      slate,
      eaves,
      at([-lap, -out], y(-out)),
      at([W + lap, -out], y(-out)),
      at([W + lap, mid], top),
      at([-lap, mid], top)
    )
    plane(
      k,
      s,
      slate,
      eaves,
      at([W + lap, deep + out], y(-out)),
      at([-lap, deep + out], y(-out)),
      at([-lap, mid], top),
      at([W + lap, mid], top)
    )
    ridge(k, at([-lap, mid], top), at([W + lap, mid], top), '#6a6b6c', 0.08)
    const gut = { trim: black, gutter: black, out, drop: rise * out, ends: [lap, lap] as Vec2 }
    eavesBoard(k, P([0, 0]), P([W, 0]), eaves, gut)
    eavesBoard(k, P([W, deep]), P([0, deep]), eaves, gut)
    // Concrete path along the south side.
    ground(k, 0.012, 'pavement:#a9a59b', [-0.4, 0.02], [W + 0.6, 0.02], [W + 0.6, 1.15], [-0.4, 1.15])
  })
}
