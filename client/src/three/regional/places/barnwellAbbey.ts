import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { dormer, letters } from '../burleighParts'
import { pitched, sheet, threshold, walls, type P3 } from '../placeParts'
import { glass, hole, level, pierced, quad, type Hole } from '../wychfieldParts'
import { shallowDisplay } from '../../blocks/shopDisplays'
import { depth as wallDepth, gardenWalls, height as wallHeight } from './plans/barnwellAbbey'

// The Abbey Road bend at Newmarket Road. Footprints from the map at
// 774e0cc2a. Eaves and ridges follow the EA 2022 composite except where
// the street survey gives a third storey, or a later wing stands lower.
// Estimate the annexes, stacks, colours, precise divisions and rear views.
// Doorways and shop glass are recessed inside their mapped outline.
const red = 'brick:#9b5541'
const tile = 'slate:#9a5841'
const slate = 'slate:#545659'
const stock = 'stock:#c3af89'
const cream = '#e8ddc8'
const lime = 'plaster:#dfd1b9'
const stone = 'stone:#d3c4a7'

function roof(
  k: Kit,
  site: Feature,
  edge: number,
  d: number,
  eaves: number,
  ridge: number,
  wall: string,
  finish: string,
  extra = 0,
  hip = 0
) {
  const [x, z] = site.points[edge],
    [u, v] = site.points[(edge + 1) % site.points.length]
  const w = Math.hypot(u - x, v - z) + extra
  k.at(x, 0, z, Math.atan2(z - v, u - x), () =>
    k.at(w / 2, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves,
        ridge,
        wall,
        finish,
        trim: '#655952',
        hips: [hip, hip],
        over: 0.16,
        verge: 0.04,
      })
    )
  )
}

function stack(k: Kit, x: number, z: number, roof: number, wall: string, pots = 3) {
  const w = 0.34 + pots * 0.24
  k.box(x, roof - 0.27, z, w, 2.39, 0.71, wall)
  k.box(x, roof + 0.77, z, w + 0.09, 0.098, 0.79, wall)
  k.box(x, roof + 0.94, z, w + 0.13, 0.12, 0.84, wall)
  for (let n = 0; n < pots; n++) {
    const u = x + 0.24 * (n - (pots - 1) / 2)
    k.cyl(u, roof + 1.22, z, 0.095, 0.112, 0.48, '#9d5b40', 8)
    k.cyl(u, roof + 1.44, z, 0.113, 0.113, 0.08, '#803f31', 8)
  }
}

function casement(
  k: Kit,
  holes: Hole[],
  x: number,
  y: number,
  w: number,
  h: number,
  lights = 2,
  frame = cream
) {
  const a = hole(x, w, y, h, 0.16)
  holes.push(a)
  glass(k, a, -0.154, { lights, frame, bars: [0.5], bar: 0.052 })
  k.box(x, y - 0.045, 0.021, w + 0.14, 0.09, 0.161, stone)
  k.box(x, y + h + 0.092, 0.008, w + 0.19, 0.181, 0.105, stock)
}

// Shaded service lights, with a meeting rail below the transom.
function yard(k: Kit, w: number, h: number, upper = true) {
  const n = Math.floor(w / 3)
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5)
    for (const y of upper ? [1.03, h - 2.19] : [1.01]) {
      quad(k, x - 0.57, x + 0.57, y, y + 1.31, 0.014, '#d4ceba')
      quad(k, x - 0.51, x + 0.51, y + 0.071, y + 1.246, 0.02, 'glass:#454f52')
      quad(k, x - 0.51, x + 0.51, y + 0.79, y + 0.852, 0.024, '#c8c5b7')
    }
  }
}

function panelDoor(k: Kit, holes: Hole[], x: number, y: number, paint: string) {
  const a = hole(x, 1.18, y, 2.52, 0.23)
  holes.push(a)
  quad(k, a.l, a.r, a.y, a.Y, -0.224, paint)
  for (const s of [-1, 1])
    for (const mid of [0.42, 1.44]) {
      const h = mid < 1 ? 0.62 : 1.05
      const u = x + s * 0.252
      quad(k, u - 0.193, u + 0.193, y + mid - h / 2, y + mid + h / 2, -0.21, '#272d2a')
      quad(k, u - 0.164, u + 0.164, y + mid - h / 2 + 0.03, y + mid + h / 2 - 0.03, -0.204, paint)
    }
  glass(k, hole(x, 1.18, y + 2.06, 0.46), -0.2, { lights: 3, frame: cream })
  k.box(x + 0.38, y + 0.92, -0.166, 0.075, 0.13, 0.079, 'metal:#b88d49')
  k.box(x, y + 2.56, 0.02, 1.59, 0.14, 0.24, stone)
}

// Abbey House. List entry 1331811 (1950) and Cambridge City Council's
// 19 March 2002 report, appendix 1 pp 7–8. Concave shoulders, semicircle
// and date above the attic light. The later stair is west of the older
// range. The grouped chimneys flank that stair, clear of the new gable.
// https://historicengland.org.uk/listing/the-list/list-entry/1331811
// https://democracy.cambridge.gov.uk/Data/Property%20and%20Administration%20Sub%20Committee/20020319/Agenda/Item%207%20-%20ABBEY%20HOUSE%20-%20app%201.pdf
function shapedGable(k: Kit) {
  const profile: Vec2[] = []
  for (let i = 0; i <= 9; i++) {
    const t = (i * Math.PI) / 18
    profile.push([3.18 - 2.24 * Math.sin(t), 6.26 + 2.09 * (1 - Math.cos(t))])
  }
  for (let i = 1; i <= 8; i++) {
    const t = (i * Math.PI) / 16
    profile.push([0.94 * Math.cos(t), 8.35 + 0.94 * Math.sin(t)])
  }
  for (const side of [-1, 1])
    for (let i = 1; i < profile.length; i++) {
      const [u, a] = profile[i - 1],
        [v, b] = profile[i]
      const l = side * u,
        r = side * v
      quad(k, Math.min(l, r), Math.max(l, r), 6.08, a, 0.106, red)
      const triangle = side > 0 ? [r, l] : [l, r]
      sheet(
        k,
        [
          [triangle[0], a, 0.106],
          [triangle[1], a, 0.106],
          [r, b, 0.106],
        ],
        red
      )
      // The shaped parapet rises above the slopes. Return the brickwork
      // on its courtyard face as well as on the road.
      k.at(0, 0, -0.116, Math.PI, () => {
        quad(k, -Math.max(l, r), -Math.min(l, r), 6.08, a, 0, red)
        sheet(
          k,
          [
            [-triangle[1], a, 0],
            [-triangle[0], a, 0],
            [-r, b, 0],
          ],
          red
        )
      })
      const run = Math.hypot(v - u, b - a)
      const angle = side * Math.atan2(a - b, u - v)
      k.box((l + r) / 2, (a + b) / 2, 0.016, run + 0.023, 0.177, 0.48, red, 0, 0, angle)
      k.box((l + r) / 2, (a + b) / 2 + 0.104, 0.02, run + 0.03, 0.054, 0.56, tile, 0, 0, angle)
      k.box((l + r) / 2, (a + b) / 2 - 0.114, 0.14, 0.115, 0.112, 0.122, 'brick:#89412f', 0, 0, angle)
    }
  glass(k, hole(0, 1.1, 6.49, 1.36), 0.114, { lights: 2, bars: [0.32, 0.66], frame: cream })
  k.box(0, 7.94, 0.131, 1.52, 0.14, 0.196, red)
  k.box(0, 8.68, 0.141, 0.86, 0.42, 0.14, stone)
  k.sign(0, 8.68, 0.219, 0.79, 0.36, '1678', '#cabea5', '#53463c', 0, { font: 'Georgia', weight: 600 })
}

function abbeyHouse(k: Kit, site: Feature) {
  const eaves = 6.1
  walls(k, site, eaves, (face, base, i) => {
    const { w } = face,
      half = w / 2,
      holes: Hole[] = []
    const h = i === 1 ? 5.7 : eaves
    if (i === 12) {
      const centre = 7.62 - half
      for (const x of [-5.84, -2.85, 0, 2.85, 5.84]) {
        const u = x + centre
        if (x === 0) panelDoor(k, holes, u, Math.max(base, threshold(k, site, face, u)), '#39423d')
        else casement(k, holes, u, 0.83, 1.54, 1.61, 3)
        casement(k, holes, u, 3.68, 1.42, 1.53, 3)
      }
      casement(k, holes, half - 3.64, 1.03, 1.86, 1.34, 3)
      casement(k, holes, half - 3.46, 3.8, 1.77, 1.37, 3)
      for (const y of [3.03, 5.77]) {
        k.box(centre, y, 0, 15.24, 0.152, 0.178, 'brick:#b5664d')
        k.box(centre, y + 0.092, 0.048, 15.24, 0.04, 0.16, 'brick:#753827')
      }
      for (const side of [-1, 1]) k.box(centre + side * 4.14, 0.2, 0.019, 6.93, 0.39, 0.17, 'brick:#814435')
      // Bring the shaped parapet over the eaves. A broad brick course
      // under the two shoulders hides the gutter across this bay.
      k.box(centre, 5.97, 0.169, 6.41, 0.31, 0.351, red)
      k.box(centre, 5.82, 0.18, 6.56, 0.117, 0.384, 'brick:#ad5b42')
      k.at(centre, 0, 0.241, 0, () => shapedGable(k))
      for (const x of [half - 0.91, half + 6.28]) {
        for (const side of [-1, 1]) stack(k, x + side * 0.475, -3.79, 8.74, red, 2)
      }
    } else if (i === 1) {
      panelDoor(k, holes, -0.85, Math.max(base, threshold(k, site, face, -0.85)), '#4b4235')
      casement(k, holes, 0.96, 3.46, 1.37, 1.44)
    } else if (i === 4 || i === 5 || i === 6 || i === 8 || i === 11) {
      const n = Math.floor(w / 3)
      for (let j = 0; j < n; j++) {
        const x = w * ((j + 0.5) / n - 0.5)
        casement(k, holes, x, 0.98, 1.52, 1.48, 3)
        casement(k, holes, x, 3.61, 1.33, 1.56, 2)
      }
    }
    pierced(k, [-half, half], [base, h], holes, [0, 1, 2, 5].includes(i) ? lime : red)
  })
  level(k, site.points, 6.09, '#67534a')
  roof(k, site, 12, 8.04, 6.1, 8.8, red, tile, 10.2)
  roof(k, site, 8, 5.47, 6.1, 8.01, red, tile)
  roof(k, site, 1, 5.24, 5.7, 7.48, lime, tile)
}

// Riverside and Stourbridge Common Conservation Area Appraisal, 2012,
// pp 20–23 gives a 1930s corner salon, a three-storey Victorian north
// parade and the canted bays, paired brackets and painted lower glass
// at no. 123. Location of this detail along the run is an estimate.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/RIVERSIDE%20CAA.pdf
// The former Rose and Crown has the chamfer facing the roundabout.
// https://www.geograph.org.uk/photo/799791 (Keith Edkins, 2008)
// https://greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf#page=33

function display(k: Kit, left: number, right: number, paint: string, sample: number, angle = false) {
  const w = right - left
  const c = (left + right) / 2
  const door = angle ? c : sample % 2 === 0 ? left + 0.72 : right - 0.72
  const recess = angle ? 0.59 : 0.38
  k.box(c, 2.94, 0.034, w, 0.45, 0.18, paint)
  k.box(c, 3.18, 0.073, w + 0.018, 0.091, 0.24, cream)
  k.box(c, 2.69, 0.052, w, 0.09, 0.208, cream)
  if (angle || sample % 2 === 0) {
    for (const y of [2.791, 3.083]) quad(k, left + 0.27, right - 0.27, y, y + 0.016, 0.131, '#cda76f')
  }
  for (const x of [left + 0.09, right - 0.09]) {
    k.box(x, 1.39, 0.012, 0.18, 2.78, 0.176, paint)
    k.box(x, 0.18, 0.033, 0.218, 0.36, 0.213, paint)
    k.box(x, 2.79, 0.07, 0.225, 0.47, 0.25, cream)
    k.box(x, 3.07, 0.11, 0.236, 0.104, 0.304, stone)
    if (angle) {
      k.box(x, 2.784, 0.152, 0.154, 0.397, 0.111, stone, 0.34)
      k.cyl(x, 1.49, 0.081, 0.084, 0.093, 2.36, cream, 10)
    }
  }
  quad(k, door - 0.52, door + 0.52, 0, 2.66, -recess, paint)
  glass(k, hole(door, 0.92, 0.52, 2.04), 0.04 - recess, { frame: paint, bars: [0.8] })
  k.box(door + 0.31, 1.13, 0.1 - recess, 0.045, 0.407, 0.06, 'metal:#b6985f')
  // Turn the shop windows into the doorway under the fascia. The
  // canted sections and both cylindrical posts stay inside the wall.
  for (const side of [-1, 1]) {
    const edge = side === 1 ? right - 0.18 : left + 0.18
    const jamb = door + side * 0.52
    const run = Math.abs(edge - jamb)
    if (run < 0.15) continue
    const turn = angle ? 0.425 : 0
    const end = jamb + side * turn
    const width = run - turn
    const centre = (edge + end) / 2
    const sill = angle ? 0.95 : 0.48
    if (sample % 3 === 0 || angle)
      k.at(centre, sill, -0.212, 0, () => shallowDisplay(k, width, 2.63 - sill, sample))
    else {
      // Closed lower blinds under a strip of clear glass. The salon
      // has a partly screened window facing the corner.
      const x0 = centre - width / 2,
        x1 = centre + width / 2
      quad(k, x0, x1, sill, 2.63, -0.116, 'glass:#495d64')
      if (sample % 3 === 2) {
        quad(k, x0, x1, sill, 1.39, -0.106, '#a1aeaa')
        for (const y of [1.21, 1.3]) quad(k, x0, x1, y, y + 0.025, -0.102, paint)
      } else {
        for (let j = 0; j < 8; j++) {
          const y = 2.11 - j * 0.073
          quad(k, x0, x1, y, y + 0.059, -0.109, '#d8c7ac')
        }
      }
    }
    quad(k, centre - width / 2, centre + width / 2, 0, sill, -0.086, paint)
    k.box(centre, sill, -0.02, width, 0.094, 0.2, paint)
    k.box(centre, 2.18, -0.048, width, 0.081, 0.144, paint)
    if (!angle) {
      for (let i = 1; i < Math.round(width / 1.85); i++)
        k.box(centre + width * (i / Math.round(width / 1.85) - 0.5), 1.57, -0.051, 0.079, 2.19, 0.121, paint)
    }
    const z = -recess
    const depth = recess - 0.105
    k.at((jamb + end) / 2, 0, z + depth / 2, -side * Math.atan2(depth, turn), () => {
      const h = Math.hypot(depth, turn) / 2
      quad(k, -h, h, 0, sill, 0, paint)
      quad(k, -h, h, sill, 2.63, 0, angle ? 'glass:#637780' : paint)
      if (angle) k.box(0, 2.18, 0, h * 2, 0.064, 0.116, paint)
    })
    if (angle) k.cyl(end, 1.33, -0.062, 0.106, 0.106, 2.66, cream, 12)
    k.box(jamb, 1.31, 0.056 - recess, 0.084, 2.62, 0.114, paint)
  }
}

function salon(k: Kit, site: Feature) {
  const green = '#385550'
  const eaves = 5.5
  walls(k, site, eaves, ({ w }, base, i) => {
    const l = -w / 2,
      r = w / 2,
      holes: Hole[] = []
    if (i === 1 || i === 2 || i === 3) {
      if (i === 1) {
        holes.push(hole(0, w - 0.48, 0.03, 2.63, 0.42))
        display(k, l + 0.24, r - 0.24, green, 5)
      } else {
        const n = i === 2 ? 2 : 3
        for (let j = 0; j < n; j++) {
          const x = w * ((j + 0.5) / n - 0.5)
          casement(k, holes, x, 0.71, w / n - 0.64, 1.89, 3, green)
        }
      }
      const groups = i === 3 ? 3 : 2
      for (let j = 0; j < groups; j++) {
        const x = w * ((j + 0.5) / groups - 0.5)
        const a = hole(x, w / groups - 0.59, 3.55, 1.41)
        holes.push(a)
        glass(k, a, -0.16, { lights: 3, frame: green, bars: [0.74], bar: 0.045 })
      }
      for (const y of [3.14, 3.28, 5.38]) k.box(0, y, 0.044, w, 0.066, 0.142, cream)
      if (i === 1) {
        for (let j = 0; j < 3; j++) k.box(0, 5.51 + 0.14 * j, 0, w - 1.49 * j, 0.151, 0.276, stone)
      }
    } else if (i === 4) yard(k, w, eaves)
    else if (i === 5) {
      casement(k, holes, 0.73, 1.46, 1.52, 1.11, 2, green)
      casement(k, holes, 0.73, 3.55, 1.52, 1.41, 2, green)
    }
    pierced(k, [l, r], [base, eaves], holes, i === 4 ? stock : lime)
  })
  level(k, site.points, eaves, '#756f65')
  // Follow the cut corner with a hip behind the stepped parapet.
  site.points.forEach(([x, z], i) => {
    const [u, v] = site.points[(i + 1) % site.points.length]
    sheet(
      k,
      [
        [x, 5.5, z],
        [u, 5.5, v],
        [1396.45, 7.1, -548.31],
      ],
      'slate:#75544a'
    )
  })
}

function roseAndCrown(k: Kit, site: Feature) {
  const eaves = 7.4,
    paint = '#403d36'
  walls(k, site, eaves, (face, base, i) => {
    const half = face.w / 2,
      holes: Hole[] = []
    if (i === 4 || i === 5 || i === 6) {
      const n = i === 6 ? 5 : i === 5 ? 3 : 1
      for (let j = 0; j < n; j++) {
        const x = face.w * ((j + 0.5) / n - 0.5)
        casement(k, holes, x, 4.39, 1.37, 1.98, 2)
        if ((i === 5 && j === 1) || (i === 6 && j === 3)) {
          panelDoor(k, holes, x, Math.max(base, threshold(k, site, face, x)), paint)
        } else {
          casement(k, holes, x, 0.77, i === 5 ? 1.73 : 2.16, 2.06, 3, paint)
          k.box(x, 2.99, 0.093, i === 5 ? 1.94 : 2.47, 0.143, 0.244, stone)
        }
      }
      k.box(0, 3.44, 0, face.w, 0.51, 0.16, paint)
      k.box(0, 3.77, 0.045, face.w, 0.154, 0.198, cream)
      k.box(0, 7.09, 0, face.w, 0.235, 0.19, stone)
      for (const side of [-1, 1]) {
        const x = side * (half - 0.119)
        k.box(x, 1.58, 0.033, 0.195, 3.16, 0.154, stone)
        k.box(x, 3.06, 0.061, 0.337, 0.174, 0.229, stone)
      }
    } else if (i === 0 || i === 1) yard(k, face.w, eaves)
    pierced(k, [-half, half], [base, eaves], holes, red)
  })
  level(k, site.points, eaves, '#64544b')
  roof(k, site, 6, 7.18, eaves, 9.9, red, tile, 0, 2.84)
  roof(k, site, 3, 6.06, eaves, 9.36, red, tile, 0, 2.63)
  roof(k, site, 5, 6.8, eaves, 9.47, red, tile, 0, 3.12)
  walls(k, site, eaves, (_, __, i) => {
    if (i === 6) for (const x of [-4.32, 4.59]) stack(k, x, -3.55, 9.82, red, 4)
  })
}

function stalls(
  k: Kit,
  site: Feature,
  divisions: number[],
  colours: string[],
  eaves: number,
  ridge: number,
  depth: number,
  wall: string,
  cafe = -1
) {
  const tall = eaves > 7
  walls(k, site, eaves, ({ w }, base, i) => {
    const half = w / 2
    const openings: Hole[] = []
    if (i === 0) {
      for (let j = 0; j < divisions.length; j++) {
        const left = -half + (j ? divisions[j - 1] : 0),
          right = j === divisions.length - 1 ? half : -half + divisions[j]
        const span = right - left
        openings.push(hole((left + right) / 2, span - 0.41, 0.012, 2.64, 0.64))
        display(k, left + 0.205, right - 0.205, colours[j], j + divisions.length, cafe === j)
        const n = span > 7.2 ? 3 : 2
        for (let a = 0; a < n; a++) {
          const x = left + (span * (a + 0.5)) / n
          casement(k, openings, x, 3.91, 1.26, 1.68, 2)
          if (tall) casement(k, openings, x, 6.48, 1.1, 1.34, 1)
        }
        if (j === 0 || j % 2 === 1) stack(k, left + 0.42, -depth / 2, ridge, wall, 4)
        if (j > 0) {
          k.box(left, 1.58, 0.035, 0.142, 3.16, 0.162, stock)
          k.box(left, (eaves + 3.27) / 2, 0.059, 0.07, eaves - 3.27, 0.079, 'metal:#47473f')
        }
      }
      k.box(0, eaves - 0.27, 0.03, w, 0.131, 0.155, stone)
      if (tall) k.box(0, 6.03, 0.019, w, 0.106, 0.128, red)
    } else if (tall && i === 15) {
      // Abbey Road return with a narrow upper light beyond the old shop.
      for (let j = 0; j < 3; j++) {
        const x = half - 2.16 - 4.15 * j
        casement(k, openings, x, 3.98, 1.13, 1.62)
        casement(k, openings, x, 6.49, 1.13, 1.31, 1)
      }
      panelDoor(k, openings, -2.68, Math.max(base, 0.02), colours[0])
      casement(k, openings, half - 2.09, 0.86, 1.47, 1.73)
    } else if (w > 3 && i !== 1 && i !== site.points.length - 1) yard(k, w, eaves)
    pierced(k, [-half, half], [base, eaves], openings, wall)
  })
  level(k, site.points, eaves, '#695e51')
  roof(k, site, 0, depth, eaves, ridge, wall, slate)
}

// N Chadwick, 16 February 2015, https://www.geograph.org.uk/photo/4372868
// Mr Ignavy, 27 October 2020, https://www.geograph.org.uk/photo/6660596
// The second view shows the bay beside the shop, two newer dormers over
// the white house and a narrow light on its return. Bay depth, rear finish
// and joinery colours are estimates. Keep the shop anonymous.
function abbeyTerrace(k: Kit, site: Feature) {
  const eaves = 6.4,
    ridge = 9.1,
    run = 4.3,
    slope = (ridge - eaves) / run,
    whitewash = 'render:#dfddd7'
  walls(k, site, eaves, (face, base, i) => {
    const w = face.w
    if (i === 1) {
      const side = hole(7.1 - w / 2, 0.44, 4.14, 1.04)
      pierced(k, [-w / 2, w / 2], [base, eaves], [side], whitewash)
      return glass(k, side, -0.17, { frame: '#434143' })
    }
    if (i !== 0) {
      if (w > 3 && i !== site.points.length - 1) yard(k, w, eaves)
      return quad(k, -w / 2, w / 2, base, eaves, 0, stock)
    }
    // Metres east from the joint with the former Oddfellows.
    k.at(-w / 2, 0, 0, 0, () => {
      const shop: Hole[] = [],
        middle: Hole[] = [],
        end: Hole[] = []
      const foot = (x: number) => Math.max(base, threshold(k, site, face, x - w / 2))
      const light = (holes: Hole[], x: number, width: number, frame: string, count = 1, y = 3.75) => {
        const a = hole(x, width, y, 1.82, 0.16)
        holes.push(a)
        glass(k, a, -0.15, {
          lights: count,
          frame,
          tint: holes === end ? 'glass:#383a3b' : 'glass:#596164',
          bars: [holes === end ? 0.49 : 0.74],
          bar: 0.067,
        })
        k.box(x, y - 0.044, 0.01, width + 0.16, 0.09, 0.177, stone)
      }
      const blue = 'enamel:#223866',
        white = 'enamel:#f2efe9'
      panelDoor(k, shop, 0.85, foot(0.85), '#39312c')
      shop.push(hole(3.56, 3.62, 0.012, 2.64, 0.64))
      // Both the 2015 view and OSM n12086137866 show a barber here.
      // Screen the lower glass and show only the trade on the fascia.
      display(k, 1.75, 5.37, blue, 5)
      letters(k, 3.56, 2.94, 0.131, 2.42, 0.32, 'BARBERS', '#f0eee1', 'Georgia,serif')
      k.box(1.84, 1.49, 0.133, 0.162, 1.29, 0.074, white)
      for (let i = 0; i < 5; i++) {
        const y = 0.88 + i * 0.24
        sheet(
          k,
          [
            [1.759, y, 0.178],
            [1.921, y + 0.13, 0.178],
            [1.921, y + 0.23, 0.178],
            [1.759, y + 0.1, 0.178],
          ],
          '#ab3334'
        )
      }
      k.box(4.36, 2.65, 0.25, 2.06, 0.06, 0.52, blue, 0.19)
      k.box(4.36, 2.53, 0.5, 2.06, 0.14, 0.04, blue)
      light(shop, 0.85, 0.83, white)
      light(shop, 3.12, 1.8, white, 2)
      // Paired segmental heads and a broad centre stile over the shop.
      k.box(3.12, 4.67, -0.028, 0.131, 1.84, 0.177, white)
      for (const x of [2.64, 3.6]) {
        const p = (i: number, rise = 0, z = 0.08): P3 => [x + i * 0.16, 5.55 + rise - i * i * 0.013, z]
        const edge = x < 3 ? -3 : 3
        const cap = [p(edge), p(edge, 0, 0), p(edge, 0.19, 0), p(edge, 0.19)]
        sheet(k, edge > 0 ? cap : cap.reverse(), white)
        for (let i = -3; i < 3; i++) {
          const j = i + 1
          sheet(k, [p(i), p(j), p(j, 0.19), p(i, 0.19)], white)
          sheet(k, [p(i, 0, -0.12), p(j, 0, -0.12), p(j), p(i)], white)
          sheet(k, [p(i, 0.19), p(j, 0.19), p(j, 0.19, 0), p(i, 0.19, 0)], white)
        }
      }
      pierced(k, [0, 5.56], [base, eaves], shop, 'stock:#afb3a5:#968d7b:0.82')

      // The narrow canted bay has a dentilled cornice below the upper sill.
      const bay: Vec2[] = [
        [6.07, 0],
        [6.68, 0.28],
        [8.39, 0.28],
        [9, 0],
      ]
      for (let j = 0; j < 3; j++) {
        const [x, z] = bay[j],
          [u, v] = bay[j + 1],
          span = Math.hypot(u - x, v - z)
        k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
          quad(k, 0, span, base, 0.68, 0, lime)
          glass(k, hole(span / 2, span, 0.68, 1.93), 0, { lights: j === 1 ? 2 : 1, bars: [0.73], frame: cream })
          quad(k, 0, span, 2.61, 2.93, 0, lime)
          for (const y of [0.65, 2.64, 2.94]) k.box(span / 2, y, 0.02, span + 0.06, 0.094, 0.14, stone)
          for (let a = 0.12; a < span; a += 0.27) k.box(a, 2.816, 0.033, 0.094, 0.16, 0.105, cream)
        })
      }
      level(k, bay, 2.96, '#655f56')
      panelDoor(k, middle, 9.9, foot(9.9), '#e4e1d9')
      for (const x of [7.12, 9.21]) light(middle, x, 1.06, white, 2)
      pierced(k, [5.56, 10.83], [base, eaves], middle, lime)

      const timber = 'matte:#3d3836'
      panelDoor(k, end, 11.72, foot(11.72), '#403833')
      for (const x of [13.54, 15.17]) light(end, x, 1.21, timber, 1, 0.72)
      for (const x of [12.31, 14.92]) light(end, x, 1.12, timber)
      for (const y of [2.78, 3.24]) k.box(14.34, y, 0.02, 3.72, 0.103, 0.18, white)
      for (let j = 0; j < 12; j++) k.box(12.75 + j * 0.29, 3.12, 0.043, 0.1, 0.16, 0.131, whitewash)
      pierced(k, [10.83, w], [base, eaves], end, whitewash)
      for (const x of [5.56, 10.83, w - 0.12]) k.cyl(x, 3.13, 0.069, 0.057, 0.057, 6.31, 'enamel:#443e3b', 7)

      // Compress the low garden walls against the houses to preserve the
      // narrow footway on Newmarket Road. Leave a gap at each door.
      for (const { l, r, z } of gardenWalls) {
        const mid = (l + r) / 2,
          top = wallHeight - 0.07
        k.box(mid, (base + top) / 2, z, r - l - 0.04, top - base, wallDepth - 0.04, 'brick:#844b3a')
        k.box(mid, top + 0.035, z, r - l, 0.07, wallDepth, 'brick:#734338')
      }

      for (const x of [0.42, 5.98]) stack(k, x, -run, ridge, 'stock:#928d83', 4)
      dormer(k, { x: 2, w: 1.15, d: 0.89, eaves: 7.88, apex: 8.42, base: eaves, slope })
      for (const x of [12.31, 14.92]) {
        dormer(k, {
          x,
          w: 1.17,
          d: 0.85,
          eaves: 8.04,
          apex: 8.51,
          base: eaves,
          slope,
          verge: timber,
          frame: timber,
        })
      }
      const pitch = Math.atan(slope)
      k.box(8.59, eaves + 2 * slope + 0.032, -2, 1.05, 0.1, 1.29, 'metal:#34373c', pitch)
      k.box(8.59, eaves + 2 * slope + 0.096, -1.96, 0.88, 0.06, 1.1, 'glass:#84959d', pitch)
    })
  })
  level(k, site.points, eaves, '#695e51')
  roof(k, site, 0, run * 2, eaves, ridge, whitewash, 'slate:#797b80')
}

export default {
  homes: {
    w137124127: abbeyHouse,
    w137124146: salon,
    w104337847: roseAndCrown,
    w171906793(k, site) {
      // Survey gives three visible storeys despite the two-storey tag.
      stalls(
        k,
        site,
        [5.29, 10.48, 15.65, 20.84, 26.05, 31.31, 36.51],
        ['#483633', '#345650', '#526673', '#714432', '#25453c', '#5a3432', '#54503e'],
        8.34,
        10.24,
        8.08,
        stock,
        4
      )
      roof(k, site, 12, 4.66, 8.34, 9.46, stock, slate)
      roof(k, site, 8, 5.61, 8.34, 9.32, stock, slate)
    },
    w171906789(k, site) {
      stalls(k, site, [7.53, 13.81], ['#443c38', '#47635d'], 6.9, 10, 11.29, red)
      roof(k, site, 4, 9.41, 6.9, 8.37, red, slate)
    },
    w171906783(k, site) {
      abbeyTerrace(k, site)
      roof(k, site, 2, 5.27, 6.4, 7.39, stock, slate)
      roof(k, site, 12, 7.11, 6.4, 7.22, stock, slate)
    },
  },
} satisfies Place
