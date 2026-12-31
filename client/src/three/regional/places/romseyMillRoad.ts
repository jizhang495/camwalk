import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { glazedEntrance, displayCase } from '../../blocks/shopDisplays'
import { sashWindow } from '../../blocks/sashWindow'
import { panel } from '../../wallPanel'
import { broadwayRooms } from '../millBroadwayRooms'
import { shopUnit, type ShopStyle } from '../parade'
import { antiquesRoom } from '../millEvenDisplays'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, stack, threshold, walls, type P3 } from '../placeParts'

// All rings below are the original map rings (774e0cc2a). Keep the
// roof inside the party lines and the open centre of the yard clear.
function deck(k: Kit, site: Feature, height: number, finish: string) {
  const rings = [site.points, ...(site.holes ?? [])]
  const [outer, ...holes] = rings.map((ring) => ring.map(([x, z]) => new Vector2(x, z)))
  const corners = rings.flat().map(([x, z]): P3 => [x, height, z])
  for (const [i, j, l] of ShapeUtils.triangulateShape(outer, holes)) {
    k.tri(corners[i], corners[l], corners[j], finish)
  }
}

const coping = 'stone:#e1d7be'
const steel = 'metal:#343b40'

// The Broadway, 1938. The May 1961 sale describes fourteen units with
// eight flats over, between Cavendish Road and Sedgwick Street.
// https://capturingcambridge.org/mill-road-area/the-broadway/the-broadway-mill-road-cambridge/
// Use the named endpoints to locate the row on the north side. Compare
// John Sutton's view east, 22 Nov 2012, https://www.geograph.org.uk/photo/3233585
// and the striped blind in https://www.cheffins.co.uk/commercial-property/property/3-the-broadway-cambridge-cambridgeshire-cb1-3ah-204642
// Flat tops step with the EA 2022 composite. The upper rhythm, rear
// entrances and individual shop finishes are estimates.
function broadway(
  h: number,
  front: number,
  rear: number,
  styles: ShopStyle[],
  unit: number,
  corner?: [splay: number, side: number]
) {
  return (k: Kit, site: Feature) => {
    const brick = 'brick:#ac7056'
    deck(k, site, h - 0.18, '#686b6b')
    walls(k, site, h, (face, base, i) => {
      const { w } = face
      const splay = i === corner?.[0]
      const side = i === corner?.[1]
      const clear = !!broadwayRooms[unit] && (i === front || splay || side)
      // Leave the outer wall above each glazed shop and the masonry
      // returns around the two windows facing Sedgwick Street.
      const bottom = clear ? (side ? 2.47 : 2.59) : base
      k.box(0, (bottom + h) / 2, -0.102, w + 0.015, h - bottom, 0.204, brick)
      if (clear) {
        const sill = side ? 0.51 : splay ? 0.26 : threshold(k, site, face, 0) - 0.018
        if (sill > base) k.box(0, (base + sill) / 2, -0.102, w, sill - base, 0.204, brick)
        if (side || splay) {
          const pier = side ? 0.091 * w : 0.17
          for (const s of [-1, 1])
            k.box((s * (w - pier)) / 2, (sill + bottom) / 2, -0.102, pier, bottom - sill, 0.204, brick)
        }
      }
      if (i !== front && i !== rear && !splay && !side) return
      k.box(0, h - 0.04, -0.077, w + 0.04, 0.12, 0.344, coping)
      const level = (x: number) => threshold(k, site, face, x)
      if (i === rear) {
        const doorX = -w * 0.29
        houseDoor(k, doorX, level(doorX), unit % 2 ? '#434e4a' : '#625452')
        glazed(k, w * 0.168, 1.25, w * 0.39, 0.99, { transom: 0.64 })
        const n = w > 7 ? 3 : 2
        for (let j = 0; j < n; j++)
          glazed(k, w * ((j + 0.5) / n - 0.5), 3.88, (w / n) * 0.53, 1.36, { transom: 0.71 })
        k.cyl(w / 2 - 0.15, h / 2, 0.085, 0.053, 0.053, h, steel, 6)
        return
      }
      // Two pale horizontal courses pick up again around each corner.
      k.box(0, 3.33, 0.075, w, 0.142, 0.231, coping)
      k.box(0, h - 0.37, 0.022, w, 0.106, 0.114, coping)
      const lights = splay || w < 4.3 ? 1 : Math.round(w / 2.74)
      for (let n = 0; n < lights; n++) {
        const bay = w / lights
        const x = (n + 0.5) * bay - w / 2
        const wide = Math.min(2.36, bay * 0.703)
        glazed(k, x, 3.91, wide, 1.44, {
          frame: '#ece7dc',
          lights: wide > 1.7 ? 3 : 2,
          transom: 0.708,
          sill: coping,
        })
        k.box(x, 5.46, 0.018, wide + 0.24, 0.142, 0.073, 'brick:#8d5542')
      }
      if (splay || side) {
        // Continue the end unit around the chamfer without adding a unit.
        const trim = unit === 1 ? '#3d4043' : '#375049'
        k.box(0, 2.955, 0.127, w, 0.611, 0.296, trim)
        k.box(0, 2.627, 0.128, w, 0.083, 0.333, coping)
        if (clear)
          k.sign(0, 2.955, 0.286, w * 0.798, 0.409, 'Tanning World', 'transparent', '#ffdf9e', 0, {
            font: 'Arial, sans-serif',
            height: 0.867,
            tracking: 0.084,
          })
        if (splay) {
          const y = level(0)
          k.at(0, y, 0, 0, () => displayCase(k, w - 0.33, 2.59 - y, trim, clear ? 'clear' : 'prints', unit))
          if (clear)
            for (const s of [-1, 1])
              k.box(s * (w / 2 - 0.168), (2.59 + y) / 2, 0.131, 0.071, 2.59 - y, 0.276, trim)
        } else {
          glazed(k, 0, 0.51, w * 0.819, 1.96, {
            frame: trim,
            glass: clear ? 'plateGlass:#a1b7be' : undefined,
            lights: 4,
            transom: 0.8,
          })
          k.box(0, 0.204, 0.035, w, 0.573, 0.108, 'stone:#676867')
        }
        return
      }
      const width = w / styles.length
      styles.forEach((style, n) => {
        const x = (n + 0.5) * width - w / 2
        const room = broadwayRooms[unit + n]
        k.at(x, 0, 0, 0, () => shopUnit(k, width, style, unit + n, (u) => level(u + x), 3.26, room, !!room))
      })
      if (unit === 3) {
        const span = w - 0.37
        for (let j = 0; j < 15; j++) {
          const x = span * ((j + 0.5) / 15 - 0.5)
          const paint = j % 2 ? '#e7e7d9' : '#346450'
          k.box(x, 2.87, 0.88, span / 15, 0.048, 1.34, paint, 0.29)
          k.box(x, 2.582, 1.51, span / 15, 0.194, 0.042, paint)
        }
        for (const dir of [-1, 1])
          k.rod(dir * span * 0.46, 2.24, 0.28, dir * span * 0.46, 2.67, 1.49, 0.019, steel, 6)
      }
    })
  }
}

// 163–167 Mill Road. The recessed, 18 m frontage faces south on edge 4.
// Acuitus, 18 October 2018, shows red-brown piers, pale panels and a long
// fascia. The shop and upstairs offices have separate street entrances.
// Bay rhythm, door positions and colours estimated. Roof plane from EA 2022.
// https://www.acuitus.co.uk/uploads/70-3266/51.pdf#page=1
function store(k: Kit, site: Feature) {
  deck(k, site, 5.82, '#6a6e70')
  walls(k, site, 6, (face, base, i) => {
    const { w } = face
    k.box(0, (6 + base) / 2, -0.115, w + 0.012, 6 - base, 0.23, 'brick:#80503f')
    k.box(0, 5.94, -0.09, w + 0.035, 0.134, 0.29, 'metal:#52585a')
    const level = (x: number) => threshold(k, site, face, x)
    if (i === 4) {
      const trim = '#495356'
      k.box(0, 3.02, 0.15, w, 0.82, 0.32, 'enamel:#e7e6db')
      k.box(0, 3.425, 0.18, w, 0.088, 0.395, steel)
      k.box(0, 2.66, 0.2, w, 0.085, 0.433, '#c6c3b0')
      const pitch = w / 7
      for (let j = 0; j < 7; j++) {
        const x = (j - 3) * pitch
        const y = level(x)
        k.at(x, y, 0, 0, () => {
          const clear = pitch - 0.18
          if (j === 2) glazedEntrance(k, clear, 2.65 - y, trim, true)
          else if (j === 6) {
            const door = 1.18
            k.at((clear - door) / 2, 0, 0, 0, () => glazedEntrance(k, door, 2.65 - y, trim, false))
            glazed(k, -door / 2, 0.48, clear - door - 0.1, 2.11 - y, { frame: trim, lights: 1, transom: 0.79 })
          } else displayCase(k, clear, 2.65 - y, trim, 'shelves', j)
        })
        for (const s of [-1, 1]) k.box(x + s * (pitch / 2 - 0.045), 1.25, 0.127, 0.09, 2.82, 0.28, trim)
        for (const lintel of [3.7, 5.55]) k.box(x, lintel, 0.004, pitch * 0.79, 0.5, 0.032, 'render:#d8d6c9')
        glazed(k, x, 4.02, pitch * 0.79, 1.27, { lights: 3, transom: 0.69, frame: '#e0ddcf' })
      }
    } else if (i === 2) {
      for (const x of [-6.7, 6.7]) houseDoor(k, x, level(x), '#414744')
      for (let j = -2; j <= 2; j++) glazed(k, 2.18 * j, 4.28, 1.53, 0.89, { frame: '#595e60' })
    }
  })
}

// 206 Mill Road, beside the passage to Hope Street Yard. See the 2014
// photographs and description of the early pharmacy front, pp 8–10
// https://capturingcambridge.org/wp-content/uploads/2015/09/206_Mill_Road_2nd_edn.pdf
// Retain the two mahogany cases, tiled stall risers and centre door.
// Antique Centre board in https://www.geograph.org.uk/photo/8157519
// Back rooms, stack positions and contents approximate.
function oldChemist(k: Kit, site: Feature) {
  const brick = 'stock:#b39f79'
  const mahogany = '#653c30'
  const board = '#302f2f'
  walls(k, site, 5.6, (face, base, i) => {
    if (i !== 3) return
    const { w } = face
    // In this frame the front runs left-to-right facing the shop. The
    // left flank borders the passage for the entire depth of the shop.
    const depth = 9.74
    const wall = (x: number, top: number, z: number, width: number, deep: number) =>
      k.box(x, (base + top) / 2, z, width, top - base, deep, brick)
    // Keep the full upper storey, both party walls and the rear rooms.
    // Only the sales floor behind the mahogany cases is hollow.
    const sales = 6.65
    const ceiling = 2.56
    wall(0, 5.6, -(depth + sales) / 2, w, depth - sales)
    k.box(0, (5.6 + ceiling) / 2, -sales / 2, w, 5.6 - ceiling, sales, brick)
    for (const side of [-1, 1]) wall(side * (w / 2 - 0.083), ceiling, -sales / 2, 0.166, sales)
    const y = threshold(k, site, face, 0)
    if (y - 0.02 > base) wall(0, y - 0.02, -sales / 2, w - 0.332, sales)
    k.at(0, 0, -depth / 2, 0, () => {
      pitched(k, {
        w: w / 2,
        d: depth / 2,
        eaves: 5.6,
        ridge: 8.2,
        finish: 'slate:#64696f',
        wall: brick,
        over: 0.15,
        verge: 0.04,
      })
      for (const s of [-1, 1]) stack(k, s * (w / 2 - 0.54), -0.09, 7.54, 9.14, brick, 2)
    })
    wall(-0.02, 4.88, -11.7, w - 0.04, 4.03)
    k.at(-0.02, 0, -11.7, Math.PI / 2, () =>
      pitched(k, {
        w: 2.03,
        d: (w - 0.04) / 2,
        eaves: 4.88,
        ridge: 6.31,
        finish: 'slate:#61656b',
        wall: brick,
        over: 0.07,
        verge: 0.04,
      })
    )
    wall(-0.76, 2.77, -15.15, 3.83, 3.04)
    k.box(-0.76, 2.78, -15.15, 3.97, 0.124, 3.14, '#666966')
    k.at(-0.76, 0, -16.68, Math.PI, () => {
      houseDoor(k, -0.98, 0, '#50453d')
      glazed(k, 0.63, 0.88, 1.39, 1.42, { transom: 0.71 })
    })
    k.at(-w / 2, 0, -11.67, -Math.PI / 2, () => {
      glazed(k, 0, 3.06, 1.02, 1.34, { transom: 0.73 })
      glazed(k, 0.6, 1.28, 1.45, 0.94, { transom: 0.67 })
    })
    for (const x of [-1.27, 1.27]) {
      sashWindow(k, x, 4.28, 0.012, 1.15, 1.57, 2)
      k.box(x, 3.447, 0.062, 1.34, 0.114, 0.18, coping)
      k.box(x, 5.166, 0.036, 1.42, 0.205, 0.084, 'brick:#926047')
    }
    const height = ceiling - y
    const door = 1.14
    const width = (w - door) / 2 - 0.242
    k.at(0, y, 0, 0, () => {
      antiquesRoom(k, w - 0.332, height, sales, mahogany)
      glazedEntrance(k, door, height, mahogany, false, true)
      for (const s of [-1, 1]) {
        const x = s * (door / 2 + 0.078 + width / 2)
        k.at(x, 0, 0, 0, () => {
          displayCase(k, width, height, mahogany, 'clear', 2 + s)
          k.box(0, 0.137, 0.292, width, 0.459, 0.044, '#83958b')
          for (let r = 0; r < 3; r++)
            for (let n = 0; n < 9; n++)
              panel(
                k,
                ((n - 4) * width) / 9,
                0.06 + r * 0.12,
                0.317,
                width / 9 - 0.006,
                0.115,
                (r + n) % 3 ? '#275249' : '#25493d'
              )
          k.box(0, height - 0.446, 0.306, width, 0.041, 0.058, mahogany)
        })
        for (const u of [door / 2, w / 2 - 0.087]) {
          k.box(s * u, height / 2, 0.155, 0.17, height, 0.349, mahogany)
          k.box(s * u, height - 0.092, 0.157, 0.216, 0.167, 0.394, board)
        }
      }
    })
    k.box(0, 2.848, 0.169, w, 0.58, 0.343, board)
    k.sign(0, 2.986, 0.349, 2.742, 0.154, 'The Old Chemist Shop', 'transparent', '#e1d6be', 0, {
      border: false,
      weight: 500,
    })
    k.sign(0, 2.796, 0.349, 3.325, 0.278, 'ANTIQUE CENTRE', 'transparent', '#e1d6be', 0, {
      border: false,
      weight: 500,
    })
    for (const y of [2.595, 3.141]) k.box(0, y, 0.201, w + 0.03, 0.079, 0.45, mahogany)
    k.box(0, 3.21, 0.189, w + 0.074, 0.079, 0.484, 'metal:#47494a')
  })
}

// Yard studios. Compare the 2023 letting particulars with the completed
// scheme by NP Architects. Sheet metal, grids of black metal windows and PV.
// https://www.nparchitects.co.uk/portfolios/hope-street-yard-cambridge/
// https://www.hopestreetyard.co.uk/media/1qalp1dj/hsy_brochure_may23.pdf
// Height, bays, cladding breaks and panel count inferred. The mapped
// footway meets the north wall between edges 3 and 4. Show a closed
// glazed entrance there, retaining the existing navigation footprint.
function yard(k: Kit, site: Feature) {
  const h = 6.35
  const cladding = 'metal:#a8afac'
  const teal = '#29615f'
  deck(k, site, h - 0.08, cladding)
  function range(court: boolean, ring: Feature['points']) {
    walls(
      k,
      site,
      h,
      (face, base, i) => {
        const { w } = face
        k.box(0, (base + 3.24) / 2, -0.084, w + 0.018, 3.24 - base, 0.168, 'stock:#b4a184')
        k.box(0, (3.24 + h) / 2, -0.084, w + 0.018, h - 3.24, 0.168, cladding)
        k.box(0, 3.22, 0.015, w + 0.025, 0.126, 0.143, steel)
        k.box(0, h, -0.023, w + 0.067, 0.167, 0.391, steel)
        const entrance = !court && (i === 3 || i === 4)
        if (entrance) {
          const s = i === 3 ? 1 : -1
          const x = s * (w / 2 - 0.756)
          const y = threshold(k, site, face, x)
          k.at(x, y, 0, 0, () => glazedEntrance(k, 1.47, 2.66 - y, teal, false))
          k.box(x, 2.758, 0.25, 1.51, 0.173, 0.738, teal)
          const free = w - 1.53
          if (free > 1.4)
            glazed(k, -s * 0.755, 0.66, free - 0.57, 1.94, { frame: steel, lights: 3, transom: 0.67 })
        }
        const n = Math.floor(w / (court ? 2.65 : 3.25))
        const hidden = !court && (i === 2 || i === 6)
        if (n > 0 && !hidden) {
          const span = w / n
          const width = Math.min(span * 0.73, 2.61)
          for (let j = 0; j < n; j++) {
            const x = (j + 0.5) * span - w / 2
            glazed(k, x, 3.95, width, 1.74, { lights: 3, frame: steel, transom: 0.69, sill: steel })
            if (entrance) continue
            if ((court && j === 0) || (i === 5 && j === 1)) {
              const y = threshold(k, site, face, x)
              k.at(x, y, 0, 0, () => glazedEntrance(k, 1.42, 2.53 - y, teal, false))
            } else {
              const sill = court ? 0.52 : 1.09
              glazed(k, x, sill, width, 2.59 - sill, { lights: 3, frame: steel, transom: 0.71 })
            }
          }
        }
        if (w > 7) k.cyl(w / 2 - 0.163, h / 2, 0.097, 0.066, 0.066, h, steel, 6)
        // The south strip is over four metres deep before the court.
        if (!court && i === 11)
          for (let n = -6; n <= 6; n++) {
            const x = n * 1.25
            k.box(x, h + 0.184, -2.25, 1.17, 0.11, 2.08, 'metal:#424d54', 0.138)
            k.box(x, h + 0.248, -2.25, 1.116, 0.043, 2.01, 'glass:#2f3a51', 0.138)
          }
      },
      ring
    )
  }
  range(false, site.points)
  for (const ring of site.holes ?? []) range(true, ring)
}

export default {
  homes: {
    w133500180: broadway(6.1, 0, 2, ['gallery'], 1, [6, 5]),
    w133500177: broadway(6.1, 5, 3, ['black'], 2),
    w133500164: broadway(6.1, 3, 1, ['pearl'], 3),
    w133500168: broadway(6.2, 3, 1, ['plum'], 4),
    w133500174: broadway(6.2, 3, 1, ['blue'], 5),
    w133500176: broadway(6.3, 3, 1, ['red'], 6),
    w133501291: broadway(6.3, 3, 1, ['pine'], 7),
    w133501290: broadway(6.3, 3, 1, ['berry'], 8),
    w133501294: broadway(6.4, 3, 1, ['blue', 'black'], 9),
    w133501295: broadway(6.4, 3, 1, ['ochre'], 11),
    w133501297: broadway(6.3, 3, 1, ['gallery'], 12),
    w133501293: broadway(6.5, 3, 1, ['plum'], 13),
    w133501292: broadway(6.5, 6, 4, ['pine'], 14, [0, 1]),
    w133641315: store,
    w133178877: oldChemist,
    r19779751: yard,
  },
} satisfies Place
