import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, ashlar, iron, panel, panes, pipe, quad, sides, slate } from './oldPress'
import { worksWindow } from './oldPressSilver'

// Elevation, archive plan and photographs of the Sindalls works and
// the later four-bay extension at the western end, October 2008.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=36
const brick = 'brick:#c17b62'
const header = 'brick:#944b3e'
const timber = '#484749'
const frame = 'enamel:#874643'
const back = 'plaster:#baa98e'
const factory = 5.02
const depth = 9.15
const seam = 8.65

// The low rear factory occupies most of the footprint. Only the range
// against Silver Street has three full floors and an attic.
function upperStoreys(k: Kit, start: number, end: number, eave: number, modern: boolean) {
  const centre = (start + end) / 2,
    w = end - start
  const base = factory - 0.04
  const top = eave + (modern ? 3.04 : 2.87)
  const run = modern ? 1.53 : depth / 2
  const material = modern ? 'brick:#b26b59' : brick
  k.box(centre, (base + eave) / 2, -0.125, w, eave - base, 0.25, material)
  // Both party lines move slightly east as they run back from the road.
  const a = start - (modern ? 0 : 0.55),
    b = end - (modern ? 0.14 : 0)
  k.box((a + b) / 2, (base + eave) / 2, -depth + 0.119, b - a, eave - base, 0.24, back)
  for (const sign of sides) {
    const x = sign === 1 ? end : start,
      shift = sign === 1 ? b - end : a - start
    const yaw = (sign * Math.PI) / 2 - Math.atan2(shift, depth)
    k.at(x + shift / 2, 0, -depth / 2, yaw, () => {
      const width = Math.hypot(depth, shift)
      k.box(0, (eave + base) / 2, -0.11, width - 0.084, eave - base, 0.21, material)
      k.tri([-width / 2, eave, 0], [width / 2, eave, 0], [width / 2 - run, top, 0], material)
      if (modern) k.tri([-width / 2, eave, 0], [width / 2 - run, top, 0], [-width / 2 + run, top, 0], material)
    })
  }
  const front = (x: number, y: number) => x + (y * run) / depth
  const rear = (x: number, y: number) => x - (y * run) / depth
  const l = front(start, a - start),
    r = front(end, b - end)
  const u = rear(a, a - start),
    v = rear(b, b - end)
  const rise = Math.hypot(run, top - eave)
  k.tri([start, eave, 0], [end, eave, 0], [r, top, -run], slate, [
    [start, 0],
    [end, 0],
    [r, rise],
  ])
  k.tri([r, top, -run], [l, top, -run], [start, eave, 0], slate, [
    [r, rise],
    [l, rise],
    [start, 0],
  ])
  quad(k, [u, top, run - depth], [v, top, run - depth], [b, eave, -depth], [a, eave, -depth], slate)
  if (modern) quad(k, [l, top, -run], [r, top, -run], [v, top, run - depth], [u, top, run - depth], slate)
  else k.box((l + r) / 2, top, -run, r - l, 0.123, 0.179, 'metal:#777572')
  k.box(centre, eave, 0.038, w, 0.155, 0.236, iron)
  k.at((a + b) / 2, 0, -depth, Math.PI, () => {
    k.box(0, eave, 0.014, b - a, 0.156, 0.245, iron)
    const n = modern ? 4 : 8
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * (b - a)
      panes(
        k,
        x,
        eave - 1.78,
        modern ? 1.57 : 2.32,
        1.86,
        modern ? 2 : 3,
        2,
        modern ? frame : '#b7ae9e',
        'glass:#536170'
      )
      k.box(x, eave - 2.79, 0.035, modern ? 1.77 : 2.51, 0.123, 0.199, aged)
    }
  })
}

function sindalls(k: Kit, start: number) {
  const pitch = (seam - start) / 8
  const middle = (start + seam) / 2,
    w = seam - start
  const eave = 11.404
  upperStoreys(k, start, seam, eave, false)
  k.box(middle, 0.139, 0.015, w, 1.161, 0.105, aged)
  k.box(middle, 0.7, 0.062, w, 0.151, 0.171, ashlar)
  k.box(middle, 4.303, 0.009, w, 0.115, 0.164, header)
  k.box(middle, 7.568, 0.019, w, 0.126, 0.145, 'portland:#b19b81')
  k.box(middle, eave - 0.254, 0.014, w, 0.257, 0.121, header)
  // The first five bays are the 1913 build. The westernmost bay once
  // contained a covered way, since infilled with smaller windows.
  for (let i = 0; i < 8; i++) {
    const x = start + pitch * (i + 0.5)
    const w = i < 5 ? 2.378 : i < 7 ? 2.251 : 1.964
    const glass = i === 3 || i === 6 ? 'glass:#53626e' : 'glass:#65717d'
    worksWindow(k, x, 1.087, w, 2.488, header, glass)
    worksWindow(k, x, 4.535, w, 2.318, header, 'glass:#65717c')
    worksWindow(k, x, 7.82, w, 2.385, header, glass)
    if (i === 4 || i === 6) {
      k.box(x + pitch / 2, 5.72, 0.023, 0.351, 9.906, 0.149, header)
      k.box(x + pitch / 2, 10.67, 0.056, 0.489, 0.223, 0.159, aged)
      pipe(k, x + pitch / 2, eave - 0.145)
    }
  }
  pipe(k, start + pitch * 1.04, eave - 0.14)
  pipe(k, seam - 0.23, eave - 0.14)
}

function infill(k: Kit, end: number) {
  const half = (end - seam) / 2,
    eave = 10.205
  upperStoreys(k, seam, end, eave, true)
  k.box(seam + half, -0.116, 0.037, 2 * half, 0.965, 0.114, aged)
  k.box(seam + half, 0.366, 0.052, 2 * half, 0.122, 0.193, ashlar)
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    const x = seam + half + (i * half) / 2
    const glass = i < 0 ? 'glass:#7b8791' : 'glass:#687687'
    panes(k, x, 1.442, 1.584, 1.985, 2, 1, frame, glass)
    k.box(x, 3.042, 0.048, 1.703, 1.149, 0.111, timber)
    for (let j = -5; j <= 5; j++) panel(k, x + j * 0.142, 3.045, 0.119, 0.026, 1.076, '#313133')
    panes(k, x, 4.886, 1.584, 2.494, 2, 1, frame, glass)
    k.box(x, 5.394, 0.067, 1.588, 0.084, 0.092, frame)
    // Slender side panes return around each projecting timber oriel.
    k.box(x, 8.138, 0.214, 1.81, 3.937, 0.551, timber)
    k.at(x, 0, 0.491, 0, () => {
      panes(k, 0, 8.748, 1.673, 2.476, 2, 1, frame, 'glass:#849299')
      for (let j = -5; j <= 5; j++) panel(k, j * 0.151, 6.852, 0.015, 0.024, 1.184, '#2d2c2d')
      k.box(0, 10.092, -0.226, 1.903, 0.134, 0.811, iron)
    })
    for (const s of sides) {
      k.at(x + s * 0.906, 0, 0.245, (s * Math.PI) / 2, () =>
        panes(k, 0, 8.748, 0.401, 2.453, 1, 1, frame, glass)
      )
    }
    k.box(x, 11.55, -0.948, 1.626, 1.534, 1.231, slate)
    k.at(x, 0, -0.33, 0, () => panes(k, 0, 11.582, 1.453, 1.311, 2, 1, timber, glass))
    k.box(x, 12.34, -0.936, 1.809, 0.121, 1.453, iron)
  }
}

function yard(k: Kit, w: number, x: number, z: number) {
  k.box(0, 0.09, 0.034, w, 0.803, 0.118, aged)
  k.box(0, factory - 0.18, 0.048, w, 0.177, 0.203, iron)
  if (z > 224) {
    // Surveyed entrance on the short face beyond the projecting stair.
    const u = 0.361
    k.box(u, 1.252, 0.069, 1.835, 2.82, 0.118, '#42372c')
    k.box(u, 1.196, 0.126, 1.546, 2.511, 0.052, 'enamel:#324334')
    for (const s of sides) {
      panel(k, u + s * 0.387, 1.735, 0.164, 0.581, 1.149, 'glass:#424c53')
      k.box(u + s * 0.118, 1.093, 0.174, 0.045, 0.296, 0.064, ashlar)
    }
    k.box(u, 2.678, 0.018, 2.034, 0.165, 0.382, aged)
    panes(k, u, 3.755, 1.629, 1.376, 3, 3, '#b4ad9e', 'glass:#566169')
  } else {
    const n = w > 4.6 ? 2 : 1,
      mid = z < 215 ? 3.92 : 0
    for (let i = 0; i < n; i++) {
      const u = mid + (i - (n - 1) / 2) * (mid ? 3.36 : 2.549)
      panes(k, u, 2.78, 1.87, 2.36, 4, 4, '#c4beb4', 'glass:#56636b')
      k.box(u, 1.536, 0.057, 2.118, 0.126, 0.178, aged)
      k.box(u, 4.063, 0.036, 2.132, 0.177, 0.139, header)
    }
    if (x < -70 || z < 215) pipe(k, w / 2 - 0.26, factory - 0.313)
  }
}

export default {
  id: 'w201286462',
  name: 'Silver Street printing range and laboratory extension',
  view: [-73.64, 196, -64.8, 202.48, 4.978],
  wall: brick,
  eaves: factory,
  roof: slate,
  roofRise: 0,
  facade(k, { w, x, z }) {
    if (z < 201) {
      sindalls(k, -w / 2)
      infill(k, w / 2)
      // Low, north-lit factory trusses behind the main range.
      for (const u of [-17.4, -10.8]) {
        k.at(u, 0, -15.76, 0, () => {
          k.box(0, 5.856, -0.784, 4.896, 0.069, 10.817, slate, -0.153)
          k.box(0, 5.853, 5.064, 4.895, 0.063, 1.898, 'glass:#899498', 1.057)
          for (const s of sides)
            k.at(2.446 * s, 0, 0, (s * Math.PI) / 2, () =>
              k.tri(
                [s === 1 ? -5.55 : -6.1, factory, 0],
                [s === 1 ? 6.1 : 5.55, factory, 0],
                [-4.57 * s, 6.675, 0],
                back
              )
            )
        })
      }
    } else if (x < -64.9) yard(k, w, x, z)
    return true
  },
} satisfies BuildingDetail
