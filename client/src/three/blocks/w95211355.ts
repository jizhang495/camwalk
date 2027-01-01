import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board } from '../regional/gwydirParts'
import { coat, face, flat, sheet } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { desk } from '../regional/regentOffices'
import { along, cover, strip } from '../regional/wallFrame'
import { masonry, opening, stroke } from './botolphMasonry'
import { bookcase, plate } from './pressDisplay'
import type { BuildingDetail } from './types'

// Ascham Road, Smb1001, 31 October 2021. The camera faces edge 3.
// https://commons.wikimedia.org/wiki/File:Milton_Road_Library,_Cambridge.jpg
// The mapped rectangle includes the lower community rooms and yard. EA
// first and last returns put the high roof over just the Milton Road end.
// Measure along the 32 m side from its north-west corner, Z outwards.
const brick = 'brick:#f6e7de:#c6b4a4:1'
const ashlar = 'portland:#fff9e7'
const light = 'portland:#f1e6d0'
const dark = 'metal:#413734'
const lead = 'metal:#686b6a'
const slate = 'slate:#454d5b'
const bronze = '#443532'
const eave = 7.78
const ridge = 11.18
const belt = 3.69
const width = 16.55
const depth = 12.85

// Four lights, with the horizontal rail near mid-height. A narrow outer
// sash in each side bay is a single light across.
function windowUnit(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  const glass = w < 0.85 ? 'glass:#7696b5' : x < 0 ? 'glass:#87a9d1' : 'glass:#8eb3dd'
  casement(k, x, y, w, h, z, w < 0.85 ? 1 : 2, 'plain', bronze, 4, 0.055, glass)
  k.box(x, y + h * 0.47, z + 0.045, w - 0.07, 0.067, 0.067, bronze)
  k.box(x, y - 0.01, z + 0.084, w + 0.038, 0.031, 0.144, dark)
}

function upper(k: Kit, w: number, windows: [number, number][]) {
  const holes = windows.map(([x, size]) => opening(x - w / 2, size, 4.04, 5.91, 0.115))
  k.at(w / 2, 0, 0, 0, () => {
    masonry(k, w, belt, eave, brick, holes, '#77503c')
    for (const o of holes) windowUnit(k, o.x, o.sill, -o.depth, o.w, o.head - o.sill)
  })
  k.box(w / 2, belt, 0.023, w, 0.128, 0.113, lead)
}

function pipe(k: Kit, x: number, top = eave) {
  k.cyl(x, top / 2 - 0.06, 0.089, 0.054, 0.054, top + 0.05, dark, 7)
  k.box(x, top - 0.132, 0.086, 0.189, 0.184, 0.158, dark)
  for (const y of [0.38, 2.77, 4.67, 6.82]) if (y < top) k.box(x, y, 0.075, 0.126, 0.038, 0.15, bronze)
}

// Broad ground-floor lights with aqua roller blinds. Leave the lower
// panes clear at the front and the meeting-room doors clear to the garden.
function frontage(k: Kit, w: number, bays: [number, number, number][], entry = false) {
  const holes = bays.map(([x, span]) => opening(x - w / 2, span, 0.035, 2.86, 0.145))
  if (entry) holes.push(opening(0, 1.73, -0.035, 2.9, 0.16))
  k.at(w / 2, 0, 0, 0, () => masonry(k, w, -0.43, belt, ashlar, holes, '#bcab92'))
  for (const [x, span, blind] of bays) {
    const l = x - span / 2,
      r = x + span / 2
    sheet(k, l, r, 0.035, 2.86, -0.14, plate)
    for (const edge of [l + 0.026, r - 0.026]) k.box(edge, 1.45, -0.098, 0.052, 2.83, 0.086, bronze)
    for (const y of [0.064, 2.828]) k.box(x, y, -0.098, span, 0.058, 0.086, bronze)
    if (blind > 0) sheet(k, l, r, blind, 2.838, -0.19, '#75b6b4')
    else {
      k.box(x, 1.45, -0.094, 0.08, 2.83, 0.091, bronze)
      for (const s of [-1, 1]) k.box(x + s * 0.118, 1.08, -0.026, 0.022, 0.48, 0.038, lead)
    }
    for (let u = l + 0.1; u < r - 0.06; u += 0.128)
      for (const y of [1.03, 1.47]) sheet(k, u, u + 0.031, y, y + 0.032, -0.131, '#b7d6cf')
  }
}

// The crest survives above the retained oak leaves. Use a raised shield
// and an engraved drawing for its small figures and scrolls.
function arms(k: Kit) {
  k.box(0, 4.602, 0.164, 1.15, 1.132, 0.26, light)
  k.box(0, 5.187, 0.16, 1.2, 0.035, 0.35, lead)
  board(
    k,
    0,
    4.669,
    0.336,
    1.17,
    1.169,
    (c, w, h) => {
      c.scale(w / 480, h / 450)
      const sandstone = c.createLinearGradient(-130, 40, 240, 320)
      sandstone.addColorStop(0, '#fff1cf')
      sandstone.addColorStop(0.6, '#e3c79c')
      sandstone.addColorStop(1, '#b6976c')
      const relief = (path: string, colour: string | CanvasGradient = sandstone) => {
        const p = new Path2D(path)
        c.shadowColor = '#4a321d'
        c.shadowOffsetX = -7
        c.shadowOffsetY = 10
        c.shadowBlur = 7
        c.fillStyle = colour
        c.fill(p)
        c.shadowColor = 'transparent'
        c.strokeStyle = '#fff2d4'
        c.lineWidth = 2
        c.stroke(p)
      }
      for (const s of [-1, 1]) {
        c.save()
        c.translate(240, 0)
        c.scale(s, 1)
        relief('M20 106 Q19 32 90 35 Q154 42 125 97 Q95 113 96 72 Q58 70 59 104 L97 132 L82 157 Z')
        relief(
          'M205 349 L146 333 Q119 301 148 256 Q156 228 117 214 L79 151 L123 173 Q173 165 164 112 L127 104 Q116 83 139 69 L166 61 L181 81 Q201 78 200 121 Q219 147 184 180 L198 239 Q205 283 176 298 Z'
        )
        relief('M177 162 Q206 159 211 115 Q213 200 189 230 L212 274 Q195 270 184 251 Z', '#c4ad81')
        relief('M148 77 L151 44 L166 63 M134 88 L151 82 L143 92 Z M116 97 L126 100 L119 105 Z', '#80623b')
        relief('M147 111 Q134 136 108 134 L72 127 L96 147 Q132 159 151 130 Z')
        relief('M132 174 Q181 188 179 213 L139 248 Q140 215 111 207 Z')
        for (let i = 0; i < 4; i++) {
          c.save()
          c.translate(169 - i * 4, 183 + i * 9)
          relief('M0 0 Q-19 14 -39 7 Q-20 23 0 8 Z')
          c.restore()
        }
        relief('M88 37 Q52 10 33 33 Q17 55 43 83 Q44 29 88 37 Z')
        relief('M8 415 Q20 370 99 381 Q216 398 225 361 L211 336 Q180 365 104 350 Q24 348 8 384 Z')
        c.restore()
      }
      relief('M204 42 V4 H217 V15 H230 V4 H250 V15 H263 V4 H276 V42 L266 64 H214 Z')
      relief('M218 44 Q240 26 262 44 L285 88 Q245 110 195 88 Z')
      relief('M153 118 L208 119 Q240 86 272 119 H327 V247 Q323 324 240 345 Q157 324 153 247 Z')
      relief('M157 209 Q240 146 323 209 L323 237 Q240 180 157 237 Z', '#cfb990')
      const arch = new Path2D(
        'M158 223 Q240 166 322 223 M190 193 V216 M230 179 V207 M270 183 V211 M303 199 V226'
      )
      c.strokeStyle = '#9f845e'
      c.stroke(arch)
      for (const x of [190, 240, 290]) {
        c.save()
        c.translate(x, 144)
        relief('M0 -10 Q10 -23 10 -8 Q27 -9 11 4 Q19 21 0 11 Q-18 23 -10 5 Q-27 -8 -10 -8 Q-10 -23 0 -10 Z')
        relief('M-17 129 L17 129 L10 137 H-9 Z M2 107 L16 125 H2 Z M-3 111 V125 H-14 Z')
        c.restore()
      }
      c.fillStyle = '#634728'
      c.font = '26px Georgia, serif'
      c.fillText('FLOREAT', 126, 369)
      c.fillText('CANTABRIGIA', 346, 369)
    },
    { clear: true, scale: 430 }
  )
}

// KylieTastic, 30 July 2026. The arch, stepped lintel, letter plate
// and cylindrical wall lamps belong to the closed Ascham Road entrance.
// https://commons.wikimedia.org/wiki/File:Milton_Road_Library_Entrance,_1936,_Cambridge.jpg
function portico(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(s * 1.14, 1.39, 0.2, 0.57, 2.96, 0.46, light)
    k.box(s * 1.14, 0.23, 0.27, 0.65, 0.69, 0.56, light)
    for (const x of [0.911, 1.298]) k.box(s * x, 1.75, 0.429, 0.123, 2.35, 0.078, light)
    for (let y = 0.594; y < 2.8; y += 0.45)
      sheet(k, s * 1.14 - 0.27, s * 1.14 + 0.27, y, y + 0.008, 0.47, '#b7a991')
    k.cyl(s * 1.15, 2.89, 0.565, 0.067, 0.067, 0.339, '#302e2a', 10)
    k.box(s * 1.15, 2.89, 0.463, 0.098, 0.132, 0.12, dark)
  }
  for (const [w, y, h] of [
    [2.98, 3.047, 0.354],
    [2.87, 3.454, 0.46],
    [2.46, 3.856, 0.334],
  ])
    k.box(0, y, 0.211, w, h, 0.529, h === 0.46 ? 'honedStone:#dfcfb6' : light)
  k.box(0, 4.04, 0.226, 2.52, 0.035, 0.536, lead)
  for (const s of [-1, 1]) {
    const x = s * 0.41
    sheet(k, x - 0.004, x + 0.004, 3.69, 4.023, 0.477, '#a59277')
    sheet(k, x * 2.03 - 0.004, x * 2.03 + 0.004, 3.226, 3.685, 0.477, '#a59277')
  }
  board(
    k,
    0,
    3.632,
    0.481,
    2.23,
    0.8,
    (c, w, h) => {
      c.font = '54px Georgia, serif'
      c.letterSpacing = '7px'
      c.scale(w / 900, h / 320)
      c.fillStyle = '#594635'
      c.shadowColor = '#fff8ed'
      c.shadowOffsetY = 2
      for (const [i, text] of ['1936', 'MILTON   ROAD', 'BRANCH  LIBRARY'].entries())
        c.fillText(text, 450, [66, 190, 258][i])
    },
    { clear: true, scale: 495 }
  )
  arms(k)
  const oak = '#825035'
  k.box(0, 1.42, 0.105, 1.745, 2.932, 0.19, '#402716')
  for (const s of [-1, 1]) {
    const x = s * 0.387
    k.box(x, 1.112, 0.217, 0.763, 2.154, 0.048, oak)
    for (const y of [0.684, 1.67]) {
      sheet(k, x - 0.252, x + 0.252, y - 0.352, y + 0.352, 0.246, 'weatheredOak:#6d412c')
      for (const dir of [-1, 1]) {
        k.box(x + dir * 0.268, y, 0.25, 0.033, 0.766, 0.031, '#6f4128')
        k.box(x, y + dir * 0.367, 0.25, 0.515, 0.032, 0.031, '#6f4128')
      }
    }
  }
  for (const y of [1.13, 1.63]) k.cyl(0.055, y, 0.258, 0.025, 0.025, 0.04, dark, 9, Math.PI / 2)
  k.box(-0.378, 1.157, 0.254, 0.339, 0.093, 0.021, 'metal:#784f31')
  k.box(-0.378, 1.162, 0.27, 0.248, 0.036, 0.017, dark)
  k.box(0.844, 1.314, 0.339, 0.055, 0.16, 0.14, dark)
  sheet(k, -0.743, 0.743, 2.26, 2.763, 0.208, 'glass:#384b54')
  for (let i = 0; i < 18; i++) {
    const a = (Math.PI * i) / 18,
      b = (Math.PI * (i + 1)) / 18
    stroke(
      k,
      0.74 * Math.cos(a),
      2.261 + 0.5 * Math.sin(a),
      0.74 * Math.cos(b),
      2.261 + 0.5 * Math.sin(b),
      0.236,
      0.019,
      oak
    )
  }
  for (const x of [-0.71, -0.18, 0.18, 0.71]) stroke(k, x * 0.156, 2.253, x, 2.761, 0.24, 0.019, oak)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    k.tri(
      [0, 2.248, 0.251],
      [0.146 * Math.cos(a), 2.249 + 0.106 * Math.sin(a), 0.251],
      [0.146 * Math.cos(b), 2.249 + 0.106 * Math.sin(b), 0.251],
      oak
    )
  }
  k.box(0, 0.005, 0.292, 1.74, 0.096, 0.451, ashlar)
}

// Draw the sloping parts separately. The two gables facing Milton Road
// have a short horizontal length of coping between the peaks.
function gables(k: Kit, bottom: number, line: Vec2[]) {
  for (let i = 1; i < line.length; i++) {
    const [x, y] = line[i - 1],
      [u, v] = line[i]
    const coords: Vec2[] = [
      [x, bottom],
      [u, bottom],
    ]
    if (v > bottom) coords.push([u, v])
    if (y > bottom) coords.push([x, y])
    face(
      k,
      coords.map(([s, h]) => [s, h, 0]),
      flat(brick),
      coords
    )
    strip(k, [x, y + 0.04, 0], [u, v + 0.04, 0], 0.086, 0.158, lead)
  }
}

function dormer(k: Kit) {
  k.box(0, 8.118, -0.512, 1.442, 1.032, 1.044, lead)
  k.box(0, 8.703, -0.53, 1.562, 0.132, 1.173, dark)
  k.box(0, 8.741, -0.5, 1.574, 0.033, 1.188, lead)
  windowUnit(k, 0, 6.806, 0.014, 1.335, 1.727)
}

function roofs(k: Kit) {
  const tiles = coat(slate)
  // The short cross-ridge from the front gable meets the first of the
  // two parallel ridges.
  for (const s of [-1, 1]) {
    const a = 23.1 + s * 2.75,
      b = s < 0 ? 14.8 : 31.35
    cover(
      k,
      [
        [a, eave, -1.35],
        [b, eave, -1.35],
        [b, ridge, -4.57],
        [23.1, ridge, -4.57],
      ],
      tiles
    )
    cover(
      k,
      [
        [a, eave, -0.83],
        [a, eave, -1.35],
        [23.1, ridge, -4.57],
        [23.1, ridge, -0.83],
      ],
      tiles
    )
    k.at(23.1 + s * 5.533, 0, -1.35, 0, () => dormer(k))
    k.box(a, 1.669, -1.088, 0.048, 4.01, 0.528, ashlar)
    k.box(a, (belt + eave) / 2, -1.088, 0.048, eave - belt, 0.528, brick)
    k.box(a, belt, -1.09, 0.086, 0.128, 0.598, lead)
  }
  k.at(23.1, 0, -0.83, 0, () => {
    gables(k, eave, [
      [-2.75, eave],
      [0, ridge],
      [2.75, eave],
    ])
    for (const x of [-0.572, 0.572]) windowUnit(k, x, 6.72, 0.009, 1.084, 1.726)
  })
  k.box(23.1, ridge, -2.72, 0.105, 0.133, 3.81, lead)
  // The survey returns between the parallel ridges stay near 11 m
  // except for short hips at the ends, hidden behind the twin gables.
  const hip = 8.82
  cover(
    k,
    [
      [17.11, ridge, -4.57],
      [29.04, ridge, -4.57],
      [29.04, ridge, -10.98],
      [17.11, ridge, -10.98],
    ],
    flat(lead)
  )
  for (const [edge, inside, turn] of [
    [14.8, 17.11, -Math.PI / 2],
    [31.35, 29.04, Math.PI / 2],
  ]) {
    cover(
      k,
      [
        [edge, ridge, -4.57],
        [inside, ridge, -4.57],
        [edge, hip, -6.69],
      ],
      tiles
    )
    cover(
      k,
      [
        [edge, hip, -6.69],
        [edge, hip, -8.86],
        [inside, ridge, -10.98],
        [inside, ridge, -4.57],
      ],
      tiles
    )
    cover(
      k,
      [
        [edge, ridge, -10.98],
        [inside, ridge, -10.98],
        [edge, hip, -8.86],
      ],
      tiles
    )
    k.at(edge, 0, -7.775, turn, () => {
      gables(k, eave, [
        [-depth / 2, eave],
        [-3.205, ridge],
        [-1.085, hip],
        [1.085, hip],
        [3.205, ridge],
        [depth / 2, eave],
      ])
      for (const x of [-3.205, 3.205]) windowUnit(k, x, 6.72, 0.009, 1.307, 1.726)
    })
  }
  cover(
    k,
    [
      [14.8, eave, -14.2],
      [31.35, eave, -14.2],
      [31.35, ridge, -10.98],
      [14.8, ridge, -10.98],
    ],
    tiles
  )
  for (const z of [-4.57, -10.98]) k.box(23.075, ridge, z, width, 0.133, 0.119, lead)
}

// Tiger, 22 April 2019, https://www.geograph.org.uk/photo/6129238.
// The north-west wing has one upper room in the roof. Few good EA roof
// returns survive here. The two eaves, rear slope and front gable fix it.
function westWing(k: Kit) {
  const w = 6.41,
    h = 5.41,
    peak = 8.49,
    long = 11.23
  k.at(3, 0.119, -2.18, 0, () => {
    frontage(k, w, [[3.149, 2.166, 0]])
    upperWall(0, 0)
    upperWall(-long, Math.PI)
    k.box(w / 2, 1.63, -long + 0.069, w, 4.12, 0.14, brick)
    for (const side of [-1, 1]) {
      const x = side < 0 ? 0 : w
      k.box(x - side * 0.07, (belt + h) / 2, -long / 2, 0.14, h - belt, long, brick)
      cover(
        k,
        [
          [x, h, 0],
          [x, h, -long],
          [w / 2, peak, -long],
          [w / 2, peak, 0],
        ],
        coat(slate)
      )
      k.box(x, h, -long / 2, 0.128, 0.133, long, dark)
      pipe(k, x - side * 0.14, h)
    }
    k.box(w / 2, peak, -long / 2, 0.114, 0.123, long, lead)
    k.box(0.068, 1.63, -long / 2, 0.136, 4.12, long, brick)
    k.box(w - 0.068, 1.63, -0.26, 0.136, 4.12, 0.52, ashlar)
    k.box(w / 2, -0.02, -long / 2, w, 0.136, long, '#998579')
    k.box(w / 2, 3.311, -long / 2, w, 0.124, long, '#e8e1cf')
    k.at(3.136, 0.048, -3.01, 0, () => desk(k, '#b19472', '#4c686d'))

    function upperWall(z: number, turn: number) {
      k.at(w / 2, 0, z, turn, () => {
        k.box(0, (belt + h) / 2, -0.074, w, h - belt, 0.148, brick)
        k.box(0, belt, 0.023, w, 0.128, 0.113, lead)
        gables(k, h, [
          [-w / 2, h],
          [0, peak],
          [w / 2, h],
        ])
        for (const side of [-1, 1]) {
          windowUnit(k, side * 0.635, 3.977, 0.008, 1.123, 1.52)
        }
      })
    }
  })
}

function ascham(k: Kit) {
  k.at(14.8, 0, -1.35, 0, () => {
    frontage(k, 5.55, [[3.003, 2.672, 0.77]])
    upper(k, 5.55, [
      [1.949, 1.35],
      [4.37, 0.688],
    ])
    pipe(k, 4.97)
  })
  k.at(20.35, 0, -0.83, 0, () => {
    frontage(
      k,
      5.5,
      [
        [0.847, 1.226, 0.33],
        [4.653, 1.226, 0.25],
      ],
      true
    )
    upper(k, 5.5, [
      [1.335, 1.28],
      [4.165, 1.28],
    ])
    k.at(2.75, 0, 0, 0, () => portico(k))
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) k.box(2.75 + side * 2.19, 6.361 + i * 0.038, 0.012, 0.228, 0.026, 0.025, dark)
      for (let i = 0; i < 2; i++) {
        const x = 2.75 + side * (1.71 + 0.333 * i)
        sheet(k, x - 0.136, x + 0.136, 1.21, 1.583, -0.13, i ? '#cecfb9' : '#268695')
        for (let j = 0; j < 3; j++)
          sheet(k, x - 0.089, x + 0.082, 1.392 + j * 0.044, 1.4 + j * 0.044, -0.12, '#505d5e')
      }
    }
  })
  k.at(25.85, 0, -1.35, 0, () => {
    frontage(k, 5.5, [
      [1.284, 2.129, 0.21],
      [3.987, 2.036, 0.63],
    ])
    upper(k, 5.5, [
      [0.681, 0.682],
      [2.554, 1.392],
      [4.238, 0.683],
    ])
    pipe(k, 5.071)
    k.cyl(2.65, 2.84, 0.071, 0.068, 0.068, 0.327, dark, 8)
  })
}

// Hugh Venables, 14 June 2019, https://www.geograph.org.uk/photo/6222228.
// Only use the permanent openings and roof lines from the building site.
function returns(k: Kit) {
  const pairs: [number, number][] = [
    [1.61, 1.335],
    [4.82, 1.335],
    [8.014, 1.335],
    [11.14, 1.335],
  ]
  k.at(31.35, 0, -1.35, Math.PI / 2, () => {
    frontage(k, 10.2, [
      [1.967, 1.997, 2.37],
      [4.828, 2.05, 0],
      [8.464, 1.917, 2.693],
    ])
    k.box(11.525, 1.633, -0.072, 2.65, 4.09, 0.15, brick)
    k.box(11.68, 1.294, 0.024, 1.642, 2.63, 0.056, bronze)
    for (const s of [-1, 1])
      sheet(k, 11.68 + s * 0.398 - 0.326, 11.68 + s * 0.398 + 0.326, 0.195, 2.468, 0.059, 'glass:#334748')
    upper(k, depth, pairs)
    pipe(k, depth / 2)
    for (let i = 0; i < 6; i++) k.box(8.9, 3.095 + i * 0.054, 0.021, 0.71, 0.024, 0.036, lead)
    for (const x of [3.326, 6.04]) k.cyl(x, 3.113, 0.071, 0.068, 0.068, 0.327, dark, 8)
  })
  k.at(31.35, 0, -14.2, Math.PI, () => {
    frontage(k, width, [
      [2.15, 1.6, 1.64],
      [6.31, 2.25, 1.08],
      [11.07, 2.12, 1.35],
      [14.58, 1.64, 1.78],
    ])
    upper(k, width, [
      [1.78, 1.36],
      [5.196, 1.36],
      [8.17, 0.686],
      [11.425, 1.36],
      [14.782, 1.36],
    ])
    for (const x of [0.3, width - 0.3]) pipe(k, x)
  })
  k.at(14.8, 0, -14.2, -Math.PI / 2, () => {
    k.box(depth / 2, 1.612, -0.071, depth, 4.076, 0.14, ashlar)
    upper(k, depth, [
      [1.03, 0.724],
      [5.181, 0.713],
      [10.411, 0.724],
    ])
  })
  // Flat-roofed link between the main building and west wing.
  k.at(9.41, 0, -2.7, 0, () => {
    frontage(k, 5.39, [[2.022, 2.81, 2.12]])
    k.box(2.695, 1.617, -10.51, 5.39, 4.14, 0.124, ashlar)
    k.box(2.695, 3.725, -5.275, 5.5, 0.146, 10.64, lead)
    k.box(2.695, 3.828, -5.275, 5.17, 0.07, 10.32, 'matte:#585850')
    for (const z of [-4.218, -8.101]) k.box(2.55, 4.104, z, 1.802, 0.55, 1.77, lead)
  })
}

// The operator lists public computers, meeting rooms and a reading garden.
// Fit out the room visible through the street glazing. Furniture positions
// are estimates. The library and the flats remain closed to the player.
function readingRoom(k: Kit) {
  k.box(23.075, -0.053, -7.778, width, 0.157, depth, '#666e70')
  k.box(23.075, 3.417, -7.778, width, 0.121, depth, '#dad9ce')
  k.box(23.075, 1.72, -7.61, width - 0.32, 3.4, 0.141, '#ddd9cc')
  for (const x of [16, 21.94, 25.541, 29.65]) k.box(x, 3.306, -4.2, 0.12, 0.051, 3.26, '#f4edda')
  for (const [i, x] of [16.54, 19.56, 22.58, 25.6, 28.62].entries()) {
    k.box(x, 1.121, -7.31, 2.971, 2.237, 0.378, '#786452')
    bookcase(k, opening(x, 2.905, 0.025, 2.207, 7.107), i, 5)
  }
  for (const [i, x] of [17.42, 19.22, 26.94, 28.74].entries())
    k.at(x, 0.025, -3.36, 0, () => desk(k, '#bb9a73', i % 2 ? '#217986' : '#759343'))
  k.at(29.286, 0.025, -9.743, Math.PI / 2, () => {
    k.box(0, 1.031, -0.114, 2.84, 2.02, 0.211, '#806d55')
    bookcase(k, opening(0, 2.734, 0.035, 2.012, 0), 4, 4)
  })
  // A low lime and blue reading corner beside the bookcase is visible
  // through the last light in the garden photograph (NEC strategy, p136).
  for (const side of [-1, 1]) {
    const z = -9.71 + 0.417 * side
    const tint = side > 0 ? '#94b648' : '#1e3951'
    k.box(30.47, 0.271, z, 0.717, 0.49, 0.815, tint)
    k.box(30.152, 0.637, z, 0.081, 0.372, 0.815, tint)
  }
  k.box(12.103, 0.038, -7.976, 5.36, 0.147, 10.49, '#898678')
  k.at(12.022, 0.109, -5.54, 0, () => desk(k, '#c2a483', '#536f6a'))
}

export default {
  id: 'w95211355',
  name: 'Milton Road Library',
  view: [769.28, -1564.23, 785.1, -1567.03, 3.81],
  wall: brick,
  roof: slate,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    along(k, site.points[3], site.points[0], () => {
      // The actual threshold is about 8 cm below the site's median.
      k.at(0, k.scope === 'building' ? 0 : -0.082, 0, 0, () => {
        ascham(k)
        returns(k)
        roofs(k)
        westWing(k)
        readingRoom(k)
      })
    })
    return true
  },
} satisfies BuildingDetail
