import { terrainHeight } from '@camwalk/shared'
import { BufferGeometry, Color, Float32BufferAttribute, Matrix4 } from 'three'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { FarShape } from '../fittingDetail'
import { absolute, stamp, type Kit } from '../kit'
import { bicycle } from '../furniture'
import { paintVerges } from './birchVerges'
import { paintPosts } from './kerbPosts'
import {
  alloy,
  carPanels,
  driver,
  front,
  glass,
  paints,
  panelTools,
  rear,
  trim as surround,
  tyre as rubber,
  wheelPanels,
  type CarBody,
  type Face,
  type Point,
} from '../life/vehiclePanels'
import { paintBramptonSouth } from './bramptonSouth'
import { paintBramptonTrees } from './bramptonTrees'
import { paintCromwellTrees } from './cromwellTrees'
import { paintHobartTrees } from './hobartTrees'
import { paintLimes } from './limes'
import { paintCyprusTrees } from './cyprusTrees'
import { paintMaltaTrees } from './maltaTrees'
import { burleighStands, parkedCars } from './parkingPlan'
import { paintParkTerrace } from './parkTerrace'
import { forecourt, paintPark } from './vineryPark'
import { parkRoad } from './vineryParkPlan'

type Car = (typeof parkedCars)[number]
const hex = (paint: number) => '#' + paint.toString(16).padStart(6, '0')

// Reuse each body and the wheels across streets. Vertex colours let the trim carry
// a sky gradient and unlit reflector lenses without a separate material.
type Corners = [string, string, string, string]
type Panel = [Point, Point, Point, Point, string | Corners]
function shape(panels: Panel[], smooth = false) {
  const at: number[] = [],
    tint: number[] = [],
    color = new Color()
  for (const [a, b, c, d, paint] of panels) {
    const points = [a, b, c, d]
    if (typeof paint === 'string') color.set(paint || '#ffffff')
    for (const i of c === d ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) {
      if (typeof paint !== 'string') color.set(paint[i])
      at.push(...points[i])
      tint.push(color.r, color.g, color.b)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(at, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(tint, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(new Float32Array((at.length / 3) * 2), 2))
  // Blend adjacent bevels on the painted shell and tread, but keep the
  // sharp return from tread to sidewall and the flat faces of the trim.
  if (smooth) return toCreasedNormals(geometry)
  geometry.computeVertexNormals()
  return geometry
}
// At the kerb the dark gap above the tyre and the bevel of the alloy are
// more visible than the upper half of the inside cap, hidden in the body.
// Put its eight triangles just behind the wheel face as a recessed arch.
function roadWheel() {
  const tyre: Panel[] = []
  const arch = ([, y, z]: Point): Point => [0.26, y * 1.3 - 0.16, z * 1.15]
  wheelPanels((a, b, c, d, color) => {
    if (c === d && c[0] < 0 && a[1] + b[1] > 0) {
      const hub = arch(c)
      tyre.push([arch(b), arch(a), hub, hub, '#111316'])
    } else if (color === alloy) {
      const rim = Math.hypot(a[1], a[2]) > 0.6
      const edge = rim ? '#a1abad' : '#747f84'
      tyre.push([a, b, c, d, [edge, '#c0c6c5', '#434b52', '#2b3439']])
    } else if (color === rubber && a[0] > 0) {
      tyre.push([a, b, c, d, ['#1e2021', '#1e2021', '#323436', '#323436']])
    } else tyre.push([a, b, c, d, hex(color)])
  })
  const wheel = shape(tyre, true)
  wheel.userData.far = { geometry: shape(plainWheel()), error: 0.012 } satisfies FarShape
  return wheel
}
// Eight sides and no spokes, for a wheel some eighty metres away. The corners
// stand out as far as the sides stand in, 12 mm.
function plainWheel(): Panel[] {
  const at = (i: number, x: number, r: number): Point => [
    x,
    r * Math.cos((i * Math.PI) / 4),
    r * Math.sin((i * Math.PI) / 4),
  ]
  const cap: Point = [0.29, 0, 0]
  return Array.from({ length: 8 }, (_, i): Panel[] => {
    const rim = (r: number) => [at(i, 0.29, r), at(i + 1, 0.29, r)]
    const [a, b] = rim(1.04),
      [c, d] = rim(0.64)
    return [
      [at(i, -0.29, 1.04), at(i + 1, -0.29, 1.04), b, a, hex(rubber)],
      [a, b, d, c, hex(rubber)],
      [c, d, cap, cap, '#98a0a5'],
    ]
  }).flat()
}
// Follow the rake of each pane. A low, slightly oblique change in tone
// separates the darker cabin from the sky. Keep the side lights darker.
function glazing(body: Panel[], a: Point, b: Point, c: Point, d: Point) {
  const at = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ]
  const side = a[0] === b[0]
  const left = at(a, d, side ? 0.58 : 0.36)
  const right = at(b, c, side ? 0.19 : 0.11)
  body.push([a, b, right, left, ['#0e171b', '#122022', '#314344', '#172224']])
  if (side) {
    body.push([left, right, c, d, ['#1b2829', '#344648', '#55635e', '#192629']])
  } else {
    const l = at(a, d, 0.88)
    const r = at(b, c, 0.88)
    body.push([left, right, r, l, ['#192329', '#304044', '#768989', '#2b3d41']])
    body.push([l, r, c, d, ['#2b3d41', '#768989', '#344147', '#162024']])
  }
}

// One pair of swept, split headlamps and red lenses wrapping around
// the rear corners. Mirror the winding and its tints together.
function lenses(body: Panel[], side: number) {
  const lens = (a: Point, b: Point, c: Point, d: Point, tint: Corners) => {
    for (const p of [a, b, c, d]) p[0] *= side
    if (side > 0) body.push([a, b, c, d, tint])
    else body.push([b, a, d, c, [tint[1], tint[0], tint[3], tint[2]]])
  }
  lens(
    [0.47, 0.568, 2.198],
    [0.75, 0.545, 2.198],
    [0.75, 0.623, 2.198],
    [0.47, 0.585, 2.198],
    ['#4e5b64', '#76818a', '#dce1da', '#a6b0b5']
  )
  lens(
    [0.47, 0.585, 2.198],
    [0.75, 0.623, 2.198],
    [0.75, 0.685, 2.198],
    [0.47, 0.626, 2.198],
    ['#34414a', '#42505a', '#e1dec9', '#d9e2e3']
  )
  lens(
    [0.75, 0.545, 2.198],
    [0.88, 0.61, 2.078],
    [0.88, 0.69, 2.078],
    [0.75, 0.685, 2.198],
    ['#76818a', '#503829', '#c1844b', '#e1dec9']
  )
  lens(
    [0.75, 0.514, -2.198],
    [0.456, 0.552, -2.198],
    [0.456, 0.627, -2.198],
    [0.75, 0.665, -2.198],
    ['#851320', '#9c191c', '#fe5b51', '#ff9d85']
  )
  lens(
    [0.898, 0.548, -2.048],
    [0.75, 0.514, -2.198],
    [0.75, 0.665, -2.198],
    [0.898, 0.653, -2.048],
    ['#751620', '#851320', '#ff9d85', '#e93a33']
  )
}

function templates(profile: CarBody) {
  const body: Panel[] = []
  const detail: Face = (a, b, c, d, color, patch) => {
    if (patch === driver || patch === glass) glazing(body, a, b, c, d)
    else if (patch === front) body.push([a, b, c, d, ['#989d97', '#b5b9ae', '#dbdccc', '#bec0b8']])
    else if (patch === rear) {
      // On the hatch the yellow plate sits between the lenses.
      for (const p of [a, b, c, d]) p[1] += 0.095
      body.push([a, b, c, d, ['#997525', '#a6791e', '#d6a62a', '#d0a333']])
    } else if (color === alloy) body.push([a, b, c, d, ['#353c41', '#495258', '#c8cece', '#8e9ca1']])
    else {
      // Taper the dark surrounds of the corner lamps towards the grille
      // and tailgate, keeping a narrow gasket just outside each lens.
      if (color === surround && Math.abs(a[2]) > 2 && a[0] * b[0] > 0) {
        for (const p of [a, b]) if (Math.abs(p[0]) < 0.6) p[1] = 0.541
        for (const p of [c, d]) if (Math.abs(p[0]) < 0.6) p[1] = 0.643
      }
      body.push([a, b, c, d, hex(color)])
    }
  }
  const shell = panelTools((a, b, c, d, color) => {
    // Each band in carPanels is capped. Between the floor and roof
    // the 19 hidden caps can instead pay for the visible fittings.
    if (a[1] === c[1] && a[1] > 0.16 && a[1] < 1.465) return
    body.push([a, b, c, d, color === 0xffffff || color === 0xe4e4e4 ? '' : hex(color)])
  })
  const trim = panelTools(detail)
  carPanels(shell, trim, profile)
  // The registration panels are unlettered. Dark mounts and a thin
  // strip below the screen pick them out against pale bodywork.
  trim.end(2.193, 0, 0.568, 0.403, 0.143, 0x222529)
  trim.end(-2.19, 0, 0.568, 0.498, 0.143, 0x222529)
  trim.end(1.2, 0, 1.32, 0.917, 0.017, 0x121b1f, undefined, 1.174)
  for (const s of [-1, 1]) {
    trim.side(s * 0.853, -0.443, 0.123, 0.907, 0.431, 0x172026, undefined, s * 0.724)
    if (profile === 'estate') {
      // Low longitudinal rails above the long rear quarter lights.
      trim.side(s * 0.52, -0.73, 1.929, 1.462, 0.054, surround, undefined, s * 0.5)
      trim.side(s * 0.47, -0.73, -1.929, 1.462, 0.054, surround, undefined, s * 0.5)
      trim.side(s * 0.836, -1.29, 0.064, 0.923, 0.407, surround, undefined, s * 0.722)
    }
    lenses(body, s)
  }
  return {
    shell: shape(
      body.filter((panel) => !panel[4]),
      true
    ),
    trim: shape(body.filter((panel) => panel[4])),
  }
}
const panels: Partial<Record<CarBody, ReturnType<typeof templates>>> = {}
let sharedWheel: ReturnType<typeof roadWheel> | undefined

export function parkedCar(
  k: Kit,
  car: Pick<Car, 'centre' | 'yaw' | 'scale' | 'height' | 'paint'> & Partial<Car> & { body?: CarBody }
) {
  const {
    centre: [x, z],
    yaw,
    scale,
    height,
  } = car
  const s = Math.sin(yaw),
    c = Math.cos(yaw),
    base = hex(paints[car.paint])
  const ground = (u: number, v: number) => terrainHeight(x + u * c + v * s, z - u * s + v * c) - 0.009
  const track = 0.822,
    rear = -1.379 * scale,
    nose = 1.343 * scale
  const a = ground(-track, rear),
    b = ground(track, rear),
    p = ground(-track, nose),
    q = ground(track, nose)
  const slope = (p + q - a - b) / (2 * (nose - rear)),
    cross = (b + q - a - p) / (4 * track)
  const y = (a + b) / 2 - rear * slope
  const profile = car.body ?? 'hatch'
  const { shell, trim } = (panels[profile] ??= templates(profile))
  const wheel = (sharedWheel ??= roadWheel())
  absolute(k, () =>
    k.at(x, 0, z, yaw, () => {
      // The body leans with the road, across it and along it.
      const body = new Matrix4().set(1, 0, 0, 0, cross, height, scale * slope, y, 0, 0, scale, 0, 0, 0, 0, 1)
      stamp(k, shell, body, 'metal:' + base)
      stamp(k, trim, body)
      // Set every tyre on the asphalt, including across changes in grade.
      const radius = 0.303
      for (const side of [-1, 1])
        for (const axle of [rear, nose]) {
          const foot = ground(side * track, axle)
          stamp(
            k,
            wheel,
            new Matrix4()
              .makeScale(side * radius, radius, side * radius)
              .setPosition(side * track, foot + radius, axle)
          )
        }
    })
  )
}

const byWay = new Map<string, Car[]>()
for (const car of parkedCars) {
  if (!byWay.has(car.way)) byWay.set(car.way, [])
  byWay.get(car.way)!.push(car)
}
/** Everything a street file puts beside its kerbs. */
export function streetParking(k: Kit, id: string, index: number) {
  // Trees and verges are anchored to the same stretch of the road as the cars.
  paintLimes(k, id, index)
  paintHobartTrees(k, id, index)
  paintCromwellTrees(k, id, index)
  paintParkTerrace(k, id, index)
  if (index === 0) paintMaltaTrees(k, id)
  if (index === 0) paintCyprusTrees(k, id)
  paintBramptonTrees(k, id, index)
  paintBramptonSouth(k, id, index)
  if (id === parkRoad.id && index === parkRoad.segment) {
    paintPark(k)
    parkedCar(k, forecourt)
  }
  const cars = byWay.get(id)
  for (const car of cars ?? []) if (car.segment === index) parkedCar(k, car)
  paintVerges(k, id, index)
  paintPosts(k, id, index)
}
export function cycleStands(k: Kit) {
  const finish = '#4c5556'
  for (const [
    i,
    {
      centre: [x, z],
      yaw,
      bike,
    },
  ] of burleighStands.entries())
    k.at(x, 0, z, yaw, () => {
      const u = bike ? -0.095 : 0
      for (const side of [-1, 1]) {
        const v = side * 0.406
        k.rod(u, -0.073, v, u, 0.76, v, 0.032, finish, 8)
        k.rod(u, 0.76, v, u, 0.834, side * 0.328, 0.032, finish, 8)
      }
      k.rod(u, 0.834, -0.344, u, 0.834, 0.344, 0.032, finish, 8)
      if (bike)
        k.at(0.108, 0, 0, i === 0 ? 0.044 : Math.PI - 0.056, () =>
          bicycle(k, i === 0 ? '#317470' : '#572e32', i === 0)
        )
    })
}
