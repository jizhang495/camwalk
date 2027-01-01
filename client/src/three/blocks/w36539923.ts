import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam, slope } from '../regional/conduitShell'
import { sheet } from '../regional/placeParts'
import { origin, turn } from '../regional/places/plans/sciencePark150'
import { panel } from '../wallPanel'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// 150–155, Cambridge Science Park. The operator's aerial and Phil
// Mynott's photographs show a T under shallow standing seams. The
// valleys run from the two inside angles to a single point at the ridge.
// https://cambridgesciencepark.co.uk/property/unit-152-153/
const brick = 'stock:#e4bc86',
  roof = 'metal:#87909b',
  seam = 'metal:#535f69',
  fascia = 'metal:#777d88'
const eaves = 3.57,
  ridge = 5.34,
  lip = 3.45,
  head = 2.68,
  sill = 1.047

// The eaves can be shorter than the ridge beside a valley. Keep the
// ribs perpendicular to the ridge as their ends climb up the valley.
function pitch(k: Kit, l: number, r: number, top: number, foot: number, from = l, to = r) {
  slope(
    k,
    [
      [l, ridge, top],
      [r, ridge, top],
      [to, lip, foot],
      [from, lip, foot],
    ],
    roof,
    seam
  )
  const n = Math.round((r - l) / 0.451)
  for (let j = 0; j < n; j++) {
    const x = l + ((j + 0.5) * (r - l)) / n
    const t = x < from ? (x - l) / (from - l) : x > to ? (r - x) / (r - to) : 1
    beam(
      k,
      [x, ridge + 0.018, top],
      [x, ridge + 0.018 + t * (lip - ridge), top + t * (foot - top)],
      0.047,
      0.031,
      seam
    )
  }
  k.box((from + to) / 2, lip - 0.152, foot, to - from, 0.328, 0.157, seam)
}

function roofing(k: Kit) {
  const end = 59.13,
    middle = -7.23,
    high = 29.48
  pitch(k, -0.4, end, middle, 0.46)
  pitch(k, -0.4, high, middle, -14.96, -0.4, 20.83)
  pitch(k, high, end, middle, -14.96, 38.13, end)
  k.box(29.37, ridge + 0.034, middle, 59.63, 0.102, 0.146, seam)
  for (const x of [-0.4, end])
    for (const z of [0.46, -14.96]) beam(k, [x, lip - 0.084, z], [x, ridge - 0.084, middle], 0.283, 0.185, seam)
  k.at(high, 0, 0, -Math.PI / 2, () => {
    for (const z of [-8.65, 8.65]) {
      pitch(k, -29.29, middle, 0, z, -29.29, -14.96)
      beam(k, [-29.29, lip - 0.084, z], [-29.29, ridge - 0.084, 0], 0.298, 0.186, seam)
      beam(k, [-14.96, lip + 0.036, z], [middle, ridge + 0.036, 0], 0.054, 0.171, silver)
    }
    k.box((middle - 29.29) / 2, ridge + 0.042, 0, 29.29 + middle, 0.098, 0.157, seam)
  })
  // Small roof vents on the long slope and the projecting gable.
  for (const [x, z] of [
    [12, -4.36],
    [13.05, -4.36],
    [34.2, -4.36],
    [35.25, -4.36],
    [25.47, -24.09],
    [33.49, -24.09],
  ]) {
    const y = ridge - (ridge - lip) * (z < -20 ? 4.01 / 8.65 : 2.87 / 7.69)
    k.cyl(x, y + 0.09, z, 0.101, 0.102, 0.34, silver, 8)
    k.cyl(x, y + 0.27, z, 0.143, 0.143, 0.052, roof, 8)
  }
}

// Dark aluminium continuous windows turn the corners of the front pair.
// In the August 2025 letting pictures several blinds are still down.
function windows(k: Kit, l: number, r: number, empty = false) {
  const w = r - l,
    n = Math.max(1, Math.round(w / 1.34))
  panel(k, (l + r) / 2, (sill - 1) / 2, 0, w, sill + 1, brick)
  k.at(l, sill, 0, 0, () => glazing(k, w, head - sill, n, empty ? clear : 'glass:#475866', charcoal))
  k.box((l + r) / 2, sill, 0.042, w, 0.076, 0.139, charcoal)
  for (let i = 0; i < n; i++) {
    const x = l + (w * (i + 0.5)) / n
    if (empty) {
      const drop = [0.141, 1.026, 0.364, 0.167, 1.207, 0.516][i % 6]
      panel(k, x, head - drop / 2, -0.052, w / n - 0.044, drop, i % 2 ? '#828785' : '#9ea5a2')
      k.box(x, head - drop, -0.067, w / n - 0.05, 0.024, 0.032, silver)
    } else if ((i + n) % 4) {
      const count = 8
      for (let j = 0; j < count; j++)
        panel(
          k,
          x + (w / n) * ((j + 0.5) / count - 0.5),
          1.876,
          0.018,
          w / n / count - 0.033,
          1.48,
          i % 2 ? '#999e9d' : '#858d90'
        )
    }
  }
}

function gable(k: Kit, w: number, centre = false) {
  const mid = w / 2,
    side = mid - 1.68
  sheet(
    k,
    [
      [0, eaves, 0],
      [w, eaves, 0],
      [mid, ridge, 0],
    ],
    fascia
  )
  if (centre) {
    sheet(
      k,
      [
        [side, eaves, 0.016],
        [w - side, eaves, 0.016],
        [w - side, 4.95, 0.016],
        [mid, 5.294, 0.016],
        [side, 4.95, 0.016],
      ],
      brick
    )
    k.cyl(mid, 4.19, 0.049, 0.572, 0.572, 0.094, seam, 24, Math.PI / 2)
    k.cyl(mid, 4.19, 0.102, 0.526, 0.526, 0.014, 'metal:#979ea7', 24, Math.PI / 2)
  }
  for (const s of [-1, 1])
    for (const d of [2.24, 3.74]) {
      const x = mid + s * d
      panel(k, x, 3.697, 0.025, 0.382, 0.326, seam)
      for (let i = -2; i <= 2; i++) panel(k, x, 3.697 + i * 0.058, 0.031, 0.365, 0.021, fascia)
    }
}

function pair(k: Kit, w: number, number: number) {
  const front = number === 152,
    mid = w / 2,
    jamb = mid - 1.68,
    door = 1.944
  panel(k, mid, (eaves - 1) / 2, 0.016, 3.36, eaves + 1, brick)
  if (front) gable(k, w, true)
  for (const s of [-1, 1]) {
    const l = s < 0 ? 0 : w - jamb,
      r = l + jamb
    const x = mid + s * (1.68 + door / 2)
    panel(k, (l + r) / 2, (head + eaves) / 2, 0, r - l, eaves - head, fascia)
    panel(k, x, -0.45, 0, door, 1.1, brick)
    k.at(x, 0.098, -0.069, 0, () => glazedEntrance(k, door, head - 0.098, charcoal, true, front))
    windows(k, s < 0 ? l : l + door, s < 0 ? r - door : r, front)
    const label = String(s < 0 ? number : number + 1)
    k.sign(x + s * 0.948, 2.894, 0.044, 0.533, 0.226, label, 'transparent', '#44474a', 0, {
      font: 'Arial,sans-serif',
      weight: 600,
      height: 0.96,
      raised: true,
    })
    k.box(mid + s * 1.122, 1.379, 0.128, 0.391, 0.388, 0.219, charcoal)
    k.box(mid + s * 1.122, 1.427, 0.242, 0.313, 0.049, 0.032, seam)
    k.cyl(x, 2.927, 0.141, 0.067, 0.202, 0.341, 'metal:#cbcbc4', 8, -0.41)
    k.cyl(x, 2.781, 0.219, 0.176, 0.176, 0.022, 'light:#ffefdb', 8, -0.41)
  }
  if (!front) k.cyl(mid, 1.487, 0.117, 0.061, 0.061, 3.437, seam, 8)
}

// Vacant units 152 and 153. Glazed doors remain closed. Only the empty
// bays and shallow entrance spaces visible from the court are shown.
function rooms(k: Kit) {
  const chalk = '#858886'
  k.box(29.48, -0.042, -21.59, 16.14, 0.275, 14.32, '#827f76')
  k.box(29.48, 2.817, -21.45, 16.1, 0.114, 14.59, chalk)
  k.box(29.48, 1.42, -21.61, 0.122, 2.801, 14.29, chalk)
  k.box(29.48, 1.42, -14.91, 16.24, 2.801, 0.139, chalk)
  for (const s of [-1, 1]) {
    const x = 29.48 + s * 4.012
    k.box(x, 1.42, -18.04, 7.95, 2.801, 0.121, chalk)
    k.box(x, 1.419, -24.12, 0.104, 2.792, 4.143, chalk)
    k.box(x, 1.384, -21.991, 1.116, 2.654, 0.084, '#969999')
    for (const z of [-19.82, -23.08, -26.45]) {
      k.box(x + s * 2.436, 2.748, z, 0.62, 0.037, 1.206, 'light:#f4f2dc')
      k.box(x - s * 2.421, 2.748, z, 0.618, 0.037, 1.206, 'light:#f4f2dc')
    }
  }
}
function flank(k: Kit, w: number, atStart: boolean) {
  panel(k, w / 2, (head + eaves) / 2, 0, w, eaves - head, fascia)
  const returnWall = 1.51
  windows(k, atStart ? returnWall : 0, atStart ? w : w - returnWall, true)
  const x = atStart ? returnWall / 2 : w - returnWall / 2
  panel(k, x, (head - 1) / 2, 0, returnWall, head + 1, brick)
  k.cyl(x, 1.487, 0.128, 0.066, 0.066, 3.55, silver, 8)
  k.box(atStart ? w - 0.061 : 0.061, (head + sill) / 2, 0.021, 0.124, head - sill, 0.076, charcoal)
  k.box(atStart ? w - 0.62 : 0.62, 2.987, 0.047, 0.267, 0.324, 0.132, charcoal)
}

function endWall(k: Kit, w: number) {
  const m = w / 2
  gable(k, w, true)
  panel(k, m, (eaves - 1) / 2, 0.016, 3.36, eaves + 1, brick)
  for (const [l, r] of [
    [0, m - 1.68],
    [m + 1.68, w],
  ]) {
    windows(k, l, r)
    panel(k, (l + r) / 2, (head + eaves) / 2, 0, r - l, eaves - head, fascia)
  }
  k.box(m, 0.994, 0.072, 1.108, 2.376, 0.099, charcoal)
  k.box(m + 0.331, 1.129, 0.148, 0.05, 0.382, 0.037, silver)
}

const outline: Vec2[] = [
  [58.72, 0],
  [58.77, -14.28],
  [37.54, -14.27],
  [37.57, -28.83],
  [21.39, -28.78],
  [21.32, -14.64],
  [0.02, -14.7],
  [0, 0],
]
const model: BuildingDetail = {
  id: 'w36539923',
  name: '150–155 Cambridge Science Park',
  view: [2021.53, -3244.08, 2001.62, -3249.42, 2.16],
  wall: brick,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k) {
    k.at(origin[0], 0, origin[1], turn, () => {
      for (const i of [0, 6]) along(k, outline[i], outline[i + 1], (w) => endWall(k, w))
      for (const i of [1, 3, 5]) along(k, outline[i], outline[i + 1], (w) => pair(k, w, 149 + i))
      for (const i of [2, 4]) along(k, outline[i], outline[i + 1], (w) => flank(k, w, i === 2))
      // Estimated rear window runs, separated by the same buff piers.
      along(k, outline[7], outline[0], (w) => {
        panel(k, w / 2, (head + eaves) / 2, 0, w, eaves - head, fascia)
        const bay = w / 6
        for (let i = 0; i < 6; i++) {
          const x = bay * i
          panel(k, x + 0.867, (head - 1) / 2, 0, 1.734, head + 1, brick)
          windows(k, x + 1.734, x + bay)
        }
      })
      rooms(k)
      roofing(k)
    })
    return true
  },
}
export default model
