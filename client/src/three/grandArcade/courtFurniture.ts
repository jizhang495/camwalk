import type { Kit } from '../kit'
import { escalator, terrace } from './courtFixtures'
import { movingSteps } from './EscalatorSteps'
import { escalatorBelt, escalatorHeight, type Escalator } from './escalators'

// w1038848958 / w1038848959. Work uphill, towards the landing next
// to The White Company. The level returns and counter depth are estimates.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=2
// https://www.geograph.org.uk/photo/6499387
const steel = 'metal:#cbd2d6',
  bronze = 'metal:#453932',
  rubber = '#222328',
  glass = 'plateGlass:#b2d0d9',
  cream = '#fff1da',
  wine = '#841f37',
  soffit = '#e9e6de'

function balustrade(k: Kit, e: Escalator, lane: number, middle: boolean) {
  const { run, rise } = e
  const turn = e.depth / 2 - 0.82
  const x = lane * (middle ? 0.066 : e.track)
  // The Central Library has pale solid cheeks under the black handrails.
  const panel = e.single ? '#e3e3de' : glass
  function belt(z: number, y: number, end: number, top: number) {
    const length = Math.hypot(end - z, top - y)
    k.box(x, (top + y) / 2, (z + end) / 2, 0.108, 0.074, length + 0.017, rubber, -Math.atan2(top - y, end - z))
  }
  function screen(z: number, y: number, end: number, top: number) {
    k.tri([x, y + 0.18, z], [x, y + 1, z], [x, top + 1, end], panel)
    k.tri([x, top + 1, end], [x, top + 0.18, end], [x, y + 0.18, z], panel)
    belt(z, y + 1, end, top + 1)
    const length = Math.hypot(end - z, top - y)
    const pitch = -Math.atan2(top - y, end - z)
    const support = middle ? lane * 0.105 : x - lane * 0.095
    const trim = middle ? lane * 0.186 : x - lane * 0.186
    k.box(support, (top + y) / 2, (z + end) / 2, middle ? 0.21 : 0.23, 0.36, length, steel, pitch)
    k.box(trim, (top + y) / 2 + 0.188, (z + end) / 2, 0.032, 0.027, length, bronze, pitch)
  }
  screen(-run / 2, 0, run / 2, rise)
  screen(-turn, 0, -run / 2, 0)
  screen(run / 2, rise, turn, rise)
  for (const side of [-1, 1]) {
    const z = side * turn,
      y = (side < 0 ? 0 : rise) + 0.59
    // Enclose the belt return in a brushed steel shoe.
    k.box(x, y - 0.48, z, 0.128, 0.218, 0.314, steel)
    k.box(x, y - 0.406, z + side * 0.134, 0.094, 0.093, 0.082, rubber)
    if (side < 0) k.cyl(x, y - 0.498, z - 0.161, 0.029, 0.029, 0.019, '#cc3635', 8, Math.PI / 2)
    let prev = z,
      high = y + 0.41
    for (let i = 1; i <= 10; i++) {
      const end = z + side * 0.41 * Math.sin((i * Math.PI) / 10),
        top = y + 0.41 * Math.cos((i * Math.PI) / 10)
      k.tri([x, y, z], [x, high, prev], [x, top, end], panel)
      belt(prev, high, end, top)
      prev = end
      high = top
    }
  }
}

// Brass combs and grooved plates hide the returns of the moving belts.
// The green chevrons always point in the direction of travel.
function landing(k: Kit, e: Escalator, side: number) {
  const y = side < 0 ? 0 : e.rise
  const end = e.depth / 2,
    plate = end - e.comb
  k.box(0, y - 0.23, (end - e.landing / 2) * side, e.width - 0.01, 0.4, e.landing, e.enclosed ? steel : soffit)
  k.box(0, y - 0.018, (end - plate / 2) * side, e.width - 0.01, 0.08, plate, steel)
  for (const x of e.lanes) {
    const direction = Math.sign(escalatorBelt(e, x, 0))
    k.box(x, y + 0.02, side * (e.comb + 0.024), e.laneWidth - 0.387, 0.023, 0.058, '#e6c166')
    k.box(x, y + 0.018, side * (e.comb + 0.104), e.laneWidth - 0.39, 0.016, 0.105, 'grate:#8a969e')
    const middle = (end - 0.245) * side
    k.box(x, y + 0.02, middle, 0.31, 0.015, 0.31, '#263638')
    for (const edge of [-1, 1])
      k.box(x + edge * 0.054, y + 0.029, middle, 0.052, 0.006, 0.184, '!#93ffcd', 0, -edge * direction * 0.72)
  }
  for (const edge of [-1, 1]) {
    const entry = Math.sign(escalatorBelt(e, (edge * e.track) / 2, 0)) === -side
    const shoe = edge * (e.track - 0.104)
    k.box(shoe, y + 0.123, side * (end - 0.816), 0.091, 0.151, 0.292, rubber)
    k.cyl(
      shoe,
      y + 0.135,
      side * (end - 0.666),
      0.037,
      0.037,
      0.012,
      entry ? '!#24ef91' : '!#fb483f',
      8,
      Math.PI / 2
    )
  }
}

export function escalatorBank(k: Kit, e: Escalator) {
  const { x, s, base, yaw, width, run, rise } = e
  k.at(x, base, -s, yaw, () => {
    const pitch = -Math.atan2(rise, run),
      length = Math.hypot(run, rise)
    // The open flights above the John Lewis sales floors have a pale
    // panelled underside visible from the lower pair.
    // https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
    k.box(0, rise / 2 - 0.282, 0, width - 0.04, 0.209, length, e.enclosed ? steel : soffit, pitch)
    if (!e.enclosed) {
      for (let j = -3; j <= 3; j++) {
        const y = rise * (0.5 + j / 8) - 0.282 - 0.105 * Math.cos(pitch)
        k.box(0, y, (j * run) / 8 - 0.105 * Math.sin(pitch), width - 0.06, 0.005, 0.012, '#a6a69e', pitch)
      }
    }
    for (const side of [-1, 1]) {
      k.box(side * (width / 2 - 0.02), rise / 2 - 0.09, 0, 0.04, 0.415, length, steel, pitch)
      landing(k, e, side)
      // The two central handrails return independently, one per lane.
      balustrade(k, e, side, false)
      if (!e.single) balustrade(k, e, side, true)
    }
  })
  // Kit.attach takes an object in world coordinates. Keep this draw with
  // its room so the existing culling and weather disposal still apply.
  k.attach(movingSteps(e))
}

// Honey-coloured panelling turns the space under the escalators into
// the coffee bar. Stop at the service hatch on the side facing the seats.
function cladding(k: Kit) {
  const edge = (z: number) => escalatorHeight(escalator, z) - 0.29
  function veneer(side: number, lo: number, near: number, far: number, panels: number) {
    const x = side * 1.79
    for (let i = 0; i < panels; i++) {
      const z = near + (i * (far - near)) / panels,
        end = near + ((i + 1) * (far - near)) / panels
      const tint = ['#cf8b4d', '#d69557', '#dea068'][i % 3]
      k.tri([x, lo, z], [x, edge(z), z], [x, lo, end], tint, undefined, [0.68, 1, 0.69])
      k.tri([x, lo, end], [x, edge(z), z], [x, edge(end), end], tint, undefined, [0.69, 1, 1])
      if (i > 0) k.box(x, (edge(z) + lo) / 2, z, 0.014, edge(z) - lo, 0.009, '#855538')
    }
  }
  veneer(1, -0.018, -4.2, 2.67, 8)
  veneer(-1, -0.018, -4.2, 0.65, 6)
  veneer(-1, 2.46, 0.65, 3.3, 3)
  for (const side of [-1, 1]) {
    const end = side < 0 ? 0.65 : 2.67
    k.box(side * 1.788, 0.063, (end - 4.2) / 2, 0.023, 0.162, end + 4.2, bronze)
  }
}

function cup(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.071, z, 0.052, 0.036, 0.142, wine, 8)
  k.cyl(x, y + 0.149, z, 0.054, 0.056, 0.016, cream, 8)
}

// Fit-out and menu are illustrative. Front edge at z=0, opening is
// 2.65 m wide. Leave a break in the display for the till and pick-up.
function counter(k: Kit, light: string) {
  k.box(0, 1.225, -1.34, 2.67, 2.49, 0.09, '#9d6544')
  k.box(0, 2.475, -0.68, 2.66, 0.05, 1.36, '#b6784c')
  k.box(0, 2.442, -0.34, 2.45, 0.018, 0.057, light)
  for (const side of [-1, 1]) k.box(side * 1.301, 1.222, -0.66, 0.052, 2.49, 1.32, '#935531')
  // Warm wash under the menu board, with a narrow syrup shelf.
  k.tri(
    [-1.28, 0.86, -1.29],
    [1.28, 0.86, -1.29],
    [1.28, 1.71, -1.29],
    '#d7a379',
    undefined,
    [0.38, 0.38, 1.53]
  )
  k.tri(
    [-1.28, 0.86, -1.29],
    [1.28, 1.71, -1.29],
    [-1.28, 1.71, -1.29],
    '#d7a379',
    undefined,
    [0.38, 1.53, 1.53]
  )
  k.box(0, 1.154, -1.152, 2.53, 0.045, 0.297, '#7c492e')
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.133
    k.cyl(x, 1.297, -1.12, 0.043, 0.043, 0.241, i % 2 ? '#c37b2f' : '#6e3222', 8)
    k.box(x, 1.293, -1.081, 0.05, 0.087, 0.011, cream)
    k.box(x, 1.448, -1.12, 0.036, 0.065, 0.036, bronze)
  }
  k.box(0, 2.013, -1.235, 2.34, 0.626, 0.096, '#242229')
  for (const y of [1.75, 2.277]) k.box(0, y, -1.184, 2.2, 0.009, 0.013, '#ac7b53')
  k.box(0, 1.698, -1.234, 2.32, 0.019, 0.058, light)
  for (const [i, line] of [
    'Espresso    •    Flat White    •    Cappuccino',
    'Latte    •    Mocha    •    Hot Chocolate',
  ].entries())
    k.sign(0, 2.13 - i * 0.226, -1.18, 2.22, 0.167, line, 'transparent', cream, 0, {
      font: 'Arial',
      weight: 500,
    })
  k.box(0, 0.441, -0.318, 2.59, 0.922, 0.572, '#543025')
  for (let i = -10; i <= 10; i++)
    k.box(i * 0.122, 0.498, -0.032, 0.115, 0.756, 0.036, i % 2 ? '#995d38' : '#a46c49')
  k.box(0, 0.934, -0.317, 2.646, 0.064, 0.634, 'enamel:#ead4b4')
  k.box(0, 0.891, -0.021, 2.53, 0.017, 0.023, light)
  // Glass case with two lit shelves of buns and chocolate slices.
  k.box(-0.726, 1.215, -0.302, 0.99, 0.498, 0.523, glass)
  for (const x of [-1.223, -0.229]) k.box(x, 1.22, -0.049, 0.024, 0.507, 0.023, steel)
  for (let row = 0; row < 2; row++) {
    const y = 1 + row * 0.231
    k.box(-0.726, y, -0.301, 1.02, 0.033, 0.557, '#795847')
    k.box(-0.726, y + 0.219, -0.091, 0.94, 0.012, 0.023, light)
    for (let i = 0; i < 4; i++) {
      const x = -1.076 + i * 0.232
      k.box(x, y + 0.018, -0.26, 0.196, 0.008, 0.206, '#563326')
      if (row) {
        k.cyl(x, y + 0.062, -0.26, 0.081, 0.066, 0.08, i < 2 ? '#9b6037' : '#e6ad62', 8)
        k.cyl(x, y + 0.12, -0.26, 0.046, 0.081, 0.036, i < 2 ? '#643324' : '#fbca91', 8)
        for (const dx of [-0.017, 0.017])
          k.box(x + dx, y + 0.14, -0.26 + dx, 0.021, 0.016, 0.019, i < 2 ? '#d6a97e' : '#543349')
      } else {
        k.box(x, y + 0.07, -0.28, 0.139, 0.096, 0.17, i < 2 ? '#633223' : '#ad6c3b')
        k.box(x, y + 0.071, -0.28, 0.141, 0.012, 0.172, '#f4b67e')
        k.box(x, y + 0.123, -0.28, 0.14, 0.017, 0.171, i < 2 ? '#9e5144' : cream)
      }
    }
  }
  k.box(-0.726, 1.479, -0.303, 1.024, 0.03, 0.561, steel)
  // Register, espresso machine, twin groups and cup warmer.
  k.box(0.011, 1.054, -0.28, 0.082, 0.185, 0.09, bronze)
  k.box(0.011, 1.201, -0.28, 0.312, 0.196, 0.049, rubber, -0.23)
  k.box(0.011, 1.209, -0.25, 0.283, 0.158, 0.012, '#384644', -0.23)
  for (let i = 0; i < 3; i++)
    k.box(-0.018, 1.243 - i * 0.034, -0.25 + 0.008 * i, 0.154, 0.009, 0.012, '#b3c4b9', -0.23)
  k.box(0.097, 1.155, -0.227, 0.061, 0.029, 0.008, '#89ae88', -0.23)
  cup(k, 0.285, 0.966, -0.17)
  k.box(0.819, 1.195, -0.455, 0.722, 0.46, 0.24, '#46312b')
  k.box(0.819, 1.343, -0.32, 0.765, 0.2, 0.505, steel)
  k.box(0.819, 1.371, -0.059, 0.708, 0.064, 0.035, wine)
  k.box(0.819, 0.982, -0.266, 0.752, 0.032, 0.414, steel)
  for (const x of [0.64, 0.99]) {
    k.cyl(x, 1.37, -0.036, 0.047, 0.047, 0.021, bronze, 8, Math.PI / 2)
    k.cyl(x, 1.37, -0.023, 0.035, 0.035, 0.008, cream, 8, Math.PI / 2)
    k.box(x + 0.008, 1.379, -0.016, 0.008, 0.035, 0.007, '#65312d', 0, 0, -0.69)
    k.cyl(x, 1.201, -0.179, 0.064, 0.05, 0.084, steel, 8)
    k.box(x + 0.072, 1.196, -0.125, 0.159, 0.03, 0.033, rubber, 0, -0.45)
    k.cyl(x, 1.055, -0.179, 0.063, 0.04, 0.114, cream, 8)
    k.cyl(x, 1.113, -0.179, 0.052, 0.052, 0.003, '#8c4d2b', 8)
    for (let i = 0; i < 3; i++) k.cyl(x + (i - 1) * 0.112, 1.493, -0.243, 0.034, 0.053, 0.1, cream, 8)
  }
}

// White bean motif and dotted circle on the red wall below the landing.
function roundel(k: Kit, light: string) {
  for (let i = 0; i < 40; i++) {
    const angle = (i * Math.PI) / 20
    const x = Math.cos(angle),
      y = Math.sin(angle)
    k.tri([x - 0.033, y, 0], [x, y + 0.042, 0], [x + 0.033, y, 0], light)
    k.tri([x - 0.033, y, 0], [x, y - 0.042, 0], [x + 0.033, y, 0], light)
  }
  for (const [cx, cy, angle] of [
    [-0.246, 0.209, 0.16],
    [0.23, 0.205, 0.61],
    [-0.066, -0.344, -0.89],
  ]) {
    function arc(i: number, side: number): [number, number, number] {
      const t = (Math.PI * i) / 12
      const u = side * 0.201 * Math.sin(t) + 0.022 * Math.sin(t * 2),
        v = 0.354 * Math.cos(t)
      return [cx + u * Math.cos(angle) - v * Math.sin(angle), cy + u * Math.sin(angle) + v * Math.cos(angle), 0]
    }
    for (const side of [-1, 1])
      for (let i = 0; i < 12; i++) {
        const a = arc(i, 0.127 * side),
          b = arc(i + 1, side)
        if (i > 0) k.tri(a, arc(i, side), b, light)
        if (i < 11) k.tri(a, b, arc(i + 1, 0.127 * side), light)
      }
  }
}

// Glazed returns to the St Andrew’s arm and the narrow passage behind
// the escalators. Keep the physical window counter in front of the room.
function cafeWindow(k: Kit, width: number, light: string) {
  k.box(0, 1.382, -0.303, width, 2.8, 0.046, 'cafeWindow:#b99f92')
  k.box(0, 1.43, -0.039, width, 2.54, 0.022, glass)
  for (const side of [-1, 1]) {
    const x = side * width * 0.225
    k.box(side * (width / 2 - 0.051), 1.36, -0.166, 0.102, 2.76, 0.332, bronze)
    k.box(x, 2.414, -0.18, 0.012, 0.64, 0.012, bronze)
    k.cyl(x, 2.067, -0.18, 0.052, 0.091, 0.129, bronze, 8)
    k.cyl(x, 1.998, -0.18, 0.089, 0.063, 0.025, light, 8)
    cup(k, x, 0.935, -0.152)
  }
  k.box(0, 0.072, -0.166, width, 0.178, 0.332, bronze)
  k.box(0, 0.902, -0.172, width - 0.14, 0.066, 0.212, '#b67b4f')
  k.box(0, 3.022, -0.177, width, 0.644, 0.33, wine)
  k.box(0, 3.947, -0.17, width, 1.206, 0.291, 'perforated:#363132')
  if (width > 2)
    k.sign(0, 3.025, -0.002, 2.786, 0.415, 'COSTA COFFEE', 'transparent', cream, 0, {
      font: 'Arial',
      weight: 900,
      height: 0.95,
    })
}

function costa(k: Kit, night: boolean) {
  const light = night ? '!#ffdfab' : '!#fff4d8'
  cladding(k)
  k.at(-1.8, 0, 1.975, -Math.PI / 2, () => counter(k, light))
  k.box(0, 2.265, 6.075, 3.6, 4.57, 2.85, '#4a342a')
  k.box(2.76, 2.265, 5.235, 1.92, 4.57, 4.53, '#6c4032')
  k.at(2.76, 0, 2.67, Math.PI, () => cafeWindow(k, 1.92, light))
  k.box(-3.075, 2.265, 5.454, 2.55, 4.57, 4.092, '#63352a')
  k.at(-4.65, 0, 5.8, -Math.PI / 2, () => cafeWindow(k, 3.4, light))
  k.box(-4.5, 2.265, 3.754, 0.384, 4.57, 0.698, '#6c4032')
  k.box(-3.225, 1.659, 3.378, 2.85, 3.358, 0.128, '#792330')
  k.box(-3.225, 3.944, 3.398, 2.85, 1.212, 0.163, 'perforated:#3a363b')
  for (let i = 0; i < 4; i++) k.box(-3.225, 3.35 + i * 0.38, 3.32, 2.85, 0.042, 0.04, bronze)
  for (let i = 0; i < 11; i++)
    k.box(-4.52 + i * 0.259, 0.445, 3.315, 0.253, 0.752, 0.029, i % 2 ? '#ba7952' : '#b46f48')
  k.box(-3.225, 0.042, 3.313, 2.85, 0.115, 0.026, bronze)
  k.at(-3.225, 2.064, 3.304, Math.PI, () => roundel(k, light))
  // Seal the reveals where each orthogonal window meets the sloping
  // cladding and the vent meets the gallery soffit.
  k.box(-1.786, 2.272, 3.328, 0.064, 4.588, 0.056, bronze)
  k.box(1.786, 2.272, 2.701, 0.064, 4.588, 0.062, bronze)
  k.box(-3.225, 4.548, 3.355, 2.85, 0.061, 0.11, bronze)
  k.box(-4.594, 4.548, 5.8, 0.11, 0.061, 3.4, bronze)
  k.box(2.76, 4.548, 2.726, 1.92, 0.061, 0.11, bronze)
}

function chair(k: Kit, colour: string) {
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      k.box(side * 0.181, 0.207, end * 0.164, 0.039, 0.449, 0.04, '#905532', -end * 0.077, 0, side * 0.066)
    k.box(side * 0.191, 0.66, -0.181, 0.144, 0.417, 0.07, colour, -0.141, -side * 0.67)
    if (colour === wine) k.box(side * 0.225, 0.552, 0.018, 0.083, 0.278, 0.373, colour, 0.128)
  }
  k.box(0, 0.455, 0, 0.478, 0.099, 0.415, colour === wine ? '#a93042' : colour)
  k.box(0, 0.661, -0.222, 0.29, 0.42, 0.071, colour, -0.141)
}

function table(k: Kit, row: number, side: number) {
  k.cyl(0, 0.022, 0, 0.183, 0.201, 0.072, bronze)
  k.box(0, 0.375, 0, 0.085, 0.648, 0.085, bronze)
  k.cyl(0, 0.727, 0, 0.39, 0.38, 0.062, row === side ? '#e1d7c8' : '#dcab71')
  if (row !== -side) {
    k.box(0.066, 0.767, 0.035, 0.38, 0.018, 0.245, '#674031')
    cup(k, -0.046, 0.776, 0.035)
    k.cyl(0.143, 0.785, 0.029, 0.092, 0.062, 0.018, cream, 8)
    k.cyl(0.143, 0.824, 0.029, 0.044, 0.061, 0.061, '#d28b4a', 8)
  }
}

// Thin openwork as double-sided ribbon between the solid posts.
function fence(k: Kit, run: (typeof terrace.rails)[number]) {
  const { length, count, logo, first, last } = run
  const pitch = length / count
  for (let i = first ? 0 : 1; i < (last ? count + 1 : count); i++) {
    const x = i * pitch - length / 2
    k.box(x, 0.503, 0, 0.046, 1.04, 0.046, bronze)
    k.box(x, 0.019, 0, 0.089, 0.066, 0.089, '#3d3029')
    k.box(x, 1.036, 0, 0.068, 0.048, 0.068, steel)
  }
  for (let i = 0; i < count; i++) {
    const x = i * pitch - length / 2
    if (logo && i === 1) {
      k.box(x + pitch / 2, 0.574, 0, pitch - 0.052, 0.741, 0.055, wine)
      k.sign(x + pitch / 2, 0.574, 0.036, pitch * 0.798, 0.319, 'COSTA', 'transparent', cream, 0, {
        font: 'Arial',
        weight: 900,
        height: 0.986,
        raised: true,
      })
      continue
    }
    for (let j = 0; j < 5; j++)
      for (const slope of [-1, 1]) {
        const center = x + ((j + 0.5) * pitch) / 5
        const span = (slope * pitch) / 10
        let a = center - span,
          y = 0.198
        for (const [bend, high] of [
          [0, 0.419],
          [0.49, 0.524],
          [0.49, 0.625],
          [0, 0.73],
          [-1, 0.951],
        ]) {
          const b = center + bend * span
          k.tri([a - 0.012, y, 0], [a + 0.012, y, 0], [b - 0.012, high, 0], bronze)
          k.tri([b - 0.012, high, 0], [b + 0.012, high, 0], [a + 0.012, y, 0], bronze)
          a = b
          y = high
        }
      }
  }
  for (const y of [0.184, 0.966]) k.box(0, y, 0, length, 0.037, 0.035, bronze)
}

function seating(k: Kit) {
  for (const { x, z, yaw, side, row, chairs } of terrace.tables) {
    k.at(x, 0, z, yaw, () => table(k, row, side))
    for (const seat of chairs) {
      const colour = seat.armchair ? wine : row === side ? '#815642' : '#4e515b'
      k.at(seat.x, 0, seat.z, seat.yaw, () => chair(k, colour))
    }
  }
  for (const run of terrace.rails) k.at(run.x, 0, run.z, run.yaw, () => fence(k, run))
}

export function courtFurniture(k: Kit, night = false) {
  escalatorBank(k, escalator)
  k.at(escalator.x, 0, -escalator.s, escalator.yaw, () => {
    costa(k, night)
    k.at(terrace.x, 0, terrace.z, 0, () => seating(k))
  })
}
