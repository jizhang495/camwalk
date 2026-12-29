import type { BuildingDetail } from './types'
import { near } from './regionalDetails'
import { rigid, type Kit } from '../kit'
import { capePool, poolLeft, poolRight } from '../regional/capePool'
import { stripLights } from '../regional/engineeringGlazing'
import { labEntrance } from '../regional/westLabEntries'
import { panel, sheet } from '../regional/westCambridgeLabs'
import { windowGlass } from '../wallPanel'

// Former CAPE building. The low office arc fronts the service bend, with the
// clean room and its plant behind the atrium. The 2006 contractor account
// distinguishes the two ranges. The EA return is dominated by the taller one.
// https://cleanroomtechnology.com/university-challenge-51401
// https://www.cam.ac.uk/news/opening-for-the-latest-west-cambridge-building
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/electrical-engineering-cape
const aluminium = 'metal:#cad0cc'
const ash = 'metal:#737c80'
const brick = 'stock:#fff2c3:#c7b28e:0.55'
const frame = 'metal:#47525a'
const spandrel = 'metal:#bdc5ca'
const reflections = ['glass:#a3b8c1', 'glass:#879da6', 'glass:#96acba']
const blue = ['glass:#8ab4d5', 'glass:#7ea8c6', 'glass:#93bbd6']

function glazing(
  k: Kit,
  x: number,
  w: number,
  bottom: number,
  top: number,
  lights: number,
  bars: number[],
  trim = frame,
  panes = reflections,
  clerestory?: string[]
) {
  const y = (bottom + top) / 2
  const spacing = w / lights
  const head = clerestory ? bars[bars.length - 1] : top
  for (let i = 0; i <= lights; i++) {
    const u = x - w / 2 + i * spacing
    k.box(u, y, 0.097, 0.061, top - bottom, 0.08, trim)
    if (i === lights) break
    const tint = panes[(i + Math.round(y)) % panes.length]
    const cx = u + spacing / 2
    windowGlass(k, cx, (bottom + head) / 2, 0.065, spacing, head - bottom, 0, top < 4, tint)
    if (clerestory)
      windowGlass(
        k,
        cx,
        (head + top) / 2,
        0.065,
        spacing,
        top - head,
        0,
        false,
        clerestory[i % clerestory.length]
      )
  }
  for (const v of bars) k.box(x, v, 0.084, w, 0.057, 0.065, trim)
}

// Hugh Venables, 9 Nov 2018, https://www.geograph.org.uk/photo/6004338.
// Seven full-height lights sit above a solid brick base. The sign pier
// turns into the recessed Graphene entrance beside the cycle shelter.
function graphene(k: Kit, w: number) {
  const span = w - 1.74
  k.box(0, 1.37, 0, w, 3.34, 0.28, brick)
  k.box(span / 2, 7.69, 0, 1.74, 9.3, 0.28, brick)
  k.box(0, 12.35, -0.23, w + 0.1, 0.12, 0.97, ash)
  glazing(k, -0.87, span, 3.04, 12.3, 7, [3.27, 4.58, 6.04, 6.52, 7.36, 8.13, 10.69], aluminium, blue)
  // The top lights reach the parapet. Only the narrower mid-floor
  // channels break up the sky reflection in Venables' 2024 view.
  for (const y of [6.52, 7.36, 8.13]) k.box(-0.87, y - 0.087, 0.083, span, 0.124, 0.039, frame)
  for (let i = 0; i <= 7; i++) k.box((span * i) / 7 - w / 2, 7.68, 0.168, 0.15, 9.35, 0.31, aluminium)
  const style = { vertical: true, font: 'Arial', border: false }
  for (const [i, name] of ['Centre', 'Graphene', 'Cambridge'].entries()) {
    const width = i === 0 ? 1.71 : 2.69
    k.sign(
      span / 2 + (i - 1) * 0.47,
      11.79 - width / 2,
      0.17,
      width,
      0.45,
      name,
      'transparent',
      '#272a32',
      0,
      style
    )
  }
}

// Edge 27 sits inside the two brick returns. Venables, 4 March 2024,
// Geograph 7723576, shows the dark doorway below a silver-edged hood.
// The cars obscure the leaf divisions and the threshold.
function grapheneEntrance(k: Kit, w: number) {
  const dark = 'enamel:#28343c'
  const metal = 'metal:#a6b0af'
  const end = (w - 0.23) / 2
  const jamb = 1.34
  const face = 0.33
  const door = 0.055
  const head = 2.49
  const bars = [6.3, 7.27, 10.31]
  k.box(0, 10.09, -3.8, w, 2.8, 7.6, ash)
  glazing(k, 0, 2 * end, 3.38, 11.43, 3, bars, aluminium)
  // The horizontal bars have a dark lower channel behind the silver cap.
  for (const y of bars) k.box(0, y - 0.052, 0.076, 2 * end, 0.112, 0.047, frame)

  // The lower frame stands proud of the continuous wall. The doors stay
  // behind the glazed returns and the canopy still fits between the piers.
  k.box(0, 3.36, 0.79, w - 0.12, 0.14, 1.81, frame)
  k.box(0, 3.38, 1.7, w - 0.1, 0.094, 0.046, aluminium)
  k.box(0, 3.278, 0.21, 2 * end, 0.072, 0.43, dark)
  k.box(0, head, 0.2, 2 * end, 0.117, 0.36, dark)
  for (const s of [-1, 1]) {
    // Fixed lights, splayed glass reveals and a narrow light beside each leaf.
    const a = s * jamb
    const b = s * 1.21
    const x = (s * (end + jamb)) / 2
    windowGlass(k, x, head / 2, face, end - jamb, head, 0, true, 'glass:#465156')
    const l = s < 0 ? a : b
    const r = s < 0 ? b : a
    const z0 = s < 0 ? face : door
    const z1 = s < 0 ? door : face
    sheet(k, [l, 0, z0], [r, 0, z1], [r, head, z1], [l, head, z0], 'glass:#2a3e4b')
    windowGlass(k, s * 1.067, head / 2, door, 0.29, head, 0, false, 'glass:#829592')
    for (const u of [a, s * end]) k.box(u, 1.63, face, 0.067, 3.26, 0.088, metal)
    k.box(b, head / 2, door + 0.025, 0.064, head, 0.082, dark)
    k.box(a, 2.895, 0.27, 0.058, 0.704, 0.14, dark)
    windowGlass(k, x, 2.895, face, end - jamb, 0.704, 0, true, 'glass:#314552')

    // Glazed pair with a narrow meeting stile, face-mounted pulls and kick plates.
    const mid = s * 0.46
    windowGlass(k, mid, 1.21, door, 0.92, 2.42, 0, true, s < 0 ? 'glass:#192c37' : 'glass:#243846')
    k.box(s * 0.92, 1.22, door + 0.03, 0.081, 2.44, 0.099, metal)
    k.box(s * 0.028, 1.22, door + 0.029, 0.05, 2.44, 0.074, frame)
    k.box(mid, 2.388, door + 0.023, 0.89, 0.087, 0.073, dark)
    k.box(s * 0.149, 1.34, 0.176, 0.035, 0.56, 0.034, aluminium)
    for (const y of [1.1, 1.58]) k.box(s * 0.149, y, 0.11, 0.031, 0.032, 0.12, aluminium)
  }
  // A single light reflects blue sky immediately above the dark pair.
  windowGlass(k, 0, 2.895, 0.21, 2 * jamb, 0.704, 0, false, 'glass:#83b5ce')
  rigid(k, k.scope === 'district' ? k.ground(0, 0.14) : 0, () => {
    k.box(0, -0.04, 0.19, 2 * end, 0.104, 0.38, 'honedStone:#929694')
    k.box(0, 0.021, 0.16, 1.87, 0.023, 0.24, metal)
    for (const s of [-1, 1]) {
      k.box(s * 0.46, 0.119, door + 0.02, 0.83, 0.17, 0.039, dark)
      k.box((s * (end + jamb)) / 2, 0.064, face, end - jamb, 0.117, 0.087, dark)
    }
  })
}

// West end of the taller laboratory. The projecting middle piers frame
// two banks at each floor, with an uninterrupted dark stack on the right.
function laboratory(k: Kit, w: number) {
  k.box(0, 10.42, -6.96, w, 3.54, 13.92, ash)
  k.box(0, 6.01, -0.081, w, 12.4, 0.24, brick)
  for (const x of [-4.5, 4.12]) k.box(x, 6.01, 0.113, 0.76, 12.4, 0.26, brick)
  glazing(k, 5.91, 2.79, 0.19, 12.14, 2, [1.29, 2.41, 3.13, 4.13, 5.21, 6.38, 7.39, 8.45, 9.78, 10.99])
  glazing(k, -6.14, 2.48, 0.18, 12.14, 2, [1.59, 2.69, 5.63, 6.73, 9.67, 10.77], aluminium)
  for (const y of [0.18, 4.22, 8.26]) {
    panel(k, -6.14, y + 3.25, 0.08, 2.48, 1.43, spandrel)
    glazing(k, -0.19, 7.83, y, y + 3.27, 6, [y + 1.41, y + 2.51], aluminium)
    panel(k, -0.19, y + 2.89, 0.079, 7.83, 0.72, spandrel)
    k.box(-0.19, y + 3.64, 0.11, 7.86, 0.77, 0.23, brick)
  }
  k.box(-0.19, 3.78, 0.125, 0.37, 7.26, 0.25, brick)
  k.box(0, 12.29, -6.85, w + 0.84, 0.26, 14.86, ash)

  // The EA return reaches 16.1 m on a narrow strip behind the west
  // parapet, centred near (−1664, −716). Silver casing and flues in
  // Venables' 2024 view. Keep the roof below it at 12.4 m.
  k.box(2.84, 14.16, -9.34, 3.11, 3.57, 6.86, 'enamel:#dce1df')
  for (const y of [13.7, 14.81, 15.89]) k.box(2.84, y, -9.34, 3.16, 0.044, 6.91, ash)
  k.box(2.84, 16.01, -9.34, 3.19, 0.16, 6.94, aluminium)
  for (let i = 0; i < 5; i++) {
    // Thin pipes resolve in the photograph but not the metre grid.
    const height = 3.46 + (i % 3) * 0.114
    k.cyl(1.45 + 0.224 * i, 12.4 + height / 2, -4.17, 0.083, 0.083, height, aluminium, 6)
  }
}

// Venables, 4 March 2024, https://www.geograph.org.uk/photo/7723576.
// The office mullions stop at the two continuous panels between floors.
// Carry the joint round the corner below the projecting sunshades.
function officeBay(k: Kit, x: number, w: number, end: boolean) {
  const trim = end ? frame : aluminium
  const lights = end ? 4 : 3
  const top = end ? 7.34 : 7.53
  // A pale strip of reflected sky above the lower transom, even in
  // shade. Keep the sill row dark where the glazing faces the pool.
  const floor = end ? ['glass:#536370', 'glass:#606e75', 'glass:#4c5968'] : reflections
  const upper = end ? ['glass:#91adbb', 'glass:#6e8592', 'glass:#7c94a4', 'glass:#89a5b8'] : reflections
  glazing(k, x, w, end ? 0.26 : 0.18, 3.17, lights, [1.1, end ? 2.49 : 2.59], trim, floor, reflections)
  glazing(k, x, w, 4.43, top, lights, [5.39, end ? 6.42 : 6.79], trim, upper, end ? upper : blue)
  panel(k, x, 3.8, 0.074, w, 1.26, end ? 'enamel:#858d90' : 'enamel:#9da5a7')
  for (const y of [3.17, 3.8, 4.43]) k.box(x, y, 0.086, w, 0.042, 0.059, frame)
  k.box(x, end ? 0.51 : 0.31, 0.14, w, 0.065, 0.22, trim)
}

function officeEnd(k: Kit, w: number) {
  k.box(0, 4.29, -0.11, w, 8.73, 0.29, brick)
  for (const s of [-1, 1]) {
    glazing(k, s * (w / 2 - 1.17), 1.43, 0.26, 8.5, 1, [2.59, 3.2, 4.22, 5.12, 7.38])
    k.box(s * 2.98, 4.04, 0.106, 0.99, 7.56, 0.27, brick)
    k.box(s * 2.405, 3.82, 0.137, 0.16, 7.13, 0.29, brick)
    k.box(s * 2.33, 3.82, 0.11, 0.053, 7.13, 0.132, ash)
  }
  officeBay(k, 0, 4.65, true)
  k.box(0, 7.59, 0.11, 4.97, 0.51, 0.27, brick)
  k.box(0, 7.318, 0.142, 4.65, 0.063, 0.212, frame)
  for (const offset of [0.07, 0.46]) k.cyl(w / 2 - offset, 4.34, 0.16, 0.165, 0.165, 8.53, aluminium)
}

// Hugh Venables, 4 March 2024. At the paired posts the office turns
// into brick-framed bays with horizontal shades, visible on the first chord.
function officeReturn(k: Kit, w: number) {
  const pitch = w / 2
  k.box(0, 4.21, -0.09, w, 8.91, 0.26, brick)
  for (const x of [-pitch / 2, pitch / 2]) {
    officeBay(k, x, pitch - 0.56, false)
    for (const y of [2.59, 6.79]) k.box(x, y, 0.53, pitch - 0.48, 0.074, 1.02, frame)
  }
  for (const x of [-w / 2 + 0.13, 0, w / 2 - 0.13])
    k.box(x, 3.81, 0.109, x === 0 ? 0.53 : 0.27, 7.74, 0.24, brick)
}

// The gallery behind the atrium glazing is visible above W048-A. Only
// the lower strip needs a transparent sheet, with the upper sky in glass.
function atrium(k: Kit, w: number) {
  const span = w - 0.05
  k.box(0, 9.44, -3.57, w, 1.57, 7.14, aluminium)
  k.at(0, 0, 0.13, 0, () => glazing(k, 0, span, 6.3, 9.86, 4, [6.59, 7.71, 8.83]))
  panel(k, 0, 4.56, 0.023, span, 3.48, '#63675e')
  k.box(0, 3.76, 0.084, span, 0.43, 0.153, 'enamel:#d3d2c3')
  k.box(0, 3.67, 0.161, span, 0.061, 0.035, frame)
  k.box(0, 6.11, 0.068, span, 0.38, 0.105, 'enamel:#cecdc0')
  k.box(0, 5.9, 0.104, span, 0.082, 0.113, frame)
  k.box(0, 4.94, 0.147, span, 0.054, 0.053, ash)
  for (let i = 1; i < 8; i++) k.box(span * (i / 8 - 0.5), 4.45, 0.141, 0.027, 0.95, 0.033, frame)
  panel(k, 0, 4.83, 0.195, span, 2.94, 'plateGlass:#acbcc2')
  for (let i = -2; i <= 2; i++) k.box((span * i) / 4, 4.83, 0.227, 0.061, 2.94, 0.08, frame)
  for (const y of [4.35, 5.47, 6.3]) k.box(0, y, 0.214, span, 0.057, 0.065, frame)
  panel(k, 0, 3.035, 0.065, span, 0.43, 'glass:#344149')
  k.box(0, 3.29, 0.145, w - 0.03, 0.12, 0.19, frame)
  rigid(k, k.scope === 'district' ? k.ground(0, 0.3) : 0, () => labEntrance(k, 'swing'))
}

const model: BuildingDetail = {
  id: 'w4195927',
  name: 'Electrical Engineering Division Building',
  view: [-1698.4, -726.8, -1682.05, -709.9, 4.3],
  wall: 'metal:#a1a5a2',
  roof: 'metal:#747a79',
  roofRise: 0,
  eaves: 8.75,
  shell(site) {
    // The surveyed outline follows the roof over the pool. End the office
    // behind the water and retain the original roofline and solid rim.
    return { ...site, points: [poolRight, ...site.points.slice(1, 33), poolLeft] }
  },
  facade(k, { a, w, h }) {
    if (near(a, -1665.4, -750.1)) {
      graphene(k, w)
      return true
    }
    if (near(a, -1667.8, -734.1)) {
      grapheneEntrance(k, w)
      return true
    }
    if (near(a, -1670.4, -728.5)) {
      laboratory(k, w)
      return true
    }
    if (near(a, -1669.5, -734.5) || near(a, -1669.3, -728.2) || near(a, -1674.2, -713.7)) {
      k.box(0, 6.02, 0, w + 0.04, 12.44, 0.28, brick)
      return true
    }
    if (near(a, -1670.2, -712.7)) {
      // W048-A (n1738329977) sits on the uncovered 5.6 m return.
      atrium(k, w)
      return true
    }
    if (near(a, ...poolLeft)) {
      officeEnd(k, w)
      return true
    }
    k.box(0, h - 0.07, 0.128, w + 0.05, 0.18, 0.3, aluminium)
    if (near(a, ...poolRight)) {
      officeReturn(k, w)
    } else if (near(a, -1671.7, -707.3)) {
      glazing(k, 0, w - 0.08, 0.12, 8.4, 2, [2.59, 3.2, 4.22, 5.12, 7.38])
    } else if (a[1] > -704 && a[0] < -1635) {
      // Carry the floor bands around each chord of the southern bow.
      const n = Math.round(w / 1.47)
      panel(k, 0, 4.31, 0.022, w - 0.055, 8.43, 'glass:#53737e')
      for (const y of [0.32, 3.85, 4.3, 7.94]) k.box(0, y, 0.081, w + 0.065, 0.33, 0.17, ash)
      for (let i = 0; i <= n; i++) {
        const x = w * (i / n - 0.5)
        k.box(x, (h + 0.12) / 2, 0.082, 0.083, h - 0.12, 0.17, aluminium)
        if (i < n) k.box(x + w / (2 * n), 6.27, 0.282, 0.075, 3.21, 0.55, aluminium)
      }
    } else if (w > 4) {
      for (const base of [1.12, 5.47]) stripLights(k, w, base, 2.1, 1.86, ash, 'glass:#576c76')
    }
    return true
  },
  extra(k, site, h) {
    capePool(k, site.points, h)
    // Axes of the northern bar follow the 54 m edge from vertex 24 to 25.
    k.at(-1641.13, 8.75, -735.45, -0.259, () => {
      k.box(0, 1.82, 0, 53.96, 3.66, 15.42, ash)
      for (const s of [-1, 1]) {
        k.at(0, 0, 7.71 * s, s < 0 ? Math.PI : 0, () => {
          stripLights(k, 53.9, 1.08, 1.42, 1.87, aluminium, 'glass:#64777a')
          k.box(0, 3.58, 0.09, 54.2, 0.18, 0.25, aluminium)
        })
      }
      // The upper plant stops short of the signed pier. Most of that
      // western end measures 12.4–13.9 m, with a much narrower flue.
      k.box(3.6, 5.43, 0, 35.3, 3.66, 11.9, 'metal:#858f92')
      for (let i = 0; i < 11; i++) k.box(3.6, 3.94 + i * 0.286, 0, 35.52, 0.09, 12.05, 'metal:#60696a')
      k.box(3.6, 7.27, 0, 35.7, 0.16, 12.23, aluminium)
      // The slim, capped stack above the Graphene pier is taller than
      // the neighbouring roof in the photo. Its top is an estimate.
      k.box(-22.5, 5.14, 1.42, 0.92, 3.04, 1.17, 'enamel:#d7d6c9')
      k.box(-22.5, 6.64, 1.42, 1.01, 0.086, 1.24, aluminium)
      for (const z of [1.04, 1.42, 1.8]) k.cyl(-22.5, 6.9, z, 0.108, 0.108, 0.47, ash, 6)
    })
    // Set the smaller plant housings back from the curved office windows.
    k.at(-1648, 8.75, -706, -0.259, () => {
      for (let i = -1; i <= 1; i++) {
        k.box(i * 8, 0.95, 0, 7.1, 1.92, 5.5, ash)
        k.box(i * 8, 1.94, 0, 7.3, 0.11, 5.69, aluminium)
      }
    })
  },
}
export default model
