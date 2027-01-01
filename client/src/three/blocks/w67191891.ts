import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archLine,
  archRing,
  archTop,
  block,
  buttress,
  decorated,
  foil,
  light,
  plate,
  pointedWindow,
  reveal,
  ribbon,
  windowHole,
  type Arch,
} from '../regional/bodleyMasonry'
import { pitch, rect } from '../regional/magdaleneRiver'
import { aisle, chancel, origin, yaw } from '../regional/places/plans/stMaryDitton'
import {
  ashlar,
  base,
  centre,
  cornice,
  covering,
  dark,
  dress,
  roof,
  rubble,
  tower,
  towerHalf,
  zinc,
} from '../regional/stMaryDitton'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// St Mary the Virgin, Fen Ditton. Environment Agency 1 m TL4560 terrain
// and surface heights, relative to the church's median site level.
// The dressed porches, window divisions and buttressed bays follow
// https://historicengland.org.uk/listing/the-list/list-entry/1127430.
// John Sutton, 2011, 2022 and 2024, especially the view down Church Street.
// https://www.geograph.org.uk/photo/2452653 and https://www.geograph.org.uk/photo/7692046
const both = [-1, 1]
const end = 23.747,
  length = 36.463,
  aisleEdge = 8.678,
  half = 3.994
const jamb = 'portland:#d9cbb2'

// The four-light east window has cusped heads, paired foils and a
// second tier of tracery. The painted figures cannot be read from here.
function eastWindow(k: Kit, a: Arch) {
  const holes: Vec2[][] = []
  const step = a.w / 4
  for (const n of [-1.5, -0.5, 0.5, 1.5])
    holes.push(light(n * step, step - 0.124, a.sill, a.spring - 0.407, a.spring + 0.246))
  for (const s of both) {
    holes.push(foil(s * step, a.spring + 0.566, 0.374))
    holes.push(foil(s * 0.571, a.spring + 1.259, 0.291, 3, Math.PI / 2))
  }
  holes.push(foil(0, a.spring + 1.931, 0.346))
  pointedWindow(k, a, holes, { ...dress, glass: 'leaded:#353537' }, { depth: 0.397, drop: 0.251 })
}

function east(k: Kit) {
  const a = { x: 0, w: 3.627, sill: 1.902, spring: 5.916, apex: 8.761 }
  k.at(length, 0, centre, Math.PI / 2, () => {
    const gable: Vec2[] = [
      [-half, base],
      [half, base],
      [half, 6.099],
      [0, 11.239],
      [-half, 6.099],
    ]
    plate(k, gable, [windowHole(a, 0.251)], 0, rubble)
    eastWindow(k, a)
    block(k, 0, 0.46, 1.133, half * 2, -0.053, 0.069, ashlar, true)
    block(k, 0, 1.354, 1.477, half * 2, -0.041, 0.122, cornice, true)
    ribbon(
      k,
      [
        [-half - 0.071, 6.071],
        [0, 11.319],
        [half + 0.071, 6.071],
      ],
      0.247,
      -0.263,
      0.069,
      ashlar
    )
    k.box(0, 11.542, 0, 0.271, 0.31, 0.262, cornice)
    k.box(0, 11.932, 0, 0.131, 0.75, 0.125, cornice)
    k.box(0, 12.035, 0, 0.534, 0.113, 0.137, cornice)
  })
  // Gable at the junction with the lower nave roof.
  k.at(end, 0, centre, -Math.PI / 2, () => {
    plate(
      k,
      [
        [-half, 5.369],
        [half, 5.369],
        [half, 6.073],
        [0, 11.192],
        [-half, 6.073],
      ],
      [],
      0,
      rubble
    )
    ribbon(
      k,
      [
        [-half, 6.072],
        [0, 11.182],
        [half, 6.072],
      ],
      0.182,
      -0.152,
      0.055,
      ashlar
    )
  })
}

function chancelSide(k: Kit, s: number) {
  const project = (x: number) => s * x
  k.at(0, 0, centre + s * half, s === 1 ? 0 : Math.PI, () => {
    const west: Arch = { x: project(26.028), w: 1.579, sill: 1.562, spring: 3.997, apex: 5.257 }
    const middle: Arch = { x: project(30.422), w: 1.565, sill: 2.23, spring: 4.021, apex: 5.285 }
    const outer: Arch = { x: project(34.191), w: 1.546, sill: 2.227, spring: 4.023, apex: 5.283 }
    const lights = s === 1 ? [west, middle, outer] : [west]
    const outline = rect(project(end), base, project(length), 6.071)
    plate(
      k,
      outline,
      lights.map((a) => windowHole(a, 0.283)),
      0,
      s === 1 ? rubble : 'render:#847c70'
    )
    for (const a of lights) pointedWindow(k, a, decorated(a, 2), dress, { depth: 0.254, drop: 0.283 })
    k.box(west.x, 2.443, -0.139, 1.787, 0.116, 0.263, ashlar)
    if (s === -1) {
      // Blocked bay on the north wall, and a little two-centred opening
      // below the infill. https://www.geograph.org.uk/photo/2533157
      const blind: Arch = { ...middle, w: 1.833, sill: 2.324 }
      ribbon(k, archLine(blind, 0.114), 0.155, -0.044, 0.114, ashlar)
      for (const sign of both) block(k, blind.x + sign, blind.sill, blind.spring, 0.162, -0.051, 0.113, ashlar)
      block(k, blind.x, 2.195, 2.329, 2.221, -0.043, 0.136, ashlar, true)
      const low = { x: blind.x, w: 0.692, sill: 0.768, spring: 1.606, apex: 2.11 }
      plate(k, archRing(low), [], 0.023, dress.glass)
      ribbon(k, archRing(low, 0.096), 0.176, -0.032, 0.139, ashlar)
    }
    // A band of darker stone and flint below the chancel sills.
    for (const [a, b] of [
      [end, 27.974],
      [28.175, 35.881],
    ]) {
      const x = project((a + b) / 2),
        top = a === end ? 1.163 : 1.843
      if (s === 1) {
        panel(k, x, (top + 0.725) / 2, 0.018, b - a, top - 0.725, 'flint:#b5ad97')
        block(k, x, top, top + 0.123, b - a, -0.046, 0.146, cornice, true)
      }
    }
    for (const x of chancel) {
      const u = project(x)
      buttress(
        k,
        u,
        0.699,
        base,
        [
          [1.037, 0.784],
          [2.909, 0.697],
          [4.439, 0.563],
          [5.059, 0.444],
        ],
        ashlar,
        cornice
      )
      if (s === 1) {
        // Small dark stone crosses set into the south dressings.
        k.box(u, 3.637, 0.569, 0.111, 0.463, 0.025, 'stone:#766959')
        k.box(u, 3.677, 0.573, 0.34, 0.113, 0.025, 'stone:#766959')
      }
    }
    k.cyl(project(28.791), 3.001, 0.093, 0.057, 0.057, 6.139, dark, 7)
  })
}

const nave = 4.092
function clerestory(k: Kit, s: number) {
  const z = centre + s * nave
  k.at(0, 0, z, s === 1 ? 0 : Math.PI, () => {
    const xs = [8.773, 12.963, 17.187, 21.478].map((x) => s * x)
    const apertures = xs.map((x) => rect(x - 0.712, 6.817, x + 0.712, 8.137))
    plate(k, rect(6.683 * s, 5.119, end * s, 8.716), apertures, 0, rubble)
    xs.forEach((x, i) => {
      const hole = rect(x - 0.589, 6.929, x + 0.589, 8.036)
      reveal(k, apertures[i], hole, 0, 0.202, ashlar)
      const openings = both.map((side) => light(x + side * 0.281, 0.482, 6.934, 7.675, 7.994))
      plate(k, hole, openings, -0.202, jamb)
      for (const o of openings) reveal(k, o, o, -0.202, 0.097, ashlar)
      plate(k, hole, [], -0.299, dress.glass)
      block(k, x, 6.721, 6.817, 1.564, -0.054, 0.118, ashlar, true)
    })
    if (s === 1) block(k, 22.962, 6.851, 7.826, 0.456, -0.043, 0.037, 'stone:#a69780')
  })
  pitch(
    k,
    [
      [0, 5.12, centre + s * aisleEdge],
      [end, 5.12, centre + s * aisleEdge],
      [end, 6.483, z],
      [0, 6.483, z],
    ],
    zinc
  )
  // Return over the short end of the aisle beside the belfry.
  k.box(towerHalf, 6.439, centre + s * ((nave + towerHalf) / 2), 2 * towerHalf, 0.093, nave - towerHalf, zinc)
  // Both the tower and the chancel are narrower than the clerestory.
  // Close the two exposed shoulders below its pitched roof.
  k.at(s > 0 ? end - 0.023 : 6.683, 0, centre, (s * Math.PI) / 2, () => {
    plate(
      k,
      [
        [-nave, 6.253],
        [nave, 6.253],
        [nave, 8.699],
        [0, 9.987],
        [-nave, 8.699],
      ],
      [],
      0,
      rubble
    )
  })
}

// Gargoyles throw the rain clear of the stringcourse. The upper
// courses are plain, with no battlements or pinnacles.
function gargoyle(k: Kit, x: number) {
  k.box(x, 4.929, 0.208, 0.26, 0.193, 0.497, 'stone:#998b73', 0.171)
  k.box(x, 4.867, 0.417, 0.216, 0.253, 0.236, ashlar, 0.225)
  k.box(x, 4.826, 0.54, 0.178, 0.084, 0.029, '#534a40')
  for (const s of both) k.box(x + 0.072 * s, 4.93, 0.517, 0.056, 0.058, 0.051, '#675f50')
}

function parapet(k: Kit, l: number, r: number, slope = 0) {
  const mid = (l + r) / 2,
    w = Math.abs(r - l)
  const angle = Math.atan2(slope, w)
  k.box(mid, 5.386, 0, w, 0.653, 0.351, 'stone:#c8b99f', 0, 0, angle)
  k.box(mid, 5.713, 0, w + 0.047, 0.113, 0.394, 'stone:#aaa28d', 0, 0, angle)
  k.box(mid, 5.043, 0.074, w, 0.111, 0.205, cornice, 0, 0, angle)
}

function aisleWall(k: Kit, s: number) {
  k.at(0, 0, centre + s * aisleEdge, s === 1 ? 0 : Math.PI, () => {
    const xs = s === 1 ? [2.432, 6.969, 16.187, 20.871] : [2.432, 6.969, 11.555, 16.187, 20.871]
    const lights = xs.map((x) => ({ x: s * x, w: 1.964, sill: 1.309, spring: 3.374, apex: 4.634 }))
    const low = rect(0, base, end * s, 5.249)
    plate(
      k,
      low,
      lights.map((a) => windowHole(a, 0.264)),
      0,
      rubble
    )
    for (const a of lights) {
      pointedWindow(k, a, decorated(a, 3), dress, { drop: 0.264, depth: 0.225, hood: false })
      ribbon(k, archLine(a, 0.174), 0.109, -0.02, 0.068, cornice)
      block(k, a.x, 0.94, 1.046, 2.466, -0.136, 0.111, ashlar, true)
    }
    for (const x of aisle)
      buttress(
        k,
        s * x,
        0.514,
        base,
        [
          [1.465, 0.65],
          [3.146, 0.51],
          [4.307, 0.328],
        ],
        ashlar,
        cornice
      )
    for (const x of [4.907, 18.069]) gargoyle(k, s * x)
    for (const x of [8.537, 14.532, 22.763]) k.cyl(s * x, 1.942, 0.092, 0.053, 0.053, 6.104, dark, 7)
    parapet(k, 0, end * s)
  })
}

// The east end has one large three-light window in each aisle.
function aisleEnd(k: Kit, s: number, d: number) {
  const x = d > 0 ? end : 0
  const inner = d > 0 ? half : towerHalf
  const wide = aisleEdge - inner
  k.at(x, 0, centre + s * (inner + wide / 2), (d * Math.PI) / 2, () => {
    const a: Arch = { x: 0, w: 2.131, sill: 1.463, spring: 3.683, apex: 5.009 }
    const side = wide / 2
    const face: Vec2[] = [
      [-side, base],
      [side, base],
      [side, 5.115 + (s * d > 0 ? 1.36 : 0)],
      [-side, 5.115 + (s * d < 0 ? 1.36 : 0)],
    ]
    plate(k, face, [windowHole(a, 0.283)], 0, rubble)
    pointedWindow(k, a, decorated(a, 3), dress, { drop: 0.283, depth: 0.281 })
    block(k, 0, 1.066, 1.182, wide, -0.095, 0.133, ashlar, true)
    if (s === 1) k.at(0, 0.68, 0, 0, () => parapet(k, -side, side, d * 1.36))
    else ribbon(k, [face[3], face[2]], 0.139, -0.18, 0.055, cornice)
  })
}

function innerDoor(k: Kit) {
  const a: Arch = { x: 0, w: 1.631, sill: -0.698, spring: 1.477, apex: 2.61 }
  const frame = archRing(a, 0.212)
  plate(k, rect(-1.272, base, 1.272, 3.083), [frame], 0.105, cornice)
  reveal(k, frame, archRing(a), 0.105, 0.091, ashlar)
  plate(k, archRing(a), [], 0.011, '#493a30')
  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 0.125
    const top = archTop(a, Math.abs(x) + 0.062)
    k.box(
      x,
      (a.sill + top) / 2,
      0.023,
      0.119,
      top - a.sill,
      0.027,
      i % 3 === 1 ? 'weatheredOak:#806348' : 'weatheredOak:#6d513c'
    )
  }
  for (const y of [-0.063, 1.266]) {
    k.box(-0.295, y, 0.047, 1.081, 0.071, 0.026, dark)
    k.cyl(0.24, y, 0.064, 0.073, 0.073, 0.024, dark, 8, Math.PI / 2)
  }
  k.box(0.584, 0.593, 0.047, 0.12, 0.242, 0.063, dark)
  k.cyl(0.584, 0.681, 0.109, 0.042, 0.042, 0.09, 'metal:#ad8442', 8, Math.PI / 2)
  for (const s of both) {
    const quatrefoil = foil(s * 0.834, 2.552, 0.221)
    plate(k, quatrefoil, [], 0.114, 'stone:#968b71')
    ribbon(k, [...quatrefoil, quatrefoil[0]], 0.044, 0.095, 0.153, ashlar)
  }
  block(k, 0, 3.03, 3.191, 2.692, -0.111, 0.239, ashlar, true)
}

function porch(k: Kit) {
  const x = 11.58,
    front = 4.85,
    width = 2.608
  k.at(x, 0, front, 0, () => {
    // Twelve mapped corners, with the return at the threshold cut from
    // edge 2. These side walls follow the same inset as the walking plan.
    const opening: Arch = { x: 0, w: 2.08, sill: base + 0.024, spring: 1.858, apex: 3.49 }
    const outer = archRing(opening, 0.214, 0)
    const inner = archRing(opening)
    const outline = rect(-width, base, width, 5.247)
    plate(k, outline, [outer], 0, rubble)
    reveal(k, outer, inner, 0, 0.201, ashlar)
    reveal(k, inner, inner, -0.201, 0.384, cornice)
    k.at(0, 0, -0.585, Math.PI, () => plate(k, outline, [inner], 0, 'stone:#b9ac97'))
    ribbon(k, archLine(opening, 0.251), 0.143, -0.038, 0.127, cornice)
    for (const s of both) {
      const u = 1.204 * s
      k.cyl(u, 0.549, 0.038, 0.098, 0.098, 2.563, ashlar, 9)
      for (const y of [-0.316, 1.857]) k.cyl(u, y, 0.039, 0.164, 0.153, 0.165, cornice, 8)
      block(k, u, 1.91, 2.021, 0.343, -0.193, 0.186, ashlar, true)
    }
    parapet(k, -width, width)
    gargoyle(k, -0.453)
  })
  for (const s of both) {
    k.at(x + s * width, 0, front / 2, (s * Math.PI) / 2, () => {
      plate(k, rect(-front / 2, base, front / 2, 5.255), [], 0, rubble)
      parapet(k, -front / 2, front / 2)
    })
    k.at(x + s * 2.016, 0, 2.243, (-s * Math.PI) / 2, () => {
      plate(k, rect(-2.037, base, 2.037, 5.112), [], 0, 'stone:#b9ad96')
      k.box(0, 1.118, 0.047, 1.598, 1.025, 0.092, 'weatheredOak:#725037')
      panel(k, 0, 1.113, 0.098, 1.454, 0.888, '#584732')
      for (let i = 0; i < 4; i++)
        panel(k, (i - 1.5) * 0.346, 1.137, 0.107, 0.284, 0.481, i === 2 ? '#d3c68e' : '#e7e1ce')
    })
  }
  k.at(x, 0, 0.207, 0, () => {
    plate(k, rect(-2.036, base, 2.036, 5.125), [], 0, 'stone:#b3a58c')
    innerDoor(k)
  })
  k.box(x, 5.038, 2.425, 5.217, 0.184, 4.844, zinc)
  for (const z of [0.581, 1.627, 2.752, 3.881]) k.box(x, 4.825, z, 4.121, 0.243, 0.191, 'weatheredOak:#694f39')
}

export default {
  id: 'w67191891',
  name: 'St Mary the Virgin, Fen Ditton',
  aliases: ['Fen Ditton Parish Church'],
  view: [3545.3, -1937.8, 3531.726, -1957.113, 6.04],
  wall: rubble.tint,
  roof: covering,
  eaves: 8.716,
  roofRise: 8.126,
  mass(k, site) {
    if (site.points.length !== 12) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      tower(k)
      east(k)
      for (const s of both) {
        chancelSide(k, s)
        clerestory(k, s)
        aisleWall(k, s)
        for (const d of both) aisleEnd(k, s, d)
      }
      porch(k)
      roof(k, 6.641, end + 0.014, 8.674, 9.987, 4.162)
      roof(k, end - 0.044, length - 0.096, 6.087, 11.19, 4.089, true)
    })
    return true
  },
} satisfies BuildingDetail
