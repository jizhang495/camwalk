import type { Vec2 } from '../geo'
import { surveyHeight } from '../geo/heights'
import type { Kit } from './kit'
import { panel, sheet } from './blocks/botolphMasonry'
import type { Panels } from './MarketPhoto'
import { westDormer, westLoops, westSills, westWindows } from './trinityWestWindows'
import { shadedReveal, shopReveal } from './trinityReveal'
import { length, yawOf } from './streetPlan'

// 35–37 Trinity Street is one surveyed shell, with three tenancies running
// south to north. The narrower intervening doorway belongs to No 36.
// Two views from 23 May 2026 show complementary halves of the shopfront.
// See public/trinity/credits.html for Tilman2007's original photographs.
const a: Vec2 = [42.92, -259.35],
  b: Vec2 = [46.88, -275.33]
const w = length(a, b),
  top = surveyHeight('w1288738592')!.eaves
const h = 4.14,
  split = 0.413,
  next = 0.703
const slate = '#3b424b',
  black = 'metal:#222021',
  wine = '#482b27',
  stone = 'portland:#d9bf96'
const gables = [0.071, 0.207, 0.354, 0.504, 0.64, 0.789, 0.927]

type Portal = { x: number; radius: number; number: '37' | '36' }
function portal(l: number, r: number, number: Portal['number']): Portal {
  return { x: ((l + r) * w) / 2, radius: ((r - l) * w) / 2 - 0.237, number }
}
const coats = portal(0.28, split, '37'),
  shoes = portal(0.614, next, '36')
const pane = 'plateGlass:#b2c0c9'

// No 35. Glass and mouldings follow the same survey stations.
const bay: [number, number][] = [
  [0.812, 0.088],
  [0.815, 0.166],
  [0.822, 0.245],
  [0.834, 0.291],
  [0.849, 0.309],
  [0.976, 0.309],
]
type Bay = [along: number, depth: number, topX: number, topY: number, bottomX: number, bottomY: number][]

function bayPhoto(p: Panels, [a, b]: [Vec2, Vec2], line: Bay, low: number, high: number) {
  const w = length(a, b)
  function onBay([t, z]: Bay[number]): Vec2 {
    return [
      a[0] + t * (b[0] - a[0]) - (z * (b[1] - a[1])) / w,
      a[1] + t * (b[1] - a[1]) + (z * (b[0] - a[0])) / w,
    ]
  }
  for (let i = 1; i < line.length; i++) {
    const l = line[i - 1],
      r = line[i]
    p.patch([onBay(l), onBay(r)], 0, 1, low, high, [l[2], l[3], r[2], r[3], r[4], r[5], l[4], l[5]], 0)
  }
}

function bayTrim(k: Kit, width: number, line: [number, number][] | Bay, trim: (span: number) => void) {
  for (let i = 1; i < line.length; i++) {
    const [u, z] = line[i - 1],
      [v, depth] = line[i]
    const dx = width * (v - u),
      dz = depth - z
    k.at(((u + v) * width) / 2, 0, (z + depth) / 2, Math.atan2(-dz, dx), () => trim(Math.hypot(dx, dz)))
  }
}

// No. 38. Retain the display photographs, including the turn of the
// south window onto Trinity Lane. The divided fanlights sit in one plane.
// The two views in docs/places/trinity-approaches.md locate the openings.
// The projection of the bay and the depth of the lobby are estimates.
const corner: Bay = [
  [0.011, 0.043, 77, 406, 75, 520],
  [0.043, 0.15, 94, 404, 89, 522],
  [0.119, 0.202, 127, 405, 123, 521],
  [0.442, 0.202, 241, 407, 243, 515],
]
const north: Bay = [
  [0.695, 0.202, 334, 409, 345, 514],
  [0.96, 0.202, 407, 409, 419, 509],
]
const door = 0.569

export function cornerPhoto(p: Panels, edge: [Vec2, Vec2]) {
  // The wall-mounted lamp stands clear of the brick. Continue the
  // adjacent brick courses behind it so it appears only once at an angle.
  p.patch(edge, 0.021, 0.101, 5.355, 7.815, [132, 121, 139, 122, 133, 234, 126, 234], 0.099)
  for (const line of [corner, north]) bayPhoto(p, edge, line, 0.708, 2.31)
  p.patch(edge, 0.495, 0.643, 0.072, 2.334, [263, 408, 299, 410, 297, 555, 267, 559], 0.052)
  p.patch(edge, 0.118, 0.446, 2.382, 2.943, [132, 359, 241, 364, 243, 396, 131, 392], 0.201)
  p.patch(edge, 0.48, 0.659, 2.382, 2.943, [263, 365, 315, 368, 317, 396, 263, 396], 0.201)
  p.patch(edge, 0.697, 0.967, 2.382, 2.943, [334, 370, 405, 371, 407, 400, 335, 399], 0.201)
}

// Keep the delicate loops in the photograph and lift the slender
// uprights and returns clear of the wall at oblique angles.
function guard(k: Kit, x: number, y: number, z: number, span: number, rise: number) {
  for (const dy of [0.056, rise]) k.box(x, y + dy, z + 0.147, span, 0.017, 0.019, black)
  for (let n = 1; n < 8; n++)
    k.box(x + span * (n / 8 - 0.5), y + rise / 2 + 0.028, z + 0.147, 0.011, rise - 0.056, 0.012, black)
  for (const side of [-1, 1]) {
    const u = x + side * span * 0.5
    k.box(u, y + rise / 2, z + 0.147, 0.025, rise, 0.029, black)
    k.box(u, y + rise, z + 0.067, 0.023, 0.019, 0.162, black)
  }
}

// Empty iron brackets above the two arches in rohan.jpg and aesop.jpg.
// They stand off the brick piers, clear of the windows on either side.
function bracket(k: Kit, x: number, y: number) {
  k.box(x, y - 0.078, 0.125, 0.126, 0.341, 0.068, black)
  for (const dy of [-0.138, 0]) k.box(x, y + dy, 0.626, 0.036, 0.022, 1.02, black)
  for (let n = 0; n < 6; n++)
    k.box(x, y - 0.069, 0.218 + n * 0.161, 0.022, 0.023, 0.208, black, n % 2 ? 0.724 : -0.724)
  for (const z of [0.184, 1.088]) k.box(x, y - 0.163, z, 0.036, 0.088, 0.033, black)
}

export function cornerTrim(k: Kit, w: number, h: number, top: number, z: number) {
  // No. 38 has a wall-mounted Richardson Candle above the south display.
  // https://historicengland.org.uk/listing/the-list/list-entry/1400890
  const bronze = 'metal:#514539',
    post = 0.06 * w,
    reach = z + 0.279
  k.cyl(post, 6.552, reach, 0.147, 0.147, 1.778, '!#fdf3da', 12)
  for (const s of [-1, 1]) {
    const y = 6.552 + s * 0.909
    k.box(post, y, z + 0.008, 0.154, 0.22, 0.045, bronze)
    k.box(post, y, z + 0.163, 0.081, 0.062, 0.333, bronze)
    k.cyl(post, y, reach, 0.169, 0.169, 0.109, bronze, 12)
    k.cyl(post, y - s * 0.1, reach, 0.153, 0.153, 0.02, bronze, 12)
  }
  k.cyl(post, 7.54, reach, 0.098, 0.166, 0.063, bronze, 12)

  // Both storeys have shallow iron guards. Align their outer frames to
  // the six stone sills in the rectified image. The fine loops and crossed
  // bars stay in the photograph, just inside the projected returns.
  for (const [t, low, high] of [
    [0.236, 0.026, 0.09],
    [0.54, 0.021, 0.082],
    [0.86, 0.017, 0.081],
    [0.234, 0.543, 0.639],
    [0.548, 0.538, 0.633],
    [0.86, 0.524, 0.615],
  ]) {
    const x = t * w,
      y = h - 0.02 + low * (top - h + 0.02),
      span = 0.197 * w
    const rise = (high - low) * (top - h + 0.02)
    k.box(x, y, z + 0.047, span + 0.054, 0.073, 0.141, 'portland:#b6aea1')
    guard(k, x, y, z, span, rise)
  }
  const timber = '#e1dad0',
    shade = '#beb6aa'
  // Recess the door and darken the returns gradually towards the back.
  // The photographed entrance and displays fit between the mouldings.
  k.box(w / 2, 1.638, 0.013, w, 3.276, 0.039, '#413634')
  const x = door * w
  shadedReveal(k, x, [w * 0.074, 0.052], [w * 0.093, 0.275], 2.329, timber, 0.32)
  k.box(x, 0.019, 0.172, w * 0.186, 0.098, 0.289, 'portland:#b7a28c')
  for (const s of [-1, 1]) {
    k.box(x + s * w * 0.073, 1.19, 0.061, 0.038, 2.271, 0.053, shade)
    k.box(x + s * 0.284, 0.069, 0.167, 0.007, 0.005, 0.265, '#817265')
  }
  k.box(x, 1.938, 0.063, w * 0.147, 0.046, 0.045, timber)
  k.cyl(x + 0.321, 1.133, 0.11, 0.014, 0.014, 0.428, black, 8)
  for (const line of [corner, north]) {
    bayTrim(k, w, line, (span) => {
      k.box(0, 1.514, 0.013, span, 1.604, 0.008, pane)
      k.box(0, 0.319, -0.05, span + 0.018, 0.714, 0.134, timber)
      for (const y of [0.11, 0.581, 0.642, 0.709, 2.31, 2.371])
        k.box(0, y, 0.037, span + 0.018, 0.043, 0.099, y === 0.642 ? shade : timber)
    })
    for (const [t, z] of line) k.box(t * w, 1.498, z + 0.026, 0.047, 1.633, 0.065, timber)
  }
  k.box(0.062 * w, 2.666, 0.13, 0.116 * w, 0.626, 0.186, timber)
  for (const t of [0.278, 0.815]) k.box(t * w, 1.828, 0.229, 0.037, 2.272, 0.058, timber)
  for (const t of [0.46, 0.678, 0.976]) {
    const a = t * w
    k.box(a, 1.504, 0.157, 0.202, 3.029, 0.255, timber)
    for (const y of [0.143, 2.147, 2.94]) k.box(a, y, 0.189, 0.24, 0.061, 0.249, shade)
    for (const side of [-1, 1]) k.box(a + side * 0.068, 1.161, 0.291, 0.019, 1.928, 0.023, timber)
  }
  for (const [t, span] of [
    [0.313, 1.336],
    [0.847, 0.928],
  ]) {
    k.box(t * w, 0.283, 0.228, span, 0.492, 0.015, '#211f20')
    for (const s of [-1, 1])
      k.rod(t * w + s * span * 0.406, 0.065, 0.252, t * w - s * span * 0.406, 0.52, 0.252, 0.016, black, 6)
    k.cyl(t * w, 0.294, 0.254, 0.069, 0.069, 0.045, black, 10, Math.PI / 2)
  }
  k.box(w / 2, 3.165, 0.132, w, 0.443, 0.242, timber)
  k.box(w / 2, 2.967, 0.19, w, 0.051, 0.19, shade)
  k.sign(x, 3.146, 0.258, 1.67, 0.263, 'Sweaty Betty', 'transparent', '#312c2b', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.895,
    pixelsPerMetre: 670,
  })
}

// Sport mannequins sit between the mullions. Keep the shallow limbs and
// their contrasting shorts behind the 249 mm glazing line.
function runner(k: Kit, x: number, base: number, shirt: string, shorts: string) {
  const resin = '#dedad0'
  const stride = Math.sin(4 * x) > 0 ? 1 : -1
  k.ball(x, base + 1.62, 0.126, 0.091, 0.137, 0.096, resin)
  k.cyl(x, base + 1.493, 0.123, 0.055, 0.055, 0.117, resin, 7)
  // The waist narrows below the shoulders. Offset the forearms and hands
  // to clear the shirt front inside the shallow cabinet.
  k.ball(x, base + 1.373, 0.11, 0.217, 0.099, 0.109, shirt)
  k.ball(x, base + 1.172, 0.118, 0.181, 0.284, 0.11, shirt)
  k.box(x, base + 0.97, 0.119, 0.319, 0.151, 0.172, shirt)
  for (const s of [-1, 1]) {
    const hand = x + 0.257 * s,
      foot = x + s * 0.137 + stride * 0.047,
      wrist = hand - 0.119 * stride,
      lift = base + 0.928 + s * stride * 0.118
    k.rod(x + s * 0.142, base + 1.38, 0.108, x + s * 0.219, base + 1.2, 0.117, 0.081, shirt, 7)
    k.rod(x + s * 0.217, base + 1.198, 0.117, hand, base + 1.05, 0.12, 0.049, resin, 6)
    k.rod(hand, base + 1.05, 0.12, wrist, lift, 0.193, 0.04, resin, 6)
    k.ball(wrist, lift, 0.196, 0.051, 0.053, 0.041, resin)
    k.box(x + s * 0.087, base + 0.752, 0.116, 0.167, 0.314, 0.163, shorts, 0, 0, s * 0.065)
    k.rod(x + s * 0.093, base + 0.665, 0.113, foot, base + 0.088, 0.105, 0.053, resin, 7)
    k.box(foot, base + 0.068, 0.127, 0.118, 0.095, 0.203, '#38393c')
    k.box(foot, base + 0.023, 0.127, 0.128, 0.037, 0.211, '#cfcdc3')
  }
}

// The jamb racks are much shallower than the cabinets. The silhouette
// of a trainer and a pale sole remain visible through the narrow arch.
function trainers(k: Kit, x: number, y: number, z: number, rows: number, pairs: number) {
  const shades = ['#ce592f', '#e9c334', '#376998', '#ece6d4', '#7f9944']
  for (let j = 0; j < rows; j++) {
    const v = y + j * 0.241
    k.box(x, v, z, pairs * 0.321, 0.026, 0.042, '#b5a589')
    for (let i = 0; i < pairs; i++) {
      const u = x + (i - (pairs - 1) / 2) * 0.321
      const tint = shades[(i + j * 2 + (i % 3) * j) % shades.length]
      k.box(u, v + 0.035, z, 0.253, 0.044, 0.04, '#eee7ce')
      const front = z + 0.018
      sheet(
        k,
        [u - 0.123, v + 0.057, front],
        [u + 0.123, v + 0.057, front],
        [u - 0.016, v + 0.145, front],
        [u - 0.116, v + 0.13, front],
        tint
      )
      k.tri([u - 0.016, v + 0.145, front], [u + 0.123, v + 0.057, front], [u + 0.113, v + 0.091, front], tint)
    }
  }
}

function sportDisplays(k: Kit) {
  // Separate top lights, each fitted to the existing fascia and transom.
  for (const [l, r, tint] of [
    [0.014, 0.279, slate],
    [0.424, 0.613, black],
  ] as const) {
    const x = ((l + r) * w) / 2,
      span = (r - l) * w
    panel(k, x, 1.9, 0.008, span, 3.0, l < 0.4 ? '#b89c70' : '#423728', 0.37, 1.04)
    k.box(x, 2.973, 0.116, span, 0.777, 0.045, 'glass:#a0a197')
    k.box(x, 2.976, 0.192, span, 0.776, 0.008, pane)
    if (l > 0.4)
      for (let i = 1; i < 6; i++) k.box(l * w + (span * i) / 6, 2.975, 0.221, 0.046, 0.783, 0.066, tint)
    for (let j = 0; j < 3; j++)
      k.box(x + (j - 1) * span * 0.31, 2.426, 0.066, 0.373, 0.048, 0.082, 'light:#ffefcf')
    k.box(x, 0.414, 0.117, span, 0.043, 0.239, '#c4b5a2')
  }
  for (const [x, shirt, shorts] of [
    [2.404, '#6a98ad', '#a83938'],
    [3.68, '#3e6956', '#373c48'],
  ] as const) {
    runner(k, x, 0.435, shirt, shorts)
    k.cyl(x, 2.151, 0.126, 0.084, 0.113, 0.083, '#454749', 10)
    k.cyl(x, 2.111, 0.126, 0.116, 0.116, 0.018, '#393b3b', 10)
  }
  // A rail of outdoor jackets at the south end of Rohan's display.
  k.box(0.986, 1.97, 0.113, 1.328, 0.035, 0.037, 'metal:#8e7a57')
  for (const [i, tint] of [
    '#3c5678',
    '#b46639',
    '#c3ae80',
    '#405b56',
    '#776665',
    '#435070',
    '#974947',
  ].entries()) {
    const x = 0.493 + 0.165 * i
    k.box(x, 1.904, 0.117, 0.017, 0.138, 0.017, 'metal:#b18f69')
    k.box(x, 1.387, 0.119, 0.146, 0.942 - (i % 3) * 0.03, 0.157, tint, 0, -0.23)
    k.box(x + 0.019, 1.408, 0.195, 0.081, 0.713, 0.057, tint, 0, 0, -0.094)
  }
  panel(k, shoes.x, 1.314, 0.008, shoes.radius * 2 - 0.181, 2.49, '#916c4b', 0.39, 0.93)
  trainers(k, shoes.x, 0.781, 0.033, 7, 2)
  trainers(k, 8.488, 0.65, 0.037, 7, 8)
  // A lit plinth, stacked shoe boxes and two running figures at No 36.
  for (const [i, x] of [7.507, 8.504, 9.545].entries()) {
    k.box(x, 0.513, 0.135, 0.752, 0.16, 0.187, '#c7c9c0')
    if (i) runner(k, x, 0.593, i === 1 ? '#dd8344' : '#507994', '#252e41')
    else
      for (let j = 0; j < 4; j++) {
        k.box(x, 0.653 + 0.134 * j, 0.125, 0.51, 0.119, 0.152, j % 2 ? '#314f78' : '#b64b32')
        panel(k, x - 0.143, 0.653 + 0.134 * j, 0.205, 0.151, 0.069, '#d9c9a9')
      }
  }
}

function apothecary(k: Kit) {
  const x = w * 0.895
  k.box(((next + 1) * w) / 2, 3.64, 0.164, (1 - next) * w, 0.557, 0.225, wine)
  panel(k, x, 1.878, 0.008, w * 0.166, 2.971, '#79694d', 0.46, 0.84)
  // The back shelves sit in shadow behind the illuminated copper display.
  for (let j = 0; j < 3; j++) {
    const y = 1.562 + j * 0.268
    k.box(x - 0.118, y, 0.059, 1.524, 0.039, 0.09, '#423023')
    for (let i = 0; i < 9; i++) {
      const u = x - 0.118 + (i - 4) * 0.156,
        height = 0.116 + 0.02 * ((i + j) % 3)
      k.cyl(u, y + height / 2 + 0.021, 0.066, 0.048, 0.05, height, '#4e2d1a', 7)
      k.cyl(u, y + height + 0.049, 0.066, 0.025, 0.025, 0.057, '#1c1a19', 6)
      panel(k, u, y + 0.102, 0.117, 0.068, 0.07, '#ded1ae')
    }
  }
  k.box(x, 1.235, 0.135, 1.165, 0.437, 0.029, '#bb8369')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.57, 1.235, 0.189, 0.03, 0.437, 0.116, '#926249')
    k.box(x, 1.235 + s * 0.203, 0.194, 1.115, 0.03, 0.133, '#d39c75')
    k.box(x + s * 0.513, 0.708, 0.165, 0.033, 0.616, 0.033, '#5d4334')
  }
  k.box(x - 0.23, 1.188, 0.175, 0.472, 0.243, 0.032, '#342820')
  for (let j = 0; j < 6; j++) {
    const u = x - 0.422 + j * 0.075
    k.box(u, 1.157, 0.229, 0.06, 0.171, 0.044, '#753e25')
    panel(k, u, 1.152, 0.254, 0.057, 0.083, '#e5dac6')
  }
  k.box(x, 1.392, 0.198, 1.063, 0.018, 0.035, 'light:#ffd2a2')
  for (let i = 0; i < 4; i++)
    k.cyl(x + (i - 1.5) * 0.537, 2.871, 0.062, 0.043, 0.043, 0.036, 'light:#ffe7af', 7)
  // Potted plants in the curved bay at No 35.
  for (const [i, u] of [13.735, 14.01, 14.698, 15.352, 15.671].entries()) {
    k.cyl(u, 0.509, 0.174, 0.087, 0.062, 0.209, '#8b745a', 7)
    const y = 0.926 + (i % 2) * 0.329
    k.rod(u, 0.577, 0.175, u + 0.058, y, 0.175, 0.008, '#73704b', 5)
    for (let j = 0; j < 15; j++) {
      const v = 0.598 + (j * (y - 0.598)) / 14,
        s = j % 2 ? -1 : 1
      const a = u + (0.058 * j) / 14,
        reach = s * (0.142 + Math.sin(j * 7) * 0.04)
      sheet(
        k,
        [a, v, 0.176],
        [a + reach / 2, v + 0.084 - s * 0.046, 0.215],
        [a + reach, v + 0.167, 0.237],
        [a + reach / 2, v + 0.084 + s * 0.046, 0.181],
        j % 3 ? '#7fa83e' : '#b4c958'
      )
    }
  }
  k.sign(0.915 * w, 1.946, 0.326, 1.139, 0.379, 'Aēsop', 'transparent', '#f9f4e6', 0, {
    font: 'Georgia,serif',
    weight: 400,
  })
}

function column(k: Kit, x: number, tint: string) {
  k.box(x, 1.96, 0.18, 0.206, 3.92, 0.247, tint)
  k.box(x, 1.47, 0.302, 0.12, 2.035, 0.034, tint)
  for (const [y, width, height] of [
    [0.152, 0.295, 0.304],
    [0.332, 0.279, 0.056],
    [2.548, 0.32, 0.077],
    [2.632, 0.26, 0.061],
    [3.794, 0.279, 0.162],
    [3.932, 0.32, 0.096],
  ])
    k.box(x, y, 0.206, width, height, 0.284, tint)
}

// No 37. Two tiers of hanging coats in the recessed doorway.
function coatDisplay(k: Kit) {
  const { x } = coats
  panel(k, x, 1.319, 0.009, 1.532, 2.472, '#8a653f', 0.19, 0.87)
  k.box(x, 0.552, 0.042, 1.471, 0.087, 0.056, '#8c582d')
  panel(k, x, 0.499, 0.05, 1.418, 0.023, 'light:#f4bb6a')
  const fabric = ['#4c494a', '#50403a', '#293241', '#855c3a', '#333637', '#373435']
  for (const [y, slope, hooks] of [
    [2.271, -0.026, [-0.494, -0.269, -0.064, 0.171, 0.392, 0.577]],
    [1.71, 0, [-0.48, -0.282, 0.143, 0.341, 0.56]],
  ] as const) {
    k.box(x, y, 0.061, 1.49, 0.017, 0.018, 'metal:#997854', 0, 0, slope)
    for (const [i, u] of hooks.entries()) {
      const rail = y + slope * u
      const height = (y > 2 ? 0.438 : 0.848) + (i % 3) * 0.033
      k.box(x + u, rail - 0.061 - height / 2, 0.043, 0.174, height, 0.046, fabric[i])
      panel(k, x + u + 0.041, rail - 0.06 - height / 2, 0.07, 0.047, height * 0.88, fabric[i], 0.5, 1.31)
      k.box(x + u, rail - 0.013, 0.069, 0.01, 0.048, 0.011, 'metal:#b69c76')
      for (const s of [-1, 1])
        k.box(x + u + s * 0.041, rail - 0.051, 0.074, 0.091, 0.013, 0.016, '#926744', 0, 0, -s * 0.41)
    }
  }
  k.box(x, 0.115, 0.118, 1.425, 0.007, 0.027, 'metal:#987448')
  // Follow the nine bars in the rectified transom, including the narrow end panes.
  for (const t of [0.086, 0.174, 0.269, 0.368, 0.469, 0.572, 0.679, 0.79, 0.902])
    k.box(t * 0.28 * w, 2.975, 0.221, 0.056, 0.783, 0.066, slate)
}

// Swept timber architraves. From the back of the fanlight to the
// spandrel each adjacent pair of profiles makes one continuous ribbon.
function arch(k: Kit, { x, radius, number }: Portal) {
  const wide = number === '37',
    rise = wide ? 0.841 : 0.692,
    tint = wide ? slate : '#242325',
    lip = wide ? '#68717a' : '#444246',
    shadow = wide ? '#242834' : '#141419',
    spring = 2.567
  shopReveal(
    k,
    x,
    [radius - 0.099, 0.043],
    [radius, 0.309],
    spring,
    wide ? '#958e82' : '#d9d1c3',
    wide ? 0.113 : 0.084
  )
  k.box(x, spring + 0.471, 0.067, 2 * radius + 0.052, 0.976, 0.069, 'glass:#766c56')
  k.box(x, spring, 0.183, 2 * radius + 0.129, 0.06, 0.297, tint)
  k.box(x, 1.315, wide ? 0.094 : 0.063, 2 * radius - 0.209, 2.411, 0.008, pane)
  for (const s of [-1, 1]) {
    k.box(x + s * (radius + 0.052), 1.281, 0.164, 0.105, 2.56, 0.294, tint)
    k.box(x + s * (radius + 0.102), spring, 0.232, 0.285, 0.082, 0.241, lip)
    k.box(x + s * (radius - 0.095), 1.311, 0.073, 0.047, 2.443, 0.072, '#d7c9b3')
    k.box(x + s * (radius + 0.114), 3.26, 0.137, 0.241, 1.372, 0.201, tint)
  }
  const profile = (i: number) => {
    const angle = Math.PI * (1 - i / 16)
    const point = (offset: number, depth: number): [number, number, number] => [
      x + (radius + offset) * Math.cos(angle),
      spring + (rise + offset) * Math.sin(angle),
      depth,
    ]
    return [
      point(0, 0.081),
      point(0, 0.312),
      point(0.043, 0.336),
      point(0.081, 0.287),
      point(0.108, 0.311),
      point(0.134, 0.254),
      [x + (radius + 0.134) * Math.cos(angle), 3.919, 0.254] as [number, number, number],
    ]
  }
  const bands = [shadow, lip, tint, lip, shadow, tint]
  let l = profile(0)
  for (let i = 1; i <= 16; i++) {
    const r = profile(i)
    for (const [j, colour] of bands.entries()) {
      k.tri(l[j], r[j], r[j + 1], colour)
      k.tri(l[j], r[j + 1], l[j + 1], colour)
    }
    l = r
  }
  k.box(x, spring + rise + 0.066, 0.321, 0.169, 0.228, 0.139, shadow)
  k.box(x, spring + rise + 0.157, 0.358, 0.201, 0.049, 0.113, lip)
  k.sign(
    x,
    wide ? 2.918 : 3.686,
    wide ? 0.113 : 0.262,
    0.451,
    0.289,
    number,
    'transparent',
    wide ? '#d5ad66' : '#b8bd99',
    0,
    { weight: 700, raised: true }
  )
}

function roundWindow(k: Kit) {
  for (let i = 1; i < bay.length; i++) {
    const [u, z] = bay[i - 1],
      [v, t] = bay[i]
    sheet(k, [u * w, 0.4, z], [v * w, 0.4, t], [v * w, 3.34, t], [u * w, 3.34, z], pane)
  }
  bayTrim(k, w, bay, (span) => {
    k.box(0, 0.199, -0.046, span + 0.014, 0.398, 0.126, wine)
    for (const y of [0.062, 0.344, 0.398, 2.564, 3.338])
      k.box(0, y, 0.027, span + 0.034, 0.046, 0.092, y === 0.398 ? '#754c40' : wine)
  })
  // Fine bars divide only the transom. Keep the shop name unobstructed.
  for (const u of [0.849, 0.889, 0.932]) k.box(u * w, 2.951, 0.341, 0.032, 0.771, 0.048, wine)
  k.box(0.976 * w, 1.684, 0.294, 0.089, 3.352, 0.142, wine)
  k.box(0.812 * w, 1.674, 0.073, 0.071, 3.349, 0.074, wine)
  const left = (next + 0.012) * w,
    right = 0.812 * w,
    x = (left + right) / 2
  // No 35. The door is set behind the leading edge of the curved pane.
  // The left return turns in beside the party column.
  shopReveal(k, x, [0.569, 0.049], [(right - left) / 2 - 0.084, 0.227], 3.34, '#482b27', 0.3)
  k.box(left + 0.033, 1.68, 0.177, 0.118, 3.36, 0.284, wine)
  k.box(right - 0.044, 1.674, 0.14, 0.099, 3.349, 0.189, wine)
  k.box(x, 3.346, 0.154, right - left, 0.075, 0.319, wine)
  k.box(x, 1.684, 0.032, 1.185, 3.339, 0.056, wine)
  k.box(x, 2.917, 0.072, 0.937, 0.603, 0.034, 'glass:#78624a')
  k.sign(x, 2.924, 0.106, 0.244, 0.136, '35', 'transparent', '#d5b882')
  k.box(x, 1.562, 0.073, 0.874, 1.711, 0.031, 'glass:#857962')
  for (const s of [-1, 1]) {
    k.box(x + 0.465 * s, 1.592, 0.09, 0.063, 1.881, 0.042, '#5c382d')
    k.box(x + 0.224 * s, 0.402, 0.073, 0.412, 0.398, 0.028, '#2e1817')
    k.box(x + 0.224 * s, 0.402, 0.091, 0.363, 0.341, 0.026, wine)
  }
  k.box(x - 0.509, 1.159, 0.138, 0.033, 0.464, 0.048, 'metal:#ba8d59')
  for (const y of [0.963, 1.363]) k.box(x - 0.509, y, 0.094, 0.046, 0.044, 0.092, 'metal:#96734a')
}

export function westShopTrim(k: Kit) {
  // The shell supplies the street level once. In a standalone model the
  // same doorway threshold starts at the building's own ground line.
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    k.box(w / 2, h - 0.018, 0.078, w, 0.14, 0.596, 'slate:#534840', -0.23)
    westWindows(k, w, h, top)
    k.box(w / 2, top - 0.09, 0.089, w, 0.176, 0.414, stone)
    for (const x of [0.018, split * w - 0.05, w - 0.016]) {
      k.cyl(x, (top + h) / 2, 0.19, 0.058, 0.062, top - h, black, 9)
      for (let y = h + 0.183; y < top; y += 2.16) k.cyl(x, y, 0.19, 0.078, 0.08, 0.049, black, 9)
    }
    for (const [i, [x, width, low, high]] of westSills.entries()) {
      for (const y of [low, high]) {
        if (i > 1 && i < 5) {
          for (const v of [0.186, 0.374]) k.box(x, y + v, 0.178, width - 0.181, 0.018, 0.022, black)
          for (const s of [-1, 1])
            k.box(x + s * (width / 2 - 0.095), y + 0.215, 0.151, 0.018, 0.37, 0.075, black)
          continue
        }
        const rise = (i < 2 ? 0.61 : 0.66) + (y === high ? 0.16 : 0)
        guard(k, x, y, 0.094, width + 0.044, rise)
        westLoops(k, x, y + rise, width + 0.044)
      }
    }
    for (const [index, t] of gables.entries()) {
      const x = t * w
      k.box(x, top + 0.509, -0.604, 1.63, 1.163, 1.579, 'brick:#b8805f')
      westDormer(k, x, top, index + 1)
      for (const s of [-1, 1])
        k.box(x + s * 0.464, top + 1.569, -0.493, 1.425, 0.09, 1.48, 'slate:#514848', 0, 0, -s * 0.826)
    }
    for (const [from, to, tint] of [
      [0, split, slate],
      [split, next, black],
      [next, 1, wine],
    ] as const) {
      const x = ((from + to) * w) / 2,
        width = (to - from) * w
      // The fascia stops at the jamb. A continuous lower rail would
      // cut across the fanlight at the crown of No 37.
      const stop = from === 0 ? 0.28 : from === split ? 0.614 : to
      k.box(((from + stop) * w) / 2, 3.383, 0.231, (stop - from) * w, 0.049, 0.122, tint)
      for (const y of [3.913, 3.982]) k.box(x, y, 0.231, width, 0.049, 0.122, tint)
      column(k, from * w + 0.122, tint)
      column(k, to * w - 0.121, tint)
    }
    column(k, 0.281 * w, slate)
    column(k, 0.614 * w, black)
    for (const [l, r, tint] of [
      [0.014, 0.279, slate],
      [0.424, 0.613, black],
    ] as const) {
      const size = (r - l) * w,
        x = ((r + l) * w) / 2
      k.box(x, 1.47, 0.249, size, 2.09, 0.008, pane)
      k.box(x, 0.203, 0.132, size, 0.406, 0.267, tint)
      for (const y of [0.077, 0.327, 0.394, 2.564]) k.box(x, y, 0.237, size, 0.055, 0.143, tint)
      for (let i = 1; i <= 2; i++) k.box((l + ((r - l) * i) / 3) * w, 1.47, 0.229, 0.048, 2.131, 0.097, tint)
    }
    coatDisplay(k)
    sportDisplays(k)
    apothecary(k)
    arch(k, coats)
    arch(k, shoes)
    roundWindow(k)
    k.box(0.517 * w, 3.668, 0.204, 3.207, 0.527, 0.103, black)
    k.box(0.142 * w, 3.666, 0.198, 0.276 * w, 0.562, 0.119, slate)
    k.sign(0.142 * w, 3.66, 0.265, 2.175, 0.435, 'Rohan', 'transparent', '#f5f5f4', 0, {
      font: 'Arial',
      weight: 700,
      height: 0.84,
      raised: true,
    })
    const letters = { font: 'Arial', weight: 900, height: 0.87, tracking: -0.026, raised: true }
    const start = 0.517 * w - 1.473
    k.sign(start + 0.276, 3.664, 0.261, 0.555, 0.413, 'UP', 'transparent', '#f4eee2', 0, letters)
    k.sign(start + 0.733, 3.664, 0.261, 0.347, 0.413, '&', 'transparent', '#ff792b', 0, letters)
    k.sign(start + 1.933, 3.664, 0.261, 2.03, 0.413, 'RUNNING', 'transparent', '#f4eee2', 0, letters)
    bracket(k, 2.746, 5.288)
    bracket(k, 11.594, 5.904)
    const blade = 13.744
    // Back-to-back hanging blade on the console between the first floor windows.
    k.box(blade, 5.118, 0.654, 0.04, 0.05, 1.135, black)
    for (const z of [0.69, 1.132]) k.rod(blade, 5.098, z, blade, 4.91, z, 0.015, black)
    k.box(blade, 4.695, 0.91, 0.082, 0.469, 0.651, black)
    for (const s of [-1, 1])
      k.sign(blade + s * 0.044, 4.7, 0.91, 0.596, 0.222, 'Aēsop', 'transparent', '#eee5dd', (s * Math.PI) / 2, {
        font: 'Arial',
        weight: 400,
      })
    k.cyl(0.966 * w, 6.451, 0.318, 0.191, 0.191, 2.417, '#eee9dc', 14)
    for (const y of [5.258, 7.651]) k.cyl(0.966 * w, y, 0.318, 0.21, 0.21, 0.116, 'metal:#493329', 16)
    k.box(0.966 * w, 5.162, 0.217, 0.128, 0.139, 0.385, 'metal:#493329')
  })
}
