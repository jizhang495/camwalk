import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { guardRail } from '../graftonFittingsParts'
import { leafDrift } from '../groveParts'
import { roundel } from '../madingleyFurniture'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import plan, { farHead, head, lamp, limit, repeater } from './plans/parksideCrossing'

// Looking north from Gonville Place to Parkside and the fire station.
// Mr Ignavy, 27 October 2025, https://www.geograph.org.uk/photo/8220138
// Estimated kerb offsets, guard lengths and cycle box from the photograph.
// The opposing rails on Donkey's Common belong to places/gonvillePlace.ts.
const black = 'enamel:#202325',
  grey = 'metal:#979994',
  white = '#edece5',
  yellow = '#dcac33'
const [u, v] = lamp.along
const facing = Math.atan2(-u, -v)

// Taller panels with more daylight below the lower rail than on Parkside.
function approachGuard(k: Kit, line: Vec2[]) {
  along(k, line, 2, (size, _, last) => {
    for (const y of [0.25, 1.35]) k.box(0, y, 0, size, 0.026, 0.03, black)
    const n = Math.round(size / 0.13)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, 0.8, 0, 0.013, 1.1, 0.013, black)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.65, 0, 0.043, 1.44, 0.05, black)
  })
}

// Standalone signal hardware. The dark lenses show no fixed phase.
function signal(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.cyl(0, 1.73, 0, 0.052, 0.064, 3.76, grey, 10)
    k.box(0, 3.14, 0.083, 0.45, 1.05, 0.054, white)
    k.box(0, 3.14, 0.12, 0.38, 0.97, 0.032, black)
    k.box(0, 3.14, 0.205, 0.285, 0.91, 0.15, black)
    for (const [i, tint] of ['#581f1e', '#48351b', '#0e3b36'].entries()) {
      const y = 3.43 - 0.29 * i
      k.cyl(0, y, 0.285, 0.1, 0.1, 0.02, 'glass:' + tint, 14, Math.PI / 2)
      k.box(0, y + 0.113, 0.348, 0.24, 0.017, 0.16, black, 0.145)
      for (const s of [-1, 1]) k.box(s * 0.113, y + 0.055, 0.343, 0.014, 0.12, 0.142, black)
    }
    k.box(0, 1.11, -0.103, 0.153, 0.326, 0.124, 'enamel:#dea731')
    k.box(0, 1.11, -0.169, 0.126, 0.28, 0.018, black)
  })
}

function clearway(k: Kit) {
  // Short oval lantern directly on the pole. Two bands and a sensor bracket
  // below it are visible from the stop line.
  stand(k, lamp.at, facing + Math.PI / 2, () => {
    k.cyl(0, 0.62, 0, 0.08, 0.09, 1.5, grey, 10)
    k.cyl(0, 4.89, 0, 0.05, 0.069, 7.38, grey, 10)
    k.ball(0, 8.58, 0.22, 0.14, 0.084, 0.33, grey)
    k.ball(0, 8.534, 0.23, 0.14, 0.064, 0.315, black)
    k.ball(0, 8.49, 0.354, 0.088, 0.045, 0.127, 'glass:#817f73')
    for (const y of [2.75, 4.17]) k.cyl(0, y, 0, 0.078, 0.078, 0.116, black, 10)
    k.box(0, 4.17, 0.117, 0.075, 0.037, 0.22, grey)
    k.box(0, 4.055, 0.212, 0.1, 0.19, 0.125, white)
    k.ball(0, 3.965, 0.212, 0.047, 0.058, 0.049, black)
  })
  stand(k, lamp.at, facing, () => {
    const type = { font: 'Arial,sans-serif', height: 0.94, border: false, pixelsPerMetre: 560 }
    k.box(0, 2.4, 0.072, 0.69, 0.436, 0.055, black)
    k.box(0, 2.5, 0.104, 0.66, 0.2, 0.019, yellow)
    k.cyl(-0.22, 2.5, 0.12, 0.079, 0.079, 0.012, '#a23427', 14, Math.PI / 2)
    k.cyl(-0.22, 2.5, 0.13, 0.065, 0.065, 0.012, '#1e3871', 14, Math.PI / 2)
    k.box(-0.22, 2.5, 0.14, 0.017, 0.146, 0.012, '#a23427', 0, 0, 0.72)
    k.sign(0.094, 2.545, 0.121, 0.432, 0.094, 'URBAN', yellow, '#171717', 0, type)
    k.sign(0.094, 2.456, 0.121, 0.432, 0.083, 'CLEARWAY', yellow, '#171717', 0, type)
    k.sign(0, 2.292, 0.112, 0.66, 0.186, 'End', white, '#171717', 0, type)
  })
}

function cycleBox(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w52614856')!
  const section = roadSection(way, 5)
  const paint = (a: number, b: number, l: number | Vec2, r: number | Vec2, tint: string, y = 0.001) =>
    strip(k, section, l, r, tint, y, a / section.d, b / section.d)
  const red = 'asphalt:#a97c70',
    line = 'marking:#c3bbae'
  // Narrow the feeder into the stop box. The fitted section widens towards
  // the junction, so these offsets are stretched along with the roadway.
  paint(5.1, 13.54, -3.84, [-2.29, -2.53], red, -0.004)
  paint(13.54, 19.02, -3.84, -0.12, red, -0.004)
  paint(5.1, 13.46, [-2.33, -2.57], [-2.25, -2.49], line)
  paint(13.46, 13.62, -2.57, -0.12, line)
  paint(18.94, 19.1, -3.84, -0.12, line)
  for (const r of [-3.77, -3.66]) paint(5.1, 18.94, r - 0.022, r + 0.022, 'marking:#a58d51')
  paint(5.1, 19.1, -4, -3.84, 'asphalt:#80766b', -0.004)
  const edge = (s: number): Vec2 => {
    const [x, , z] = section.point(s / section.d, -4, 0)
    return [x, z]
  }
  leafDrift(k, [edge(5.1), edge(19.1)], 0.39, 0.003, '#c0a983')
}

export default {
  *paint(k) {
    terrain(k, () => cycleBox(k))
    yield
    for (const [name, line] of plan.walls) {
      if (name === 'gonville') approachGuard(k, line)
      else guardRail(k, line, black)
      yield
    }
    clearway(k)
    signal(k, head, facing)
    signal(k, farHead, 0.91)
    signal(k, repeater, 0.91 + Math.PI)
    stand(k, limit, 0.91, () => {
      k.cyl(0, 0.53, 0, 0.041, 0.041, 1.36, grey, 8)
      k.at(0, 1.25, 0, 0, () => roundel(k, 0, 0, 0, 20))
    })
  },
} satisfies Place
