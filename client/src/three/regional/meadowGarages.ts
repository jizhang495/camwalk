import type { Feature } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { pitched } from './placeParts'
import { metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const stock = coat('gault:#c9a572:#dac098:0.479')

function roof(k: Kit, w: number, d: number, eaves: number, ridge: number, over: number) {
  const hip = Math.min(w, d) / 2 - 0.249
  k.at(w / 2, 0, -d / 2, 0, () =>
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves,
      ridge,
      hips: [hip, hip],
      over,
      trim: metal,
      finish: 'slate:#746f72',
      wall: stock.tint,
    })
  )
}

function doors(k: Kit, w: number, tall: boolean) {
  const holes = tall
    ? [opening(0.819, 0.924, 0.114, 2.285, 'door'), opening(w / 2 + 0.572, w - 1.882, 0.096, 2.301, 'door')]
    : [opening(w / 2, w - 1.091, 0.105, 2.326, 'door')]
  const lights = tall ? [0.269, 0.708].map((x) => opening(w * x, 1.258, 3.784, 5.082)) : []
  wall(k, w, tall ? 5.463 : 2.841, stock, [...lights, ...holes], 5)
  for (const door of holes) store(k, door, door.w > 2)
  pipe(k, w - 0.145, tall ? 5.462 : 2.839)
}

// Small detached garages, screened from the field by the taller
// buildings. No external stairs or additional rooms are assumed.
export function meadowGarage(k: Kit, { points: p }: Feature, face: number) {
  for (const [i, a] of p.entries()) {
    const b = p[(i + 1) % 4],
      c = p[(i + 2) % 4]
    edge(k, a, b, (w) => {
      if (i === face) {
        doors(k, w, false)
        roof(k, w, Math.hypot(c[0] - b[0], c[1] - b[1]), 2.841, 4.112, 0.132)
      } else if (i === (face + 2) % 4) {
        const door = opening(w * 0.692, 0.973, 0.12, 2.242, 'door')
        wall(k, w, 2.841, stock, [door], 3)
        store(k, door)
      } else wall(k, w, 2.841, stock, [], i)
    })
  }
}

// From across the fields two slate hips stand clear of the hedge,
// with a lower roof behind. They share the long mapped garage row.
// https://www.geograph.org.uk/photo/8385441
export function meadowCourt(k: Kit, { points: [a, b, c, d] }: Feature) {
  const length = Math.hypot(a[0] - b[0], a[1] - b[1])
  const stops = [0, 7.775, 15.894, length]
  edge(k, a, b, () => {
    for (let i = 0; i < 3; i++) {
      const s = stops[i],
        w = stops[i + 1] - s
      k.at(s, 0, 0, 0, () => {
        const tall = i < 2
        doors(k, w, tall)
        roof(k, w, 6.443, tall ? 5.463 : 2.841, tall ? 7.359 : 4.382, 0)
      })
    }
    // The taller end of the last studio looks over the single storey.
    k.at(stops[2], 0, 0, Math.PI / 2, () => wall(k, 6.443, 5.463, stock, [], 2, 2.699))
  })
  edge(k, b, c, (w) => wall(k, w, 2.841, stock, [], 1))
  edge(k, d, a, (w) => wall(k, w, 5.463, stock, [], 2))
  edge(k, c, d, (w) => {
    for (let i = 0; i < 3; i++) {
      const s = w - stops[i + 1],
        span = stops[i + 1] - stops[i]
      k.at(s, 0, 0, 0, () => {
        const door = opening(span * 0.238, 0.949, 0.143, 2.294, 'door')
        wall(k, span, i < 2 ? 5.463 : 2.841, stock, [door], 3)
        store(k, door)
      })
    }
  })
}
