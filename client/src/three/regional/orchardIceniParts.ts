import type { Feature, Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { panel, shaded } from './homeFinish'
import { dish } from './matthewsVillaParts'
import { door, light, pipe } from './orchardFacades'
import { at, bentRoof, mix } from './orchardSweetpeaBends'
import { slate, stock, trim, verge } from './orchardSweetpeaParts'
import type { Place } from './placePainters'
import { lampColumn, sheet, walls } from './placeParts'
import { paintYard } from './yardParts'
import { head, type IceniPlot } from './orchardIceniRecess'
import type { Yard } from './yardPlan'

const cream = 'render:#e7dfce'
const sky = 'render:#bec8d4'
const pale = 'metal:#b6b9b4'
const eave = 8.346
const ridge = 10.769

function opening(k: Kit, x: number, y: number, width = 1.264, height = 1.174) {
  light(k, x, y, width, height, width > 0.941 ? 2 : 1)
  k.box(x, y + height / 2 + 0.124, 0.077, width + 0.133, 0.219, 0.169, trim)
  k.box(x, y - height / 2 - 0.084, 0.094, width + 0.142, 0.134, 0.217, trim)
}

// The pale panels of 15 and 17, and again 21 and 23, meet on the party
// wall. Both pairs have a plain centre and a thin folded metal coping.
function rowHouse(k: Kit, site: Feature, plot: IceniPlot, western: boolean) {
  const { face, side, centre, ring, porch, colour } = plot
  const [a, b, c, d] = site.points
  const end = face === 'end',
    blue = face === 'blue',
    project = blue || face === 'white'
  const h = end ? 8.591 : eave,
    top = end ? 11.902 : ridge
  const main = -side * (project ? 1.087 : 1.278)
  // Along the western row the survey falls from a three-storey pitched
  // roof to a single-storey rear wing, also visible from 14 Iceni Way.
  const lean = western && !end
  const back = lean ? [a, mix(a, b, 0.737), mix(d, c, 0.737), d] : site.points
  bentRoof(k, [d, a, back[1], back[2]], h, top, stock.tint, slate, end ? 'both' : undefined)
  if (lean) {
    sheet(k, [at(back[1], 3.331), at(b, 2.549), at(c, 2.549), at(back[2], 3.331)], slate)
    walls(
      k,
      site,
      h,
      ({ w }, _, i) => {
        if (i !== 1) return
        panel(k, -w / 2, w / 2, 3.269, h, 0, stock)
        for (const y of [4.25, 6.916]) {
          light(k, 1.121 * side, y, 1.345, 1.133)
          light(k, -1.167 * side, y, 0.693, 1.171, 1)
        }
        k.at(0, 3.381, 0, 0, () => pipe(k, w / 2 - 0.124, h - 3.381))
      },
      back
    )
  }
  sheet(k, porch.map((p) => at(p, head)).reverse(), '#766b5b')
  const inset = shaded(stock, 0.714)
  walls(
    k,
    site,
    head,
    ({ w }, base, i) => {
      if (i < 3) return
      panel(k, -w / 2, w / 2, base, head, 0, i > 3 && i < 7 ? inset : stock)
      if (i === 5) {
        door(k, 0, colour, 'long', false)
      }
    },
    ring
  )
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 3) {
      panel(k, -w / 2, w / 2, head, h, 0, stock)
      const width = project ? (blue ? 2.901 : 2.553) : 0
      k.box((side * width) / 2, h - 0.013, 0.113, w - width, 0.105, 0.212, 'metal:#585450')
      if (project) {
        const x = (-side * (w - width)) / 2
        k.box(x, (8.897 + base) / 2, 0.063, width, 8.897 - base, 0.253, blue ? sky : cream)
        k.box(x, 8.921, 0.065, width, 0.061, 0.312, pale)
        k.box(x, 8.824, 0.192, width, 0.087, 0.019, blue ? '#adb4bd' : '#d6c7b6')
        pipe(k, x + side * (width / 2 + 0.101), h)
        k.at(0, 0, 0.191, 0, () => {
          for (const y of [1.283, 4.084, 6.876]) opening(k, main, y, 1.226, y < 2 ? 0.987 : 1.165)
          k.ball(x - side * 0.901, 2.018, 0.063, 0.089, 0.089, 0.083, '#393939')
        })
      } else {
        for (const y of [1.294, 4.093, 6.891]) opening(k, main, y, 1.284, y < 2 ? 0.978 : 1.173)
        pipe(k, -side * (w / 2 - 0.317), h)
      }
      const small = end || (western && face === 'white')
      for (const y of [4.105, 6.906]) opening(k, centre, y, small ? 0.875 : 0.572, small ? 0.773 : 1.163)
      k.box(centre, head + 0.033, 0.047, 1.403, 0.067, 0.092, trim)
      k.box(centre - 0.909 * side, 1.947, 0.057, 0.148, 0.177, 0.106, '#b59a76')
      if (end) {
        for (const s of [-1, 1]) verge(k, s * (w / 2 - 0.145), 9.871, h, top)
      } else if (!project) verge(k, side * (w / 2 - 0.098), 8.218, h, top)
      if (site.id === 'w868757902') dish(k, -w / 2 + 0.147, 3.294)
    } else if (i === 1) {
      const wall = lean ? 2.549 : h
      panel(k, -w / 2, w / 2, base, wall, 0, stock)
      for (const y of lean ? [1.349] : [1.349, 4.052, 6.916]) {
        light(k, 1.042 * side, y, 1.477, 1.205)
        if (y > 3) light(k, -1.269 * side, y, 0.708, 1.165, 1)
      }
      door(k, -1.137 * side, 'enamel:#e1ddcd', 'single', false)
      pipe(k, w / 2 - 0.187, wall)
    } else if (end) {
      panel(k, -w / 2, w / 2, base, h, 0, stock)
      if ((i === 0 && side === 1) || (i === 2 && side === -1)) {
        const x = side * (1.917 - w / 2)
        k.box(x, (7.939 + base) / 2, 0.052, 1.643, 7.939 - base, 0.233, cream)
        k.box(x, 7.983, 0.073, 1.692, 0.074, 0.266, pale)
        k.at(0, 0, 0.166, 0, () => {
          for (const y of [1.181, 4.083, 6.984]) opening(k, x, y, 0.748, 0.823)
        })
        for (const y of [1.385, 4.167]) opening(k, 1.764 * side, y, 1.157, 1.118)
        pipe(k, side * (w / 2 - 0.218), h)
        k.box(0, 9.686, 0.061, 0.413, 0.273, 0.088, '#e7d8b8')
      }
    }
  })
}

type Row = {
  plots: Record<string, IceniPlot>
  beds: Vec2[]
  lamps: Vec2[]
  garden: Yard
  axis: number
  western?: boolean
}
export function iceniRow({ plots, beds, lamps, garden, axis, western = false }: Row): Place {
  const house = (k: Kit, site: Feature) => rowHouse(k, site, plots[site.id], western)
  return {
    homes: Object.fromEntries(Object.keys(plots).map((id) => [id, house])),
    *paint(k) {
      yield* paintYard(k, garden)
      for (const p of lamps) lampColumn(k, ...p, axis, 5.332, 'metal:#888883')
      for (const [x, z] of beds)
        rigid(k, k.ground(x, z), () =>
          k.at(x, 0, z, axis, () => {
            k.box(0, -0.053, 0, 2.773, 0.262, 1.513, 'aggregate:#665137')
            for (const side of [-1, 1]) {
              k.box(0, -0.019, side * 0.724, 2.809, 0.298, 0.107, 'castConcrete:#a59e8c')
              k.box(side * 1.353, -0.019, 0, 0.109, 0.298, 1.512, 'castConcrete:#a59e8c')
            }
          })
        )
    },
  }
}
