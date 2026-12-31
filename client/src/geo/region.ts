import data from './region.json'
import { standingBuildings } from './howeFarm'
import { city, type Feature, type Marker, type Vec2 } from './index'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const codes = new Uint8Array(128)
for (let i = 0; i < alphabet.length; i++) codes[alphabet.charCodeAt(i)] = i
// Each ring starts at the local origin. Stored deltas are signed
// decimetres. See tools/region/build.py for the corresponding encoder.
export function decode(encoded: string): Vec2[] {
  const points: Vec2[] = []
  let i = 0,
    x = 0,
    z = 0
  while (i < encoded.length) {
    // The deltas along X and Z take turns.
    for (let axis = 0; axis < 2; axis++) {
      let n = 0,
        count = 0,
        c
      do {
        c = codes[encoded.charCodeAt(i++)]
        n |= (c & 31) << count
        count += 5
      } while (c >= 32)
      const delta = (n >>> 1) ^ -(n & 1)
      if (axis) z += delta
      else x += delta
    }
    points.push([x / 10, z / 10])
  }
  return points
}

const properties = data.properties as Record<string, string>[]
function features(rows: string[]): Feature[] {
  return rows.map((row) => {
    const idEnd = row.indexOf(' ')
    const propertyEnd = row.indexOf(' ', idEnd + 1)
    const id = row.slice(0, idEnd)
    const tags = properties[Number(row.slice(idEnd + 1, propertyEnd))]
    const encoded = row.slice(propertyEnd + 1)
    // Avoid temporary arrays for single rings. Only the coordinates use
    // dots as ring separators because IDs can have a dotted part suffix.
    if (!encoded.includes('.')) return { id, points: decode(encoded), tags }
    const [points, ...holes] = encoded.split('.').map(decode)
    return { id, points, tags, holes }
  })
}
// Roof samples are keyed to the original survey outlines. The game map,
// scene, physical walls and navigation all use the same standing buildings.
export const surveyedBuildings = features(data.buildings)
export const region = {
  buildings: standingBuildings(surveyedBuildings),
  roads: features(data.roads),
  water: features(data.water),
  grass: features(data.grass),
  railways: features(data.railways),
  railReserves: features(data.railReserves),
  trees: decode(data.trees),
  pois: data.pois as unknown as (Marker & { view: Vec2; pitch?: number })[],
}

// At Grantchester Meadows the decimetre outline skips the middle of
// a three-point bend in the centimetre survey. Carry the exact edge
// into the upper reach, as in tools/terrain/hydro.py. Even a sliver of
// dry ground here generates a full-height wall across the river.
const upperCam = region.water.find((f) => f.id === 'w100538566')
if (upperCam) {
  const lower = city.water.find((f) => f.id === 'w169783540')!
  const seam = lower.points.filter(([x, z]) => x < -590 && z > 1310)
  const start = upperCam.points.findIndex(([x, z]) => x === -593.8 && z === 1324.7)
  if (start >= 0) upperCam.points.splice(start, 2, ...seam)
}

export function isCentre(x: number, z: number) {
  const [a, b] = city.bounds
  return x >= a[0] && x <= b[0] && z >= a[1] && z <= b[1]
}
