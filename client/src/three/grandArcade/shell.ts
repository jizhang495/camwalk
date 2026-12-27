import type { Vec2 } from '../../geo'
import {
  arcadeDoor,
  arcadeFloor,
  arcadeFrontLevel,
  arcadeLobbyDeck,
  arcadeSoffit,
  arcadeYaw,
  doorGuard,
  doorHalf,
  doorHalfDepth,
  doorHead,
  doorSide,
  hallEnd,
  hallHalf,
  hallOpening,
  hallPoint,
  hallStart,
  hallStop,
  hallYaw,
  lobbyDepth,
  lobbyWidth,
} from '../arcadePlan'
import { rigid, type Kit } from '../kit'

const limestone = 'portland:#f6d8ac',
  plinth = 'stone:#8e7869',
  bronze = 'metal:#413a35',
  satin = 'metal:#c6b79f',
  dark = '#25242a'
const ceiling = arcadeFrontLevel() + arcadeSoffit - arcadeFloor

// The central pair and two singles share one bronze transom. The slim
// glass screens between openings protect the leaves when fully open.
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
function doors(k: Kit) {
  const depth = 2 * doorHalfDepth
  const head = ceiling - doorHead
  const edge = doorHalf + doorGuard.width
  k.box(0, doorHead + head / 2, 0, 2 * lobbyWidth, head, depth, bronze)
  k.box(0, doorHead + head / 2 + 0.032, 0, 2 * edge - 0.072, head - 0.098, depth + 0.022, '#131823')
  for (const side of [-1, 1]) {
    const width = lobbyWidth - edge
    k.box(
      side * (edge + width / 2),
      doorHead + head / 2 + 0.032,
      0,
      width - 0.12,
      head - 0.098,
      depth + 0.01,
      'glass:#67717a'
    )
    const x = side * (doorHalf + doorGuard.width / 2)
    k.box(x, doorHead / 2, 0, doorGuard.width, doorHead, 0.012, 'plateGlass:#c5dbe1')
    for (const u of [doorHalf + 0.046, edge - 0.046, doorSide + 0.046]) {
      const jamb = side * u
      const span = u < edge ? 0.118 : depth
      k.box(jamb, doorHead / 2, 0, 0.092, doorHead, span, bronze)
      k.box(jamb, doorHead / 2, 0, 0.017, doorHead, span + 0.009, satin)
    }
    k.box(x, 0.089, 0, doorGuard.width, 0.174, 0.094, bronze)
    const end = doorGuard.depth
    for (const u of [doorHalf + 0.12, edge - 0.12]) {
      const guard = side * u
      k.box(guard, doorHead / 2, end / 2, 0.012, doorHead - 0.26, end - 0.1, 'plateGlass:#c5dbe1')
      k.box(guard, doorHead / 2, end - 0.038, 0.069, doorHead, 0.076, bronze)
      k.box(guard, doorHead / 2, end, 0.025, doorHead, 0.007, satin)
      for (const y of [0.157, 1.046, doorHead - 0.052])
        k.box(guard, y, end / 2, 0.061, y > 1 && y < 2 ? 0.042 : 0.103, end - 0.02, bronze)
    }
    k.box(x, doorHead / 2, end - 0.032, doorGuard.width - 0.24, doorHead - 0.24, 0.012, 'plateGlass:#c5dbe1')
    k.box(x, 1.046, end - 0.032, doorGuard.width - 0.24, 0.042, 0.048, bronze)
    for (const v of [-0.011, end - 0.021])
      for (const j of [-1, 0, 1])
        k.box(x + j * 0.082, 1.472, v, 0.045, 0.045, 0.009, '#fff8e3', 0, 0, Math.PI / 4)
    for (const u of [doorHalf - 0.424, edge + 0.424])
      k.box(side * u, doorHead + 0.039, 0, 0.852, 0.056, depth + 0.034, satin)
    k.box(0, doorHead + 0.037, side * 0.151, 0.184, 0.061, 0.069, dark)
    for (const y of [0.166, 0.339]) k.box(0, doorHead + y, side * 0.137, 2.16, 0.009, 0.01, '#f6efd9')
    k.sign(
      0,
      doorHead + 0.252,
      side * 0.14,
      2.2,
      0.168,
      'GRAND ARCADE',
      'transparent',
      '#faf0dc',
      side > 0 ? 0 : Math.PI,
      { font: 'Georgia', height: 0.94, weight: 500, tracking: 0.026, pixelsPerMetre: 410 }
    )
  }
  k.sign(0, doorHead + 0.119, -0.14, 1.44, 0.073, 'SHOPPING CENTRE', 'transparent', '#fcf7e9', Math.PI, {
    font: 'Arial',
    tracking: 0.21,
    height: 0.95,
    weight: 600,
    pixelsPerMetre: 440,
  })
}

function passage(k: Kit) {
  const [startR, turnR, innerR, innerL, turnL, startL] = arcadeLobbyDeck
  // Use the same two trapezoids as the physics surface. The entrance mat
  // meets the patterned floor on the turn under the inner elevation.
  function face(a: Vec2, b: Vec2, c: Vec2, d: Vec2, y: number, tint: string) {
    const at = ([x, z]: Vec2): [number, number, number] => [x, y, z]
    k.tri(at(a), at(b), at(c), tint)
    k.tri(at(a), at(c), at(d), tint)
  }
  face(startL, startR, turnR, turnL, 0, 'aggregate:#655752')
  face(turnL, turnR, innerR, innerL, 0, 'aggregate:#655752')
  face(innerR, turnR, turnL, innerL, ceiling, '#f2e3ca')
  const from = lobbyDepth + doorHalfDepth
  const bend = 9.9
  k.at(arcadeDoor[0], 0, arcadeDoor[1], arcadeYaw, () => {
    k.at(0, 0, -lobbyDepth, 0, () => doors(k))
    k.box(0, ceiling + 0.067, -(7.005 + bend) / 2, 2 * lobbyWidth, 0.134, bend - 7.005, '#f2e3ca')
    // Thin metal threshold, then the ribbed inset beyond the swing.
    k.box(0, -0.01, -lobbyDepth, doorSide * 2, 0.032, 0.19, satin)
    for (let i = 0; i < 16; i++) k.box(0, 0.002, -from - i * 0.067, doorSide * 2, 0.004, 0.026, '#373434')
    for (const side of [-1, 1]) {
      for (const d of [7.51, 8.9, 10.32]) {
        k.cyl(side * 2.23, ceiling - 0.02, -d, 0.118, 0.118, 0.043, bronze, 8)
        k.cyl(side * 2.23, ceiling - 0.043, -d, 0.079, 0.079, 0.014, '!#fff2d3', 8)
      }
      k.box(
        side * (lobbyWidth + 0.046),
        ceiling / 2,
        -(from + bend) / 2,
        0.104,
        ceiling,
        bend - from,
        limestone
      )
      k.box(side * (lobbyWidth - 0.006), 0.359, -(from + bend) / 2, 0.042, 0.72, bend - from, plinth)
    }
  })
  for (const [a, b] of [
    [innerR, turnR],
    [turnL, innerL],
  ]) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1]
    const w = Math.hypot(dx, dz)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => {
      k.box(0, ceiling / 2, -0.069, w + 0.03, ceiling, 0.14, limestone)
      k.box(0, 0.359, -0.054, w + 0.041, 0.72, 0.153, plinth)
    })
  }
}

// A few opaque surfaces stay with the original district. Never expose the
// city terrain or sky through the hall while the interior is on its way.
function lining(k: Kit) {
  const w = 11.64,
    depth = hallEnd - hallStart,
    middle = -(hallStart + hallEnd) / 2
  // Keep the grout bed 6 mm below the stone and lap it under the mat
  // and the atrium paving so there is no open seam at a grazing angle.
  k.box(0, -0.064, middle, w, 0.116, depth + 0.6, '#917f6a')
  for (const side of [-1, 1]) k.box(side * (w / 2 + 0.061), 8.31, middle, 0.122, 16.71, depth, '#67584a')
  k.box(0, 16.63, middle, w, 0.139, depth, '#b6c9cf')
  k.box(0, (16.64 + ceiling) / 2, -hallStart + 0.072, w, 16.64 - ceiling, 0.14, limestone)
  const [l, r] = hallOpening
  for (const [a, b] of [
    [-w / 2, l],
    [r, w / 2],
  ]) {
    k.box((a + b) / 2, (ceiling + 0.84) / 2, -hallStart + 0.075, b - a, ceiling - 0.84, 0.15, limestone)
    k.box((a + b) / 2, 0.42, -hallStart + 0.075, b - a, 0.84, 0.15, plinth)
  }
  // The limit of this walk is visible even without the detail pack.
  // The tinted screen leaves a sightline through to the central atrium.
  k.box(0, 2.285, -hallStop - 0.036, hallHalf * 2, 4.57, 0.028, 'plateGlass:#b9d5d6')
  for (const y of [0.102, 1.015, 3.68])
    k.box(0, y, -hallStop - 0.04, hallHalf * 2, y < 1 ? 0.204 : 0.067, 0.08, bronze)
  for (let j = -5; j <= 5; j += 2)
    k.box((j * hallHalf) / 5, 2.28, -hallStop - 0.047, 0.056, 4.56, 0.094, bronze)
}

export function arcadeShell(k: Kit, foundation: number) {
  const [x, z] = hallPoint(0, 0)
  rigid(k, arcadeFloor, () => {
    k.at(0, k.scope === 'building' ? arcadeFloor - foundation : 0, 0, 0, () => {
      passage(k)
      k.at(x, 0, z, hallYaw, () => lining(k))
    })
  })
}
