import { terrainHeight } from '@camwalk/shared'
import { BufferGeometry, Color, Float32BufferAttribute, Matrix4 } from 'three'
import type { FarShape } from '../fittingDetail'
import { absolute, stamp, type Kit } from '../kit'
import { bicycle } from '../furniture'
import { paintVerges } from './birchVerges'
import { paintPosts } from './kerbPosts'
import {
  carPanels,
  driver,
  front,
  glass,
  paints,
  panelTools,
  rear,
  tyre as rubber,
  wheelPanels,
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

// Three shapes for the whole street. Vertex colours let the trim carry
// a sky gradient and unlit reflector lenses without a separate material.
type Corners = [string, string, string, string]
type Panel = [Point, Point, Point, Point, string | Corners]
function shape(panels: Panel[]) {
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
  geometry.computeVertexNormals()
  return geometry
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
  const left = at(a, d, side ? 0.44 : 0.26)
  const right = at(b, c, side ? 0.26 : 0.14)
  body.push([a, b, right, left, ['#141f24', '#1c292b', '#293b40', '#1a282a']])
  if (side) {
    body.push([left, right, c, d, ['#25373a', '#344648', '#4c5b62', '#2a363d']])
  } else {
    const l = at(a, d, 0.88)
    const r = at(b, c, 0.88)
    body.push([left, right, r, l, ['#263a40', '#42545a', '#5c7080', '#344b58']])
    body.push([l, r, c, d, ['#344b58', '#5c7080', '#2c3942', '#1b2932']])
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
    [0.47, 0.546, 2.198],
    [0.75, 0.533, 2.198],
    [0.75, 0.623, 2.198],
    [0.47, 0.585, 2.198],
    ['#4e5b64', '#76818a', '#dce1da', '#a6b0b5']
  )
  lens(
    [0.47, 0.585, 2.198],
    [0.75, 0.623, 2.198],
    [0.75, 0.685, 2.198],
    [0.47, 0.642, 2.198],
    ['#687579', '#91a3a9', '#e1dec9', '#d9e2e3']
  )
  lens(
    [0.75, 0.533, 2.198],
    [0.88, 0.568, 2.078],
    [0.88, 0.69, 2.078],
    [0.75, 0.685, 2.198],
    ['#76818a', '#905f32', '#e3c693', '#e1dec9']
  )
  lens(
    [0.75, 0.514, -2.198],
    [0.456, 0.544, -2.198],
    [0.456, 0.644, -2.198],
    [0.75, 0.665, -2.198],
    ['#802228', '#5e161a', '#b33b2e', '#d44836']
  )
  lens(
    [0.898, 0.548, -2.048],
    [0.75, 0.514, -2.198],
    [0.75, 0.665, -2.198],
    [0.898, 0.653, -2.048],
    ['#75171a', '#802228', '#d44836', '#ad3026']
  )
}

function templates() {
  const body: Panel[] = [],
    tyre: Panel[] = []
  const detail: Face = (a, b, c, d, color, patch) => {
    if (patch === driver || patch === glass) glazing(body, a, b, c, d)
    else if (patch === front) body.push([a, b, c, d, ['#989d97', '#b5b9ae', '#dbdccc', '#bec0b8']])
    else if (patch === rear) body.push([a, b, c, d, ['#997525', '#a6791e', '#d6a62a', '#d0a333']])
    else body.push([a, b, c, d, hex(color)])
  }
  const shell = panelTools((a, b, c, d, color) => {
    // Each band in carPanels is capped. Between the floor and roof
    // the 19 hidden caps can instead pay for the visible fittings.
    if (a[1] === c[1] && a[1] > 0.16 && a[1] < 1.465) return
    body.push([a, b, c, d, color === 0xffffff || color === 0xe4e4e4 ? '' : hex(color)])
  })
  const trim = panelTools(detail)
  carPanels(shell, trim)
  // The registration panels are unlettered. Dark mounts and a thin
  // strip below the screen pick them out against pale bodywork.
  trim.end(2.193, 0, 0.568, 0.403, 0.143, 0x222529)
  trim.end(-2.19, 0, 0.568, 0.403, 0.143, 0x222529)
  trim.end(1.2, 0, 1.32, 0.917, 0.017, 0x121b1f, undefined, 1.174)
  for (const s of [-1, 1]) {
    trim.side(s * 0.853, -0.443, 0.123, 0.907, 0.431, 0x172026, undefined, s * 0.724)
    lenses(body, s)
  }
  wheelPanels((a, b, c, d, color) => tyre.push([a, b, c, d, hex(color)]))
  const wheel = shape(tyre)
  wheel.userData.far = { geometry: shape(plainWheel()), error: 0.012 } satisfies FarShape
  return {
    shell: shape(body.filter((panel) => !panel[4])),
    trim: shape(body.filter((panel) => panel[4])),
    wheel,
  }
}
let panels: ReturnType<typeof templates> | undefined

export function parkedCar(
  k: Kit,
  car: Pick<Car, 'centre' | 'yaw' | 'scale' | 'height' | 'paint'> & Partial<Car>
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
  const { shell, trim, wheel } = (panels ??= templates())
  absolute(k, () =>
    k.at(x, 0, z, yaw, () => {
      // The body leans with the road, across it and along it.
      const body = new Matrix4().set(1, 0, 0, 0, cross, height, scale * slope, y, 0, 0, scale, 0, 0, 0, 0, 1)
      stamp(k, shell, body, base)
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
