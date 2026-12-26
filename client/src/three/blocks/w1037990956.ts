import * as T from 'three'
import type { Vec2 } from '../../geo'
import { paintedSheet, terrain, type Kit } from '../kit'
import {
  black,
  dormer,
  door,
  gutter,
  house,
  hung,
  iron,
  joinery,
  oldTile,
  pierced,
  pipe,
  plinth,
  stack,
  type Face,
  type Hole,
} from '../regional/kingStreetSouth'
import { championCorner, championCut as cut, championDoor, championId } from '../regional/kingStreetPlan'
import { plate } from '../regional/magdaleneRiver'
import { leaf } from '../regional/quaysideParts'
import { elevation } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The Champion of the Thames, 68 King Street, listed Grade II. Front, corner door and lettering
// follow photographs of 22 February 2008, 1 December 2019 and 28 July 2023.
// https://www.geograph.org.uk/photo/709704
// https://www.geograph.org.uk/photo/6768064
// https://www.geograph.org.uk/photo/7906500
// The back and its low wing are estimates.
const cream = 'paintedStock:#f1e8cc',
  wood = 'matte:#bb7636',
  green = 'enamel:#1f3a2f',
  gilt = '#d9bf78',
  brass = 'metal:#b08c42',
  /** The corner is cut back below this height. */
  lintel = 2.62
const sides = [-1, 1]

const words = [
  'THIS HOUSE is dedicated to those splendid',
  'FELLOWS who make DRINKING a pleasure',
  'who reach CONTENTMENT before CAPACITY',
  'and who, whatever the DRINK, can take it,',
  'hold it, enjoy it and STILL remain',
  'GENTLEMEN',
]
/** The curved board with its six gilt lines, round the corner of the first floor. */
function drum(k: Kit) {
  const r = 0.86,
    h = 1.24,
    // Wide enough to end inside both walls.
    span = 4.1,
    y = 3.78
  const { map, onBeforeRender } = paintedSheet(
    1852,
    656,
    (ctx) => {
      ctx.fillStyle = '#17352f'
      ctx.fillRect(0, 0, 1852, 656)
      ctx.fillStyle = gilt
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      words.forEach((line, i) => {
        ctx.font = '700 ' + (i === 5 ? 82 : 66) + 'px Georgia,serif'
        ctx.fillText(line, 926, 78 + i * 100, 1450)
      })
    },
    { anisotropy: 12 }
  )
  const material = new T.MeshStandardMaterial({ map, roughness: 0.45 })
  material.onBeforeRender = onBeforeRender
  // A sign is left out from behind its own front. Two halves keep the lines
  // in view along Milton's Walk, over a plain drum that is always there.
  k.cyl(0, y, 0, r - 0.012, r - 0.012, h, green, 24)
  for (const s of sides) {
    const half = new T.CylinderGeometry(r, r, h, 12, 1, true, -span / 4, span / 2),
      uv = half.getAttribute('uv')
    for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) + (s > 0 ? 1 : 0)) / 2)
    const mesh = new T.Mesh(half, material)
    mesh.rotation.y = (s * span) / 4
    mesh.position.y = y
    k.mountSign(mesh)
  }
  for (const s of sides) {
    k.cyl(0, y + s * (h / 2 + 0.03), 0, r + 0.03, r + 0.03, 0.07, green, 20)
    k.cyl(0, y + s * (h / 2 - 0.02), 0, r + 0.02, r + 0.02, 0.03, green, 20)
  }
}

/** The hanging sign: a sculler in a racing boat, drawn afresh. */
function rower(k: Kit, x: number) {
  const { map, onBeforeRender } = paintedSheet(512, 620, (ctx) => {
    ctx.fillStyle = '#4f8f8c'
    ctx.fillRect(0, 0, 512, 620)
    ctx.fillStyle = '#7fb3a8'
    ctx.fillRect(0, 0, 512, 250)
    ctx.fillStyle = '#17352f'
    ctx.fillRect(0, 520, 512, 100)
    ctx.lineCap = 'round'
    const line = (colour: string, width: number, ...p: number[]) => {
      ctx.strokeStyle = colour
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.moveTo(p[0], p[1])
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1])
      ctx.stroke()
    }
    line('#a4622c', 26, 40, 470, 250, 400, 470, 300)
    line('#e9d7b0', 10, 90, 260, 400, 440)
    line('#f0ece0', 52, 250, 350, 215, 240)
    line('#d9a680', 20, 225, 262, 290, 320, 320, 380)
    line('#d9a680', 22, 255, 360, 330, 330, 370, 350)
    ctx.fillStyle = '#d9a680'
    ctx.beginPath()
    ctx.arc(212, 185, 32, 0, 7)
    ctx.fill()
    ctx.strokeStyle = gilt
    ctx.lineWidth = 14
    ctx.strokeRect(12, 12, 488, 596)
  })
  const material = new T.MeshStandardMaterial({ map, roughness: 0.6 })
  material.onBeforeRender = onBeforeRender
  k.box(x, 3.7, 0.72, 0.05, 1.06, 0.88, green)
  for (const s of sides) {
    const mesh = new T.Mesh(new T.PlaneGeometry(0.84, 1.02), material)
    mesh.rotation.y = (s * Math.PI) / 2
    mesh.position.set(x + s * 0.028, 3.7, 0.72)
    k.mountSign(mesh)
  }
  k.box(x, 4.34, 0.62, 0.05, 0.05, 1.24, iron)
  k.rod(x, 4.72, 0.03, x, 4.36, 0.7, 0.018, iron, 6)
  k.rod(x, 4.02, 0.03, x, 4.32, 0.5, 0.018, iron, 6)
}

function lantern(k: Kit, x: number) {
  k.rod(x, 3.3, 0.02, x, 3.42, 0.42, 0.018, iron, 6)
  k.cyl(x, 3.5, 0.42, 0.09, 0.05, 0.1, brass, 6)
  k.cyl(x, 3.72, 0.42, 0.17, 0.1, 0.34, 'glass:#d8cfa8', 6)
  k.cyl(x, 3.93, 0.42, 0.05, 0.2, 0.1, brass, 6)
  k.ball(x, 4.02, 0.42, 0.035, 0.05, 0.035, brass)
}

/** Fluted pilaster under a small gabled cap. */
function pilaster(k: Kit, x: number, foot: number, w = 0.2) {
  k.box(x, (foot + 3) / 2, 0.07, w, 3 - foot, 0.14, wood)
  for (const s of sides) k.box(x + s * 0.045, 1.45, 0.145, 0.03, 1.9, 0.02, wood)
  k.box(x, foot + 0.16, 0.09, w + 0.05, 0.32, 0.18, wood)
  k.box(x, 2.5, 0.11, w + 0.04, 0.1, 0.2, wood)
  k.box(x, 2.78, 0.13, w + 0.06, 0.5, 0.24, wood)
  k.box(x, 3.04, 0.16, w + 0.12, 0.06, 0.32, wood)
  const e = w / 2 + 0.06
  for (const s of sides)
    k.box(x + (s * e) / 2, 3.12, 0.16, e * 1.2, 0.05, 0.32, 'metal:#3c4042', 0, 0, -s * 0.62)
  k.box(x, 3.1, 0.15, w * 0.8, 0.09, 0.3, wood)
}
function board(k: Kit, l: number, r: number, text: string) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, 2.75, 0.06, w, 0.4, 0.12, green)
  k.box(x, 2.985, 0.12, w, 0.07, 0.24, wood)
  k.box(x, 3.05, 0.15, w, 0.06, 0.32, wood)
  k.box(x, 3.095, 0.14, w, 0.03, 0.34, 'metal:#3c4042')
  k.box(x, 2.53, 0.08, w, 0.05, 0.16, wood)
  const lines = text.split('|')
  lines.forEach((line, i) =>
    k.sign(
      x,
      2.75 + 0.18 * ((lines.length - 1) / 2 - i),
      0.124,
      w - 0.1,
      0.33 / lines.length,
      line,
      'transparent',
      gilt,
      0,
      {
        border: false,
        height: lines.length > 1 ? 0.8 : 0.6,
        weight: 700,
        raised: true,
        pixelsPerMetre: 340,
      }
    )
  )
}
/** Etched panes between narrow clear lights, in a white frame. */
function pubWindow(k: Kit, { x, sill, w, h }: Hole) {
  const side = 0.42,
    top = 0.36,
    y = sill + h / 2
  k.box(x, y, -0.09, w, h, 0.02, 'glass:#3d454a')
  k.box(x, sill + (h - top) / 2, -0.074, w - 2 * side, h - top, 0.02, 'glass:#878d8c')
  k.box(x, sill + (h - top) / 2, -0.066, w - 2 * side - 0.3, h - top - 0.3, 0.02, 'glass:#6d7474')
  k.sign(x, sill + (h - top) * 0.6, -0.05, 0.62, 0.3, 'BAR', 'transparent', '#c3c8c4', 0, {
    border: false,
    pixelsPerMetre: 200,
  })
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.045), y, -0.05, 0.09, h, 0.1, joinery)
    k.box(x + s * (w / 2 - side), y, -0.05, 0.07, h, 0.09, joinery)
    k.box(x, y + s * (h / 2 - 0.045), -0.05, w, 0.09, 0.1, joinery)
  }
  k.box(x, sill + h - top, -0.05, w, 0.07, 0.09, joinery)
  k.box(x, sill - 0.05, 0.03, w + 0.1, 0.09, 0.2, green)
}

const quad: [Vec2, Vec2, Vec2, Vec2] = [championCorner, [469.9, -371.5], [469.2, -364.5], [478, -363.4]]
const [a, b, , d] = quad

function front(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2
  const left: Hole = { x: -2.62, sill: 0.92, w: 2.2, h: 1.56 },
    right: Hole = { x: 2.62, sill: 0.92, w: 2.1, h: 1.56 },
    entry: Hole = { x: 0, sill: base + 0.01, w: 0.98, h: grade(0) + 2.2 - base },
    upper: Hole[] = [
      { x: -2.5, sill: 3.5, w: 1.24, h: 1.22 },
      { x: 0.1, sill: 3.5, w: 0.72, h: 1.22 },
      { x: 2.65, sill: 3.45, w: 1.4, h: 1.3 },
    ]
  pierced(
    k,
    [
      [l + cut, base],
      [w / 2, base],
      [w / 2, 4.9],
      [l, 4.9],
      [l, lintel],
      [l + cut, lintel],
    ],
    [left, right, entry, ...upper],
    cream
  )
  k.at(cut / 2, 0, 0, 0, () => plinth(k, { ...f, w: w - cut }, [[-0.83 - cut / 2, 0.83 - cut / 2]], 0.38))
  pubWindow(k, left)
  pubWindow(k, right)
  hung(k, upper[0], 4, 2)
  hung(k, upper[1], 3, 2)
  hung(k, upper[2], 5, 2)
  // Left front, from the cut corner to its pilaster.
  // The board turns the corner over the door.
  board(k, l - 0.12, l + cut - 0.05, '& BEERS|BY THE BOTTLE')
  board(k, l + cut + 0.24, -1.52, 'CHAMPION OF THE THAMES')
  k.at(0, 0, 0, 0, () => {
    pilaster(k, l + cut + 0.08, grade(l + cut + 0.1))
    pilaster(k, -1.38, grade(-1.38))
  })
  board(k, 1.5, 3.76, 'GREENE KING')
  pilaster(k, 1.38, grade(1.38))
  pilaster(k, 3.88, grade(3.88))
  // Green door in a timber case under a steep pediment.
  const foot = grade(0)
  door(k, 0, foot, 0.98, foot + 2.2, green, { panels: 3, flap: true })
  for (const s of sides) {
    k.box(s * 0.62, (foot + 2.7) / 2, 0.08, 0.26, 2.7 - foot, 0.16, wood)
    k.box(s * 0.62, foot + 0.17, 0.1, 0.31, 0.34, 0.2, wood)
    k.box(s * 0.62, 2.5, 0.12, 0.31, 0.12, 0.22, wood)
    k.box(s * 0.44, 3.02, 0.17, 1.12, 0.1, 0.34, wood, 0, 0, -s * 0.62)
    k.box(s * 0.44, 3.085, 0.17, 1.16, 0.035, 0.38, 'metal:#3c4042', 0, 0, -s * 0.62)
    lantern(k, s * 1.12)
  }
  k.box(0, 2.42, 0.07, 1.0, 0.4, 0.14, wood)
  k.box(0, 2.68, 0.15, 1.7, 0.1, 0.32, wood)
  plate(
    k,
    [
      [-0.8, 2.72],
      [0.8, 2.72],
      [0, 3.3],
    ],
    [],
    wood,
    0.16
  )
  // Blackboards and the oval plaque beside the door.
  for (const s of sides) {
    k.box(s * 1.07, 1.62, 0.02, 0.34, 0.95, 0.04, green)
    k.box(s * 1.07, 1.62, 0.036, 0.28, 0.86, 0.02, '#2c2f2d')
  }
  k.cyl(-1.07, 2.5, 0.02, 0.15, 0.15, 0.03, '#94875c', 12, Math.PI / 2)
  gutter(k, w, 4.98)
  pipe(k, w / 2 - 0.14, 0.05, 4.8)
  k.box(3.05 + 1.3, 2.35, 0.05, 0.3, 0.3, 0.06, '#8c877b')
  rower(k, 4.15)
  dormers(k)
  // Tall blackened stack on the east gable, brown one shared with No. 66.
  stack(k, l + 0.55, -3.2, 6.6, 8.3, 0.8, 1.1, 0, 'paintedStock:#e6e2d6')
  stack(k, l + 0.55, -3.2, 8.2, 9.9, 0.74, 1.05, 3, 'stock:#8d8f90')
}
function dormers(k: Kit) {
  for (const x of [-2.55, 0.25, 2.95]) dormer(k, [x, 5.55, -0.36], 1.02, 1.05, 1.0, { rows: 2 })
}

export default {
  id: championId,
  name: 'Champion of the Thames',
  aliases: ['68 King Street'],
  view: [475.5, -377, 474.6, -370.9, 2.4],
  wall: cream,
  roof: 'slate:#8c6f5c',
  mass(k, site) {
    house(k, site, {
      quad,
      section: [
        [0, 4.9],
        [1.1, 6.95],
        [3.5, 7.9],
        [5.9, 6.95],
        [7, 4.9],
      ],
      roof: [oldTile],
      wall: cream,
      front: (f) => front(k, f),
      left: ({ w, base, grade }, ring) => {
        const foot = [...ring]
        // The street corner is on the right of this wall.
        foot.splice(1, 1, [w / 2 - cut, base], [w / 2 - cut, lintel], [w / 2, lintel])
        plate(k, foot, [], cream)
        k.box(-cut / 2, (base + 0.38) / 2, 0.012, w - cut, 0.38 - base, 0.03, black)
        board(k, w / 2 - 1.15, w / 2, 'BEST ALE|ON DRAUGHT')
        pilaster(k, w / 2 - 1.25, grade(w / 2 - 1.25))
        k.box(w / 2 - cut - 1.4, 2.0, 0.03, 0.36, 0.36, 0.05, '#5a5a55')
        // Coping up the gable.
        for (const [p, q] of [
          [ring[2], ring[3]],
          [ring[3], ring[4]],
        ])
          k.box(
            (p[0] + q[0]) / 2,
            (p[1] + q[1]) / 2 + 0.03,
            -0.06,
            Math.hypot(p[0] - q[0], p[1] - q[1]) + 0.08,
            0.12,
            0.26,
            '#d8d2c2',
            0,
            0,
            Math.atan2(p[1] - q[1], p[0] - q[0])
          )
      },
      right: true,
      back: ({ w }) => {
        plainPair(k, w)
      },
    })
    // The corner door on the diagonal, with the overhang closed above it.
    const [p, q] = championDoor(d, a, b)
    k.tri([p[0], lintel, p[1]], [q[0], lintel, q[1]], [a[0], lintel, a[1]], '#d9cfb2')
    // Flags run in under the overhang as far as the step, and cover the turf round the corner.
    if (k.scope === 'district')
      terrain(k, () =>
        k.convexGround(
          [[a[0] + 0.45, a[1] - 0.4], [q[0] + 0.05, q[1] - 0.4], q, p, [p[0] + 0.45, p[1] - 0.05]],
          -0.036,
          'flags:#d8d3c6'
        )
      )
    elevation(k, site, p, q, (w, base, grade) => {
      const hole: Hole = { x: 0, sill: base + 0.01, w: 0.86, h: grade(0) + 2.3 - base }
      pierced(
        k,
        [
          [-w / 2, base],
          [w / 2, base],
          [w / 2, lintel],
          [-w / 2, lintel],
        ],
        [hole],
        cream
      )
      door(k, 0, grade(0), 0.86, grade(0) + 2.3, green, { glazed: true, flap: false })
    })
    // The board stands on the ledge round the corner.
    const turn = Math.atan2(a[0] - (p[0] + q[0]) / 2, a[1] - (p[1] + q[1]) / 2)
    k.at(a[0], 0, a[1], turn, () => {
      k.at(0, 0, -0.42, 0, () => drum(k))
    })
    // Low wing in the yard behind.
    house(k, site, {
      quad: [
        [475.8, -363.9],
        [471.4, -364.2],
        [471, -360.2],
        [475.3, -359.9],
      ],
      section: [
        [0, 4.4],
        [4, 3],
      ],
      roof: [oldTile],
      wall: cream,
      over: 0,
      left: true,
      right: true,
      back: ({ grade }) => {
        door(k, -1, grade(-1), 0.85, grade(-1) + 2, green, { z: 0.03 })
        leaf(k, 0.8, 1.6, 0.03, 0.9, 1.1, 2, 2)
      },
    })
    return true
  },
} satisfies BuildingDetail

function plainPair(k: Kit, w: number) {
  for (const s of sides) leaf(k, s * w * 0.3, 3.9, 0.02, 0.85, 1.1, 3, 4)
}
