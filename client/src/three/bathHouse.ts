import { bathHouseRoom } from './bathHouseRoom'
import { laneLamp } from './blocks/laneWindows'
import { sashWindow } from './blocks/sashWindow'
import type { Kit } from './kit'
import type { Coat } from './regional/homeFinish'
import { paintWall, type Hole } from './regional/homeFronts'
import { panel, windowGlass } from './wallPanel'

// w149032883, 3 Bene’t Street. Txllxt TxllxT's undated View ENE
// (see the site record) looks past the private gate towards Spalding Hostel.
// The public threshold is z = 0. Measure x from the gate.
const both = [-1, 1]
const iron = 'enamel:#33393a'
const black = 'enamel:#393530'
const ivory = '#e9e4d7'
const sash = '#d4c6a9'
const brass = 'metal:#b18b4c'
const face = 0.166
const pane = 'plateGlass:#82939c'
// Mottled render under the sills and coping. Keep the plaster's metre
// repeat across the wall and let the street cast its own shadows.
const plaster: Coat = { tint: 'plaster:#f1f1ef', gain: 1, scale: 1 }

// Straight iron guards over the three upper sills. The taller, scrolled
// baskets at the near corner belong to No. 4, on the other side of the gate.
function guard(k: Kit, x: number, y: number, w: number) {
  const front = 0.492
  for (const h of [0.04, 0.155, 0.469]) {
    k.box(x, y + h, front, w, 0.028, 0.031, iron)
    for (const s of both) k.box(x + s * (w / 2 - 0.015), y + h, 0.327, 0.03, 0.028, 0.325, iron)
  }
  for (let j = 0; j <= 12; j++) {
    const u = x + (w - 0.03) * (j / 12 - 0.5)
    k.box(u, y + 0.237, front - 0.014, j % 6 ? 0.016 : 0.03, 0.476, 0.022, iron)
  }
}

// A three-light sash and two narrow fixed lights share a dark case.
function windowBay(k: Kit, { x, w, low, top }: Hole, upper: boolean) {
  const h = top - low,
    y = low + h / 2,
    centre = w * 0.55,
    side = (w - centre) / 2
  if (upper) sashWindow(k, x, y, 0.039, centre, h, 3, sash)
  else {
    // The centre sash and both sidelights look into the same taproom.
    k.box(x, y, 0.046, w - 0.06, h - 0.058, 0.006, pane)
    for (const s of both) {
      k.box(x + (s * centre) / 6, y, 0.065, 0.024, h, 0.034, sash)
      k.box(x, y + s * 0.24 * h, 0.066, centre, 0.026, 0.04, sash)
    }
    k.box(x, y, 0.074, centre, 0.065, 0.069, sash)
  }
  for (const s of both) {
    const u = x + (s * (centre + side)) / 2
    if (upper) windowGlass(k, u, y, 0.046, side, h, 3)
    // Keep the narrow ivory stile clear of the projecting outer case.
    for (const level of [-0.24, 0, 0.24])
      k.box(u - s * 0.016, y + h * level, 0.09, side - 0.082, level ? 0.027 : 0.061, 0.025, sash)
    k.box(u + s * (side / 2 - 0.065), y, 0.077, 0.039, h, 0.042, sash)
    k.box(x + (s * centre) / 2, y, 0.095, 0.048, h, 0.068, black)
    k.box(x + (s * w) / 2, y, 0.135, 0.086, h + 0.12, 0.143, black)
    k.box(x + s * (w / 2 + 0.036), y, 0.205, 0.026, h + 0.13, 0.043, iron)
    k.box(x, y + (s * h) / 2, 0.129, w - 0.085, 0.088, 0.177, black)
  }
  k.box(x, top + 0.052, 0.199, w + 0.17, 0.052, 0.106, iron)
  k.box(x, low - 0.052, 0.153, w + 0.173, 0.084, 0.277, iron)
  if (upper) guard(k, x, low - 0.039, w + 0.16)
}

function entrance(k: Kit, x: number) {
  // Keep the dark paired lights behind the stepped ivory surround.
  k.box(x, 0.014, 0.132, 1.37, 0.278, 0.26, 'honedStone:#736e63')
  const oak = '#302d29'
  k.box(x, 0.519, -0.167, 1.287, 0.738, 0.069, oak)
  k.box(x, 1.49, -0.167, 0.182, 1.235, 0.067, oak)
  k.box(x, 2.133, -0.167, 1.287, 0.09, 0.067, oak)
  k.box(x, 2.35, -0.167, 1.287, 0.336, 0.069, oak)
  for (const s of both) {
    k.box(x + s * 0.315, 0.522, -0.167, 0.432, 0.492, 0.096, '#211f1c')
    k.box(x + s * 0.315, 1.49, -0.167, 0.457, 1.217, 0.008, pane)
    k.box(x + s * 0.592, 1.49, -0.167, 0.106, 1.245, 0.068, oak)
    k.box(x + s * 0.647, 1.301, -0.065, 0.051, 2.321, 0.299, ivory)
    k.rod(x - 0.05, 0.963, -0.167 + s * 0.117, x - 0.05, 1.213, -0.167 + s * 0.117, 0.017, brass)
    for (const y of [0.963, 1.213])
      k.rod(x - 0.05, y, -0.167 + s * 0.03, x - 0.05, y, -0.167 + s * 0.117, 0.017, brass)
    const u = x + s * 0.728
    k.box(u, 1.309, 0.159, 0.186, 2.342, 0.237, ivory)
    k.box(u, 1.324, 0.279, 0.112, 2.06, 0.032, '#f5f0df')
    k.box(u - s * 0.081, 1.311, 0.305, 0.031, 2.013, 0.071, ivory)
    k.box(u, 0.236, 0.201, 0.222, 0.224, 0.214, ivory)
    k.box(u, 2.374, 0.226, 0.248, 0.094, 0.224, ivory)
    k.box(u + s * 0.119, 1.37, 0.204, 0.062, 2.46, 0.127, black)
  }
  k.box(x, 2.301, -0.05, 1.287, 0.224, 0.201, oak)
  panel(k, x, 2.301, 0.066, 1.143, 0.18, 'glass:#302f27')
  k.box(x, 2.188, 0.137, 1.283, 0.057, 0.19, ivory)
  k.box(x, 2.495, 0.198, 1.673, 0.177, 0.21, ivory)
  panel(k, x, 2.494, 0.306, 1.225, 0.124, black)
  k.box(x, 2.596, 0.219, 1.822, 0.071, 0.259, ivory)
  k.box(x, 2.658, 0.237, 1.875, 0.055, 0.327, iron)
}

// One sign between the first two guards. The green motif is simplified
// from the small patch visible above the name on the cream board.
function hangingSign(k: Kit, x: number) {
  const green = '#247845',
    cream = '#f4e7c2'
  k.box(x, 4.88, 0.199, 0.106, 0.427, 0.084, iron)
  k.rod(x, 4.902, 0.185, x, 4.902, 1.218, 0.029, iron)
  k.rod(x, 4.75, 0.215, x, 4.902, 0.451, 0.02, iron)
  k.rod(x, 4.882, 0.695, x, 5.081, 0.695, 0.019, iron)
  k.rod(x, 5.026, 0.612, x, 5.026, 0.78, 0.014, iron)
  for (const z of [0.46, 0.976]) k.rod(x, 4.9, z, x, 4.74, z, 0.017, iron)
  k.box(x, 4.274, 0.718, 0.088, 0.939, 0.741, cream)
  k.box(x, 4.76, 0.718, 0.139, 0.061, 0.871, iron)
  for (const s of both) {
    k.box(x, 4.274, 0.718 + s * 0.372, 0.113, 0.952, 0.037, green)
    k.at(x + s * 0.046, 4.274, 0.718, (s * Math.PI) / 2, () => {
      panel(k, 0, 0.364, 0.004, 0.665, 0.045, brass)
      panel(k, 0, -0.181, 0.004, 0.35, 0.025, brass)
      panel(k, 0, 0.005, 0.004, 0.058, 0.33, '#85542f')
      for (const side of [-1, 0, 1]) {
        const u = side * 0.076,
          v = side ? 0.074 : 0.169,
          z = side ? 0.009 : 0.014
        const rim = (a: number): [number, number, number] => [
          u + (side ? 0.075 : 0.094) * Math.cos(a),
          v + 0.128 * Math.sin(a),
          z,
        ]
        for (let i = 0; i < 8; i++)
          k.tri([u, v, z], rim((i * Math.PI) / 4), rim(((i + 1) * Math.PI) / 4), side ? green : '#2d8548')
      }
      k.sign(0, -0.379, 0.009, 0.708, 0.178, 'THE BATH HOUSE', green, cream, 0, {
        height: 0.56,
        border: false,
        pixelsPerMetre: 475,
      })
    })
  }
}

export function bathHouse(k: Kit, w: number) {
  const door = w * 0.486
  const holes: Hole[] = [{ kind: 'door', x: door, w: 1.287, low: 0.151, top: 2.489, deep: 0.128, lights: 1 }]
  for (const upper of [false, true]) {
    const axes = upper ? [0.239, 0.514, 0.797] : [0.213, 0.756]
    for (const axis of axes) {
      const opening: Hole = {
        kind: 'window',
        x: axis * w,
        w: upper ? 1.48 : 1.564,
        low: upper ? 3.901 : 1.048,
        top: upper ? 5.461 : 2.64,
        deep: 0.133,
        lights: 3,
      }
      holes.push(opening)
      windowBay(k, opening, upper)
    }
  }
  k.at(0, 0, face, 0, () =>
    paintWall(k, {
      w,
      base: 0.21,
      tops: [
        [0, 6.92],
        [w, 6.92],
      ],
      paint: () => plaster,
      holes,
      sills: 'plain',
    })
  )
  for (const s of both) {
    const end = s < 0 ? 0 : w
    k.at(end, 0, face / 2, (s * Math.PI) / 2, () => panel(k, 0, 3.565, 0, face, 6.71, plaster.tint))
    const jamb = door + s * 0.668
    k.box((jamb + end) / 2, -0.194, 0.094, Math.abs(end - jamb), 0.852, 0.198, iron)
  }
  k.box(w / 2, 6.889, 0.098, w + 0.021, 0.128, 0.278, iron)
  k.box(w / 2, 2.92, 0.107, w, 0.137, 0.263, iron)
  k.box(w / 2, 3.006, 0.211, w, 0.044, 0.108, black)
  bathHouseRoom(k, w, door)
  entrance(k, door)
  hangingSign(k, w * 0.335)
  k.sign(w * 0.54, 3.339, 0.193, 1.75, 0.338, 'BATH HOUSE', 'transparent', '#a87631', 0, {
    height: 0.91,
    border: false,
    tracking: 0.043,
    pixelsPerMetre: 480,
    raised: true,
  })
  // The larger lantern projects over the west pipe. The smaller lantern at
  // the far end is seen almost edge on, just clear of the third guard.
  laneLamp(k, 0.65, 4.657)
  const lamp = w - 0.92,
    fitting = 'metal:#252725'
  k.rod(lamp, 4.043, face, lamp, 4.102, 0.461, 0.026, iron)
  // The same tapers as laneLamp let both lanterns share their batches.
  k.cyl(lamp, 4.127, 0.461, 0.157, 0.145, 0.066, fitting, 4, 0, Math.PI / 4)
  k.cyl(lamp, 4.316, 0.461, 0.1952, 0.1056, 0.314, 'glass:#beb698', 4, 0, Math.PI / 4)
  k.cyl(lamp, 4.522, 0.461, 0.0544, 0.2416, 0.108, fitting, 4, 0, Math.PI / 4)
  // Two small pale fittings. The oblique photograph does not resolve any lettering.
  for (const [x, y] of [
    [1.119, 3.97],
    [6.608, 4.902],
  ]) {
    k.box(x, y, 0.237, 0.207, 0.22, 0.169, ivory)
    panel(k, x, y - 0.068, 0.324, 0.161, 0.022, black)
  }
  for (const x of [0.65, w - 0.44]) {
    k.cyl(x, 3.073, 0.242, 0.054, 0.054, 6.402, iron, 8)
    for (const y of [0.457, 2.79, 3.123, 4.719, 6.192]) {
      k.box(x, y, 0.194, 0.09, 0.048, 0.103, iron)
      k.cyl(x, y, 0.242, 0.072, 0.072, 0.074, iron, 8)
    }
  }
}
