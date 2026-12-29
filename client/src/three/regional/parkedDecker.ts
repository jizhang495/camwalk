import { BufferGeometry, Color, Float32BufferAttribute, Matrix4 } from 'three'
import type { Vec2 } from '../../geo'
import { absolute, stamp, type Kit } from '../kit'
import {
  alloy,
  glass,
  panelTools,
  sides,
  trim,
  tyre as rubberTyre,
  wheelPanels,
  type Face,
  type Point,
} from '../life/vehiclePanels'

// Drummer Street, N Chadwick, 3 October 2020, CC BY-SA 2.0, for proportions:
// https://www.geograph.org.uk/photo/6922945. Short two-axle double-deckers,
// with estimated dimensions, plain paint and closed doors. No service implied.
// +Z faces the kerb, +X is the entrance side. Mirrors alone extend past 1.275 m.
type Berth = { centre: Vec2; yaw: number; variant: 'blue' | 'teal' }
const rear = -2.8,
  front = 2.5,
  track = 1.134,
  radius = 0.475
const paint = 0xffffff,
  rubber = 0x111a22,
  amber = 0xf5ad40

// Three shared stamps, including the traffic fleet's wheels. Small patches
// of lighter colour in the glass suggest sky above the darker seat backs.
function panels() {
  const xyz: number[] = [],
    rgb: number[] = []
  const colour = new Color()
  const add = (a: Point, b: Point, c: Point, d: Point, tint: number | number[]) => {
    const corners = [a, b, c, d]
    for (const i of c === d ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) {
      colour.setHex(typeof tint === 'number' ? tint : tint[i])
      xyz.push(...corners[i])
      rgb.push(colour.r, colour.g, colour.b)
    }
  }
  const finish = () => {
    const shape = new BufferGeometry()
    shape.setAttribute('position', new Float32BufferAttribute(xyz, 3))
    shape.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    shape.setAttribute('uv', new Float32BufferAttribute(new Float32Array((xyz.length / 3) * 2), 2))
    shape.computeVertexNormals()
    return shape
  }
  return { add, finish }
}

type Panels = ReturnType<typeof panelTools>

/** The same standby blind on both ends and the side facing the yard. */
function blind({ end, side, face }: Panels, direction: number, y: number, flank = false) {
  if (flank) side(-1.266, -1.88, 2.05, y, 0.37, rubber)
  else end(direction * 5.23, 0, 1.99, y, 0.37, rubber)
  // STANDBY on a 4 by 6 grid, sharing the body mesh and its slope.
  const letters = [
    ['400003434606'],
    ['0040', '2026'],
    ['06004046', '0343'],
    ['06004640'],
    ['06003041453606'],
    ['06003041423303', '3344453606'],
    ['002340', '2326'],
  ]
  const point = (u: number, v: number): Point => {
    const x = (u - 20) * 0.037,
      h = y + 0.185 + (3 - v) * 0.036
    return flank ? [-1.273, h, x - 1.88] : [direction * x, h, direction * 5.24]
  }
  for (const [i, paths] of letters.entries()) {
    for (const path of paths) {
      for (let j = 0; j < path.length - 2; j += 2) {
        const u = i * 6 + Number(path[j]),
          v = Number(path[j + 1])
        const dx = i * 6 + Number(path[j + 2]) - u,
          dy = Number(path[j + 3]) - v
        const half = 0.43 / Math.hypot(dx, dy)
        const du = -dy * half,
          dv = dx * half
        face(
          point(u + du, v + dv),
          point(u + dx + du, v + dy + dv),
          point(u + dx - du, v + dy - dv),
          point(u - du, v - dv),
          amber
        )
      }
    }
  }
}

function templates() {
  const body = panels(),
    fittings = panels(),
    tyre = panels()
  const panel: Face = (a, b, c, d, colour, patch) => {
    if (patch !== glass) {
      if (colour === paint) {
        // Muted skirt below the saloon, with the cleaner upper edge
        // picked out against the black rub strip.
        const tones = a[1] < 1.14 && c[1] === 1.14 ? [0xbabfc3, 0xbabfc3, paint, paint] : paint
        body.add(a, b, c, d, tones)
      } else fittings.add(a, b, c, d, colour)
      return
    }
    const cut = (u: Point, v: Point, t: number): Point => [
      u[0] + (v[0] - u[0]) * t,
      u[1] + (v[1] - u[1]) * t,
      u[2] + (v[2] - u[2]) * t,
    ]
    // Tinted side panes see the covered stands and the seats opposite.
    // Only a narrow band above them picks up the brighter open sky.
    const p = cut(a, d, 0.8),
      q = cut(b, c, 0.66)
    fittings.add(a, b, q, p, [0x081017, 0x121b20, 0x253338, 0x0b141c])
    fittings.add(p, q, c, d, [0x182227, 0x293a3c, 0x142028, 0x0c1721])
  }
  const parts = panelTools(panel)
  const { face, side, end } = parts
  const { band } = panelTools((a, b, c, d, tint) => {
    // Leave the lower sides open for the wheel wells. Only the final
    // roof and underside need caps.
    if (a[1] === 0.22 && a[0] === b[0] && a[1] !== c[1]) return
    if (a[1] === c[1] && a[1] > 0.22 && a[1] < 4.2) return
    panel(a, b, c, d, tint)
  })
  const section = (height: number): [number, number, number, number] => [height, 1.255, -5.21, 5.21]
  band(section(0.22), section(1.14), paint, 0.16)
  band(section(1.14), section(3.97), paint, 0.16)
  band(section(3.97), [4.12, 1.185, -5.15, 5.12], paint, 0.16)
  band([4.12, 1.185, -5.15, 5.12], [4.2, 1.02, -5.02, 4.98], 0x667779, 0.16)

  for (const s of sides) {
    // The sill follows the tyre over a recessed, dark inner arch.
    for (const [from, to] of [
      [-5.05, rear - 0.58],
      [rear + 0.58, front - 0.58],
      [front + 0.58, 5.05],
    ]) {
      side(s * 1.255, (from + to) / 2, to - from, 0.22, 0.92, paint)
      side(s * 1.262, (from + to) / 2, to - from, 0.22, 0.065, trim)
    }
    for (const z of [rear, front]) {
      side(s * 0.975, z, 1.16, 0.22, 0.92, rubber)
      const arc = (i: number, r: number, x: number): Point => [
        s * x,
        radius + r * Math.sin((i * Math.PI) / 8),
        z + s * r * Math.cos((i * Math.PI) / 8),
      ]
      for (const i of [0, 8]) {
        const a = arc(i, 0.58, 1.255),
          b = arc(i, 0.58, 0.975)
        const [p, q] = i === 0 ? [a, b] : [b, a]
        face([p[0], 0.22, p[2]], [q[0], 0.22, q[2]], q, p, rubber)
      }
      for (let i = 0; i < 8; i++) {
        const a = arc(i, 0.58, 1.255),
          b = arc(i + 1, 0.58, 1.255)
        const p = arc(i, 0.535, 1.275),
          q = arc(i + 1, 0.535, 1.275)
        face(a, b, [b[0], 1.14, b[2]], [a[0], 1.14, a[2]], paint)
        face(p, q, b, a, trim)
        face(arc(i, 0.535, 0.975), arc(i + 1, 0.535, 0.975), q, p, rubber)
      }
    }

    // The contrasting nose narrows below the cab. A fine blue-green
    // return at its edge runs down to the front wheel arch.
    const stripe = (z: number, y: number): Point => [1.26 * s, y, z]
    for (const [low, high, from, to] of [
      [0.285, 1.14, 3.81, 3.23],
      [1.14, 3.97, 3.23, 0.31],
    ]) {
      const a = stripe(from, low),
        b = stripe(5.05, low)
      const c = stripe(5.05, high),
        d = stripe(to, high)
      const p = stripe(from - 0.14, low),
        q = stripe(to - 0.14, high)
      if (s > 0) {
        face(b, a, d, c, 0x48682e)
        face(a, p, q, d, 0x207386)
      } else {
        face(a, b, c, d, 0x48682e)
        face(p, a, d, q, 0x207386)
      }
    }
    // Upholstery shows through the bottom of the panes, in front of
    // the narrow rail glints. Keep the layover empty of passengers.
    const seats = (z: number, y: number) => {
      for (const dz of [-0.27, 0.27]) {
        const at = (u: number, v: number): Point => [s * 1.271, y + v, z + dz - s * u]
        const h = dz < 0 ? 0.28 : 0.24
        fittings.add(
          at(-0.19, 0),
          at(0.19, 0),
          at(0.16, h),
          at(-0.15, h),
          [0x0a111a, 0x080f16, 0x183047, 0x192936]
        )
      }
    }
    side(s * 1.265, 0, 9.86, 2.77, 1.06, rubber)
    for (let i = 0; i < 8; i++) {
      const z = (i - 3.5) * 1.22
      side(s * 1.269, z, 1.149, 2.83, 0.952, trim, glass)
      seats(z, 2.83)
      side(s * 1.273, z, 1.15, 3.51, 0.027, trim)
      if (i % 3 === 0) side(s * 1.274, z + 0.1, 0.81, 3.71, 0.015, 0x658287)
      if (i > 1 && i < 7) side(s * 1.272, z, 1.07, 3.36, 0.039, 0x51603a)
    }
    side(s * 1.265, -0.61, 5.33, 1.14, 1.08, rubber)
    for (let i = 0; i < 4; i++) {
      const z = -2.575 + i * 1.31
      side(s * 1.269, z, 1.236, 1.195, 0.97, trim, glass)
      seats(z, 1.195)
      side(s * 1.273, z, 1.236, 1.92, 0.029, trim)
      side(s * 1.274, z + 0.42, 0.022, 1.42, 0.483, 0x967f44)
    }
    // Recessed engine intake, tilted slats, service lids and side markers.
    side(s * 1.264, -4.18, 0.65, 1.14, 0.92, rubber)
    for (let i = 0; i < 7; i++)
      side(s * 1.274, -4.18, 0.57, 1.21 + i * 0.123, 0.054, trim, undefined, s * 1.265)
    side(s * 1.264, 0, 9.94, 2.256, 0.026, 0x183847)
    side(s * 1.268, 0, 9.94, 2.724, 0.027, 0x42636d, undefined, s * 1.263)
    side(s * 1.265, -0.15, 4.13, 0.844, 0.024, 0x173542)
    for (const z of [-2.11, -0.7, 0.71, 1.81]) {
      side(s * 1.263, z, 0.016, 0.29, 0.555, 0x122b38)
      side(s * 1.273, z + 0.06, 0.084, 0.746, 0.034, trim)
    }
    for (const z of [-4.8, -1.85, 1.55, 4.86]) side(s * 1.274, z, 0.136, 0.41, 0.048, amber)
    // Mirrors, lamps and the end marker strips.
    end(5.012, s * 1.253, 0.292, 2.51, 0.057, trim)
    end(5.036, s * 1.325, 0.148, 2.16, 0.405, trim)
    end(4.985, s * 1.325, -0.129, 2.19, 0.345, alloy)
    side(s * 1.4, 5.01, 0.055, 2.16, 0.405, trim)
    end(5.222, s * 0.84, 0.44, 0.49, 0.264, rubber)
    end(5.235, s * 0.79, 0.282, 0.54, 0.151, 0xc7d3d4)
    end(5.235, s * 0.991, 0.065, 0.54, 0.151, amber)
    end(-5.222, s * 0.98, 0.17, 0.55, 0.647, trim)
    for (const y of [0.59, 0.79, 0.99]) end(-5.235, s * 0.98, 0.12, y, 0.14, y === 0.99 ? amber : 0xb32e22)
    end(s * 5.25, 0, 2.15, 0.245, 0.112, trim)
    for (const y of [0.245, 0.357]) {
      const dx = y === 0.245 ? -s * 1.075 : s * 1.075
      face([-dx, y, s * 5.25], [dx, y, s * 5.25], [dx, y, s * 5.21], [-dx, y, s * 5.21], trim)
    }
    for (const sideSign of sides) side(sideSign * 1.075, s * 5.23, 0.04, 0.245, 0.112, trim)
    end(s * 5.23, 0, 0.52, 0.419, 0.114, s > 0 ? alloy : 0xeeb837)
    blind(parts, s, 2.33)
  }

  blind(parts, 1, 2.31, true)
  // Entrance glazing sits below the top deck, opposite the cab.
  side(-1.263, 4.152, 1.547, 1.032, 1.197, rubber)
  side(-1.27, 4.152, 1.416, 1.094, 1.078, trim, glass)
  side(-1.274, 4.41, 0.041, 1.094, 1.078, rubber)
  side(-1.274, 4.152, 1.417, 1.91, 0.031, rubber)
  side(-1.267, 2.67, 0.285, 1.72, 0.33, trim)
  for (let i = 0; i < 4; i++) side(-1.271, 2.67, 0.209, 1.76 + 0.074 * i, 0.03, rubber)
  side(1.265, 4.12, 1.73, 0.241, 2.01, rubber)
  for (const z of [3.727, 4.513]) {
    side(1.269, z, 0.69, 0.5, 1.68, trim, glass)
    side(1.274, z, 0.69, 1.024, 0.049, trim)
    side(1.274, z + 0.21, 0.027, 0.58, 1.32, 0xb59c48)
  }
  side(1.273, 4.12, 1.55, 0.308, 0.062, alloy)

  for (const [z, y, h] of [
    [5.22, 0.88, 1.43],
    [5.22, 2.76, 1.11],
    [-5.22, 2.76, 1.11],
  ]) {
    end(z, 0, 2.14, y, h, rubber)
    end(z + Math.sign(z) * 0.009, 0, 2.032, y + 0.058, h - 0.115, trim, glass)
  }
  end(5.24, 0, 0.041, 2.79, 1.03, trim)
  for (const x of [-0.94, 0.035])
    face([x, 1.08, 5.24], [x + 0.86, 1.19, 5.24], [x + 0.86, 1.22, 5.24], [x, 1.11, 5.24], rubber)

  // Rounded screen above the engine, with a bank of louvres below.
  for (let i = 0; i < 12; i++) {
    const at = (j: number): Point => [
      0.91 * Math.cos((j * Math.PI) / 12),
      2.26 - 0.69 * Math.sin((j * Math.PI) / 12),
      -5.225,
    ]
    const centre: Point = [0, 2.26, -5.225]
    fittings.add(at(i), at(i + 1), centre, centre, [0x18252b, 0x18252b, 0x40515c])
  }
  for (let i = 0; i < 5; i++) end(-5.22, 0, 1.64, 1.16 + i * 0.075, 0.036, trim)
  // Dish the shared wheel behind a worn steel rim. Keep the original
  // tyre surface, track and ground contact unchanged.
  const pressed = ([x, y, z]: Point): Point => {
    const r = Math.hypot(y, z)
    return [x > 0 && r < 0.6 ? (r < 0.2 ? 0.235 : 0.145) : x, y, z]
  }
  wheelPanels((a, b, c, d, tint) => {
    const rim = Math.hypot(a[1], a[2]) > 0.6
    const metal = tint === alloy ? (rim ? 0x586061 : 0x35383a) : c === d ? 0x363b3d : 0x131819
    const tip = pressed(c)
    tyre.add(pressed(a), pressed(b), tip, c === d ? tip : pressed(d), tint === rubberTyre ? 0x17191a : metal)
  })
  return { shell: body.finish(), trim: fittings.finish(), wheel: tyre.finish() }
}

let shared: ReturnType<typeof templates> | undefined

/** Park on the apron, allowing each tyre its own contact on uneven ground. */
export function parkedDecker(k: Kit, { centre: [x, z], yaw, variant }: Berth, apron = -0.01) {
  const shapes = (shared ??= templates())
  absolute(k, () =>
    k.at(x, 0, z, yaw, () => {
      const ground = (u: number, v: number) => k.ground(u, v) + apron
      const a = ground(-track, rear),
        b = ground(track, rear)
      const c = ground(-track, front),
        d = ground(track, front)
      const pitch = (c + d - a - b) / (2 * (front - rear)),
        roll = (b + d - a - c) / (4 * track)
      const y = (a + b) / 2 - rear * pitch
      const body = new Matrix4().set(1, 0, 0, 0, roll, 1, pitch, y, 0, 0, 1, 0, 0, 0, 0, 1)
      stamp(k, shapes.shell, body, variant === 'blue' ? '#123f68' : '#204b45')
      stamp(k, shapes.trim, body)
      for (const [s, axle, contact] of [
        [-1, rear, a],
        [1, rear, b],
        [-1, front, c],
        [1, front, d],
      ]) {
        const wheel = new Matrix4().makeScale(s * radius, radius, s * radius)
        wheel.setPosition(s * track, contact + radius, axle)
        stamp(k, shapes.wheel, wheel)
      }
    })
  )
}
