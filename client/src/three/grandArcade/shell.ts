import type { Vec2 } from '../../geo'
import {
  arcadeDoor,
  arcadeFloor,
  arcadeFrontLevel,
  arcadeLobbyDeck,
  arcadeSoffit,
  arcadeYaw,
  doorHalf,
  doorHalfDepth,
  doorHead,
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

// Leave the central leaves open. Retain the narrow steel profiles,
// protective rails and bands of markings on the glazed sidelights.
// https://www.geograph.org.uk/photo/6947479
function doors(k: Kit) {
  const depth = 2 * doorHalfDepth
  const head = ceiling - doorHead
  k.box(0, doorHead + head / 2, 0, 2 * lobbyWidth, head, depth, bronze)
  k.box(0, doorHead + head / 2, 0, 2.92, head - 0.045, depth + 0.022, dark)
  for (const side of [-1, 1]) {
    const width = lobbyWidth - doorHalf
    const x = side * (doorHalf + width / 2)
    k.box(x, doorHead / 2, 0, width, doorHead, 0.012, 'plateGlass:#c5dbe1')
    k.box(x, doorHead + head / 2, 0, width - 0.09, head - 0.12, depth + 0.01, 'glass:#c2d6d9')
    for (const offset of [0.046, width - 0.046]) {
      const jamb = side * (doorHalf + offset)
      k.box(jamb, doorHead / 2, 0, 0.092, doorHead, depth, bronze)
      k.box(jamb, doorHead / 2, 0, 0.029, doorHead, depth + 0.019, satin)
    }
    for (const y of [0.084, 0.919, 2.744]) k.box(x, y, 0, width, y < 0.1 ? 0.16 : 0.063, 0.129, bronze)
    for (let j = -4; j <= 4; j++)
      k.box(x + 0.131 * j, 1.472, 0, 0.046, 0.046, 0.018, '#fff8e3', 0, 0, Math.PI / 4)
    for (const face of [-1, 1]) {
      const u = side * (doorHalf + 0.19)
      k.rod(u, 0.833, face * 0.101, u, 1.532, face * 0.101, 0.021, satin, 8)
      for (const y of [0.87, 1.495]) k.box(u, y, face * 0.053, 0.033, 0.036, 0.095, satin)
    }
    k.sign(
      0,
      doorHead + 0.372,
      side * 0.14,
      2.53,
      0.323,
      'GRAND ARCADE',
      'transparent',
      '#faf0dc',
      side > 0 ? 0 : Math.PI,
      { font: 'Arial', height: 0.85, weight: 600, tracking: 0.045, pixelsPerMetre: 410 }
    )
    k.box(0, doorHead + 0.636, side * 0.152, 0.284, 0.071, 0.06, dark)
  }
  k.sign(0, doorHead + 0.16, -0.14, 1.84, 0.108, 'SHOPPING CENTRE', 'transparent', '#fcf7e9', Math.PI, {
    font: 'Arial',
    tracking: 0.24,
    height: 0.92,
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
    k.box(0, -0.01, -lobbyDepth, doorHalf * 2, 0.032, 0.19, satin)
    for (let i = 0; i < 16; i++) k.box(0, 0.002, -from - i * 0.067, doorHalf * 2, 0.004, 0.026, '#373434')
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
