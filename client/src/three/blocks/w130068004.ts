import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam, plane, slope } from '../regional/conduitShell'
import { band, corner, lid, side } from '../regional/forumFrame'
import { pitched, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { dormer } from '../regional/storeysWayParts'
import { masonry, opening, panel } from './botolphMasonry'
import { cream, frontage, oak, upper, type Light } from './lucyCavendish'
import type { BuildingDetail } from './types'

// Lucy Cavendish, west of Lady Margaret Road. The Oldham Hall roof comes down to
// one storey on the street. The low, curved Porters’ Lodge was added in 2005.
// Geograph 703753, 6999923 and 8138637, the college's 2024 map and the EA 1 m surface.
// See tools/buildings/sites/w130068004.json for the less certain elevations.
const brick = 'brick:#e6c5b5',
  roof = 'slate:#aa9386',
  lead = 'metal:#72797a',
  dark = '#39342f',
  eaves = 7.58,
  ridge = 11.05,
  lodge = 3.3

function rooms(x: number, width = 1.43): Light[] {
  return [0.52, 3.24, 5.96].map((y): Light => [x, width, y, y + 1.29, width > 1.1 ? 2 : 1])
}

// The three stair bays stand proud of the brick, their heads following the
// pitch of the gables. The white perimeter is particularly clear at the lodge.
function stair(k: Kit, x: number, side: number, base: number, top: number, w: number, entrance = false) {
  const a = x - (side * w) / 2,
    b = x + (side * w) / 2
  const at = (i: number) => a + (side * w * i) / 3
  const y = (i: number) => top - i * 0.55
  for (let i = 0; i < 3; i++) {
    const ring: P3[] = [
      [at(i), base, 0.08],
      [at(i + 1), base, 0.08],
      [at(i + 1), y(i + 1), 0.08],
      [at(i), y(i), 0.08],
    ]
    const pane = entrance ? (i === 1 ? 'glass:#516164' : 'glass:#627477') : 'glass:#23343f'
    sheet(k, side > 0 ? ring : ring.reverse(), pane)
    if (i) k.box(at(i), (base + y(i)) / 2, 0.106, 0.07, y(i) - base, 0.09, dark)
  }
  for (const i of [0, 3]) k.box(at(i), (base + y(i)) / 2, 0.12, 0.19, y(i) - base, 0.23, cream)
  beam(k, [a, top, 0.12], [b, y(3), 0.12], 0.2, 0.23, cream)
  k.box(x, base, 0.12, w + 0.24, 0.2, 0.24, cream)
  k.box(x, base + (y(3) - base) * 0.55, 0.1, w - 0.18, 0.08, 0.07, dark)
  if (entrance) k.box(x, 7.02, 0.107, w - 0.18, 0.078, 0.076, dark)
}

function street(k: Kit, w: number, low: number) {
  const bays = [-4.3, 0, 4.3]
  frontage(k, w, low, 3.37, brick, [
    [-6.42, 1.5, 0.77, 2.57, 2],
    ...bays.map((x): Light => [x, 2, 0.39, 3.12, 3]),
    [-2.15, 1.53, 0.72, 2.62, 2],
    [2.15, 1.53, 0.72, 2.62, 2],
    [6.44, 1.45, 0.74, 2.6, 2],
  ])
  // Three peaked roof lights above the first-floor line.
  for (const x of bays) {
    k.at(x, 0, -1.23, 0, () =>
      dormer(
        k,
        {
          w: 2.35,
          low: 4.45,
          top: 6.56,
          pitch: 0.99,
          side: dark,
          roof,
          trim: cream,
          hat: [1, 0],
          over: 0.11,
        },
        () => {
          panel(k, 0, 5.46, 0.025, 2.14, 2.03, 'glass:#263943')
          for (const u of [-0.36, 0.36]) k.box(u, 5.47, 0.064, 0.065, 2.1, 0.085, dark)
          k.box(0, 6, 0.067, 2.22, 0.066, 0.091, dark)
          k.box(0, 4.43, 0.09, 2.51, 0.1, 0.21, lead)
        }
      )
    )
  }
  for (const x of [-5.53, 5.52]) k.box(x, 1.52, 0.061, 0.09, 3.75, 0.11, dark)
}

// The four facets in front of the desk share one room. The clear panes take
// their reflections from the scene, including at dusk (Geograph 6999923).
function receptionScreen(k: Kit, w: number, low: number) {
  const light = opening(0, w - 0.18, 0.62, 2.79, 0.1)
  masonry(k, w, low, lodge, brick, [light], oak)
  const { sill, head, depth } = light,
    mid = (sill + head) / 2
  panel(k, 0, mid, -depth, light.w, head - sill, 'plateGlass:#adc1c3')
  for (const s of [-1, 0, 1]) k.box(s * (light.w / 2 - 0.032), mid, -0.06, 0.064, head - sill, 0.08, oak)
  for (const y of [sill + 0.034, 2.47, head - 0.034]) k.box(0, y, -0.048, light.w, 0.068, 0.08, oak)
  k.box(0, sill - 0.052, -0.01, light.w + 0.1, 0.095, 0.26, 'portland:#c8bbae')
}

function receptionDesk(k: Kit, p: Vec2[]) {
  // Inset the joints together so the worktop follows the bend of the window.
  const line = (d: number) => p.slice(12, 17).map((point, i) => corner(p[i + 11], point, p[i + 13], -d, -d))
  const rear = line(1.47),
    room = [...rear, ...line(0.1).reverse()],
    top = [...line(0.43), ...line(0.96).reverse()]
  lid(k, room, 2.79, '#b7a590', true)
  lid(k, room, 0.62, '#60524a')
  band(k, room, 0.62, 2.79, '#bca78a', [5, 6, 7, 8])
  band(k, top, 0.62, 1.16, '#86603f', [4, 9])
  band(k, top, 1.16, 1.22, '#d2ad79', [4, 9])
  lid(k, top, 1.22, '#d3b180')
  side(k, rear[1], rear[2], (w) => {
    k.box(0, 2.23, 0.13, w, 0.055, 0.26, oak)
    k.box(0.15, 1.35, 0.7, 0.065, 0.26, 0.075, dark)
    k.box(0.15, 1.56, 0.69, 0.48, 0.29, 0.057, '#43494a')
  })
}

function elevations(k: Kit, site: Feature) {
  walls(k, site, eaves, (face, low, i) => {
    const { w } = face
    const door = (x: number, width: number, n = 2): Light => {
      const sill = threshold(k, site, face, x) + 0.055
      return [x, width, sill, sill + 2.42, n, 'door']
    }
    const facework = (lights: Light[], top = eaves) => frontage(k, w, low, top, brick, lights)
    if (i === 8) return street(k, w, low)
    if (i === 19) {
      // The porters' roof ends halfway along this side of the garden wing.
      const half = w / 2
      k.at(-half / 2, 0, 0, 0, () => frontage(k, half, low, lodge, brick, [[0, 6.9, 0.8, 2.82, 7, 'oak']]))
      k.at(half / 2, 0, 0, 0, () => {
        frontage(k, half, low, eaves, brick, [
          [-2.76, 0.58, 3.51, 4.91],
          [-1.57, 0.58, 3.51, 4.91],
          [-1.42, 1.36, 6.04, 7.36, 2],
          [2.77, 0.49, 3.64, 4.94],
          [0.37, 0.52, 3.72, 4.97],
          [-0.91, 4.8, 0.62, 2.72, 5, 'oak'],
        ])
        stair(k, 1.62, 1, 5.37, 10.15, 2.65)
        k.box(-0.92, 3.08, 0.36, 5.25, 0.15, 0.96, lead)
      })
      return
    }
    if (i >= 9 && i <= 18) {
      // The short mapped footway w151911615 ends at the right-hand pair.
      if (i >= 12 && i <= 15) receptionScreen(k, w, low)
      else if (i === 16) facework([[-1.11, 2.29, 0.67, 2.83, 2, 'oak'], door(1.15, 2.04)], lodge)
      else if (i === 18)
        facework(
          [
            [-2.79, 4.41, 0.79, 2.72, 4, 'oak'],
            [2.62, 4.57, 0.79, 2.72, 4, 'oak'],
          ],
          lodge
        )
      else facework(i === 9 || i === 17 ? [] : [[0, w - 0.22, 0.62, 2.79, w > 2 ? 2 : 1, 'oak']], lodge)
      if (i <= 16) k.box(-w / 2 + 0.035, 1.45, 0.065, 0.14, 3.1, 0.14, oak)
      return
    }
    if (i >= 20 && i <= 24) {
      facework(i === 20 ? [] : i === 21 ? [door(0, 2.23)] : [[0, w - 0.23, 0.29, 2.77, 3, 'oak']], 3.05)
      return
    }
    switch (i) {
      case 0:
        return facework([...rooms(-1.65), ...rooms(1.53, 0.82)])
      case 1:
        return facework([...rooms(0.58), [-2.32, 0.68, 3.23, 4.57]])
      case 2:
        facework([])
        // Pale circular ornament on the otherwise blank end return.
        k.cyl(0.11, 5.4, 0.041, 0.57, 0.57, 0.09, 'portland:#d7d0bc', 16, Math.PI / 2)
        k.cyl(0.11, 5.4, 0.1, 0.48, 0.48, 0.052, '#78868f', 16, Math.PI / 2)
        return
      case 3:
        return facework([])
      case 4:
        facework([
          ...rooms(1.19),
          [2.91, 0.64, 6.05, 7.34],
          [-1.9, 1.57, 0.42, 1.82, 2],
          [-1.9, 1.57, 3.12, 4.62, 2],
        ])
        stair(k, -1.83, -1, 5.54, 9.96, 2.93)
        return
      case 5:
        return facework([])
      case 6:
        return facework([[0, 0.71, 3.28, 4.49]])
      case 7:
        return facework([[0.65, 1.81, 0.55, 2.53, 2]], 3.35)
      case 25:
        facework([...rooms(-1.41), ...rooms(1.45), [3.15, 0.54, 3.34, 4.72]])
        return
      case 26:
        return facework([...rooms(-0.63), ...rooms(1.31, 0.81)])
    }
  })
}

// The long grille faces the street. The broad brick cheeks continue above
// the adjacent flashing. First returns reach about 23.2 m AOD here.
function ventilator(k: Kit) {
  k.at(11.75, 0, 10.76, Math.PI / 2, () => {
    k.box(0, 10.9, 0, 2.3, 2.04, 1.04, brick)
    k.box(0, 12.12, -0.075, 2.3, 0.4, 0.89, brick)
    for (const s of [-1, 1]) k.box(s * 1.08, 12.12, 0.445, 0.14, 0.4, 0.15, brick)
    panel(k, 0, 12.12, 0.375, 2.02, 0.4, '#262727')
    for (let i = 0; i < 4; i++) k.box(0, 11.97 + 0.1 * i, 0.465, 2.02, 0.039, 0.12, 'metal:#babcb8', -0.22)
    k.box(0, 12.36, 0, 2.35, 0.08, 1.09, lead)
  })
}

// Local plan in metres from vertex 19. The long ridge climbs a little above
// the two transverse ones. A brick upstand splits the pitches at the crest.
function upperStoreys(k: Kit, p: Vec2[]) {
  receptionDesk(k, p)
  const north = 6.31,
    south = 38.87,
    left = 7.35,
    right = 15.94,
    axis = 11.12
  const end = (v: number, sign: number) => {
    k.at(axis, 0, v, sign === 1 ? 0 : Math.PI, () => {
      const a = (left - axis) * sign,
        b = (right - axis) * sign
      for (const [x, y] of [
        [a, 10.26],
        [b, ridge],
      ]) {
        const tri: P3[] = [
          [x, eaves, 0],
          [0, eaves, 0],
          [0, y, 0],
        ]
        sheet(k, x < 0 ? tri : tri.reverse(), brick)
        beam(k, [x, eaves, 0.075], [0, y, 0.075], 0.22, 0.18, cream)
      }
      k.box(0, 10.55, 0.075, 0.22, 1, 0.18, cream)
      if (sign < 0) stair(k, 1.82, 1, 3.93, 9.26, 2.78, true)
    })
  }
  end(north, -1)
  end(south, 1)
  const wing = (a: Vec2, b: Vec2, lights: Light[] = [], floor = lodge) =>
    upper(k, a, b, floor, eaves, brick, lights)
  wing(
    [right, north],
    [left, north],
    [
      [-1.59, 1.28, 6.25, 7.53, 2],
      [-1.59, 1.3, 3.94, 5.18, 2],
      [-0.52, 0.52, 3.96, 5.23],
    ]
  )
  wing([left, north], [left, 8.24])
  wing(
    [left, 8.24],
    [p[20][0] / 2, p[20][1] / 2],
    [
      [-1.71, 1.36, 4.23, 5.61, 2],
      [1.64, 1.37, 4.23, 5.61, 2],
    ]
  )
  wing(
    p[20],
    [left, 16.5],
    [
      [-1.71, 1.46, 3.58, 5.07, 2],
      [1.74, 1.46, 3.58, 5.07, 2],
    ],
    3.05
  )
  wing(
    [left, 16.5],
    [left, 23.36],
    [
      [-1.58, 1.25, 4.34, 6.86, 2],
      [1.58, 1.25, 4.34, 6.86, 2],
    ],
    3.05
  )
  wing([left, 23.36], p[25], [[0, 2.26, 4.01, 5.77, 3]], 3.05)

  function roofPlane(x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
    slope(
      k,
      [
        [x0, y0, z0],
        [x0, y0, z1],
        [x1, y1, z1],
        [x1, y1, z0],
      ],
      roof,
      cream
    )
    beam(k, [x0, y0 - 0.07, z0], [x0, y0 - 0.07, z1], 0.2, 0.13, cream)
  }
  roofPlane(7.03, 7.36, axis, 10.26, 6.13, 39.1)
  roofPlane(16.21, 7.39, axis, ridge, 6.13, 39.1)
  // The lean-to stops at the rainwater pipe, leaving a short brick return
  // below the high eaves. Keep the end trim clear of the first dormer.
  const stop = 8.2
  roofPlane(20.48, 3.16, 15.92, 7.65, stop - 0.14, 21.69)
  wing([right, stop], [right, north])
  k.box(right + 0.08, 5.41, stop - 0.24, 0.11, 4.25, 0.12, 'metal:#484646')
  sheet(
    k,
    [
      [axis, 10.22, 6.13],
      [axis, 10.22, 39.1],
      [axis, ridge, 39.1],
      [axis, ridge, 6.13],
    ],
    brick
  )
  k.box(axis, ridge, 22.62, 0.17, 0.125, 33.04, lead)
  for (const v of [stop, 21.49]) {
    const cheek: P3[] = [
      [right, 3.29, v],
      [20.26, 3.29, v],
      [right, 7.63, v],
    ]
    sheet(k, v === stop ? cheek.reverse() : cheek, brick)
    beam(k, [right, 7.58, v], [20.46, 3.17, v], 0.21, 0.24, cream)
  }
  k.at(5.36, 0, 12.37, 0, () =>
    pitched(k, { w: 5.32, d: 4.13, eaves, ridge: 10.58, finish: roof, wall: brick, trim: cream })
  )
  k.at(10.36, 0, 27.37, 0, () =>
    pitched(k, { w: 7.94, d: 4.18, eaves, ridge: 10.62, finish: roof, wall: brick, trim: cream })
  )
  ventilator(k)
  // Close the small offsets between the measured wall corners and the ridges.
  lid(
    k,
    [
      ...p.slice(0, 8),
      [right, north],
      [left, north],
      [left, 8.24],
      [p[20][0] / 2, p[20][1] / 2],
      p[20],
      [left, 16.5],
      [left, 23.36],
      p[25],
      p[26],
    ],
    eaves - 0.01,
    dark
  )
  // Low lodge, curved fan and the glazed garden room.
  const lodgeRoof: Vec2[] = [
    ...p.slice(9, 20),
    [p[20][0] / 2, p[20][1] / 2],
    [left, 8.24],
    [left, north],
    [right, north],
    [right, stop],
    [p[9][0], stop],
  ]
  lid(k, lodgeRoof, lodge, lead)
  // Fold the eaves round the bend in one continuous strip.
  const rim = p.slice(9, 20).map((v, i) => corner(p[i + 8], v, p[i + 10], 0.91, 0.91))
  const canopy = [...rim, ...p.slice(9, 20).reverse()]
  lid(k, canopy, 3.16, lead)
  lid(k, canopy, 2.99, dark, true)
  band(
    k,
    canopy,
    2.99,
    3.16,
    lead,
    rim.slice(1).map((_, i) => rim.length + i)
  )
  // The upper cap ends before the entrance, clear of the tall stair lights.
  const hub: P3 = [15.5, 4.62, 5.69]
  const fan = p.slice(9, 17)
  const towardsHub = (t: number) => fan.map(([x, z]): Vec2 => [x + t * (hub[0] - x), z + t * (hub[2] - z)])
  const inner = towardsHub(0.37),
    cap = towardsHub(0.3)
  for (let i = 0; i < fan.length - 1; i++) {
    const a: P3 = [fan[i][0], lodge, fan[i][1]],
      b: P3 = [fan[i + 1][0], lodge, fan[i + 1][1]]
    const c: P3 = [inner[i][0], 3.64, inner[i][1]],
      d: P3 = [inner[i + 1][0], 3.64, inner[i + 1][1]]
    plane(k, [a, b, d, c], lead)
    beam(k, a, c, 0.056, 0.054, 'metal:#555d60')
    side(k, inner[i], inner[i + 1], (w) => {
      const pair = w > 1,
        light = opening(0, w - (pair ? 0.32 : 0.22), 3.74, 4.12, 0.052)
      masonry(k, w, 3.64, 4.36, oak, [light], '#463b31')
      panel(k, 0, 3.93, -light.depth, light.w, 0.38, 'glass:#657371')
      if (pair) k.box(0, 3.93, -0.018, 0.052, 0.38, 0.068, oak)
    })
    c[1] = d[1] = 4.36
    const e: P3 = [cap[i][0], 4.36, cap[i][1]],
      f: P3 = [cap[i + 1][0], 4.36, cap[i + 1][1]]
    plane(k, [c, d, f, e], dark, true)
    e[1] = f[1] = 4.51
    plane(k, [e, f, hub], lead)
  }
  band(k, cap, 4.36, 4.51, lead, [cap.length - 1])
  for (const i of [0, fan.length - 1]) {
    const [x, z] = inner[i]
    const close = (ring: P3[], finish: string) => sheet(k, i === 0 ? ring.reverse() : ring, finish)
    close(
      [
        [fan[i][0], lodge, fan[i][1]],
        [x, lodge, z],
        [x, 3.64, z],
      ],
      dark
    )
    close(
      [
        [x, lodge, z],
        [hub[0], lodge, hub[2]],
        [hub[0], 4.36, hub[2]],
        [x, 4.36, z],
      ],
      dark
    )
    close([[cap[i][0], 4.36, cap[i][1]], [hub[0], 4.36, hub[2]], hub, [cap[i][0], 4.51, cap[i][1]]], lead)
  }
  const court: Vec2[] = [...p.slice(20, 26), [left, 23.36], [left, 16.5]]
  lid(k, court, 3.05, lead)
  const edge = p.slice(21, 26).map((v, i) => corner(p[i + 20], v, p[i + 22], 0.16, 0.16))
  const trim = [...edge, ...p.slice(21, 26).reverse()]
  lid(k, trim, 3.04, lead)
  lid(k, trim, 2.86, dark, true)
  band(
    k,
    trim,
    2.86,
    3.04,
    lead,
    edge.slice(1).map((_, i) => edge.length + i)
  )
  k.box(3.24, 3.12, 19.8, 4.68, 0.16, 4.75, dark)
  for (const s of [-1, 1]) {
    plane(
      k,
      [
        [0.85, 3.2, 19.8 + s * 2.36],
        [5.63, 3.2, 19.8 + s * 2.36],
        [5.63, 3.89, 19.8],
        [0.85, 3.89, 19.8],
      ],
      'glass:#839194'
    )
    sheet(
      k,
      [
        [3.24 + s * 2.39, 3.2, 17.44],
        [3.24 + s * 2.39, 3.2, 22.16],
        [3.24 + s * 2.39, 3.89, 19.8],
      ],
      lead
    )
    for (let j = 0; j <= 6; j++)
      beam(k, [0.85 + j * 0.797, 3.2, 19.8 + s * 2.36], [0.85 + j * 0.797, 3.89, 19.8], 0.065, 0.07, lead)
  }
}

export default {
  id: 'w130068004',
  name: 'Oldham Hall and Porters’ Lodge, Lucy Cavendish College',
  aliases: ['Oldham Hall, Lucy Cavendish College', 'College House, Lucy Cavendish College'],
  view: [-455.16, -791.9, -473.28, -785.12, 3.1],
  wall: brick,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    elevations(k, site)
    const [x, z] = site.points[19],
      yaw = -Math.atan2(0.446, 0.895),
      c = Math.cos(yaw),
      s = Math.sin(yaw)
    k.at(x, 0, z, yaw, () =>
      upperStoreys(
        k,
        site.points.map(([u, v]) => [(u - x) * c - (v - z) * s, (u - x) * s + (v - z) * c])
      )
    )
    return true
  },
} satisfies BuildingDetail
