import { masonry, opening, type Opening, panel, sash, sheet, stroke, trim } from './blocks/botolphMasonry'
import { jacks } from './blocks/benetCounters'
import { eagleDoor, eaglePassage, gelatoDoor } from './eaglePlan'
import { eagleRooms, pubDoor, pubGlass, shieldLights } from './eagleRooms'
import type { Kit } from './kit'

const stone = 'honedStone:#c8b99e'
const dark = 'enamel:#232323'
const blue = 'enamel:#204473'
const brass = 'metal:#b79a65'
const ashlar = 'portland:#f2e5d0'

// Runoff marks are concentrated above the passage and shop. Use the
// same ashlar UVs as the courses below, varying only the vertex light.
function weatheredCourse(k: Kit, w: number, low: number) {
  const span = Math.min(5.2, w),
    n = Math.ceil(span / 0.08)
  const top = 3.93
  if (w > span) panel(k, -span / 2, (low + top) / 2, 0, w - span, top - low, ashlar, 1, 0.73)
  let a = w / 2 - span,
    prev = 0.73
  for (let i = 1; i <= n; i++) {
    const b = w / 2 - span * (1 - i / n)
    const mottling = Math.sin(i * 2.23) * 0.093 + Math.cos(i * 0.58) * 0.075
    const stain = i === n ? 0.73 : 0.73 + mottling - (i % 13 === 0 ? 0.19 : 0)
    k.tri([a, low, 0], [b, low, 0], [b, top, 0], ashlar, undefined, [1, 1, stain])
    k.tri([a, low, 0], [b, top, 0], [a, top, 0], ashlar, undefined, [1, stain, prev])
    a = b
    prev = stain
  }
}

// Nos. 6–8 share the same two rows of sashes. Keep each half on its
// own mapped line, with the pub's outer box sign between the lights.
function front(k: Kit, w: number, base: number, doors: Opening[], bays: number[]) {
  const upper = bays.flatMap((x) => [opening(x, 1.12, 4.04, 6.13, 0.2), opening(x, 1.12, 7.29, 9, 0.2)])
  // Clear the end grain of the shared party wall without shifting either
  // threshold, the gate or any glazing out of its surveyed position.
  const coat = 0.033
  const centred = (o: Opening) => ({ ...o, x: o.x - w / 2, depth: o.depth + coat })
  k.at(w / 2, 0, coat, 0, () => {
    const lintel = Math.max(...doors.map((o) => o.head))
    masonry(k, w, base, lintel, ashlar, doors.map(centred), stone)
    weatheredCourse(k, w, lintel)
    masonry(k, w, 3.93, 10.05, 'render:#ece7d9', upper.map(centred), 'render:#dfd9c9')
  })
  for (const [i, o] of upper.entries()) {
    sash(k, o, ['#364454', '#425261', '#354154', '#46515c'][i % 4])
    // Side curtains behind the bars, with the dark bands visible on No. 6.
    for (const s of [-1, 1]) {
      const d = 0.115 + ((i * 7 + s + 1) % 5) * 0.04
      const x = o.x + s * ((o.w - d) / 2 - 0.074)
      const h = o.head - o.sill - 0.14
      const y = o.sill + h / 2 + 0.07
      panel(k, x, y, -0.193, d, h, '#a5a49b', 0.91, 0.48)
      for (const t of [-1, 1]) panel(k, x + t * d * 0.23, y, -0.189, d * 0.21, h, '#c2c2b5', 0.94, 0.58)
      for (const f of [0.32, 0.7]) panel(k, x, o.sill + h * f, -0.185, d, 0.033, '#635d53')
    }
  }
  k.box(w / 2, 9.74, 0.035, w, 0.15, 0.061, 'render:#e5dfce')
  k.box(w / 2, 10.04, -0.06, w, 0.084, 0.28, 'honedStone:#6a6458')
  k.rod(0, 3.87, 0.045, w, 3.87, 0.045, 0.013, dark)
}

function pubLight(k: Kit, { x, w, sill, head, depth }: Opening) {
  const h = head - sill,
    y = (head + sill) / 2
  panel(k, x, y, -depth, w, h, pubGlass)
  if (x > eagleDoor.x) shieldLights(k, x, sill, -depth - 0.055)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.042), y, -depth + 0.04, 0.084, h, 0.087, trim)
    panel(k, x, y + s * (h / 2 - 0.04), -depth + 0.038, w - 0.15, 0.08, trim)
    panel(k, x, y + s * h * 0.24, -depth + 0.026, w - 0.15, 0.023, trim)
  }
  panel(k, x, y, -depth + 0.021, 0.025, h - 0.12, trim)
  k.box(x, y, -depth + 0.049, w - 0.15, 0.062, 0.08, trim)
  k.box(x, sill - 0.046, -0.045, w + 0.074, 0.091, 0.303, stone)
}

function entrance(k: Kit, o: typeof eagleDoor) {
  k.at(o.x, 0, 0, 0, () => {
    pubDoor(k, o.depth)
    k.box(0, 0.07, -0.22, o.w, 0.15, 0.86, 'honedStone:#7b766c')
    for (const s of [-1, 1]) {
      k.box(0.72 * s, 1.67, 0.028, 0.205, 3.27, 0.146, stone)
      k.box((o.jamb + 0.047) * s, 1.6, -0.193, 0.094, 3.07, 0.412, trim)
      k.box(0.704 * s, 1.66, 0.108, 0.049, 3.3, 0.047, 'honedStone:#978466')
    }
    panel(k, 0, 2.969, -0.138, 1.13, 0.536, pubGlass)
    k.box(0, 2.67, -0.098, 1.16, 0.082, 0.103, trim)
    k.box(0, 3.393, 0.053, o.w, 0.296, 0.222, 'honedStone:#b7a380')
    k.sign(0, 3.391, 0.167, 1.187, 0.237, 'EAGLE', '#b7a380', '#f5e2ae', 0, {
      weight: 400,
      tracking: 0.23,
      raised: true,
      border: false,
      height: 0.99,
    })
    const { x, z, yaw, width, face } = o.leaf
    k.at(x, 0, z, yaw, () => {
      k.box(width / 2, 1.382, 0, width, 2.468, 0.071, '#47211b')
      k.box(width - 0.031, 1.16, face - 0.025, 0.055, 0.226, 0.05, brass)
    })
  })
}

function coachingPassage(k: Kit, o: typeof eaglePassage) {
  // The overlapping hostel wall limits the recess. Grade the brick returns
  // towards the shaded back, leaving room beside the folded gate leaf.
  const d = o.depth,
    r = o.w / 2
  k.at(o.x, 0, 0, 0, () => {
    panel(k, 0, 1.575, -d, o.w, 3.11, '#191311', 0.56, 0.16)
    k.box(0, 0.034, -0.332, o.w, 0.099, 1.086, 'setts:#a09990')
    for (const s of [-1, 1]) {
      const x = (r - 0.017) * s
      const a = s < 0 ? 3.1 : 0.08,
        b = s < 0 ? 0.08 : 3.1
      // Rotate the local UV plane with the return so the brick headers
      // keep their width all the way to the back of the passage.
      k.at(x, 0, 0, (-s * Math.PI) / 2, () =>
        sheet(k, [0, a, 0], [0, b, 0], [-s * d, b, 0], [-s * d, a, 0], 'stock:#ad916b', 0.65, 0.13)
      )
      k.box(x, 0.204, 0.058, 0.181, 0.319, 0.31, dark)
      k.box(x, 1.67, 0.01, 0.127, 2.659, 0.093, dark)
    }
    const { x, z, yaw, width, face } = o.leaf
    k.at(x, 0, z, yaw, () => {
      const leaf = '#391416'
      k.box(width / 2, 1.574, 0, width, 2.956, 0.072, leaf)
      for (const u of [0.08, width - 0.08]) k.box(u, 1.577, face - 0.02, 0.093, 2.95, 0.04, '#421113')
      for (const y of [0.158, 1.214, 2.993])
        k.box(width / 2, y, face - 0.021, width - 0.006, 0.106, 0.042, leaf)
      k.sign(width / 2, 1.963, 0.04, 0.95, 0.161, 'THE RAF BAR', leaf, '#967c52', 0, { border: false })
    })
    const rail = 'enamel:#983025'
    for (const z of [-0.12, -0.82]) k.rod(o.rail, 0.08, z, o.rail, 0.811, z, 0.024, rail)
    k.rod(o.rail, 0.811, -0.105, o.rail, 0.811, -d, 0.03, rail)
    k.box(0, 3.031, -0.014, o.w, 0.134, 0.164, dark)
  })
}

export function eagleFront(k: Kit, w: number, base: number) {
  const door = eagleDoor,
    passage = eaglePassage
  // Leave the independent blue plaque centred on the pier at local x=7.21.
  const lights = [0.621, 1.792, 3.071, 6.314, 8.236].map((x) =>
    opening(x, x < 4 ? 0.786 : 0.943, 0.841, 2.93, 0.185)
  )
  front(k, w, base, [...lights, door, passage], [0.959, 3.012, 5.014, 7.033, 9.041, 11.061])
  eagleRooms(k, lights)
  for (const o of lights) pubLight(k, o)
  entrance(k, door)
  coachingPassage(k, passage)
  for (const [a, b] of [
    [0, 3.72],
    [5.58, passage.x - passage.w / 2],
    [passage.x + passage.w / 2, w],
  ])
    k.box((a + b) / 2, 0.429, 0.046, b - a, 0.037, 0.054, stone)
  // Keep the lamp, its brackets and collars in the same streamed model.
  const lamp = w - 0.53,
    bronze = 'metal:#705241'
  for (const y of [4.92, 6.67]) k.cyl(lamp, y, 0.224, 0.152, 0.155, 0.14, bronze, 12)
  k.cyl(lamp, 5.79, 0.23, 0.109, 0.109, 1.67, '#fcf7e8', 18)
  for (const y of [4.849, 6.602]) {
    k.box(lamp, y, 0.056, 0.122, 0.298, 0.07, bronze)
    k.rod(lamp, y, 0.068, lamp, y, 0.229, 0.046, bronze)
    k.cyl(lamp, y, 0.224, 0.156, 0.157, 0.029, bronze, 12)
  }
  k.cyl(lamp, 4.801, 0.224, 0.123, 0.052, 0.083, bronze, 12)
  // Slacken the thinner wire below the two fixings over the passage.
  for (const [a, b, drop] of [
    [7.2, 9.1, 0.085],
    [9.1, 10.04, 0.321],
    [10.04, w, 0.047],
  ]) {
    const x = (i: number) => a + ((b - a) * i) / 6
    const y = (i: number) => 3.867 - (drop * i * (6 - i)) / 9
    for (let i = 0; i < 6; i++) stroke(k, x(i), y(i), x(i + 1), y(i + 1), 0.071, 0.016, dark)
  }
  k.cyl(0.063, 5, 0.06, 0.044, 0.044, 10.05, dark, 8)
  k.box(2.433, 1.787, 0.063, 0.431, 1.035, 0.116, dark)
  panel(k, 2.433, 1.787, 0.123, 0.358, 0.965, '#532426')
  for (let i = 0; i < 8; i++) panel(k, 2.433, 2.141 - i * 0.098, 0.127, i % 2 ? 0.242 : 0.184, 0.017, '#ad956e')
  k.cyl(5.722, 1.916, 0.061, 0.114, 0.114, 0.073, brass, 16, Math.PI / 2)
  k.cyl(5.722, 1.916, 0.105, 0.094, 0.094, 0.021, '#e5dbc0', 16, Math.PI / 2)
  // An approximation of the small green crest, distinct from the blue
  // plaque on the next pier. The lettering is too small to establish.
  for (const s of [-1, 1]) {
    stroke(k, 5.722, 1.859, 5.722 + s * 0.049, 1.952, 0.121, 0.017, '#486441')
    stroke(k, 5.722 + s * 0.029, 1.914, 5.722, 1.943, 0.121, 0.014, '#78915e')
  }
  panel(k, 5.722, 1.869, 0.124, 0.098, 0.014, '#7c3831')
  // The broad west grille and the small arched vent by the door are
  // both flush with the stone plinth.
  panel(k, 0.621, 0.243, 0.046, 0.436, 0.241, '#272321')
  for (let i = -3; i <= 3; i++) panel(k, 0.621 + i * 0.057, 0.243, 0.052, 0.014, 0.233, '#645b50')
  panel(k, 5.722, 0.202, 0.046, 0.185, 0.184, '#302c29')
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 8,
      b = ((i + 1) * Math.PI) / 8
    k.tri(
      [5.722, 0.294, 0.046],
      [5.722 + 0.0925 * Math.cos(a), 0.294 + 0.0925 * Math.sin(a), 0.046],
      [5.722 + 0.0925 * Math.cos(b), 0.294 + 0.0925 * Math.sin(b), 0.046],
      '#302c29'
    )
  }
  return door.x
}

// An openwork cone on both faces of the small navy blade sign.
function coneSign(k: Kit, x: number) {
  k.rod(x, 3.808, 0, x, 3.808, 0.864, 0.021, dark)
  k.box(x, 3.416, 0.451, 0.043, 0.673, 0.605, '#26253c')
  for (const u of [0.217, 0.685]) k.rod(x, 3.811, u, x, 3.74, u, 0.009, dark)
  for (const s of [-1, 1])
    k.at(x + 0.023 * s, 3.416, 0.451, (s * Math.PI) / 2, () => {
      const line = (a: number, b: number, c: number, d: number) => stroke(k, a, b, c, d, 0, 0.008, '#e6dec3')
      for (const t of [-1, 1]) {
        line(t * 0.083, 0.034, 0, -0.261)
        for (const f of [0.27, 0.52, 0.77]) line(t * f * 0.083, f * 0.295 - 0.261, -t * 0.083, 0.034)
      }
      line(-0.083, 0.034, 0.083, 0.034)
      for (const y of [0.085, 0.181])
        for (let i = 0; i < 16; i++) {
          const a = (i * Math.PI) / 8,
            b = ((i + 1) * Math.PI) / 8
          line(0.09 * Math.cos(a), y + 0.068 * Math.sin(a), 0.09 * Math.cos(b), y + 0.068 * Math.sin(b))
        }
    })
}

export function gelatoFront(k: Kit, w: number, base: number) {
  const door = gelatoDoor
  const display = opening(2.33, 1.394, 0.491, 2.93, 0.636)
  front(k, w, base, [door, display], [0.642, 2.336])
  // The narrower shop projects beyond the hostel's footprint.
  k.box(w / 2, 9.782, -0.619, w, 0.529, 1.222, 'render:#e9e2d4')
  coneSign(k, 1.375)
  for (const o of [door, display]) {
    const h = o.head - o.sill,
      y = (o.head + o.sill) / 2
    if (o === door) panel(k, o.x, y, -o.depth, o.w, h, 'plateGlass:#9aafbb')
    for (const s of [-1, 1]) {
      k.box(o.x + s * (o.w / 2 - 0.045), y, -0.088, 0.09, h, 0.099, blue)
      const bead = o === door ? door.jamb + 0.016 : o.w / 2 - 0.093
      k.box(o.x + s * bead, y, -0.126, 0.032, h, 0.073, 'enamel:#30588b')
      k.box(o.x, y + s * (h / 2 - 0.044), -0.1, o.w - 0.17, 0.088, 0.106, blue)
    }
  }
  for (const x of [0.105, 1.42]) {
    panel(k, x, 1.42, 0.041, 0.172, 0.32, '#efe9dc')
    for (let i = 0; i < 6; i++) panel(k, x, 1.52 - i * 0.033, 0.044, i % 2 ? 0.122 : 0.098, 0.008, '#9c9383')
  }
  k.box(door.x, 0.062, -0.297, door.w, 0.122, 0.839, stone)
  k.box(door.x, 2.304, -0.113, 0.864, 0.117, 0.166, blue)
  panel(k, door.x, 2.608, -0.141, 0.86, 0.501, dark)
  k.sign(door.x, 2.608, -0.12, 0.812, 0.391, 'Jack’s Gelato', 'transparent', '#e6d8b9', 0, {
    font: 'Segoe Print, cursive',
    weight: 300,
    border: false,
    height: 0.265,
    pixelsPerMetre: 460,
  })
  k.cyl(1.445, 0.192, 0.156, 0.147, 0.113, 0.391, '#a37d52', 9)
  for (let j = -4; j <= 4; j++) {
    const x = 1.445 + j * 0.061
    const y = 1.139 - Math.abs(j) * 0.117
    k.tri([1.387, 0.383, 0.162], [1.513, 0.383, 0.158], [x, y, 0.232], j % 2 ? '#648242' : '#415332')
    k.tri([1.404, 0.435, 0.181], [x, y, 0.232], [x - 0.089, y - 0.128, 0.223], '#72894d')
  }
  const leaf = door.leaf
  k.at(door.x + leaf.x, 0, leaf.z, leaf.yaw, () => {
    k.at(leaf.width / 2, 0, 0.036, 0, () =>
      masonry(k, leaf.width, 0.138, 2.21, blue, [opening(0, leaf.width - 0.121, 0.602, 2.118, 0.072)], blue)
    )
    panel(k, leaf.width / 2, 1.36, 0.04, leaf.width - 0.121, 1.516, 'plateGlass:#758b9b')
    k.box(leaf.width - 0.052, 1.12, leaf.face - 0.0365, 0.036, 0.228, 0.073, brass)
  })
  jacks(k)
  const x = display.x
  k.box(x, 0.448, -0.034, display.w + 0.097, 0.085, 0.321, stone)
  panel(k, x, 0.868, -0.157, 1.231, 0.567, 'plateGlass:#647984')
  k.box(x, 0.703, -0.276, 1.215, 0.288, 0.183, '#497474')
  k.box(x, 0.869, -0.33, 1.244, 0.056, 0.408, '#c3a57e')
  for (const y of [1.154, 1.737, 2.296]) k.box(x, y, -0.117, 1.246, 0.052, 0.078, blue)
  for (const s of [-1, 1]) k.box(x + s * 0.207, 2.293, -0.114, 0.027, 1.106, 0.058, blue)
  panel(k, x, 2.292, -0.157, 1.235, 1.145, 'plateGlass:#768c99')
  panel(k, x, 1.429, -0.157, 1.231, 0.558, 'plateGlass:#647984')
  k.sign(x + 0.03, 1.251, -0.184, 0.297, 0.142, 'OPEN', '#e5e3d8', '#202631', 0, { border: false })
  k.cyl(x - 0.409, 0.975, -0.245, 0.084, 0.063, 0.156, '#e6e3da', 8)
  for (const s of [-1, 0, 1]) {
    k.ball(
      x - 0.409 + s * 0.074,
      1.102 + s * 0.032,
      -0.253,
      0.068,
      s ? 0.073 : 0.102,
      0.064,
      s ? '#41532d' : '#526237'
    )
    panel(k, x - 0.409 + s * 0.041, 0.979, -0.161, 0.006, 0.129, '#6a655c')
  }
  // A dark serving aperture with an off-centre shelf behind the glass.
  k.box(x + 0.435, 1.238, -0.472, 0.353, 0.032, 0.278, '#917558')
  k.box(x + 0.403, 1.048, -0.505, 0.061, 0.349, 0.064, '#5e4735')
  k.cyl(x + 0.251, 0.971, -0.396, 0.059, 0.045, 0.149, '#806550', 8)
  for (const y of [1.046, 1.064, 1.082]) k.cyl(x + 0.251, y, -0.396, 0.061, 0.061, 0.013, '#a18c70', 8)
}
