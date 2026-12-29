import { Mesh, MeshStandardMaterial, PlaneGeometry, ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { paintedSheet, type Kit } from '../kit'
import { panel, sheet, stroke } from './botolphMasonry'
import { black } from '../regional/howardParts'

// No. 17, Trumpington Street. Fixed fittings from N Chadwick, 24 December 2021.
// https://www.geograph.org.uk/photo/7185745
const ivory = '#f2eddf'
const frame = 'metal:#b3ab92'

// Small pierced hoops atop the guard, with a short return into the sill.
export function sillGuard(k: Kit, x: number, sill: number, w: number) {
  const half = w / 2
  for (const v of [0.09, 0.22]) k.box(x, sill + v, 0.161, w + 0.027, 0.014, 0.014, black)
  for (const s of [-1, 1]) k.box(x + s * (half + 0.008), sill + 0.22, 0.08, 0.014, 0.014, 0.174, black)
  for (let i = 0; i <= 4; i++) {
    const u = x + (i / 4 - 0.5) * w
    panel(k, u, sill + 0.107, 0.167, 0.013, 0.22, black)
    if (sill < 4) continue
    const y = sill + 0.22
    // Flat iron strip, open at the base where it meets the rail.
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 6,
        b = ((j + 1) * Math.PI) / 6
      stroke(
        k,
        u + 0.073 * Math.cos(a),
        y + 0.084 * Math.sin(a),
        u + 0.073 * Math.cos(b),
        y + 0.084 * Math.sin(b),
        0.166,
        0.013,
        black
      )
    }
  }
}

export function wallTie(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.023, 0.098, 0.098, 0.046, black, 12, Math.PI / 2)
  k.cyl(x, y, 0.056, 0.071, 0.071, 0.023, 'metal:#4a4741', 12, Math.PI / 2)
  k.cyl(x, y, 0.074, 0.031, 0.031, 0.035, black, 6, Math.PI / 2)
}

export function lantern(k: Kit, x: number, y: number, reach = 0.34) {
  k.box(x, y + 0.24, 0.032, 0.083, 0.29, 0.072, black)
  k.box(x, y + 0.35, reach / 2, 0.027, 0.03, reach + 0.044, black)
  k.rod(x, y + 0.116, 0.055, x, y + 0.35, Math.min(0.37, reach - 0.02), 0.015, black, 5)
  k.cyl(x, y + 0.266, reach, 0.021, 0.178, 0.115, black, 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.335, reach, 0.023, 0.023, 0.12, black, 6)
  k.cyl(x, y + 0.069, reach, 0.15, 0.094, 0.276, 'plateGlass:#e3d7b8', 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.047, reach, 0.031, 0.037, 0.161, '#c3b596', 6)
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      k.rod(
        x + s * 0.067,
        y - 0.07,
        reach + t * 0.067,
        x + s * 0.107,
        y + 0.21,
        reach + t * 0.107,
        0.009,
        black,
        4
      )
  k.box(x, y - 0.084, reach, 0.16, 0.031, 0.16, black)
  k.cyl(x, y - 0.115, reach, 0.031, 0.008, 0.061, black, 6)
}

// One deferred print for both faces of both flags, another for the two
// framed boards. The letter spacing stays local to the cloth as it folds.
function print(cloth: boolean) {
  const { map, onBeforeRender } = paintedSheet(
    320,
    512,
    (ctx) => {
      ctx.fillStyle = cloth ? '#374442' : '#19362a'
      ctx.fillRect(0, 0, 320, 512)
      ctx.fillStyle = ctx.strokeStyle = ivory
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const line = (name: string, y: number, height: number) => {
        ctx.font = '500 ' + height + 'px Georgia, serif'
        ctx.fillText(name, 160, y, 268)
      }
      if (cloth) {
        ctx.lineWidth = 4
        ctx.strokeRect(27, 296, 266, 158)
        line('Hotel', 333, 54)
        line('du Vin', 379, 53)
        line('& Bistro', 420, 34)
      } else {
        line('Hotel du Vin', 174, 52)
        line('&', 249, 55)
        line('Bistro', 331, 56)
      }
    },
    { anisotropy: 12 }
  )
  const material = new MeshStandardMaterial({ map, roughness: cloth ? 0.88 : 0.57 })
  material.onBeforeRender = onBeforeRender
  return material
}

function flag(k: Kit, x: number, ink: MeshStandardMaterial) {
  k.at(x, 4.75, 0.08, -Math.PI / 2, () => {
    const pole = 4.6 * Math.SQRT1_2
    k.box(0.02, 0.02, 0, 0.2, 0.2, 0.09, black)
    k.rod(0, 0, 0, 0.24, 0.24, 0, 0.048, black, 6)
    k.rod(0.21, 0.21, 0, pole, pole, 0, 0.035, '#efeee8', 8)
    k.ball(pole, pole, 0, 0.055, 0.055, 0.055, '#efeee8')
    // The head sags between two short ties below the staff. Keep the
    // print level across the lower folds, as on the nearly horizontal hem.
    for (const u of [1.52, 2.56]) k.rod(u, u, 0, u, u - 0.18, 0, 0.008, black, 4)
    for (const side of [-1, 1]) {
      const cloth = new PlaneGeometry(1, 1, 9, 4)
      const pos = cloth.getAttribute('position'),
        uv = cloth.getAttribute('uv')
      for (let i = 0; i < pos.count; i++) {
        const t = 0.5 + side * pos.getX(i),
          h = 0.5 + pos.getY(i)
        const u = 1.52 + t * 1.04
        const foot = 0.14 + 0.035 * Math.cos(5 * t)
        const head = u - 0.18 - 0.11 * Math.sin(Math.PI * t)
        const y = foot + (head - foot) * h
        const pleat = 0.047 * Math.sin(13 * t + 1.2 * h) * (1 - h)
        pos.setXYZ(i, side * (u - 0.124 * t * (1 - h) - 2), y - 1.25, side * pleat)
        uv.setY(i, (y - 0.08) / 2.47)
      }
      cloth.computeVertexNormals()
      // Sign visibility reads the mesh's local +Z, not the vertex normals.
      // Turn the reverse print towards the south pavement in the transform.
      const face = new Mesh(cloth, ink)
      face.position.set(2, 1.25, side * 0.003)
      if (side < 0) face.rotation.y = Math.PI
      k.mountSign(face)
    }
  })
}

export function hotelFittings(k: Kit, from: number) {
  const enamel = print(false),
    fabric = print(true)
  for (const u of [19.7, 23.96]) {
    const x = u - from
    k.box(x, 2.33, 0.043, 1.146, 1.21, 0.083, black)
    for (const s of [-1, 1]) {
      k.box(x, 2.33 + s * 0.593, 0.056, 1.16, 0.044, 0.116, frame)
      k.box(x + s * 0.564, 2.33, 0.056, 0.032, 1.15, 0.116, frame)
    }
    const sign = new Mesh(new PlaneGeometry(1.077, 1.126), enamel)
    sign.position.set(x, 2.33, 0.09)
    k.mountSign(sign)
    lantern(k, x + (u < 22 ? 0.12 : -0.12), 3.18, 0.597)
  }
  for (const u of [20.05, 23.62]) flag(k, u - from, fabric)
}

// Raised serif lettering over the coach entrance. The dark, narrow sides
// occupy much of each letter when seen along the pavement. Units are cm.
export function bistroLetters(k: Kit, x: number, y: number) {
  const cast = (start: number, outline: Vec2[], ...holes: Vec2[][]) => {
    const rings = [outline, ...holes].map((path, i) => {
      const ring = path.map(([u, v]) => new Vector2(x + (start + u - 64) / 100, y + (v - 16) / 100))
      if (ShapeUtils.isClockWise(ring) === (i === 0)) ring.reverse()
      return ring
    })
    const points = rings.flat()
    const at = (p: Vector2, z = 0.059): [number, number, number] => [p.x, p.y, z]
    for (const [a, b, c] of ShapeUtils.triangulateShape(rings[0], rings.slice(1)))
      k.tri(at(points[a]), at(points[b]), at(points[c]), 'metal:#dfdacc')
    for (const ring of rings) {
      ring.forEach((p, i) => {
        const q = ring[(i + 1) % ring.length]
        sheet(k, at(p, 0), at(q, 0), at(q), at(p), 'metal:#645e54')
      })
    }
  }
  // B
  cast(
    0,
    [
      [0, 0],
      [16, 0],
      [21, 1],
      [24, 4],
      [25, 9],
      [24, 13],
      [21, 16],
      [17, 17],
      [21, 19],
      [23, 23],
      [23, 26],
      [21, 30],
      [16, 32],
      [0, 32],
      [0, 30],
      [4, 29],
      [4, 3],
      [0, 2],
    ],
    [
      [10, 3],
      [15, 3],
      [18, 5],
      [19, 9],
      [18, 13],
      [15, 15],
      [10, 15],
    ],
    [
      [10, 18],
      [14, 18],
      [17, 20],
      [18, 24],
      [17, 27],
      [14, 29],
      [10, 29],
    ]
  )
  // i
  cast(29, [
    [0, 0],
    [12, 0],
    [12, 2],
    [9, 3],
    [9, 22],
    [0, 20],
    [0, 18],
    [4, 18],
    [4, 3],
    [0, 2],
  ])
  cast(29, [
    [4, 27],
    [3, 30],
    [5, 32],
    [8, 32],
    [10, 30],
    [9, 27],
    [7, 26],
    [5, 26],
  ])
  // s
  cast(44, [
    [0, 0],
    [2, 1],
    [7, 0],
    [12, 0],
    [16, 2],
    [18, 6],
    [17, 10],
    [14, 13],
    [6, 16],
    [5, 19],
    [8, 20],
    [12, 19],
    [15, 15],
    [17, 15],
    [17, 22],
    [14, 21],
    [10, 22],
    [5, 22],
    [1, 19],
    [0, 15],
    [2, 11],
    [12, 6],
    [13, 4],
    [11, 2],
    [7, 2],
    [4, 4],
    [2, 8],
    [0, 8],
  ])
  // t
  cast(65, [
    [4, 19],
    [0, 19],
    [0, 21],
    [4, 24],
    [7, 29],
    [9, 29],
    [9, 22],
    [15, 22],
    [15, 19],
    [9, 19],
    [9, 6],
    [10, 3],
    [12, 3],
    [15, 5],
    [16, 3],
    [13, 0],
    [8, 0],
    [5, 2],
    [4, 5],
  ])
  // r
  cast(83, [
    [0, 0],
    [13, 0],
    [13, 2],
    [9, 3],
    [9, 14],
    [12, 18],
    [15, 16],
    [18, 16],
    [19, 19],
    [17, 22],
    [13, 22],
    [9, 18],
    [9, 22],
    [0, 20],
    [0, 18],
    [4, 18],
    [4, 3],
    [0, 2],
  ])
  // o
  const oval = (rx: number, ry: number) =>
    Array.from({ length: 14 }, (_, i): Vec2 => {
      const t = (i * Math.PI) / 7
      return [11 + rx * Math.cos(t), 11 + ry * Math.sin(t)]
    })
  cast(105, oval(11, 11), oval(5.6, 8.8))
}
