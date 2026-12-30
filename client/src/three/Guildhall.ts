import { libraryFront, sushiFront } from './blocks/wheelerFronts'
import { oldLibraryDining, sushiBar } from './blocks/wheelerDining'
import type { Elevation } from './blocks/types'
import { streetThreshold } from './coreFrontage'
import { buildingLevel, wallFooting } from './foundations'
import {
  balcony,
  cap,
  cornice,
  drain,
  dress,
  guildCourses,
  guildWall,
  lowerLight,
  upperBay,
} from './guildhallBays'
import { assemblyCorner, cornerEdge } from './guildhallCorner'
import type { Kit } from './kit'

export { guildBacking, guildRoofOutline } from './guildhallCorner'

const sideStone = guildCourses(2.98, 3.82, 1.34)

// Service openings are street thresholds in the existing walk. Keep the
// original axes as the upper Peas Hill frontage returns to its fourteen bays.
function door(k: Kit, face: Elevation, x: number, pitch: number) {
  const district = k.scope === 'district'
  const w = Math.min(1.52, pitch * 0.55)
  const step = streetThreshold(k, 'w5094872', face, x)
  // Wheeler Street falls below Market Square. Keep the lintels level
  // and fit each pair of doors to its own stone sill.
  if (district) k.box(x, step - 0.016, 0.111, w + 0.18, 0.204, 0.22, dress)
  k.box(x, 1.5 + step / 2, 0.15, w + 0.09, 2.94 - step, 0.07, '#211e1a')
  for (const side of [-1, 1]) {
    const u = x + side * w * 0.25
    k.box(u, 1.5 + step / 2, 0.2, w * 0.473, 2.83 - step, 0.05, '#554135')
    k.box(u, 2.14 + step / 2, 0.246, w * 0.38, 1.19 - step, 0.057, 'glass:#53493a')
    k.box(u, 0.79 + step, 0.246, w * 0.38, 1.19, 0.057, '#33251f')
    k.box(x + side * 0.11, 1.32 + step, 0.294, 0.025, 0.62, 0.058, 'metal:#c4a46f')
  }

  k.box(x, 3.03, 0.126, w + 0.33, 0.17, 0.19, cap)
  const jamb = district ? step - 0.865 : 0
  for (const side of [-1, 1])
    k.box(x + side * (w + 0.12) * 0.5, 1.925 + jamb / 2, 0.14, 0.105, 2.12 - jamb, 0.113, dress)
}

// Peas Hill, 28 April 2017 and 30 November 2024. The long balcony has
// paired brackets, with a smaller balcony towards Market Square.
// https://www.geograph.org.uk/photo/5367980
// https://www.geograph.org.uk/photo/7939435
// https://historicengland.org.uk/listing/the-list/list-entry/1268372
export function guildReturn(k: Kit, face: Elevation) {
  const { w, h } = face
  const base = k.scope === 'district' ? wallFooting(face.a, face.b, buildingLevel('w5094872'), 0) : 0
  const west = face.x < 103 && w > 48
  const original = Math.max(1, Math.round(w / 3.25)),
    n = west ? 14 : original
  const pitch = w / n
  const edge = cornerEdge(face.a, face.b)
  const library = face.a[0] === 115.91 && face.b[0] === 135.14
  const axis = w * (2.5 / original - 0.5)
  if (edge >= 0) {
    assemblyCorner(k, face, base, edge)
    if (edge === 0) {
      const step = streetThreshold(k, 'w5094872', face, axis)
      k.at(axis, 0, 0, 0, () => sushiFront(k, step))
      k.at(axis, step + 0.086, 0, 0, () => sushiBar(k))
    }
    return
  }
  if (library) {
    const step = streetThreshold(k, 'w5094872', face, axis)
    libraryFront(k, w, h, base, pitch, step)
    k.at(axis, step + 0.086, 0, 0, () => oldLibraryDining(k, pitch))
  } else guildWall(k, -w / 2, w / 2, base, sideStone, h)
  cornice(k, -w / 2, w / 2, h - 1.41)
  k.box(0, h, 0.089, w + 0.06, 0.14, 0.39, cap)
  if (library) {
    for (const j of [0, 4]) drain(k, pitch * (j + 0.055) - w / 2, base, h - 1.57)
    return
  }
  const doors = new Map<number, number>()
  for (let j = 2; j < original; j += 7) {
    const u = (j + 0.5) / original
    doors.set(Math.floor(u * n), w * (u - 0.5))
  }
  for (let j = 0; j < n; j++) {
    const x = pitch * (j + 0.5) - w / 2
    const axis = doors.get(j)
    if (axis === undefined) lowerLight(k, x, Math.min(1.52, pitch * 0.55), sideStone.head, j)
    else door(k, face, axis, w / original)
    upperBay(k, x, pitch, j + 1, west ? j === 0 || (j >= 4 && j < 10) : j % 6 === 3)
    if (j % 4 === 0) drain(k, x - 0.445 * pitch, base, h - 1.57)
    if (!west && j % 6 === 3) balcony(k, x - pitch / 2, x + pitch / 2, 0.797, 1)
  }
  if (west) {
    balcony(k, -3 * pitch, 3 * pitch, 0.91, 6)
    balcony(k, -w / 2 + 0.432, -w / 2 + pitch - 0.431, 0.79, 1)
  }
}
