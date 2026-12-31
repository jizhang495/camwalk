import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plate, reveal, ribbon } from '../regional/bodleyMasonry'
import { coat, flat, sheet } from '../regional/homeFinish'
import { along, cover, strip } from '../regional/wallFrame'
import { masonry, opening } from './botolphMasonry'
import type { BuildingDetail } from './types'

// St Laurence's, looking back from the Milton Road drive. Edge zero of
// w95211356 is the west gable in the church description. X runs towards
// the parish room. The 2006 porch projects beyond the mapped wall.
// https://www.cambridge2000.com/cambridge2000/html/2025/P61110385o.html
const half = 6.69,
  width = 2 * half,
  length = 26.61,
  eave = 4.28,
  ridge = 11.32
const brick = 'stock:#d6ba91:#816c5c:1'
const buff = 'stock:#fff3d4:#9d856a:0.55'
const stone = 'portland:#e9dfc4'
const clay = 'pantile:#ebb29b'
const oak = '#6e412a'
const iron = 'enamel:#302925'
const lead = 'metal:#807c77'
const glass = 'plateGlass:#8b989f'
const red = 'enamel:#8b3024'
const plaster = 'render:#e2ded0'
const gable: Vec2[] = [
  [0, -0.44],
  [width, -0.44],
  [width, eave],
  [half, ridge],
  [0, eave],
]

// Eight pointed lights, a small octagonal hub and a deep, splayed reveal.
// Seen from outside the coloured glass is very dark. Use the blue-violet
// and amber of the interior photograph on the inner faces.
const centre = 5.91
const radial = (angle: number, r: number): Vec2 => [half + r * Math.cos(angle), centre + r * Math.sin(angle)]
const ring = (r: number, n = 32) => Array.from({ length: n }, (_, i) => radial((i * Math.PI * 2) / n, r))
const aperture = ring(1.166)
function rose(k: Kit) {
  const glassRing = ring(1.024)
  reveal(k, aperture, glassRing, 0, 0.207, brick)
  plate(k, glassRing, [], -0.212, 'glass:#3f3c45')
  const limestone = 'honedStone:#998a72'
  const around = ring(1.199)
  ribbon(k, [...around, around[0]], 0.078, -0.018, 0.047, brick)
  const hub = ring(0.136, 8)
  ribbon(k, [...hub, hub[0]], 0.04, -0.207, -0.154, limestone)
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4
    const p = radial(t, 1.024),
      a = radial(t - Math.PI / 8, 0.69),
      b = radial(t + Math.PI / 8, 0.69)
    ribbon(k, [a, p, b], 0.043, -0.207, -0.152, limestone)
    ribbon(k, [hub[i], p], 0.026, -0.21, -0.156, limestone)
    const z = -0.225
    const triangle = (a: Vec2, b: Vec2, c: Vec2, tint: string) => k.tri([...a, z], [...c, z], [...b, z], tint)
    triangle(hub[i], a, p, '#525091')
    triangle(hub[i], p, b, '#836a97')
    triangle(a, hub[i], hub[(i + 7) % 8], '#be7435')
  }
}

function notices(k: Kit) {
  const x = 10.37
  k.box(x, 1.527, 0.056, 2.027, 1.038, 0.113, iron)
  k.box(x, 2.079, 0.087, 2.213, 0.059, 0.199, iron)
  for (const s of [-1, 1]) {
    const u = x + s * 0.49
    sheet(k, u - 0.434, u + 0.434, 1.109, 1.978, 0.118, '#928678')
    for (let i = 0; i < 3; i++) {
      const a = u - 0.412 + 0.273 * i
      const high = 1.582 + 0.044 * Math.cos(3 * i + s)
      sheet(k, a, a + 0.254, high, 1.954, 0.124, i === 0 && s < 0 ? '#356178' : '#e6decd')
      sheet(k, a, a + 0.254, 1.127, high - 0.02, 0.125, i === 1 && s > 0 ? '#ba7059' : '#e1ddce')
      for (let j = 0; j < 4; j++)
        sheet(k, a + 0.022, a + 0.21, high + 0.102 + j * 0.038, high + 0.113 + j * 0.038, 0.129, '#706e65')
    }
  }
  k.box(x, 2.506, 0.024, 1.279, 0.534, 0.053, 'enamel:#eae9e0')
  for (const [i, line] of ['Saint Laurence', 'Catholic Church'].entries())
    k.sign(x, 2.609 - i * 0.187, 0.058, 1.179, 0.169, line, 'transparent', '#284273', 0, {
      font: 'Arial,sans-serif',
      border: false,
      height: 0.88,
      weight: 600,
      pixelsPerMetre: 320,
    })
  k.box(x, 0.785, 0.03, 0.527, 0.432, 0.061, '#e1e2db')
  k.sign(x, 0.918, 0.065, 0.137, 0.13, 'P', '#273d66', '#f2ecde')
}

function gableFront(k: Kit) {
  const door: Vec2[] = [
    [half - 1.025, -0.044],
    [half + 1.025, -0.044],
    [half + 1.025, 2.269],
    [half - 1.025, 2.269],
  ]
  plate(k, gable, [aperture, door], 0, brick)
  reveal(k, door, door, 0, 0.28, buff)
  rose(k)
  // Rusticated yellow brick at the two corners. Wrap the courses round
  // the return and finish them with short stone kneelers.
  for (const s of [-1, 1]) {
    const edge = half + s * half
    for (let i = 0; i < 7; i++) {
      const y = 0.304 + i * 0.565
      k.box(edge - s * 0.465, y, 0.003, 1.023, 0.516, 0.108, brick)
      k.box(edge + s * 0.016, y, -0.462, 0.072, 0.516, 0.91, brick)
    }
    k.box(edge - s * 0.319, 4.148, 0.045, 1.447, 0.26, 0.261, stone)
    strip(k, [edge, 4.277, 0.044], [half, ridge, 0.044], 0.091, 0.14, stone)
    k.box(edge - s * 0.861, 3.633, 0.126, 0.143, 0.144, 0.234, iron, 0.37)
    k.box(edge - s * 0.861, 3.592, 0.243, 0.115, 0.109, 0.016, '#d8d9c4', 0.37)
  }
  // The wire turns down to the lamp and the notice case at the right.
  k.box(11.31, 3.926, 0.077, 4.05, 0.022, 0.02, iron)
  k.box(9.29, 3.031, 0.077, 0.022, 1.79, 0.02, iron)
  k.box(10.112, 3.43, 0.145, 0.359, 0.204, 0.195, iron, 0.31)
  k.box(10.112, 3.389, 0.242, 0.29, 0.124, 0.017, '#d3d4b7', 0.31)
  k.box(half, ridge + 0.235, 0.205, 0.164, 2.952, 0.172, 'castConcrete:#8e8779')
  k.box(half, ridge + 1.177, 0.205, 1.154, 0.152, 0.162, 'castConcrete:#888374')
  k.cyl(half, ridge - 0.94, 0.194, 0.394, 0.26, 0.74, stone, 4)
  k.box(half, ridge - 1.707, 0.062, 0.112, 1.132, 0.135, iron)
  notices(k)
}

function porch(k: Kit) {
  const w = 3.96,
    high = 2.43,
    rise = 4.58,
    reach = 3.39
  k.at(half, 0, reach, 0, () => {
    masonry(k, w, -0.417, high, buff, [opening(0, 1.774, -0.063, 2.231, 0.174)])
    plate(
      k,
      [
        [-w / 2, high],
        [w / 2, high],
        [0, rise],
      ],
      [],
      0,
      buff
    )
    k.box(0, 2.327, 0.028, w, 0.201, 0.089, '#964f3f')
    for (let i = -31; i <= 31; i++)
      sheet(k, i * 0.062 - 0.004, i * 0.062 + 0.004, 2.229, 2.423, 0.074, '#a8755b')
    k.box(0, 3.064, 0.022, 0.056, 0.796, 0.046, '#884a38')
    k.box(0, 3.211, 0.022, 0.463, 0.062, 0.046, '#884a38')
    k.box(0, 3.867, 0.105, 0.163, 0.088, 0.212, iron)
    for (const s of [-1, 1]) {
      const edge = (s * w) / 2
      k.box(edge - s * 0.109, 0.991, -reach / 2, 0.218, 2.87, reach, buff)
      cover(
        k,
        [
          [edge, high, 0],
          [edge, high, -reach],
          [0, rise, -reach],
          [0, rise, 0],
        ],
        flat(glass)
      )
      for (let i = 0; i <= 5; i++) {
        const z = (-i * reach) / 5
        strip(k, [edge, high, z], [0, rise, z], 0.066, 0.053, i === 0 ? lead : 'metal:#ced1cf')
      }
      k.box(edge, high, -reach / 2, 0.104, 0.093, reach, lead)
      k.box(edge - s * 0.051, high - 0.08, -reach + 0.022, 0.109, 0.144, 0.142, iron)
      k.box(edge, 1.23, -reach + 0.055, 0.07, 2.5, 0.073, iron)
      k.box(s * 0.446, 1.111, -0.115, 0.878, 2.201, 0.08, red)
      sheet(k, s * 0.446 - 0.365, s * 0.446 + 0.365, 0.17, 2.119, -0.068, 'glass:#35282a')
      for (let i = 0; i < 5; i++) k.box(s * (0.104 + i * 0.164), 1.139, -0.037, 0.062, 2.014, 0.081, red)
      k.box(s * 0.09, 1.199, 0.042, 0.028, 0.437, 0.044, 'metal:#c7bfad')
    }
    k.box(0, rise, -reach / 2, 0.122, 0.126, reach, lead)
    k.box(0, -0.046, -reach / 2, w, 0.147, reach, stone)
    k.box(0, 1.196, -3.524, 2.01, 2.437, 0.091, oak)
    k.box(w / 2 + 0.014, 1.301, -1.518, 0.036, 0.468, 0.361, stone)
  })
}

// Six narrow side lights before the junction with the parish room. Cut
// both the exterior and the lining so the nave is visible from the drive.
const pitch = 2.49
function side(k: Kit, drive: boolean) {
  const centres = Array.from({ length: 6 }, (_, i) => 2.78 + i * pitch)
  if (!drive) centres.push(18.15, 21.09, 24.11)
  const holes = centres.map((d) => opening((d - length / 2) * (drive ? 1 : -1), 1.035, 1.48, 4.02, 0.224))
  k.at(length / 2, 0, 0, 0, () => {
    masonry(k, length, -0.43, eave, brick, holes, '#af8e6a')
    k.at(0, 0, -0.259, Math.PI, () => {
      masonry(
        k,
        length,
        1.419,
        eave,
        plaster,
        holes.map((o) => ({ ...o, x: -o.x, depth: 0.039 }))
      )
      k.box(0, 0.656, 0.034, length, 1.531, 0.093, brick)
      k.box(0, 1.438, 0.058, length, 0.05, 0.124, oak)
    })
    for (const { x, w, sill, head } of holes) {
      sheet(k, x - w / 2, x + w / 2, sill, head, -0.215, glass)
      for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.029), 2.751, -0.192, 0.058, head - sill, 0.078, iron)
      for (const y of [1.51, 2.372, 3.292, 3.99]) k.box(x, y, -0.181, w, 0.049, 0.085, iron)
      k.box(x, 1.452, -0.096, w + 0.108, 0.063, 0.318, '#80604b')
    }
    k.box(0, 3.9, 0.402, length, 0.173, 0.17, iron)
    for (const x of [-length / 2 + 0.766, length / 2 - 0.766]) {
      k.box(x, 1.874, 0.073, 0.107, 4.047, 0.119, iron)
      k.box(x, 3.891, 0.244, 0.124, 0.136, 0.39, iron)
    }
  })
}

function roof(k: Kit) {
  const tiles = coat('rolledClay:#945945')
  for (const x of [-0.41, width + 0.41]) {
    cover(
      k,
      [
        [x, 3.932, 0.11],
        [x, 3.932, -length - 0.11],
        [half, ridge, -length - 0.11],
        [half, ridge, 0.11],
      ],
      tiles
    )
    // The vertical drop must clear the rotated thickness on this steep roof.
    strip(k, [x, 3.819, -length / 2], [half, ridge - 0.113, -length / 2], 0.128, length + 0.07, '#594539')
    strip(k, [x, 3.709, -length / 2], [half, ridge - 0.223, -length / 2], 0.073, length - 0.153, plaster)
  }
  k.box(half, ridge, -length / 2, 0.178, 0.113, length + 0.221, clay)
}

// The lower roof and timber entrance run back to the separate presbytery.
// The rear slope is estimated from EA returns near the edge of the site.
function parishRoom(k: Kit) {
  const w = 10.16,
    end = 23.54,
    front = -16.02
  k.box(18.43, 1.602, -23.555, 10.22, 4.032, 14.94, brick)
  k.box(12.57, 1.632, -28.83, 1.69, 3.984, 4.52, brick)
  k.at(width, 0, front, 0, () => {
    for (const x of [1.09, 5.71, 8.57]) {
      k.box(x, 1.734, 0, 1.818, 1.435, 0.156, oak)
      sheet(k, x - 0.846, x + 0.846, 1.08, 2.391, 0.083, 'glass:#364041')
      k.box(x, 1.968, 0.099, 1.76, 0.061, 0.037, oak)
    }
    k.box(3.18, 1.263, 0, 1.81, 2.65, 0.137, oak)
    for (const s of [-1, 1])
      sheet(k, 3.18 + s * 0.424 - 0.356, 3.18 + s * 0.424 + 0.356, 0.62, 2.27, 0.074, 'glass:#353431')
    const brown = coat('rolledClay:#47352b')
    for (const [z, h] of [
      [0.41, 3.523],
      [-11.37, 3.627],
    ]) {
      cover(
        k,
        [
          [z > 0 ? 0 : -0.31, h, z],
          [w + 0.12, h, z],
          [w + 0.12, 6.645, -4.196],
          [-0.31, 6.645, -4.196],
        ],
        brown
      )
      // Stop the front gutter at the nave, clear of the final side light.
      const left = z > 0 ? 0 : -0.31,
        right = w + 0.12
      k.box((left + right) / 2, h - 0.038, z, right - left, 0.176, 0.139, iron)
    }
    k.box(w / 2, 6.649, -4.196, w + 0.62, 0.142, 0.173, clay)
    k.box(4.06, 3.841, -13.18, 11.92, 0.482, 3.75, lead)
  })
  k.at(end, 0, front, Math.PI / 2, () =>
    plate(
      k,
      [
        [0, 3.578],
        [11.37, 3.578],
        [4.196, 6.645],
      ],
      [],
      0,
      brick
    )
  )
}

// Taking Stock's views in both directions establish the laminated
// frames, benches and the gallery. The May 2026 diocesan photograph
// shows the red arch field and the plain wall around the cross.
// https://taking-stock.org.uk/building/cambridge-st-laurence/
// https://www.rcdea.org.uk/faith-fellowship-at-st-laurences-cambridge/
function nave(k: Kit) {
  k.box(half, 0.064, -length / 2, width - 0.455, 0.557, length - 0.074, '#5e554d')
  k.box(half, 3.307, -1.996, width - 0.521, 0.187, 3.77, oak)
  k.box(half, 3.92, -3.738, width - 0.554, 1.09, 0.102, '#aab5a4')
  for (const y of [3.36, 4.49]) k.box(half, y, -3.736, width - 0.481, 0.084, 0.171, oak)
  for (let i = -3; i <= 3; i++) k.box(half + i * 1.858, 3.91, -3.81, 0.082, 1.09, 0.072, oak)
  // Show the inside reveal and frame of the rose above the gallery.
  k.at(width, 0, -0.278, Math.PI, () => {
    plate(k, gable, [aperture], 0, brick)
    reveal(k, aperture, ring(1.023), 0, 0.056, plaster)
  })
  const timber = '#633823'
  for (let i = 0; i < 5; i++) {
    const z = -3.97 - i * pitch * 2
    for (const s of [-1, 1]) {
      const x = half + s * 6.232
      k.box(x, 2.239, z, 0.234, 4.003, 0.208, timber)
      strip(k, [x, 4.178, z], [half + s * 1.376, 9.089, z], 0.245, 0.208, timber)
      k.box(x - s * 0.19, 2.516, z, 0.172, 0.218, 0.163, stone)
    }
    k.box(half, 9.091, z, 2.906, 0.236, 0.208, timber)
  }
  // Joined seats with open ends leave the central and side aisles clear.
  for (let i = 0; i < 15; i++)
    for (const s of [-1, 1]) {
      const x = half + s * 3.032,
        z = -4.76 - i * 0.979
      k.box(x, 0.777, z, 4.317, 0.063, 0.39, '#9c6740')
      k.box(x, 1.024, z + 0.193, 4.317, 0.486, 0.054, '#805031', 0.071)
      for (const side of [-1, 1]) k.box(x + side * 2.156, 0.75, z, 0.061, 0.82, 0.44, '#784425')
    }
  // The shallow sanctuary occupies the last bay behind three steps.
  for (let i = 0; i < 3; i++)
    k.box(half, 0.406 + i * 0.137, -23.02 - i * 0.146, 10.79 - i * 0.36, 0.14, 7.042 - i * 0.292, '#524e49')
  plate(k, gable, [], -26.539, '#823831')
  const arch: Vec2[] = [
    [0, 0.28],
    [width, 0.28],
    [width, 4.04],
    [half + 3.47, 4.04],
  ]
  for (let i = 1; i <= 24; i++) {
    const a = (i * Math.PI) / 24
    arch.push([half + 3.47 * Math.cos(a), 4.04 + 3.47 * Math.sin(a)])
  }
  arch.push([0, 4.04])
  plate(k, arch, [], -26.52, '#d3d0a9')
  k.box(half, 4.18, -26.409, 0.173, 3.81, 0.127, oak)
  k.box(half, 5.214, -26.409, 1.964, 0.174, 0.139, oak)
  k.box(half, 1.548, -22.27, 2.979, 0.212, 1.117, '#eee4cd')
  for (const s of [-1, 1]) {
    k.box(half + s * 1.197, 1.085, -22.27, 0.271, 0.742, 0.906, stone)
    for (let i = 0; i < 3; i++) {
      const x = half + s * (0.865 + i * 0.186)
      k.cyl(x, 1.704, -22.27, 0.048, 0.082, 0.098, 'metal:#aa8d54', 6)
      k.cyl(x, 1.906, -22.27, 0.032, 0.034, 0.311, '#ece7cd', 6)
    }
  }
}

export default {
  id: 'w95211356',
  name: 'St Laurence’s Catholic Church',
  view: [825.31, -1572.9, 807.95, -1576.05, 5.34],
  wall: brick,
  roof: clay,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    along(k, site.points[0], site.points[1], () => {
      // The porch stands lower than the mapped site's median ground.
      k.at(0, k.scope === 'building' ? 0 : -0.205, 0, 0, () => {
        gableFront(k)
        porch(k)
        k.at(width, 0, 0, Math.PI / 2, () => side(k, true))
        k.at(0, 0, -length, -Math.PI / 2, () => side(k, false))
        k.at(width, 0, -length, Math.PI, () => plate(k, gable, [], 0, brick))
        roof(k)
        parishRoom(k)
        nave(k)
      })
    })
    return true
  },
} satisfies BuildingDetail
