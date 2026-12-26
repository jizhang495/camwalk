import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { fronted, light, pierced, roof, type Opening } from '../regional/ironworksParts'
import { threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'

// Two pairs on the east side of Rustat Road. Geograph 2283525 and 2283537,
// both 21 February 2010, show the two local designs. See the site records
// for the limits of the identifications. Fronts run from north to south.
type Window = [x: number, sill: number, width: number, lights: number, fanlights?: boolean]
type Half = {
  north: boolean
  crossGable: boolean
  eaves: number
  roofRise: number
  wall: string
  roof: string
  frame: string
  paint: string
  entrance: number
  backDoor: number
  front: Window[]
  rear: Window[]
  flank: Window[]
}

const iron = 'enamel:#373637'
const ridge = '#605956'
const gableWidth = 5.48

function casement([x, y, w, cols, fanlights]: Window, frame: string, eaves: number): Opening {
  const h = (y > 3 ? eaves - 0.32 : 2.34) - y
  const tint = w < 1 ? 'glass:#697579' : y > 3 ? 'glass:#4c5c67' : 'glass:#394145'
  return {
    x,
    y,
    w,
    h,
    deep: 0.137,
    fill(k, w, h, deep) {
      light({ cols, frame, tint, sill: false })(k, w, h, deep)
      if (fanlights) {
        // Narrow top-hung vents above the opening lights.
        const pane = w / cols
        for (const side of [-1, 1])
          k.box((side * (w - pane)) / 2, h - 0.34, 0.041, pane - 0.092, 0.051, 0.061, frame)
      }
      k.box(0, -0.028, deep / 2 + 0.04, w + 0.105, 0.07, deep + 0.09, 'stone:#d7d1c4')
    },
  }
}

function entry(x: number, step: number, frame: string, paint: string, rear: boolean): Opening {
  const y = step + 0.105
  return {
    x,
    y,
    w: rear ? 1 : 1.11,
    h: 2.34 - y,
    deep: rear ? 0.15 : 0.215,
    plain: true,
    fill(k, w, h, deep) {
      const leaf = w - 0.16
      for (const s of [-1, 1]) k.box((s * (w - 0.08)) / 2, h / 2, 0.042, 0.08, h, 0.084, frame)
      k.box(0, h - 0.045, 0.042, leaf, 0.09, 0.084, frame)
      k.box(0, (h - 0.09) / 2, 0.025, leaf, h - 0.09, 0.05, paint)
      const glazed = h - 1.33
      k.box(0, 1.11 + glazed / 2, 0.061, leaf - 0.17, glazed + 0.06, 0.022, frame)
      panel(k, 0, 1.11 + glazed / 2, 0.076, leaf - 0.235, glazed, 'glass:#52616a')
      if (!rear) {
        k.box(0, 1.11 + glazed / 2, 0.086, 0.045, glazed, 0.028, frame)
        for (const side of [-1, 1]) k.box(side * leaf * 0.213, 0.47, 0.063, leaf * 0.343, 0.65, 0.026, paint)
        k.box(0, 0.93, 0.065, 0.28, 0.055, 0.035, 'metal:#aa9872')
        k.box(0, h + 0.055, deep + 0.06, w + 0.32, 0.11, 0.28, 'stone:#d6cfc0')
      }
      k.box(leaf * 0.32, 1.018, 0.096, 0.135, 0.036, 0.105, 'metal:#bbb6a9')
      // The stone tread covers the horizontal brick reveal by 12 mm.
      k.box(0, -0.071, deep / 2 + 0.115, w + 0.13, 0.166, deep + 0.23, 'stone:#b1a99c')
    },
  }
}

function gable(k: Kit, x: number, width: number, house: Half) {
  const { eaves: h, roofRise: rise, wall } = house
  k.tri([x - width / 2, h, 0], [x + width / 2, h, 0], [x, h + rise, 0], wall)
  for (const s of [-1, 1])
    k.box(
      x + (s * width) / 4,
      h + rise / 2,
      0.025,
      Math.hypot(width / 2, rise) + 0.09,
      0.111,
      0.11,
      iron,
      0,
      0,
      -s * Math.atan2(rise, width / 2)
    )
}

function pairedRoof(k: Kit, b: Feature, house: Half) {
  const { north, crossGable, eaves: h, roofRise, roof: tiles, wall } = house
  const top = h + roofRise
  fronted(k, b, 2, (w, d, at) => {
    const back = d / 2
    const [ax, az] = at(0, back),
      [bx, bz] = at(1, back)
    k.rod(ax, top, az, bx, top, bz, 0.089, ridge, 7)
    const left: P3 = [0, back, top],
      right: P3 = [1, back, top]
    const pitch = (...corners: P3[]) => roof(k, at, corners, tiles)
    pitch([1, d, h], [0, d, h], left, right)
    const wing = gableWidth / w
    const peak = north ? wing / 2 : 1 - wing / 2
    if (!crossGable) {
      pitch([0, 0, h], [1, 0, h], right, left)
    } else {
      // The end gable runs back to the main ridge. Cut its two valleys
      // out of the long west pitch so there is no second roof beneath it.
      const l = north ? 0 : 1 - wing,
        r = north ? wing : 1
      const tee: P3 = [peak, back, top],
        apex: P3 = [peak, 0, top]
      pitch(tee, left, [0, 0, h], [l, 0, h])
      pitch(right, tee, [r, 0, h], [1, 0, h])
      pitch(apex, tee, [l, 0, h])
      pitch(tee, apex, [r, 0, h])
      const x = (peak - 0.5) * w
      const [u, v] = at(peak, back)
      k.rod(x, top, 0, u, top, v, 0.087, ridge, 7)
      gable(k, x, gableWidth, house)
    }
    // The northern half supplies the shared stack on the party line.
    // On the buff pair each cross ridge has a taller stack of its own.
    if (!crossGable && !north) return
    const [x, z] = at(crossGable ? peak : 1, crossGable ? 2.32 : back)
    const crown = top + (crossGable ? 0.96 : 0.56)
    const width = crossGable ? 0.66 : 1.2
    k.box(x, (crown + top - 0.52) / 2, z, width, crown - top + 0.52, 0.7, wall)
    k.box(x, crown - 0.113, z, width + 0.08, 0.087, 0.78, wall)
    k.box(x, crown + 0.033, z, width + 0.06, 0.066, 0.76, 'stone:#aba390')
    for (const s of crossGable ? [-1, 1] : [-3, -1, 1, 3])
      k.cyl(x + s * 0.146, crown + 0.18, z, 0.089, 0.112, 0.25, '#7e5445', 7)
  })
}

export function rustatHalf(house: Half) {
  const { eaves, roofRise, wall, roof, frame, north, crossGable } = house
  return {
    eaves,
    roofRise,
    wall,
    roof,
    mass(k: Kit, b: Feature) {
      pairedRoof(k, b, house)
      walls(k, b, eaves, (face, base, edge) => {
        const half = face.w / 2
        if (edge === (north ? 3 : 1)) {
          // The two halves share a single blind party wall from ground to ridge.
          if (north) {
            panel(k, 0, (base + eaves) / 2, 0, face.w, eaves - base, wall)
            k.tri([-half, eaves, 0], [half, eaves, 0], [0, eaves + roofRise, 0], wall)
          }
          return
        }
        const front = edge === 2,
          rear = edge === 0
        const windows = front ? house.front : rear ? house.rear : house.flank
        const openings = windows.map((win) => casement(win, frame, eaves))
        if (front || rear) {
          const x = front ? house.entrance : house.backDoor
          openings.push(entry(x, threshold(k, b, face, x), frame, rear ? frame : house.paint, rear))
        } else gable(k, 0, face.w, house)
        pierced(k, [-half, half], [base, eaves], wall, openings)
        if (!front && !rear) return
        const cut = front && crossGable ? gableWidth : 0
        const centre = ((north ? 1 : -1) * cut) / 2
        const span = face.w - cut
        k.box(centre, eaves - 0.081, 0.053, span, 0.152, 0.125, frame)
        k.box(centre, eaves - 0.049, 0.143, span, 0.099, 0.107, iron)
        const atRight = front ? north === crossGable : north
        const x = (atRight ? 1 : -1) * (half - 0.24)
        const foot = threshold(k, b, face, x) + 0.025
        k.cyl(x, (foot + eaves) / 2 - 0.066, 0.081, 0.049, 0.049, eaves - foot - 0.132, iron, 7)
        k.box(x, eaves - 0.15, 0.1, 0.154, 0.154, 0.143, iron)
      })
      return true
    },
  }
}
