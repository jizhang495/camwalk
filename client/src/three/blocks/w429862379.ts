import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { band, envelope, graphite, louvres, panes, silver } from '../regional/babbageParts'
import { threshold } from '../regional/placeParts'
import { panel, reveal, sheet } from '../regional/westCambridgeLabs'
import { drumBands, drumWindows } from './cebDrum'
import type { BuildingDetail } from './types'

// The west drum opposite Materials Science wraps from edge 18 through 0
// to 4. Keep it distinctly lower than the copper laboratory slab.
// https://oar.archi/wp-content/uploads/2022/12/CV-Anca-Mihalache-WEB.pdf#page=13
// https://www.admin.cam.ac.uk/reporter/documents/em/em-annual-report-2017.pdf#page=7
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-chemical-engineering-and-biotechnology-building
const eaves = 13.9,
  roof = 17.43,
  copper = 'metal:#926d67',
  frame = 'metal:#252932'
const sheets = ['metal:#a37874', 'metal:#9c756e', 'metal:#977174', 'metal:#a87873']

// Stagger the end joints on the copper cassettes. The two small lights
// cut into the largely blind west return before it meets the glazed slot.
function cladding(k: Kit, w: number, i: number) {
  const n = Math.round(w / 1.02)
  const pitch = w / n
  const top = i === 6 ? roof : 18.3
  k.box(0, top / 2, 0.058, w, top, 0.144, 'metal:#795957')
  panel(k, 0, -0.195, 0.159, w, 0.581, 'metal:#372e2f')
  if (i === 6) {
    const slot = w - 0.93
    panel(k, 0, 8.88, 0.145, slot, 16.84, 'glass:#314757')
    for (const y of [3.16, 7.4, 11.68, 14.87]) panel(k, 0, y, 0.167, slot, 0.13, frame)
    for (const s of [-1, 1]) k.box(s * (slot / 2 + 0.17), 8.9, 0.29, 0.34, 17.8, 0.52, copper)
    return
  }
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * pitch - w / 2
    let base = 0
    for (let row = 0; base < top; row++) {
      const end = Math.min(top, (row + 1) * 2.46 - (j % 3) * 0.57)
      panel(k, x, (base + end) / 2, 0.15, pitch - 0.019, end - base - 0.018, sheets[(j + row * 3) % 4])
      base = end
    }
  }
  for (const [x, y] of [
    [i === 7 ? -1.85 : 0, 5.42],
    [i === 7 ? 0.47 : 0, 9.88],
  ]) {
    reveal(k, x, y, 0.173, 1.6, 1.38, 0.14, frame, 'glass:#6c8790')
    panel(k, x, y - 0.25, 0.216, 1.51, 0.08, frame)
    panel(k, x, y - 0.45, 0.223, 0.055, 0.36, frame)
  }
  if (i === 7) {
    k.at(0, 0, 0.14, 0, () => band(k, 0, 1.38, w * 0.42, 1.42, 2))
    k.box(w / 2 - 0.11, 9.15, 0.24, 0.31, 18.3, 0.46, 'metal:#ae8b86')
  }
}

// South face, Curt1us, 10 May 2017. The pale sunshades span the glass
// between projecting fins. The north glass has continuous vertical lights
// without the shades (N Chadwick, 26 October 2018, Geograph 6438067).
function laboratory(k: Kit, w: number, south: boolean) {
  const n = south ? 8 : 7
  const pitch = (w - (south ? 0.65 : 4.72)) / n
  const left = w / 2 - n * pitch
  const pier = south ? 3.03 : 2.95
  panel(k, 0, 7.58, 0.137, w, 15.16, frame)
  panel(k, 0, 16.21, 0.142, w, 2.43, 'metal:#55535a')
  for (let j = 0; j < n * 4; j++) {
    const span = w / (n * 4)
    const u = (j + 0.5) * span - w / 2
    panel(k, u, 16.21, 0.159, span - 0.063, 2.39, 'metal:#59616a')
    panel(k, u + span / 2, 16.21, 0.185, 0.058, 2.39, 'metal:#919397')
  }
  for (let j = 0; j < n; j++) {
    const x = left + j * pitch
    const bay = x + (pitch + (south ? pier : 0)) / 2
    const opening = pitch - pier
    // Ground glazing continues behind the suspended copper boxes.
    const centre = x + pitch / 2
    if (south) {
      panel(k, centre, -0.059, 0.177, pitch, 0.857, 'metal:#24292b')
      panel(k, centre, 1.76, 0.153, pitch, 2.84, 'glass:#253438')
      panel(k, bay, 1.69, 0.172, opening, 2.59, j % 2 ? 'glass:#507582' : 'glass:#678d91')
      panel(k, bay, 1.74, 0.198, opening, 0.099, frame)
      panel(k, bay, 2.45, 0.194, opening, 0.077, frame)
      for (const u of [x, x + pier, bay]) k.box(u, 1.57, 0.247, 0.117, 3.27, 0.269, frame)
      panel(k, x + pier / 2, 1.73, 0.198, 0.08, 2.76, 'metal:#67706e')
    } else {
      panel(k, centre, 1.61, 0.157, pitch - 0.058, 3.16, 'glass:#405962')
      for (let m = 1; m < 4; m++) panel(k, x + (pitch * m) / 4, 1.61, 0.172, 0.063, 3.19, frame)
    }
    const lights = south ? 2 : 3
    for (let m = 0; m < lights; m++) {
      const u = bay + ((m + 0.5) / lights - 0.5) * opening
      const tint = (m + j) % 3 === 0 ? 'glass:#7896a3' : 'glass:#607888'
      panel(k, u, 9.08, 0.156, opening / lights - 0.065, 11.94, tint)
    }
    for (const y of [3.21, 7.37, 11.55]) {
      panel(k, bay, y, 0.184, opening, 0.098, frame)
      if (!south) continue
      panel(k, bay, y + 2.86, 0.18, opening, 0.51, frame)
      k.box(bay, y, 0.76, opening + 0.04, 0.097, 1.31, 'metal:#dddeda', -0.064)
      panel(k, bay, y + 0.036, 1.431, opening + 0.052, 0.116, '#eeeae2')
      for (const s of [-1, 1]) {
        const u = bay + s * (opening / 2 - 0.13)
        k.tri([u, y, 0.21], [u, y, 1.39], [u, y - 0.63, 0.21], silver)
      }
    }
    if (!south && j === 0) continue
    const u = x + (south ? pier / 2 : 0)
    k.box(u, 9.55, 0.579, pier, 12.82, 1.024, 'metal:#78565a')
    for (let m = -1; m <= 1; m++) {
      const mid = u + (m * pier) / 3
      panel(k, mid, 9.55, 1.112, pier / 3 - 0.035, 12.8, sheets[(j + m + 1) % 4])
      for (let row = 0; row < 5; row++)
        panel(k, mid, 4.22 + row * 2.47 + m * 0.37, 1.128, pier / 3, 0.028, 'metal:#563e44')
    }
  }
  if (!south) {
    const w0 = left + w / 2
    panel(k, -w / 2 + w0 / 2, 8.73, 0.164, w0, 17.4, 'glass:#6e889a')
    k.box(left, 9.15, 0.33, 0.56, 18.3, 0.81, copper)
    for (const y of [3.21, 7.37, 11.55, 15.04]) panel(k, -w / 2 + w0 / 2, y, 0.179, w0, 0.1, frame)
  }
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.19), 9.15, 0.34, 0.38, 18.3, 0.79, copper)
}

// Follow the stepped returns of the surveyed footprint above the drum.
// Close the short west wall between the two wings over the lower roof.
function labRoof(k: Kit, outline: Vec2[]) {
  const [a, b] = outline[outline.length - 1],
    [c, d] = outline[0]
  deck(k, outline, roof, 'metal:#797e83')
  sheet(k, [a, eaves, b], [c, eaves, d], [c, roof, d], [a, roof, b], copper)
}

const detail: BuildingDetail = {
  id: 'w429862379',
  name: 'Department of Chemical Engineering & Biotechnology',
  aliases: ['Department of Chemical Engineering and Biotechnology', 'CEB'],
  view: [-2198, -560, -2185, -570, 7.4],
  eaves,
  roofRise: 0,
  mass(k, site) {
    envelope(k, site, eaves, copper, (face, i) => {
      const { w } = face
      if (i >= 18 || i < 5) {
        drumWindows(k, i, w)
        if (i === 20) {
          // The steps w603618789 meet W111-A at the join of two chords
          // (OSM n4290628491, 26 Dec 2026). Bisect the 0.44 rad turn.
          const u = -w / 2
          k.at(u, threshold(k, site, face, u), 0, -0.22, () => {
            k.box(0, 1.94, -0.081, 1.664, 3.958, 0.34, graphite)
            panel(k, 0, 1.214, 0.106, 1.04, 2.329, 'glass:#30464e')
            panel(k, 0, 3.182, 0.104, 1.536, 1.299, panes)
            for (const s of [-1, 1]) {
              k.box(s * 0.554, 1.217, 0.141, 0.068, 2.46, 0.124, silver)
              panel(k, s * 0.69, 1.214, 0.114, 0.154, 2.334, panes)
            }
            k.box(0.381, 1.093, 0.176, 0.036, 0.56, 0.126, silver)
            k.box(0, 2.429, 0.151, 1.67, 0.159, 0.164, silver)
            k.box(0, 2.786, 0.47, 3.97, 0.233, 1.87, graphite)
            k.sign(
              0,
              2.786,
              1.418,
              3.901,
              0.215,
              'Department of Chemical Engineering and Biotechnology',
              '#303b41',
              '#f1eee1'
            )
          })
        }
        return
      }
      panel(k, 0, (roof + eaves) / 2, 0, w, roof - eaves, copper)
      if (i <= 7) cladding(k, w, i)
      else if (i === 8 || i === 14) laboratory(k, w, i === 8)
      else if (w > 5) {
        const n = Math.max(1, Math.round(w / 5))
        for (let j = 0; j < n; j++) {
          const u = w * ((j + 0.5) / n - 0.5)
          if (i === 9 && j % 3 === 1) louvres(k, u, 2.11, w / n - 0.73, 3.22, 14)
          else band(k, u, 2.14, w / n - 0.66, 2.81, 3)
          for (const y of [6.52, 10.9]) band(k, u, y, w / n - 0.87, 2.74, 3)
          for (const s of [-1, 1])
            k.box(u + s * ((w / n) * 0.46), 7.14, 0.12, 0.156, 13.27, 0.313, 'metal:#b46e52')
        }
      }
    })
    labRoof(k, site.points.slice(5, 18))
    drumBands(k, site.points)
    return true
  },
}
export default detail
