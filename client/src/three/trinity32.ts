import { masonry, opening, panel, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { arc, sash, strip } from './regional/trumpingtonRowParts'
import { balcony } from './trinityCases'
import { monsoon } from './trinityMonsoon'

// No. 32, west side. The arched lights, ties and two paired dormers are
// visible above the former Arthur Shepherd shop on 27 August 2016.
// https://commons.wikimedia.org/wiki/File:32,_Trinity_Street.jpg
// https://commons.wikimedia.org/wiki/File:33_And_34,_Trinity_Street.jpg
// The newer Monsoon display follows the May 2026 view in trinityMonsoon.
// Fired reds, pale headers and mottled brown faces in 32.jpg. Use the
// shared Flemish courses, keeping their pale lime pointing independent.
const brick = 'mixedStock:#f5ac73:#c4a781:0.96',
  white = '#ebe7e2',
  putty = '#d2cac1',
  iron = 'enamel:#242329',
  lead = '#504b4c',
  glass = 'plateGlass:#95a3af',
  shopHead = 4.63,
  face = 0.106,
  jamb = 1.34

// Rubbed brick with fine joints fanning out from the curve. The flat
// shoulders rise with the arch on either side of the centre light.
function gaugedHead(k: Kit, low: [number, number][], high: [number, number][]) {
  const clay = ['#b26e49', '#a96944', '#9c5e40', '#b56844', '#a96342', '#9e6044', '#b87452']
  for (let i = 0; i < low.length; i++) {
    const [a, b] = low[i],
      [u, v] = high[i]
    if (i) {
      const [x, y] = low[i - 1],
        [s, t] = high[i - 1]
      sheet(k, [x, y, 0.004], [a, b, 0.004], [u, v, 0.004], [s, t, 0.004], clay[i % clay.length], 0.64, 1)
      stroke(k, x, y, a, b, 0.009, 0.022, '#623e32')
    }
    stroke(k, a, b, u, v, 0.008, 0.009, '#c2956e')
  }
}

function straightHead(k: Kit, x: number, y: number, w: number) {
  const row = (out: number): [number, number][] =>
    Array.from({ length: 17 }, (_, i) => [x + (i / 16 - 0.5) * (w + 0.38 * out), y + 0.331 * out])
  gaugedHead(k, row(0), row(1))
}

function palladianLight(k: Kit, o: Opening) {
  const { sill, head, depth } = o,
    half = o.w / 2,
    radius = 0.602,
    shoulder = head - 0.458,
    spring = head - radius,
    z = -depth,
    mid = (shoulder + sill) / 2,
    curve = arc(0, shoulder, radius, head - shoulder, 0, 18)
  // Fill the corners in wall coordinates so the bond runs through the
  // shoulders without restarting its pattern on either side of the fan.
  const cut: [number, number][] = [[-half, shoulder], ...curve, [half, shoulder]]
  strip(
    k,
    cut.map(([x, y]) => [o.x + x, y]),
    cut.map(([x]) => [o.x + x, head]),
    0,
    brick
  )
  k.at(o.x, 0, 0, 0, () => {
    for (let i = 1; i < cut.length; i++) {
      const [a, b] = cut[i - 1],
        [u, v] = cut[i]
      sheet(k, [a, b, z], [u, v, z], [u, v, 0], [a, b, 0], '#9a664f', 0.46, 0.85)
    }
    gaugedHead(k, curve, arc(0, shoulder + 0.416, 0.787, 0.424, 0, 18))
    for (const s of [-1, 1]) {
      const wing = (up: number): [number, number][] =>
        Array.from({ length: 7 }, (_, i) => {
          const t = s > 0 ? i / 6 : 1 - i / 6
          return [s * ((radius + up * 0.185) * (1 - t) + (half + up * 0.19) * t), shoulder + 0.416 * up]
        })
      gaugedHead(k, wing(0), wing(1))
    }

    const fan = arc(0, spring, radius, radius, 0, 18)
    const base: [number, number][] = fan.map(([x]) => [x, spring])
    for (const [d, finish] of [
      [z, '#312930'],
      [z + 0.009, glass],
    ] as const) {
      strip(k, base, fan, d, finish)
      panel(k, 0, (sill + spring) / 2, d, radius * 2, spring - sill, finish, 0.86, 0.56)
    }
    if (o.x > 0) panel(k, 0, sill + 0.159, z + 0.004, 1.093, 0.164, '#855b3d', 0.85, 0.56)
    for (const side of [-1, 1]) {
      const x = side * ((radius + half) / 2)
      panel(k, x, mid, z, half - radius, shoulder - sill, '#403639', 0.93, 0.53)
      if (side < 0)
        for (let i = 0; i < 4; i++)
          panel(
            k,
            x - 0.143 + i * 0.031,
            mid,
            z + 0.005,
            0.031,
            shoulder - sill,
            i % 2 ? '#715349' : '#b69b83',
            0.83,
            0.4
          )
      panel(k, x, mid, z + 0.009, half - radius, shoulder - sill, glass)
      k.box(x, shoulder - 0.041, z + 0.035, half - radius, 0.081, 0.064, putty)
      k.box(x, shoulder - 0.074, z + 0.065, half - radius, 0.026, 0.046, white)
      for (const u of [radius - 0.016, half - 0.045]) {
        k.box(side * u, mid, z + 0.033, 0.099, shoulder - sill, 0.061, putty)
        panel(k, side * u, mid, z + 0.069, 0.056, shoulder - sill, white)
      }
      for (let i = 1; i < 4; i++)
        panel(k, x, sill + (i * (shoulder - sill)) / 4, z + 0.035, half - radius, 0.029, white)
      panel(k, side * 0.18, (sill + spring) / 2, z + 0.036, 0.027, spring - sill, white)
    }
    for (let i = 1; i <= 3; i++)
      k.box(0, sill + (i * (spring - sill)) / 3, z + 0.04, 1.104, i === 2 ? 0.054 : 0.026, 0.042, white)
    strip(k, arc(0, spring, 0.53, 0.53, 0, 18), curve, z + 0.058, white)
    strip(k, arc(0, spring, 0.542, 0.542, 0, 18), arc(0, spring, 0.56, 0.56, 0, 18), z + 0.066, putty)
    strip(k, arc(0, spring, 0.166, 0.166), arc(0, spring, 0.193, 0.193), z + 0.036, white)
    for (let i = 1; i < 4; i++) {
      const a = (i * Math.PI) / 4,
        x = Math.cos(a),
        y = Math.sin(a)
      stroke(k, 0.179 * x, spring + 0.179 * y, 0.54 * x, spring + 0.54 * y, z + 0.038, 0.028, white)
    }
    k.box(0, sill + 0.046, z + 0.058, o.w, 0.092, 0.119, white)
    k.box(0, sill - 0.031, 0.023, o.w + 0.087, 0.067, 0.244, putty)
    k.box(0, sill - 0.068, 0.076, o.w + 0.084, 0.017, 0.129, '#8b7b70')

    // A recessed pale apron, visible through the splayed uprights,
    // connects the window sill to the deeper stone balcony below.
    const y = 5.083,
      span = o.w + 0.118
    panel(k, 0, y + 0.284, 0.043, o.w, 0.517, '#cbc0ac', 0.98, 0.54)
    for (const side of [-1, 1]) k.box(side * (half - 0.033), y + 0.292, 0.039, 0.086, 0.529, 0.165, putty)
    balcony(k, 0, y, 0, span)
    for (let i = 0; i < 10; i++) {
      const u = span * (i / 10 - 0.5)
      for (const side of [-1, 1])
        stroke(k, u + span / 20, y + 0.105, u + ((1 + side) * span) / 20, y + 0.581, 0.307, 0.014, '#242126')
    }
    k.box(0, y, 0.35, span + 0.142, 0.098, 0.028, white)
    k.box(0, y - 0.073, 0.13, span + 0.152, 0.064, 0.449, '#b5aa9c')
    k.box(0, y - 0.127, 0.076, span + 0.038, 0.052, 0.295, '#76675b')
  })
}

function sashLight(k: Kit, o: Opening, attic = false) {
  sash(k, o, {
    across: attic ? 3 : 4,
    up: 2,
    frame: white,
    glass: attic ? '#8794a3' : o.x < 0 ? '#bec5ce' : '#99a7b4',
    lowerGlass: attic ? '#6f7884' : '#2c2426',
    sill: attic ? '' : white,
  })
  // A band of reflected sky crosses the upper panes of the lower leaf.
  const h = o.head - o.sill
  if (!attic) {
    const sky = o.x < 0 ? 0.147 : 0.201
    panel(k, o.x, o.sill + h * (0.5 - sky / 2), -o.depth + 0.005, o.w - 0.13, h * sky, '#6c727c', 0.81, 1)
    k.box(o.x, o.sill - 0.101, 0.018, o.w + 0.133, 0.032, 0.164, '#827062')
    k.box(o.x, o.head - 0.045, -0.019, o.w, 0.054, 0.066, putty)
    straightHead(k, o.x, o.head, o.w)
  }
  panel(k, o.x, (o.sill + o.head) / 2, -o.depth + 0.027, o.w - 0.13, h - 0.12, glass)
}

function tie(k: Kit, x: number, y: number) {
  // Four pointed leaves of each iron anchor converge around a raised boss.
  const middle: [number, number, number] = [x, y, 0.072]
  for (let i = 0; i < 8; i++) {
    const edge = (j: number): [number, number, number] => {
      const r = j % 2 ? 0.083 : 0.182
      return [x + r * Math.cos((j * Math.PI) / 4), y + r * Math.sin((j * Math.PI) / 4), 0.008]
    }
    k.tri(middle, edge(i), edge(i + 1), i % 2 ? '#29282e' : '#3a393c')
  }
  k.cyl(x, y, 0.069, 0.039, 0.039, 0.047, iron, 6, Math.PI / 2)
}

function pipe(k: Kit, x: number, cornice: number) {
  const end = cornice - 0.814
  k.box(x, (end + shopHead) / 2, 0.076, 0.105, end - shopHead, 0.114, iron)
  for (const y of [4.91, 6.14, 8.46, 10.8, end - 0.107]) {
    k.box(x, y, 0.079, 0.137, 0.051, 0.138, iron)
    k.box(x, y, 0.023, 0.176, 0.034, 0.045, lead)
  }
  k.box(x, end + 0.126, 0.094, 0.184, 0.261, 0.143, iron)
  k.box(x, end + 0.257, 0.092, 0.205, 0.042, 0.172, iron)
  k.rod(x, end + 0.211, 0.077, x, cornice - 0.248, 0.044, 0.047, iron, 8)
}

function corniceAndDormers(k: Kit, w: number, y: number, axes: number[]) {
  // Continue the moulded cornice at No. 33. The existing roof lies just
  // behind it. Only the paired lights and cheeks rise above the survey.
  k.box(0, y - 0.544, 0.016, w, 0.044, 0.09, '#75665d')
  k.box(0, y - 0.473, 0.021, w, 0.107, 0.147, white)
  k.box(0, y - 0.306, 0.02, w, 0.23, 0.143, '#bcb5b0')
  k.box(0, y - 0.203, 0.033, w, 0.057, 0.144, white)
  k.box(0, y - 0.123, 0.028, w, 0.114, 0.143, putty)
  k.box(0, y - 0.048, 0.02, w, 0.092, 0.185, white)
  k.box(0, y + 0.015, -0.083, w, 0.032, 0.413, lead)
  sheet(
    k,
    [-w / 2, y, 0.013],
    [w / 2, y, 0.013],
    [w / 2, y + 0.299, -0.101],
    [-w / 2, y + 0.299, -0.101],
    'slate:#5d5858'
  )
  for (const u of axes) {
    k.at(u + 0.074, y, 0, 0, () => {
      k.box(0, 0.724, -0.943, 1.95, 1.469, 1.719, 'slate:#575457')
      k.box(0, 0.73, -0.072, 1.95, 1.436, 0.039, putty)
      for (const side of [-1, 1]) {
        sashLight(k, opening(side * 0.461, 0.822, 0.132, 1.361, 0.046), true)
        k.box(side * 0.92, 0.72, -0.006, 0.121, 1.419, 0.141, white)
      }
      k.box(0, 0.727, -0.002, 0.13, 1.43, 0.115, white)
      k.box(0, 1.406, -0.016, 2.012, 0.099, 0.207, white)
      k.box(0, 1.486, -0.836, 2.091, 0.069, 1.911, lead)
    })
  }
}

function sideDoor(k: Kit) {
  // No. 33's photograph shows the private leaf, narrow divided transom
  // and knocker between the white console and No. 32's timber pilaster.
  const x = jamb / 2,
    casing = '#4a2d29',
    door = '#241f23'
  k.box(x, 2.231, 0.089, jamb, 4.787, 0.207, casing)
  k.box(x, 1.337, 0.21, 0.993, 2.881, 0.053, door)
  panel(k, x, 3.086, 0.209, 0.983, 0.582, '#363033', 0.8, 0.52)
  panel(k, x, 3.086, 0.219, 0.983, 0.582, 'plateGlass:#74747d')
  for (const i of [-1, 0, 1]) k.box(x + 0.246 * i, 3.086, 0.244, 0.026, 0.585, 0.062, door)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.571, 2.235, 0.218, 0.164, 4.78, 0.156, casing)
    k.box(x + side * 0.504, 1.702, 0.259, 0.052, 3.48, 0.089, door)
    for (const [y, h] of [
      [0.665, 0.975],
      [2.062, 1.192],
    ]) {
      const u = x + side * 0.223
      panel(k, u, y, 0.241, 0.371, h, '#463838', 0.98, 0.54)
      panel(k, u, y, 0.249, 0.323, h - 0.057, '#302728', 1, 0.69)
    }
  }
  for (const y of [2.786, 3.416, 4.419]) k.box(x, y, 0.228, jamb, 0.076, 0.197, '#3b282a')
  k.box(x, 1.302, 0.256, 0.306, 0.062, 0.047, 'metal:#736052')
  k.ball(x, 1.828, 0.269, 0.063, 0.085, 0.038, iron)
  k.box(x, 0.022, 0.124, jamb, 0.118, 0.339, lead)
  k.box(0.095, 2.25, 0.301, 0.086, 4.575, 0.087, '#211e22')
}

export function trinity32(k: Kit, w: number, top: number) {
  sideDoor(k)
  k.at(w / 2, 0, 0, 0, () => monsoon(k, w, jamb))
  // The stained timber jamb and dark kick survive at the SageBrown join.
  const north = w - 0.076
  k.box(north, 1.986, 0.357, 0.141, 3.755, 0.035, '#5b3228')
  k.box(north, 0.203, 0.361, 0.148, 0.471, 0.054, '#272324')
  for (const y of [0.441, 3.158, 3.706]) k.box(north, y, 0.364, 0.15, 0.045, 0.065, '#6f4738')
  k.box(w / 2, shopHead - 0.056, 0.094, w, 0.107, 0.365, '#493437')
  k.box(w / 2, shopHead, 0.115, w, 0.036, 0.391, lead)
  k.at(w / 2, 0, face, 0, () => {
    const cornice = top - 0.295
    const axes = [-0.066 * w, 0.285 * w]
    const arches = axes.map((x) => opening(x, 2.074, 5.69, 7.648, 0.101))
    const lights = axes.map((x) => opening(x, 1.423, 9.778, 11.894, 0.101))
    masonry(k, w, shopHead, cornice - 0.903, brick, [...arches, ...lights], '#75523f')
    panel(k, 0, cornice - 0.713, 0, w, 0.38, brick, 1, 0.43)
    for (const o of arches) palladianLight(k, o)
    for (const o of lights) sashLight(k, o)
    for (const t of [-0.255, 0.118, 0.461]) for (const y of [4.884, 8.671]) tie(k, w * t, y)
    for (const y of [5.333, 7.411]) k.box(-0.307 * w, y, 0.013, 0.114, 0.557, 0.029, '#444044')
    for (const side of [-1, 1]) pipe(k, side * (w / 2 - 0.11), cornice)
    corniceAndDormers(k, w, cornice, axes)
  })
}
