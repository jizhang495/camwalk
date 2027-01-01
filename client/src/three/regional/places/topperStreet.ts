import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import {
  blueFront,
  door,
  dormer,
  doubleFront,
  gardenRails,
  light,
  lintel,
  paired,
  pipe,
  porch,
  roof,
  sky,
  stock,
  terrace,
  turnFlats,
} from '../orchardFacades'
import type { Place } from '../placePainters'
import { walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { cabinet, garden, railRuns } from './plans/topperStreet'

const green = 'enamel:#236a50'
const cream = coat('render:#ede5db')

// The south slopes of both short rows had a weak return. Match the
// ridge from the north slope and the eave line from nos. 24 and 26.
function compact(k: Kit, site: Feature) {
  const left = ['w869928241', 'w869928240', 'w869928222'].includes(site.id)
  terrace(k, site, 2, 5.267, 8.614, (w, b) => {
    panel(k, -w / 2, w / 2, b, 5.267, 0, stock)
    const x = (left ? -1 : 1) * (w / 2 - 1.192)
    door(k, x, undefined, 'single')
    lintel(k, x, 2.244, 1.069)
    light(k, -x, 1.547, 1.225, 1.274)
    lintel(k, -x, 2.207, 1.395)
    light(k, 0, 4.202, 1.895, 1.224, 3)
    lintel(k, 0, 3.339, 1.954)
    k.box(-x, 2.928, 0.027, 0.153, 0.161, 0.076, '#766658')
    if (site.id === 'w869928242' || site.id === 'w869928221') pipe(k, (left ? 1 : -1) * (w / 2 - 0.052), 5.257)
  })
}

function renderedCoach(k: Kit, site: Feature) {
  const hand = site.id === 'w869928239' ? -1 : 1
  terrace(
    k,
    site,
    2,
    5.267,
    7.013,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 2.431, 0, stock)
      panel(k, -w / 2, w / 2, 2.431, 5.267, 0, cream)
      lintel(k, 0, 2.246, w)
      door(k, (w / 2 - 1.207) * hand, undefined, 'single')
      for (const s of [-1, 1]) {
        const x = 2.736 * s
        if (s !== hand) light(k, x, 1.484, 1.181, 1.357)
        light(k, x, 4.172, 1.271, 1.229)
        lintel(k, x, 3.299, 1.352)
      }
      light(k, 0, 4.172, 0.588, 1.229, 1)
      lintel(k, 0, 3.299, 0.633)
    },
    { garage: 'enamel:#e1e2d8', rearBays: 3 }
  )
}

function stockCoach(k: Kit, site: Feature) {
  const hand = site.id === 'w869928212' ? -1 : 1
  terrace(
    k,
    site,
    2,
    5.342,
    7.422,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 5.342, 0, stock)
      door(k, hand * (w / 2 - 1.132), green)
      k.box(0, 3.412, 0.029, w + 0.021, 0.134, 0.071, 'castConcrete:#dbc392')
      for (const x of [-2.624, 0, 2.624]) light(k, x, 4.197, 1.209, 1.223)
      for (const s of [-1, 1]) pipe(k, (w / 2 - 0.077) * s, 5.29)
    },
    { garage: 'enamel:#d8dcd4', rearBays: 3 }
  )
}

function porchHouse(k: Kit, site: Feature) {
  const sixteen = site.id === 'w869928245',
    fourteen = site.id === 'w869928258'
  const eaves = 5.608,
    ridge = sixteen ? 9.686 : 9.541
  terrace(
    k,
    site,
    2,
    eaves,
    ridge,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, eaves, 0, stock)
      for (const s of [-1, 1]) {
        const x = s * w * 0.285
        paired(k, x, sky, false, true)
        dormer(k, x, eaves, ridge, d)
      }
      light(k, 0, 4.216, 0.601, 0.604, 1)
      if (sixteen) porch(k, 0, green)
      else door(k, 0, fourteen ? 'enamel:#354656' : green, 'long')
      pipe(k, (fourteen ? -1 : 1) * (w / 2 - 0.097), eaves)
    },
    { end: fourteen ? 1 : 3 }
  )
}

function town(k: Kit, site: Feature) {
  const right = ['w869928243', 'w869928255', 'w869928257'].includes(site.id)
  const blue =
    site.id === 'w869928243' ? coat('render:#547ea0') : right ? coat('render:#7196ab') : coat('render:#84a4bd')
  blueFront(k, site, 2, right ? 1 : -1, blue, green)
}
function double(k: Kit, site: Feature) {
  doubleFront(k, site, 2, site.id === 'w869928213' ? green : 'enamel:#315068')
}

// The two tall fronts share one ridge. The lower returns fan out to
// meet the orthogonal rows on either side. The view from Graham Road
// shows the short hip and a pair of upper windows on the northern wing.
function bend(k: Kit, site: Feature) {
  const north = site.id === 'w869928218'
  const p = site.points
  const main = north ? [p[8], p[9], p[0], p[1]] : p.slice(4, 8)
  const wing = north ? p.slice(2, 8) : [p[8], p[9], ...p.slice(0, 4)]
  const hand = north ? -1 : 1
  terrace(
    k,
    { ...site, points: main },
    north ? 0 : 2,
    8.129,
    9.85,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 8.129, 0, stock)
      for (const s of [-1, 1]) {
        paired(k, s * 2.541, sky, true, true)
        light(k, s * 2.541, 7.041)
      }
      light(k, 0, 7.041)
      light(k, 0, 4.409, 1.087, 1.166)
      door(k, 0, 'enamel:#4b5354')
      pipe(k, (w / 2 - 0.126) * hand, 8.129)
    },
    { hips: north ? [3.491, 0] : [0, 3.466] }
  )
  const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const root = mid(wing[0], wing[5]),
    tip = mid(wing[2], wing[3])
  roof(k, wing, [root, tip, tip, tip, tip, root], 7.073, 5.296)
  walls(
    k,
    site,
    5.296,
    ({ w }, b, i) => {
      if (i === 5) return
      panel(k, -w / 2, w / 2, b, 5.296, 0, stock)
      if (w < 2.339) return
      const n = w >= 3.431 ? 2 : 1
      for (let j = 0; j < n; j++) {
        const x = w * ((j + 0.5) / n - 0.5)
        light(k, x, 4.216, 1.146, 1.161)
        if (i !== 0) light(k, x, 1.407, 1.148, 1.247)
      }
    },
    wing
  )
}

export default {
  homes: {
    w869928259: porchHouse,
    w869928257: town,
    w869928256: town,
    w869928255: town,
    w869928254: town,
    w869928258: porchHouse,
    w869928245: porchHouse,
    w869928243: town,
    w869928244: town,
    w869928240: compact,
    w869928241: compact,
    w869928242: compact,
    w869928239: renderedCoach,
    w869928218: bend,
    w869928219: bend,
    w869928220: renderedCoach,
    w869928221: compact,
    w869928222: compact,
    w869928223: compact,
    w869928217: turnFlats,
    w869928215: stockCoach,
    w869928214: double,
    w869928213: double,
    w869928212: stockCoach,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, railRuns)
    onGround(k, cabinet, Math.atan2(-1.2, -9.2), () => {
      k.box(0, 0.405, 0, 0.609, 0.974, 0.312, 'enamel:#3b5d42')
      k.box(0, 0.856, 0, 0.643, 0.047, 0.358, 'enamel:#465744')
      k.box(0, 0.594, 0.164, 0.21, 0.094, 0.026, '#e6cc60')
    })
  },
} satisfies Place
