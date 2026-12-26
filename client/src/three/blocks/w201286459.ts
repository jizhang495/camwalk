import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, arch, ashlar, iron, paint, panel, panes, pipe, sides, slate } from './oldPress'

// The projecting granary separates the 1926 and 1928 warehouses.
// Photographs of both street and yard, plus original elevations.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=47
// https://www.greatercambridgeplanning.org/media/1522/historic-core-appraisal-2016-mill-lane.pdf#page=3
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=22
const gault = 'stock:#cab699'
const pier = 'stock:#bfa986'
const old = 'stock:#c2b397'
const engineering = 'stock:#736e75'
const sill = 'portland:#b3a58f'
const eave = 9.03

function cellar(k: Kit, x: number, granary = false) {
  const w = granary ? 1.367 : 1.515
  const y = granary ? 0.32 : 0.297
  k.box(x, y, 0.077, w, 0.967, 0.041, 'glass:#333941')
  arch(k, x, y + 0.478, 0.106, w, 0.165, '#393536')
  for (let i = -3; i <= 3; i++)
    panel(k, x + (i * w) / 7, y + 0.06, 0.124, 0.039, 1.041 - 0.013 * i * i, '#acaaa5')
  k.box(x, y + 0.175, 0.142, w + 0.054, 0.046, 0.056, '#c8c4b4')
  k.box(x, y + 0.49, 0.124, w + 0.056, 0.047, 0.058, iron)
}

function rail(k: Kit, x: number, w: number) {
  k.box(x, eave + 0.915, -0.084, w, 0.056, 0.069, iron)
  for (let i = -3; i <= 3; i++) panel(k, x + (i * w) / 7, eave + 0.465, -0.079, 0.034, 0.902, iron)
}

function bay(k: Kit, x: number, w: number, glass: string, open = false) {
  for (const y of [1.452, 4.094]) {
    panes(k, x, y + 0.847, 1.495, 1.694, 4, 3, paint, glass)
    k.box(x, y - 0.097, 0.036, 1.683, 0.131, 0.221, sill)
    k.box(x, y + 1.834, 0.025, 1.759, 0.249, 0.103, ashlar)
  }
  panes(k, x, 7.728, 1.532, 1.954, 4, 4, '#edece1', glass)
  arch(k, x, 8.713, 0.045, 1.611, 0.271, pier)
  k.box(x, 6.659, 0.044, 1.707, 0.136, 0.191, sill)
  k.box(x, 9.012, -0.024, w, 0.101, 0.278, aged)
  if (open) rail(k, x, w * 0.638)
  else {
    k.box(x, 9.535, -0.076, w + 0.018, 1.024, 0.228, gault)
    k.box(x, 10.069, -0.039, w, 0.128, 0.302, aged)
    arch(k, x, 8.828, 0.132, 1.782, 0.681, 'stock:#887359')
    arch(k, x, 8.823, 0.148, 1.624, 0.563, aged)
    k.box(x, 8.805, 0.119, 1.742, 0.144, 0.164, sill)
  }
}

function warehouse(k: Kit, w: number, n: number, blindEnds = false) {
  const pitch = (w - 0.502) / n
  k.box(0, 0.058, 0.021, w, 2.131, 0.071, engineering)
  k.box(0, 1.135, 0.039, w, 0.124, 0.169, sill)
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * pitch
    if (!blindEnds) {
      k.box(x, 5.587, 0.039, 0.493, 8.925, 0.196, pier)
      k.box(x, 1.204, 0.077, 0.579, 0.168, 0.198, aged)
      k.box(x, 9.371, 0.118, 0.357, 1.336, 0.106, gault)
    }
    if (!blindEnds || (i > 0 && i < n)) {
      k.box(x, 9.521, -0.097, pitch * 0.368, 1.064, 0.29, pier)
      k.box(x, 10.068, -0.081, pitch * 0.368 + 0.089, 0.139, 0.352, aged)
    }
    if (i === n) break
    const u = x + pitch / 2
    if (blindEnds && (i === 0 || i === n - 1)) {
      // The end panels in the west court are blind, including the
      // tall arched recess behind the cycle shelter.
      k.box(u, 5.487, 0.018, pitch + 0.539, 9.086, 0.111, gault)
      k.box(u, 9.521, -0.094, pitch + 0.444, 1.026, 0.307, gault)
      k.box(u, 10.068, -0.086, pitch + 0.449, 0.139, 0.363, aged)
      for (const s of sides) k.box(u + s * 0.995, 5.627, 0.107, 0.447, 8.684, 0.098, pier)
      panel(k, u, 3.561, 0.091, 1.48, 4.167, 'stock:#ab987c')
      for (const y of [5.64, 8.77]) {
        const rise = y > 6 ? 0.666 : 0.348
        arch(k, u, y, 0.094, 1.543, rise + 0.089, 'stock:#73604e')
        arch(k, u, y - 0.012, 0.118, 1.442, rise, y > 6 ? aged : 'stock:#ab987c')
      }
      for (const y of [1.432, 8.754]) k.box(u, y, 0.093, 1.623, 0.137, 0.197, sill)
      for (const s of sides) {
        const x = u + s * 1.002
        k.box(x, 7.671, 0.153, 0.336, 2.538, 0.053, 'stock:#907b60')
        k.box(x, 6.424, 0.169, 0.515, 0.108, 0.114, sill)
        k.box(x, 8.992, 0.178, 0.424, 0.474, 0.077, aged)
        arch(k, x, 9.219, 0.188, 0.42, 0.274, aged)
      }
    } else {
      bay(k, u, pitch, i % 3 === 1 ? 'glass:#54606b' : 'glass:#687482', blindEnds)
      cellar(k, u)
    }
  }
  pipe(k, (blindEnds ? 1 : -1) * pitch * (n / 2 - 1.032), 8.979, -0.878)
}

function granary(k: Kit, w: number) {
  // Narrower segmental window heads, dentils and no blue plinth here.
  const pitch = w / 4
  k.box(0, 4.362, -0.013, w, 9.749, 0.158, old)
  k.at(0, 0, 0.068, 0, () => {
    for (const i of [-1.5, -0.5, 0.5, 1.5]) {
      const x = i * pitch
      cellar(k, x, true)
      for (const [y, h] of [
        [1.514, 1.616],
        [4.14, 1.621],
        [7.076, 1.098],
      ]) {
        const head = y + h
        arch(k, x, head + 0.039, 0.04, 1.92, 0.407, 'stock:#a49177')
        arch(k, x, head, 0.069, 1.613, 0.21, 'glass:#414951')
        panes(k, x, y + h / 2, 1.604, h, 4, y > 6 ? 2 : 3, paint, i < 0 ? 'glass:#535d65' : 'glass:#6a7482')
        k.box(x, y - 0.103, 0.058, 1.697, 0.122, 0.179, sill)
      }
      rail(k, x, 2.073)
    }
    for (let i = -2; i <= 2; i++) {
      k.box(i * pitch, 9.549, -0.142, 1.212, 1.101, 0.301, old)
      k.box(i * pitch, 10.099, -0.15, 1.307, 0.103, 0.341, sill)
    }
    k.box(0, 8.944, -0.018, w + 0.13, 0.161, 0.331, pier)
    for (let i = 0; i < 44; i++) k.box(((i + 0.5) / 44 - 0.5) * w, 8.776, 0.031, 0.166, 0.181, 0.165, pier)
    k.at(0, 0, -0.025, 0, () => pipe(k, 0, 8.76, -0.52))
  })
  // Raised roof over the former granary, inside the open parapet.
  k.box(0, 9.141, -5.96, w - 0.44, 0.314, 10.567, aged)
  k.box(0, 9.679, -5.894, w - 1.941, 0.863, 5.736, slate)
}

function eastReturn(k: Kit, w: number) {
  // Along the service drive the old store windows are recessed between
  // broad lintels. The far end has a blind pair beneath the arched heads.
  const pier = 'stock:#9d8b72'
  k.box(0, 0.148, 0.015, w, 0.847, 0.094, engineering)
  k.box(0, 9.495, -0.077, w, 1.036, 0.245, gault)
  k.box(0, 10.06, -0.053, w, 0.142, 0.307, aged)
  const pitch = 2.587
  for (let i = 0; i < 4; i++) {
    const x = -w / 2 + 1.612 + i * pitch
    if (i < 3) {
      for (const s of sides) {
        const u = x + s * 0.563
        k.box(u, 2.104, 0.017, 0.794, 1.751, 0.078, '#4c4439')
        panel(k, u + 0.046, 2.034, 0.069, 0.599, 1.595, 'stock:#97866d')
        k.box(u, 3.104, 0.03, 1.054, 0.259, 0.153, ashlar)
        k.box(u, 1.159, 0.048, 0.949, 0.116, 0.166, sill)
      }
    } else {
      panes(k, x, 2.237, 1.357, 1.259, 4, 3, paint, 'glass:#515963')
      arch(k, x, 2.894, 0.059, 1.564, 0.251, pier)
      k.box(x, 1.551, 0.057, 1.549, 0.119, 0.161, sill)
    }
    if (i < 2) {
      panes(k, x, 4.973, 1.354, 1.916, 3, 4, paint, 'glass:#53606c')
      k.box(x, 3.949, 0.041, 1.531, 0.125, 0.187, sill)
      k.box(x, 6.081, 0.019, 1.683, 0.276, 0.144, ashlar)
    }
    if (i === 2) k.box(x, 5.065, 0.035, 1.102, 1.751, 0.125, 'stock:#b9a98c')
    panel(k, x, 7.97, 0.064, 1.473, 1.503, 'stock:#9c896d')
    k.box(x, 7.14, 0.05, 1.578, 0.151, 0.212, sill)
    arch(k, x, 8.69, 0.078, 1.644, 0.714, pier)
    arch(k, x, 8.686, 0.096, 1.437, 0.565, aged)
  }
  k.box(-1.487, 1.482, 0.127, 7.764, 0.146, 0.128, 'metal:#554f4b')
  for (const x of [-4.818, -2.936, -1.048, 0.849]) k.box(x, 1.404, 0.128, 0.107, 0.319, 0.109, iron)
  pipe(k, w / 2 - 0.311, 9.073)
}

function entry(k: Kit) {
  // The service courtyard door is a separate mapped entrance from
  // the neighbouring building's doorway in the same recess.
  const x = 0.508
  k.box(x, 1.37, 0.038, 2.061, 2.963, 0.09, '#463e37')
  k.box(x, 1.332, 0.091, 1.832, 2.771, 0.065, 'enamel:#303d4b')
  for (const s of sides) {
    const u = x + 0.453 * s
    panel(k, u, 1.635, 0.134, 0.712, 1.751, 'glass:#677483')
    k.box(x + s * 0.117, 1.082, 0.148, 0.046, 0.511, 0.089, ashlar)
    k.box(x + s * 1.097, 1.367, 0.055, 0.207, 3.031, 0.213, aged)
  }
  k.box(x, 2.924, 0.098, 2.547, 0.169, 0.291, ashlar)
  for (const y of [4.854, 7.451]) panes(k, x, y, 1.579, 1.911, 3, 4, paint, 'glass:#616f7b')
  pipe(k, -1.852, 8.941)
}

export default {
  id: 'w201286459',
  name: 'Mill Lane granary and Press warehouses',
  view: [-71.64, 269.64, -58.101, 260.628, 4.534],
  wall: gault,
  roof: slate,
  roofRise: 0,
  eaves: eave,
  facade(k, { x, z, w }) {
    if (z > 259) warehouse(k, w, 4)
    else if (z > 254) {
      const frontage = 12.425
      k.at((frontage - w) / 2, 0, 0, 0, () => granary(k, frontage))
      k.at(frontage / 2, 0, 0, 0, () => warehouse(k, w - frontage, 6))
    } else if (x < -69) warehouse(k, w, 9, true)
    else if (x > -30) eastReturn(k, w)
    else if (x < -66) {
      for (const i of [-1, 0, 1]) bay(k, (i * w) / 3, w / 3, 'glass:#646f76')
      k.box(0, 0.39, 0.017, w, 1.387, 0.093, engineering)
      pipe(k, -w / 2 + 0.395, 8.97)
    } else if (x < -63.8) entry(k)
    else if (w > 17) {
      // The north-light roofs meet these walls below their top floor.
      const n = w > 20 ? 6 : 5
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * w
        panes(k, u, 7.968, 1.833, 1.319, 4, 2, paint, 'glass:#59616a')
        k.box(u, 7.249, 0.018, 1.961, 0.112, 0.22, aged)
      }
    }
    return true
  },
} satisfies BuildingDetail
