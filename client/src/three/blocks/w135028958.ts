import type { Kit } from '../kit'
import {
  bicycle,
  doorway,
  fascia,
  gabledPier,
  glazing,
  panel,
  quad,
  room,
  run,
  strip,
  threshold,
} from '../regional/millTenisonShops'
import { ellipse } from '../regional/millPanels'
import { terraceShop } from '../regional/millTenisonTerrace'
import { lightBicycle } from '../regional/stEdmundsCycles'
import type { BuildingDetail } from './types'

// 92 Mill Road. The black front, painted signboard, bicycle on the glass and
// cream side entrance follow Keith Edkins' photograph of 25 December 2020.
// https://www.geograph.org.uk/photo/6713631
// https://capturingcambridge.org/wp-content/uploads/2023/12/Mill-Road-South-Side.pdf#page=73
const black = '#17191c',
  edge = '#3d4347',
  mosaic = 'flint:#8f989c'
const front = -2.86,
  corner = 0.88,
  back: [number, number] = [1.76, -0.98]

// The wheels catch the light against the dark shop. Keep the polished
// rims and radial spokes to the two bicycles close behind the glazing.
function displayBike(k: Kit, seed: number) {
  lightBicycle(k, seed)
  for (const hub of [-0.52, 0.53]) {
    const rim = (a: number) => hub + 0.299 * Math.cos(a)
    const height = (a: number) => 0.335 + 0.299 * Math.sin(a)
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8 + seed
      const b = a + Math.PI / 8
      strip(k, rim(a), height(a), rim(b), height(b), 0.013, 0.013, '#b6c5c9')
      strip(k, hub, 0.335, rim(a), height(a), 0.012, 0.004, '#8c999e')
    }
    ellipse(k, hub, 0.335, 0.024, 0.031, 0.031, '#c6ccca', 8)
  }
}

function workshop(k: Kit) {
  const metal = 'metal:#acb4b7',
    timber = '#a5784f'
  // Keep the painted outline on the pane. The bikes behind it have depth,
  // with two on a low plinth and a third held up by the repair stand.
  k.box(-0.98, 0.116, -0.68, 3.66, 0.182, 0.84, '#454a4c')
  k.box(-0.98, 0.22, -0.68, 3.66, 0.026, 0.86, metal)
  k.at(-1.88, 0.233, -0.71, 0.18, () => displayBike(k, 2))
  k.at(-0.08, 0.233, -0.63, -0.14, () => displayBike(k, 7))
  // Shift the repair stand towards the splayed return so the bicycle
  // transfer on the front window reads clearly from the pavement.
  k.at(1.08, 0.025, -2.42, -0.4, () => {
    k.box(0, 0.024, 0, 0.66, 0.048, 0.54, black)
    k.cyl(0, 0.88, 0, 0.036, 0.036, 1.68, metal, 8)
    k.box(0, 1.67, 0.21, 0.088, 0.096, 0.48, '#275076')
    k.at(0, 0.899, 0.41, 0, () => lightBicycle(k, 8))
  })

  // The spare rims hang high on the left in the 2020 view.
  for (let j = 0; j < 3; j++) {
    const x = -2.56 + j * 0.13,
      z = -0.29 - j * 0.12
    k.box(x, 2.72, z, 0.016, 0.24, 0.016, black)
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * i) / 8,
        b = (Math.PI * (i + 1.02)) / 8
      strip(
        k,
        x + 0.303 * Math.cos(a),
        2.31 + 0.303 * Math.sin(a),
        x + 0.303 * Math.cos(b),
        2.31 + 0.303 * Math.sin(b),
        z,
        0.022,
        j === 1 ? '#9aadaa' : '#d2d5cf'
      )
    }
  }

  // Tall cartons beyond the stand and helmet shelves along the wall.
  for (let i = 0; i < 4; i++) {
    const x = -2.56 + i * 0.24
    k.box(x, 0.87, -3.72, 0.225, 1.69, 0.56, i % 2 ? '#947450' : '#b38d61')
    panel(k, x, 1.43, -3.435, 0.14, 0.09, '#e1d9c8')
  }
  for (const y of [1.46, 1.88]) {
    k.box(-2.3, y, -2.03, 1.1, 0.044, 0.32, timber)
    for (const [i, colour] of ['#bf412e', '#306899', '#e8dfce'].entries()) {
      const x = -2.3 + (i - 1) * 0.34
      k.ball(x, y + 0.122, -2.03, 0.143, 0.104, 0.118, colour)
      k.cyl(x, y + 0.042, -2.03, 0.111, 0.105, 0.04, black, 9)
      for (const s of [-1, 1]) k.box(x + s * 0.043, y + 0.18, -1.938, 0.024, 0.013, 0.037, black)
    }
  }
  for (const x of [-2.81, -1.79]) k.box(x, 0.97, -2.16, 0.04, 1.89, 0.04, edge)

  // Pegboard, spanners and screwdrivers over a drawer bench.
  k.box(0.56, 0.47, -3.65, 2.55, 0.89, 0.69, '#414f57')
  k.box(0.56, 0.948, -3.65, 2.63, 0.067, 0.73, timber)
  for (const x of [-0.26, 0.56, 1.38])
    for (let i = 0; i < 3; i++) k.box(x, 0.26 + i * 0.26, -3.288, 0.52, 0.043, 0.032, metal)
  k.box(0.56, 1.66, -4.02, 2.57, 1.15, 0.067, '#746455')
  for (let i = 0; i < 9; i++) {
    const x = -0.44 + i * 0.24,
      h = 0.23 + (i % 4) * 0.052
    k.box(x, 1.95 - h / 2, -3.97, 0.029, h, 0.034, metal)
    if (i < 4) {
      for (const s of [-1, 1]) k.box(x + s * 0.032, 1.97, -3.955, 0.033, 0.11, 0.031, metal, 0, 0, -s * 0.4)
      k.cyl(x, 1.95 - h, -3.955, 0.049, 0.049, 0.032, metal, 8, Math.PI / 2)
    } else k.box(x, 1.91, -3.955, 0.065, 0.16, 0.06, i % 2 ? '#b94535' : '#325990')
  }
  for (const z of [-0.82, -3.09]) k.box(-0.32, 2.816, z, 2.7, 0.048, 0.088, 'light:#fff3d8')
}

const model: BuildingDetail = {
  id: 'w135028958',
  name: 'Cam Cycles',
  aliases: ['92 Mill Road', 'Camcycles', 'Cam Cycles Mill Road'],
  view: [1342.9, 432.66, 1338.75, 438.9, 3.4],
  ...terraceShop(
    {
      front: 1,
      single: 1.55,
      triple: -1.1,
      frame: '#6d4134',
      dormer: ['#5e3a30', '#edebe3'],
      curtain: 0.8,
      pipe: 2.86,
      pipeTint: '#7c4234',
      rear: (site, main) => [main[3], main[2], site.points[3], site.points[0]],
      form: 'gable',
      rearLights: [[[-1.6, 0.95, 0.9, 1.25]], [[1.1, 0.95, 1, 1.25]]],
    },
    (k, w) => {
      const r = w / 2 - 0.2
      room(k, { l: front - 0.06, r, depth: 4.1, head: 2.84, tint: '#585854', floor: '#5d5952' })
      workshop(k)
      const glass = (span: number) => {
        k.box(0, 0.2, -0.05, span, 0.42, 0.15, mosaic)
        k.box(0, 0.45, 0.02, span + 0.05, 0.14, 0.2, '#1b2d3a')
        glazing(k, span, 0.52, 2.84, black, { stile: 0.055, rail: 0.075 })
      }
      run(k, [front, 0], [corner, 0], glass)
      run(k, [corner, 0], back, glass)
      // Silvery vinyl bicycle, with a rounded chain guard and a crank.
      const transfer = '#d6e8e4'
      bicycle(k, -0.98, 1.5, 0.012, 0.5, transfer)
      for (const x of [-1.77, -1.07]) ellipse(k, x, x < -1.5 ? 1.5 : 1.47, 0.016, 0.084, 0.084, transfer)
      strip(k, -1.1, 1.478, -0.993, 1.392, 0.02, 0.029, edge)
      strip(k, -1.026, 1.393, -0.957, 1.393, 0.021, 0.019, edge)
      // Tiled lobby. Its right wall is the only pale surface on the front.
      const [bx, bz] = back
      threshold(k, corner, r, 0.01)
      quad(k, [corner, 0.03, 0.03], [r, 0.03, 0.03], [r, 0.03, bz], [bx, 0.03, bz], '#8a4a3d')
      quad(k, [corner, 2.8, 0.03], [bx, 2.8, bz], [r, 2.8, bz], [r, 2.8, 0.03], '#dcd8cc')
      k.at(r - 0.01, 0, bz / 2, -Math.PI / 2, () => {
        panel(k, 0, 1.68, 0, -bz, 2.24, '#e8dfae')
        panel(k, 0, 0.3, 0.004, -bz, 0.54, mosaic)
        k.box(0, 0.57, 0.01, -bz, 0.05, 0.03, '#f1eee6')
        k.box(0.05, 1.47, 0.02, 0.24, 0.32, 0.04, '#f5f3ee')
        k.box(0.33, 1.68, 0.008, 0.22, 0.2, 0.012, '#27376b')
      })
      doorway(k, (bx + r) / 2, r - bx, 2.8, '#ece9e2', {
        leaf: '#e4e2dc',
        solid: true,
        transom: 2.2,
        z: bz + 0.04,
      })
      fascia(k, front, r, 2.832, 3.33, black, { cornice: '#121416' })
      gabledPier(k, w / 2, 0.42, black, edge)
      // Shaded capitals on the board, blue below the gold.
      for (const [dx, dy, dz, tint] of [
        [0.027, -0.026, 0.19, '#599acd'],
        [0, 0, 0.196, '#f6ca89'],
      ] as const) {
        k.sign(0.05 + dx, 3.09 + dy, dz, 2.75, 0.4, 'CAMCYCLES', 'transparent', tint, 0, {
          font: 'Georgia,serif',
          weight: 700,
          height: 0.82,
          tracking: 0.07,
          border: false,
          pixelsPerMetre: 320,
        })
        for (const x of [-2.5, 2.55])
          k.sign(x + dx, 3.1 + dy, dz, 0.34, 0.24, '92', 'transparent', tint, 0, {
            weight: 700,
            border: false,
            height: 0.9,
            pixelsPerMetre: 420,
          })
      }
      // Wrought bracket and painted board between the windows.
      k.box(0.42, 4.75, 0.35, 0.03, 0.03, 0.72, black)
      k.rod(0.42, 4.38, 0.02, 0.42, 4.74, 0.45, 0.012, black, 6)
      k.box(0.42, 4.42, 0.45, 0.05, 0.46, 0.38, '#2c3136')
      for (const s of [-1, 1])
        k.at(0.42 + s * 0.028, 0, 0.45, (s * Math.PI) / 2, () => bicycle(k, 0, 4.4, 0, 0.085, '#c9c3b2', 1.3))
    }
  ),
}
export default model
