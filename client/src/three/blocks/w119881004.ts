import type { Kit } from '../kit'
import { bevel, ellipse, panel, quad, strip } from '../regional/millPanels'
import { collegeGlazing } from './collegeGlazing'
import { pediment } from './cathsCourts'
import { taperedRoom } from './marketHillDisplays'
import { mannequin } from './shopDisplays'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// 2 St Mary's Passage, OSM n4510848039. Blue joinery, arched lights and
// hanging board in the company's own photo on its current shop directory.
// https://www.cambridgesatchel.com/pages/our-stores
// https://www.geograph.org.uk/photo/7561310 (blue frontage, 29 July 2023)
// https://www.cambridgesatchel.com/cdn/shop/files/Cambridge_2c26f010-b68f-4fd4-9c98-15dcd78a3a42.jpg?v=1692962654
// The council schedule records four storeys in Gault brick and a parapet.
// https://www.greatercambridgeplanning.org/media/1550/historic-core-appraisal-2016-st-marys-passage.pdf#page=3
// https://www.geograph.org.uk/photo/6094985
const sky = 'wood:#96cbd5',
  trim = '#c4e2df',
  metal = 'metal:#383432',
  ivory = '#eee7d6'

const glass = 'plateGlass:#bdd0d5'
const step = -0.14 // The paving at the entrance is 0.27 m below the plot median.

// The shop lights and each of the two doors have low segmental heads.
function arch(k: Kit, x: number, w: number, head: number, rise: number, z: number) {
  let u = x - w / 2,
    y = head - rise
  for (let i = 1; i <= 10; i++) {
    const a = i / 5 - 1
    const v = x + (w / 2) * a,
      top = head - rise * a * a
    quad(k, [u, y, z], [v, top, z], [v, head + 0.04, z], [u, head + 0.04, z], '#98c8d2')
    quad(k, [u, y, z - 0.03], [v, top, z - 0.03], [v, top, z], [u, y, z], '#6a9da8')
    strip(k, u, y, v, top, z + 0.005, 0.021, trim)
    u = v
    y = top
  }
}

function displayArch(k: Kit, x: number, w: number) {
  arch(k, x, w, 2.5, 0.275, 0.337)
  for (const s of [-1, 1])
    for (let column = 0; column < 3; column++)
      for (let row = 0; row < 3 - column; row++)
        ellipse(
          k,
          x + s * (w / 2 - 0.059 - column * 0.064),
          2.473 - row * 0.049,
          0.345,
          0.021,
          0.016,
          '#497983',
          4
        )
}

// The flat apron carries over the entrance. The panel below it stays
// square even though the glass in the recessed door leaves is arched.
function entrance(k: Kit, x: number, w: number) {
  const blue = 'wood:#76a7b1'
  k.box(x, step - 0.11, 0.055, w, 0.23, 0.655, 'honedStone:#d6cfc1')
  k.box(x, 2.253, 0.053, w, 0.554, 0.52, blue)
  bevel(k, x, 2.253, 0.339, w - 0.07, 0.463, 0.05, 0.025, sky)
  k.box(x, 1.987, 0.04, w, 0.063, 0.587, sky)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.021), 0.914, 0.042, 0.042, 2.108, 0.526, blue)
    const leaf = (w - 0.084) / 2
    const u = x + (s * leaf) / 2
    for (const side of [-1, 1]) k.box(u + side * (leaf / 2 - 0.03), 0.91, -0.178, 0.059, 2.1, 0.068, blue)
    k.box(u, -0.052, -0.178, leaf - 0.12, 0.176, 0.068, blue)
    k.box(u, 1.908, -0.178, leaf - 0.12, 0.102, 0.068, blue)
    k.box(u, 0.947, -0.181, leaf - 0.12, 1.824, 0.012, glass)
    arch(k, u, leaf - 0.12, 1.836, 0.114, -0.143)
    const handle = x + s * 0.088
    k.box(handle, 0.87, -0.066, 0.022, 0.344, 0.026, 'metal:#ddbe80')
    for (const y of [0.71, 1.03]) k.box(handle, y, -0.122, 0.022, 0.023, 0.109, 'metal:#ddbe80')
  }
}

function cornice(k: Kit, w: number) {
  k.box(0, 2.985, 0.143, w, 0.932, 0.302, sky)
  k.box(0, 2.635, 0.31, w - 0.23, 0.229, 0.168, sky)
  k.box(0, 2.769, 0.354, w, 0.046, 0.167, 'wood:#709faa')
  k.box(0, 3.245, 0.151, w, 0.099, 0.342, 'wood:#6995a0')
  for (let i = -23; i <= 23; i++) k.box(i * 0.132, 3.256, 0.342, 0.073, 0.077, 0.067, sky)
  k.box(0, 3.341, 0.204, w, 0.106, 0.428, sky)
  k.box(0, 3.415, 0.246, w, 0.056, 0.509, 'metal:#648a91')
  for (const side of [-1, 1]) {
    const x = side * (w / 2 - 0.14)
    k.box(x, 3.01, 0.378, 0.274, 0.713, 0.17, sky)
    k.cyl(x, 3.362, 0.382, 0.137, 0.137, 0.182, sky, 14, Math.PI / 2)
    ellipse(k, x, 3.354, 0.476, 0.09, 0.09, '#62939d')
    ellipse(k, x, 3.354, 0.48, 0.052, 0.052, trim)
    k.box(x, 2.624, 0.296, 0.217, 0.097, 0.222, sky)
  }
  for (const x of [-2.62, -1.31, 1.31, 2.62]) {
    k.rod(x, 3.455, 0.075, x, 3.58, 0.552, 0.014, metal)
    k.box(x, 3.581, 0.561, 0.237, 0.119, 0.136, metal, 0.48)
  }
  k.sign(0, 2.99, 0.302, w - 0.58, 0.396, 'The Cambridge Satchel Company', 'transparent', '#d8ae64', 0, {
    font: 'Georgia,serif',
    border: false,
    raised: true,
  })
}

function satchel(k: Kit, x: number, shelf: number, w: number, tone: string) {
  const h = w * 0.68
  k.box(x, shelf + h / 2, 0.139, w, h, 0.112, tone)
  k.box(x, shelf + h * 0.742, 0.203, w + 0.015, h * 0.524, 0.024, tone)
  for (const s of [-1, 1]) {
    panel(k, x + w * 0.302 * s, shelf + h / 2, 0.219, 0.023, h * 0.511, '#d2a55e')
    panel(k, x + w * 0.163 * s, shelf + h + 0.029, 0.147, 0.021, 0.061, tone)
  }
  panel(k, x, shelf + h + 0.059, 0.148, w * 0.356, 0.021, tone)
}

// Hugh Venables, Geograph 4994976, June 2016. Reuse the suspended
// leatherwork, striped balls and timber steps with the later blue joinery.
function seaside(k: Kit, x: number, bay: number) {
  const y = [0.432, 2.103, 1.499][bay]
  const strips = ['#bd4030', '#f3dd86', '#fff8e0', '#3d8293', '#ffffed', '#46947e']
  const point = (i: number, j: number): [number, number, number] => {
    const a = (i * Math.PI) / 6 - bay * 0.609
    const b = (j * Math.PI) / 6
    const r = 0.227 * Math.sin(b)
    return [x + r * Math.cos(a), y + 0.227 * Math.cos(b), -0.091 + r * Math.sin(a)]
  }
  for (let i = 0; i < 12; i++) {
    const dye = strips[Math.floor(i / 2)]
    for (let j = 0; j < 6; j++) {
      if (j) k.tri(point(i, j), point(i + 1, j), point(i, j + 1), dye)
      if (j < 5) k.tri(point(i, j + 1), point(i + 1, j), point(i + 1, j + 1), dye)
    }
  }
  if (bay) k.box(x, (y + 2.754) / 2, -0.091, 0.008, 2.3 - y, 0.008, metal)
  if (bay === 1) {
    for (let i = 0; i < 3; i++) {
      const u = x + (i - 1) * 0.461
      const top = 0.537 + 0.156 * i
      k.box(u, top - 0.022, 0.079, 0.451, 0.044, 0.333, 'wood:#835334')
      for (const s of [-1, 1]) k.box(u + s * 0.17, (top + 0.16) / 2, 0.074, 0.029, top - 0.248, 0.275, metal)
      satchel(k, u, top, 0.342, ['#477797', '#3a3330', ivory][i])
    }
    return
  }
  const base = bay ? 1.917 : 1.416
  for (const s of [-1, 1]) k.rod(x, 2.495, 0.142, x + s * 0.143, base + 0.198, 0.14, 0.009, metal)
  satchel(k, x, base, 0.381, bay ? '#e2b123' : '#c12b28')
  const u = x + (bay ? -0.507 : 0.504)
  k.at(0, 0, -0.963, 0, () => mannequin(k, u, bay ? '#795149' : '#504235', true, step))
  k.box(u, 0.961, -0.583, 0.104, 0.744, 0.063, '#a5d0ce', 0, 0, bay ? -0.173 : 0.173)
}

// Paired sashes with flat hoods on the first floor, segmental pediments
// on the second and smaller keystoned openings below the parapet.
function sash(k: Kit, x: number, sill: number, floor: number) {
  const height = floor === 2 ? 1.25 : 1.78
  const y = sill + height / 2
  const head = sill + height
  const stone = 'portland:#f1e9d7'
  k.box(x, y + 0.109, 0.041, 1.61, height + 0.246, 0.115, stone)
  bevel(k, x, y + 0.016, 0.176, 1.526, height + 0.334, 0.118, 0.075, ivory)
  panel(k, x, y, 0.107, 1.284, height + 0.096, '#918879')
  panel(k, x, y, 0.112, 1.17, height + 0.036, '#f8f4e9')
  collegeGlazing(k, x, y, 0.133, 1.04, height - 0.064, {
    style: 'sash',
    seed: 2 * floor + (x > 0 ? 3 : 8),
    curtain: floor === 2 ? 'none' : x < 0 && floor === 0 ? 'drawn' : 'parted',
  })
  for (const side of [-1, 1]) {
    const u = x + side * 0.707
    k.box(u, y + 0.056, 0.174, 0.047, height + 0.18, 0.048, stone)
    k.box(u, sill - 0.192, 0.099, 0.179, 0.21, 0.212, stone)
    if (floor < 2) {
      k.box(u + side * 0.134, head + 0.169, 0.106, 0.135, 0.424, 0.23, stone)
      k.box(u + side * 0.134, head + 0.295, 0.187, 0.176, 0.118, 0.237, ivory)
      ellipse(k, u + side * 0.134, head + 0.024, 0.226, 0.059, 0.059, '#bcb4a1')
    }
  }
  k.box(x, y, 0.141, 1.125, 0.058, 0.051, ivory)
  k.box(x, sill - 0.06, 0.13, 1.795, 0.113, 0.306, stone)
  k.box(x, head + 0.207, 0.097, 1.644, 0.076, 0.222, ivory)
  if (floor === 2) {
    quad(
      k,
      [x - 0.086, head + 0.094, 0.226],
      [x + 0.086, head + 0.094, 0.226],
      [x + 0.137, head + 0.322, 0.241],
      [x - 0.137, head + 0.322, 0.241],
      stone
    )
  } else {
    k.box(x, head + 0.314, 0.117, 1.895, 0.14, 0.257, stone)
    if (floor === 1) k.at(x, 0, 0, 0, () => pediment(k, head + 0.433, 0.275, 1.945, true, stone, 0.345, 0.265))
    else {
      k.box(x, head + 0.416, 0.17, 1.986, 0.083, 0.363, ivory)
      k.box(x, head + 0.48, 0.18, 2.024, 0.052, 0.386, 'metal:#77776e')
    }
  }
}

function upperStoreys(k: Kit, w: number, h: number) {
  for (const s of [-1, 1]) {
    const x = s * w * 0.194
    sash(k, x, 3.81, 0)
    sash(k, x, 6.536, 1)
    sash(k, x, 9.499, 2)
  }
  k.box(0, 6.474, 0.026, w, 0.084, 0.082, 'portland:#c9beaa')
  // The blank stone panel and dentilled cornice stand above the flat roof.
  k.box(0, h + 0.483, -0.171, w, 1.014, 0.354, 'stock:#efe8d8')
  k.box(0, h - 0.178, 0.081, w, 0.099, 0.198, ivory)
  k.box(0, h - 0.069, 0.095, w + 0.079, 0.136, 0.231, 'portland:#ded4bf')
  k.box(0, h + 0.398, 0.046, w - 1.38, 0.495, 0.106, 'honedStone:#e8e0cf')
  bevel(k, 0, h + 0.398, 0.123, w - 1.342, 0.552, 0.049, 0.023, ivory)
  k.box(0, h + 0.863, 0.02, w + 0.123, 0.148, 0.404, ivory)
  k.box(0, h + 1.017, 0.046, w + 0.212, 0.165, 0.486, 'portland:#c2b69d')
  for (let i = -15; i <= 15; i++) k.box(i * 0.216, h + 1.051, 0.304, 0.075, 0.132, 0.129, ivory)
  k.box(0, h + 1.196, 0.066, w + 0.347, 0.188, 0.697, ivory)
  k.box(0, h + 1.327, 0.065, w + 0.39, 0.079, 0.743, 'metal:#88877d')
}

export default {
  id: 'w119881004',
  shopOpenings: [
    { from: [47.92, -118.84], to: [44.88, -118.17], span: [0.087, 1], head: 2.53 },
    { from: [44.88, -118.17], to: [41.25, -117.4], span: [0, 0.938], head: 2.53 },
  ],
  name: 'Cambridge Satchel · 2 St Mary’s Passage',
  view: [45.81, -123.24, 44.54, -118.13, 2.7],
  wall: 'stock:#efe8d8',
  eaves: 11.55,
  roofRise: 0,
  facade(k, { z, w, h, yaw }) {
    if (z > -117 || Math.cos(yaw) > -0.9) return false
    const pier = 0.28
    const doorWidth = 1.56
    const display = w - 3 * pier - doorWidth
    const left = -w / 2 + pier
    const unit = display / 3
    const centre = left + display / 2
    cornice(k, w)
    for (const x of [left - pier / 2, left + display + pier / 2, w / 2 - pier / 2]) {
      k.box(x, 1.205, 0.065, pier, 2.742, 0.55, sky)
      k.box(x, 0.059, 0.169, pier + 0.018, 0.24, 0.392, sky)
      k.box(x, -0.2, 0.067, pier + 0.022, 0.28, 0.614, 'wood:#6699a3')
      k.box(x, 0.193, 0.185, pier + 0.016, 0.043, 0.377, sky)
      bevel(k, x, 1.291, 0.359, 0.22, 2.054, 0.034, 0.018, 'wood:#80b2bb')
      k.box(x, 2.482, 0.185, pier + 0.018, 0.102, 0.415, sky)
      ellipse(k, x, 2.384, 0.367, 0.063, 0.063, '#6894a1')
      ellipse(k, x, 2.384, 0.371, 0.036, 0.036, trim)
    }
    entrance(k, w / 2 - pier - doorWidth / 2, doorWidth)
    // Continuous stone stall base down to the sloping pavement.
    k.box(centre, -0.105, 0.134, display, 0.47, 0.359, 'honedStone:#e3dbca')
    k.box(centre, 0.167, 0.171, display, 0.074, 0.359, sky)
    k.box(centre, 0.032, -0.263, display, 0.344, 0.531, 'wood:#9a734f')
    const colours = ['#a24933', '#cb933a', '#373b48', '#872f33', '#3b6355', '#74391f', '#b08862']
    k.at(0, step, 0, 0, () => {
      taperedRoom(k, 3.164, 2.53 - step, 5.85, 0.783, '#d8b989', 'weatheredOak:#ac8255')
      // Keep the path in from the right clear. The left wall follows
      // the taper of the plot, with shallow brass-edged ledges on both sides.
      const slope = 0.783 / 5.85
      for (const side of [-1, 1]) {
        const x = side < 0 ? -3.11 + 2.57 * slope : 3.11
        const yaw = side < 0 ? Math.PI / 2 - Math.atan(slope) : -Math.PI / 2
        k.at(x, 0, -2.57, yaw, () => {
          k.box(0, 1.13, 0, 3.18, 2.26, 0.06, 'weatheredOak:#855436')
          k.box(0, 0.32, 0.14, 3.18, 0.64, 0.264, 'wood:#517f88')
          for (const u of [-1.56, 0, 1.56]) k.box(u, 1.45, 0.14, 0.052, 1.62, 0.232, 'wood:#70452f')
          for (let row = 0; row < 3; row++) {
            const y = 0.678 + row * 0.534
            k.box(0, y - 0.022, 0.15, 3.18, 0.044, 0.26, 'metal:#c69655')
            for (let i = 0; i < 6; i++) {
              const u = (i - 2.5) * 0.514
              satchel(k, u, y, 0.374 - row * 0.036, colours[(2 * i + row + 2 + side) % colours.length])
            }
          }
        })
      }
      // Solid blue back bar with brass shelf edges and a wrapping desk.
      for (let j = 0; j < 2; j++) {
        k.at(-0.904 + j * 2.537, 0, -5.56, 0, () => {
          k.box(0, 1.143, -0.185, 2.432, 2.286, 0.088, '#437983')
          k.box(0, 0.344, 0.017, 2.432, 0.688, 0.376, sky)
          for (let row = 0; row < 4; row++) {
            const y = 0.719 + row * 0.391
            k.box(0, y - 0.015, 0.061, 2.421, 0.03, 0.395, 'wood:#8d6445')
            k.box(0, y - 0.018, 0.263, 2.421, 0.022, 0.012, 'metal:#caa260')
            for (let i = 0; i < 5; i++)
              satchel(
                k,
                (i - 2) * 0.47,
                y,
                0.364 - (i % 3) * 0.029,
                colours[(i + j + 2 * row) % colours.length]
              )
          }
        })
      }
      k.at(1.102, 0, -3.718, 0, () => counter(k, 2.153, '#619ba6', ivory))
      k.at(-1.25, 0, -2.126, 0.327, () => {
        k.box(0, 0.391, 0, 1.572, 0.782, 0.755, sky)
        k.box(0, 0.809, 0, 1.643, 0.054, 0.812, ivory)
        for (let i = 0; i < 3; i++) satchel(k, (i - 1) * 0.491, 0.836, 0.399, colours[2 * i])
      })
    })
    for (let i = 0; i < 3; i++) {
      const x = left + (i + 0.5) * unit
      k.box(x, 1.366, 0.297, unit, 2.326, 0.011, glass)
      seaside(k, x, i)
      displayArch(k, x, unit)
      if (i) {
        k.box(x - unit / 2, 1.367, 0.32, 0.041, 2.331, 0.068, trim)
        const lamp = x - unit / 2 + (i === 1 ? -0.212 : 0.212)
        k.box(lamp, 2.358, 0.159, 0.018, 0.387, 0.018, metal)
        k.cyl(lamp, 2.181, 0.159, 0.033, 0.097, 0.11, metal, 8)
        k.ball(lamp, 2.097, 0.159, 0.046, 0.072, 0.046, '!#ffe2a9')
      }
    }
    k.at(0, 0.39, 0, 0, () => {
      k.box(0, 3.941, 0.544, 0.042, 0.041, 1.089, metal)
      for (const z of [0.411, 0.905]) k.box(0, 3.903, z, 0.021, 0.048, 0.021, metal)
      k.box(0, 3.63, 0.657, 0.071, 0.51, 0.703, metal)
      for (const s of [-1, 1])
        k.sign(
          s * 0.039,
          3.642,
          0.657,
          0.634,
          0.163,
          'Cambridge Satchel',
          '#282524',
          ivory,
          (s * Math.PI) / 2,
          {
            font: 'Georgia,serif',
            border: false,
          }
        )
    })
    upperStoreys(k, w, h)
    return true
  },
} satisfies BuildingDetail
