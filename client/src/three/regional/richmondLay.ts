import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { bay, layRoad, noWaiting } from './laidPavement'
import { edge } from './laidStreet'
import { dropped, kerb, low } from './madingleyRoad'
import { stand } from './parkerFurniture'
import { bays, pavements, roads, yellow } from './richmondStreets'
import { yawOf } from '../streetPlan'
import { tiled } from './stationRoadParts'

// Paints the streets that richmondStreets.ts lays out. Photographs show worn flags of York stone,
// grey blocks at the corners and before Beaufort Place, and red-brown tarmac beside the school.
const finishes = { flags: 'flags:#c4bdb0', blocks: 'pavers:#c3c2b6', tar: 'asphalt:#b3a69c' },
  black = 'enamel:#1d2022'

export function* laid(k: Kit, name: string) {
  layRoad(k, roads[name])
  yield
  for (const { kerb: line, back, yaw, finish, drops } of pavements[name]) {
    tiled(k, [...line, ...back.slice().reverse()], 0.018, finishes[finish], yaw)
    terrain(k, () => kerb(k, low(dropped(line, drops, 1.1), 0.6), -1, false, 'stone:#b8b4aa'))
    yield
  }
  for (const line of yellow[name]) noWaiting(k, line)
  for (const { street, line, from, to } of bays[name]) bay(k, edge(street, line, from, to), 1.98)
  yield
}

/** Black iron post with a bright red band, as at both turret corners. */
export const banded = (k: Kit, at: Vec2) =>
  stand(k, at, 0, () => {
    k.cyl(0, 0.46, 0, 0.055, 0.075, 1.02, black, 12)
    k.cyl(0, 0.1, 0, 0.095, 0.105, 0.2, black, 12)
    k.cyl(0, 0.74, 0, 0.0665, 0.068, 0.14, 'enamel:#b3242b', 12)
    k.cyl(0, 0.92, 0, 0.078, 0.078, 0.04, black, 12)
    k.ball(0, 1, 0, 0.066, 0.06, 0.066, black)
  })

/** Lamp on a bracket at the first floor of a house. Local +Z faces the street. */
export function wallLamp(k: Kit, at: Vec2, yaw: number, high: number) {
  stand(k, at, yaw, () => {
    k.box(0, high, 0.03, 0.09, 0.3, 0.06, 'metal:#9aa0a1')
    k.rod(0, high, 0.04, 0, high + 0.1, 0.62, 0.022, 'metal:#9aa0a1', 6)
    k.box(0, high + 0.12, 0.84, 0.2, 0.08, 0.52, '#d6d6cf', 0.05)
    k.box(0, high + 0.076, 0.86, 0.16, 0.012, 0.4, '#efe9d2', 0.05)
  })
}
/** Dark post with the blue sign of the cycle route. */
export function routeSign(k: Kit, at: Vec2, yaw: number, high = 2.6) {
  stand(k, at, yaw, () => {
    k.cyl(0, high / 2, 0, 0.036, 0.036, high, black, 8)
    k.box(0, high - 0.2, 0.044, 0.42, 0.3, 0.014, '#e9ebe8')
    k.box(0, high - 0.2, 0.05, 0.39, 0.27, 0.014, 'enamel:#1d4f9b')
  })
}
/** Large blue or green wheeled bin for a yard. */
export function yardBin(k: Kit, at: Vec2, yaw: number, paint: string) {
  stand(k, at, yaw, () => {
    k.box(0, 0.7, 0, 1.26, 0.98, 0.86, paint)
    k.box(0, 1.24, 0.02, 1.34, 0.1, 1, paint, 0.05)
    k.box(0, 0.98, 0.45, 1.3, 0.05, 0.05, paint)
    for (const s of [-1, 1]) {
      k.box(s * 0.65, 1.02, 0, 0.06, 0.12, 0.3, '#17181a')
      for (const t of [-1, 1]) k.cyl(s * 0.5, 0.11, t * 0.32, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
    }
  })
}
/** Garden wall of one brick with a course of darker bricks on edge along its top. */
export function brickRun(k: Kit, line: Vec2[], high: number, finish: string) {
  for (const [i, b] of line.slice(1).entries()) {
    const a = line[i],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.ceil(long / 3)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      terrain(k, () =>
        k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yawOf(a, b), () => {
          k.box(0, high / 2 - 0.1, 0, long / n + (n > 1 ? 0 : 0.1), high + 0.1, 0.22, finish)
          k.box(0, high - 0.01, 0, long / n + 0.06, 0.09, 0.27, 'stock:#a98a7c')
        })
      )
    }
  }
}
