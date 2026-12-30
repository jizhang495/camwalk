import type { Feature, Vec2 } from '../../geo'
import { streetThreshold } from '../coreFrontage'
import { foundationLevel, roofProfiles, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { roofHeight, type Pitch } from './roofPitches'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// These narrow houses share party walls and back onto the mall. The street
// rises from the entrance at No. 18 towards the department store.
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
// https://www.geograph.org.uk/photo/6221774 (3 May 2019, looking south)
type House = Pick<BuildingDetail, 'id' | 'name' | 'view'> & {
  wall: string
  eaves: number
  roof: string
  frontEnd?: number
  shopTop: number
  threshold: number
  /** Backing for shallow displays. Deeper shops supply their own fitted room. */
  inside?: string
  passage?: { floor: number; head: number }
  street: (k: Kit, w: number) => void
} & ({ hipped: true; roofRise: number } | { hipped?: false; profile: [depthFraction: number, rise: number][] })

type Point = [number, number, number]
const distance = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

function roof(k: Kit, site: Feature, house: House, top: number) {
  const p = site.points
  const a = p[0],
    b = p[house.frontEnd ?? 1],
    c = p[p.length - 2],
    d = p[p.length - 1]
  const edge = ([x, z]: Vec2): Point => [x, top, z]
  const left = edge(a),
    right = edge(b),
    backRight = edge(c),
    backLeft = edge(d)
  const pitches: Pitch[] = []
  const station = (u: Vec2, v: Vec2, t: number, rise: number): Point => [
    u[0] + t * (v[0] - u[0]),
    top + rise,
    u[1] + t * (v[1] - u[1]),
  ]
  // Both triangles of a pitch use the same eave as their UV origin.
  function slope(u: Point, v: Point, r: Point, l?: Point) {
    const dx = v[0] - u[0],
      dz = v[2] - u[2],
      length = Math.hypot(dx, dz)
    const uv = ([x, y, z]: Point): Vec2 => [
      ((x - u[0]) * dx + (z - u[2]) * dz) / length,
      Math.hypot(y - u[1], ((x - u[0]) * dz - (z - u[2]) * dx) / length),
    ]
    pitches.push([u, v, r])
    k.tri(u, v, r, house.roof, [uv(u), uv(v), uv(r)])
    if (l) {
      pitches.push([u, r, l])
      k.tri(u, r, l, house.roof, [uv(u), uv(r), uv(l)])
    }
  }
  if (house.hipped) {
    const front = station(a, b, 0.5, house.roofRise),
      back = station(d, c, 0.5, house.roofRise)
    for (const j of [0, 2] as const) {
      const delta = (back[j] - front[j]) * 0.21
      front[j] += delta
      back[j] -= delta
    }
    slope(left, right, front)
    slope(backRight, backLeft, back)
    slope(backLeft, left, front, back)
    slope(right, backRight, back, front)
  } else {
    // Heights near the centre of each plot in the 2019 survey resolve a
    // lower valley behind the street pitch and a second high ridge on
    // Nos. 19–22. Keep the rear roof within the mapped party walls.
    let l = left,
      r = right,
      t = 0
    // The north party walls of 19 and 23 have a slight change of
    // direction. Split the adjoining roof plane at that exact vertex.
    const bend = p[(house.frontEnd ?? 1) + 1]
    const length = distance(a, d),
      width = distance(b, bend) + distance(bend, c)
    const joint = distance(b, bend) / width
    const profile: [number, number][] = [[0, 0], ...house.profile, [1, 0]]
    if (joint < 1) {
      const i = profile.findIndex(([u]) => u >= joint)
      const [from, low] = profile[i - 1],
        [to, high] = profile[i]
      if (to > joint) profile.splice(i, 0, [joint, low + ((high - low) * (joint - from)) / (to - from)])
    }
    const rightAt = (u: number, h: number) =>
      u <= joint ? station(b, bend, u / joint, h) : station(bend, c, (u - joint) / (1 - joint), h)
    for (const [u, h] of profile.slice(1)) {
      const nextL = station(a, d, u, h),
        nextR = rightAt(u, h)
      if (nextL[1] > l[1]) slope(l, r, nextR, nextL)
      else slope(nextR, nextL, l, r)
      const footL = station(a, d, t, 0),
        footR = rightAt(t, 0)
      const endL = station(a, d, u, 0),
        endR = rightAt(u, 0)
      if (l[1] > top) {
        k.tri(endL, footL, l, house.wall, [
          [length * u, top],
          [length * t, top],
          [length * t, l[1]],
        ])
        k.tri(footR, endR, r, house.wall, [
          [width * t, top],
          [width * u, top],
          [width * t, r[1]],
        ])
      }
      if (h > 0) {
        k.tri(endL, l, nextL, house.wall, [
          [length * u, top],
          [length * t, l[1]],
          [length * u, nextL[1]],
        ])
        k.tri(r, endR, nextR, house.wall, [
          [width * t, r[1]],
          [width * u, top],
          [width * u, nextR[1]],
        ])
      }
      l = nextL
      r = nextR
      t = u
    }
  }
  if (k.scope === 'district') roofProfiles.set(site, roofHeight(foundationLevel(site), pitches))
}

export function arcadeHouse(house: House): BuildingDetail {
  const { id, name, view, eaves, wall, shopTop, frontEnd = 1 } = house
  const roofRise = house.hipped ? house.roofRise : Math.max(...house.profile.map(([, h]) => h))
  return {
    id,
    name,
    view,
    eaves,
    wall,
    roofRise,
    roof: house.roof,
    mass(k, site) {
      const p = site.points
      const a = p[0],
        b = p[frontEnd],
        w = distance(a, b)
      const x = (a[0] + b[0]) / 2,
        z = (a[1] + b[1]) / 2,
        yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
      const floor = house.passage
        ? house.passage.floor - foundationLevel(site)
        : streetThreshold(k, id, { x, z, yaw }, house.threshold)
      const top = eaves + floor
      // Keep the intermediate vertices on the blind returns. The window
      // displays occupy real room behind the surveyed street line.
      for (let i = frontEnd; i < p.length; i++) {
        const u = p[i],
          v = p[(i + 1) % p.length]
        // No. 25 has a through passage to the store behind the old house.
        const base =
          house.passage && i === p.length - 2
            ? house.passage.head - foundationLevel(site)
            : k.scope === 'district'
              ? wallFooting(u, v, foundationLevel(site), -0.16)
              : 0
        k.at((u[0] + v[0]) / 2, 0, (u[1] + v[1]) / 2, Math.atan2(u[1] - v[1], v[0] - u[0]), () => {
          k.box(0, (base + top) / 2, -0.072, distance(u, v) + 0.012, top - base, 0.144, wall)
        })
      }
      roof(k, site, house, top)
      k.at(x, floor, z, yaw, () => {
        k.box(0, (shopTop + eaves) / 2, -0.13, w, eaves - shopTop, 0.26, wall)
        if (!house.passage && house.inside) {
          k.box(0, shopTop / 2, -1.84, w - 0.46, shopTop, 0.12, house.inside)
          k.box(0, shopTop - 0.06, -0.9, w - 0.23, 0.12, 1.8, '#9b9283')
          k.box(0, -0.126, -0.88, w - 0.23, 0.28, 1.84, 'stone:#856f59')
          for (const s of [-1, 1])
            k.box(s * (w / 2 - 0.268), shopTop / 2, -0.972, 0.088, shopTop, 1.683, house.inside)
        }
        house.street(k, w)
      })
      return true
    },
  }
}

export const pale = 'portland:#e3d4b8',
  ivory = '#eeeae2',
  black = '#1f2128'
export const sides = [-1, 1]

export function sash(k: Kit, x: number, bottom: number, w: number, h: number, lights: 1 | 3, head: string) {
  const y = bottom + h / 2
  k.box(x, y, 0.012, w + 0.075, h + 0.06, 0.052, '#5b514c')
  sashWindow(k, x, y, 0.04, w, h, lights, ivory)
  k.box(x, bottom - 0.048, 0.093, w + 0.18, 0.096, 0.234, pale)
  k.box(x, bottom + h + 0.105, 0.021, w + 0.27, 0.203, 0.073, head)
}

export function dormer(k: Kit, x: number, y: number, w: number, rise: number, tile: string) {
  const h = 1.36
  k.at(x, y, -0.47, 0, () => {
    k.box(0, h / 2, -1, w, h, 2, 'slate:#696563')
    k.box(0, h / 2, 0.034, w, h, 0.074, ivory)
    k.box(0, h / 2, 0.077, w - 0.21, h - 0.17, 0.04, 'glass:#495666')
    k.box(0, h / 2, 0.108, 0.056, h - 0.17, 0.048, ivory)
    k.box(0, 0.026, 0.075, w + 0.1, 0.091, 0.16, ivory)
    k.tri([-w / 2, h, 0.057], [w / 2, h, 0.057], [0, h + rise, 0.057], ivory)
    const slope = Math.atan2(rise, w / 2)
    for (const s of sides) {
      const side = Math.hypot(rise, w / 2)
      k.box((s * w) / 4, h + rise / 2, -0.94, side + 0.17, 0.09, 2.2, tile, 0, 0, -s * slope)
      k.box((s * w) / 4, h + rise / 2 - 0.052, 0.141, side + 0.13, 0.099, 0.068, ivory, 0, 0, -s * slope)
    }
    k.box(0, h - 0.026, 0.113, w + 0.1, 0.098, 0.093, ivory)
  })
}

export function chimney(k: Kit, x: number, top: number, z: number, brick: string) {
  k.box(x, top - 1.58, z, 0.72, 3.16, 1.21, brick)
  for (const y of [top - 0.34, top - 0.07]) k.box(x, y, z, 0.85, 0.127, 1.35, 'stone:#877461')
  for (const d of [-0.39, 0, 0.39]) k.cyl(x, top + 0.218, z + d, 0.102, 0.127, 0.44, '#975843', 8)
}

// A single plane of glass over the bay, including its door. Keep the
// lower frames and handles on the pavement side of the glass.
export function shopGlass(k: Kit, x: number, w: number, h: number, frame: string, base = 0.27) {
  k.box(x, h / 2, 0.009, w, h, 0.018, 'plateGlass:#a1b7be')
  k.box(x, (base - 0.19) / 2, 0.035, w, base + 0.19, 0.148, frame)
  k.box(x, base, 0.082, w, 0.061, 0.102, frame)
  for (const s of sides) k.box(x + s * (w / 2 - 0.054), h / 2, 0.057, 0.108, h, 0.154, frame)
}

export function shopDoor(k: Kit, x: number, w: number, h: number, frame: string, handle = 'metal:#baaa88') {
  for (const s of sides) k.box(x + s * (w / 2 - 0.052), h / 2, 0.072, 0.104, h, 0.109, frame)
  k.box(x, h - 0.048, 0.068, w, 0.096, 0.12, frame)
  k.box(x, 0.135, 0.078, w, 0.218, 0.125, frame)
  k.box(x, -0.025, 0.083, w, 0.144, 0.256, 'stone:#958882')
  const u = x + w / 2 - 0.164
  k.rod(u, 0.843, 0.213, u, 1.532, 0.213, 0.023, handle)
  for (const y of [0.883, 1.492]) k.rod(u, y, 0.074, u, y, 0.213, 0.021, handle)
}

// A segment of masonry or moulding with a genuinely curved inner edge.
export function arch(
  k: Kit,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  band: number,
  tint: string
) {
  const point = (a: number, d: number): Point => [x + (rx + d) * Math.cos(a), y + (ry + d) * Math.sin(a), z]
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    k.tri(point(a, 0), point(a, band), point(b, band), tint)
    k.tri(point(a, 0), point(b, band), point(b, 0), tint)
  }
}

export function fan(k: Kit, x: number, y: number, z: number, rx: number, ry: number, tint: string) {
  const point = (a: number): Point => [x + rx * Math.cos(a), y + ry * Math.sin(a), z]
  for (let i = 0; i < 12; i++)
    k.tri([x, y, z], point((i * Math.PI) / 12), point(((i + 1) * Math.PI) / 12), tint)
}
