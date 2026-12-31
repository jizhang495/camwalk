import type { Kit } from '../kit'
import { ivory, sans } from '../regional/millCoopShops'
import { vinyl } from '../regional/millLettering'
import { ellipse, panel, quad } from '../regional/millPanels'
import { banquette, charcoal, diningTable } from '../regional/millRoadTables'
import { glazedDoor, pendant, surround, windmillShop } from '../regional/millWindmillRow'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// The 15 May 2026 front-on and interior views show the sawtooth header
// course, chipped blue-grey lintels, two menu cases and paired doors.
// https://cambridgefoodies.me.uk/2026/05/15/big-grill-mediterranean-opens-on-mill-road/
// https://www.rightmove.co.uk/properties/773401063556017
// https://capturingcambridge.org/mill-road-area/mill-road/50-mill-road/
const navy = '#626b76',
  rim = '#79818e',
  red = 'brick:#ffd3b6'

function parapet(k: Kit, w: number) {
  const run = w - 0.38
  k.box(w / 2 - 0.192, 5.369, 0.011, 0.381, 3.626, 0.034, 'stock:#f4e5be')
  k.box(-0.19, 6.792, 0.018, run, 0.085, 0.102, red)
  // Sawtooth brick faces between two oversailing courses.
  const base = 6.8345,
    top = 6.9605
  for (let i = 0; i < 39; i++) {
    const a = (i * run) / 39 - w / 2,
      b = a + run / 39
    quad(k, [a, base, 0.016], [b, base, 0.084], [b, top, 0.084], [a, top, 0.016], 'brick:#ffceb1')
    quad(k, [b, base, 0.084], [b, base, 0.013], [b, top, 0.013], [b, top, 0.084], '#89503b')
  }
  k.box(-0.19, 7.012, 0.032, run, 0.103, 0.168, red)
  k.box(0, 7.154, 0.029, w, 0.092, 0.278, 'portland:#d0cbc1')
  for (let i = 1; i < 7; i++) panel(k, (i / 7 - 0.5) * w, 7.154, 0.172, 0.012, 0.091, '#746d61')
  // The letting photograph shows the white alarm below the two sashes.
  k.box(-0.146, 3.982, 0.048, 0.193, 0.287, 0.121, '#d7d6cb')
  panel(k, -0.146, 3.876, 0.115, 0.182, 0.057, '#81796d')
  panel(k, -0.146, 4.044, 0.115, 0.138, 0.034, '#aaa59a')
  // The rain pipe is just inside the passage on the eastern return.
  k.box(0.045 - w / 2, 3.091, -0.134, 0.152, 6.202, 0.095, '#514c47')
}

function sash(k: Kit, x: number) {
  panel(k, x, 4.562, 0.013, 1.294, 1.941, '#4a3933')
  panel(k, x, 4.553, 0.067, 1.166, 1.774, x < 0 ? 'glass:#b9c8d2' : 'glass:#9cb4bc')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.569, 4.555, 0.084, 0.063, 1.833, 0.092, '#e1e3de')
    panel(k, x + s * 0.52, 4.55, 0.084, 0.019, 1.72, '#758089')
  }
  for (const y of [3.689, 5.425]) panel(k, x, y, 0.086, 1.075, 0.063, '#dfded5')
  k.box(x, 4.568, 0.098, 1.087, 0.086, 0.076, ivory)
  panel(k, x, 4.498, 0.093, 1.08, 0.029, '#656162')
  k.box(x, 3.619, 0.076, 1.288, 0.077, 0.201, 'portland:#fff7e5')
  k.box(x, 5.649, 0.042, 1.596, 0.266, 0.136, 'portland:#f2f5f4')
  panel(k, x, 5.65, 0.117, 1.431, 0.159, '#b7d4e7')
  const motif = '#91adbe'
  k.tri([x - 0.026, 5.665, 0.125], [x, 5.715, 0.125], [x + 0.026, 5.665, 0.125], motif)
  panel(k, x, 5.623, 0.125, 0.029, 0.098, motif)
  for (const s of [-1, 1]) {
    k.tri([x, 5.591, 0.126], [x + s * 0.039, 5.667, 0.126], [x + s * 0.098, 5.667, 0.126], motif)
    k.tri([x + s * 0.049, 5.64, 0.127], [x + s * 0.098, 5.667, 0.127], [x + s * 0.112, 5.638, 0.127], motif)
    k.tri(
      [x + s * 0.076, 5.573, 0.124],
      [x + s * 0.228, 5.569, 0.124],
      [x + s * 0.163, 5.605, 0.124],
      '#cacac4'
    )
  }
}

function board(k: Kit, x: number) {
  k.box(x, 1.436, 0.251, 0.541, 0.761, 0.047, '#b7b8b9')
  panel(k, x, 1.436, 0.281, 0.498, 0.708, '#323239')
  for (let i = 0; i < 10; i++) {
    const y = 1.699 - i * 0.061
    panel(k, x - 0.088, y, 0.291, i % 3 === 0 ? 0.267 : 0.204, 0.015, i % 3 === 0 ? '#ffce8b' : '#b4b2a5')
    if (i % 2 === 0) {
      panel(k, x + 0.136, y - 0.011, 0.292, 0.173, 0.1, i % 4 === 0 ? '#ad633f' : '#c5985f')
      panel(k, x + 0.155, y - 0.033, 0.298, 0.123, 0.022, '#e7c6a5')
    }
  }
}

// Pale dining chairs and oxblood seats seen in the two window bays.
function seating(k: Kit, x: number) {
  k.at(x, 0, -0.76, 0, () => {
    diningTable(k, 0.78, '#382e27')
    for (const s of [-1, 1]) {
      k.at(s * 0.537, 0, 0, -s * 1.4, () => {
        const beech = '#d3bc9c'
        for (const leg of [-1, 1]) {
          k.box(leg * 0.17, 0.22, 0.166, 0.035, 0.44, 0.035, beech)
          k.box(leg * 0.17, 0.423, -0.167, 0.035, 0.846, 0.035, beech)
        }
        k.box(0, 0.46, 0, 0.414, 0.063, 0.408, '#843838')
        k.box(0, 0.825, -0.2, 0.434, 0.177, 0.051, beech, -0.148)
      })
    }
  })
}

// The kitchen position and rear booths are inferred. The two runs of
// tables leave a sightline from the centre doors to the brass-trimmed till.
function bigGrill(k: Kit, w: number) {
  lining(k, w, 2.84, 6.94, '#dfc9a7', '#8e765f')
  for (const s of [-1, 1]) {
    const side = s * (w / 2 - 0.063)
    k.box(side, 0.6, -3.49, 0.039, 1.13, 6.78, '#58362b')
    k.box(side, 1.16, -3.49, 0.082, 0.054, 6.79, '#b58251')
  }
  for (const z of [-2.57, -4.48]) {
    k.at(-2.326, 0, z, Math.PI / 2, () => banquette(k, 1.76, '#863b36'))
    k.at(-1.574, 0, z, Math.PI / 2, () => diningTable(k, 1.21, '#402e25'))
    k.at(-1.574, 0, z, Math.PI / 2, () => pendantAtTable(k))
  }
  k.at(1.96, 0, -3.101, -Math.PI / 2, () => charcoal(k, 2.32, 2.84))
  k.at(0.17, 0, -5.65, 0, () => counter(k, 3.03, '#674737', '#373332'))
  k.box(0.17, 1.607, -6.84, 3.224, 1.039, 0.076, '#40352d')
  for (const x of [-0.861, 0.17, 1.201]) {
    k.box(x, 1.638, -6.794, 0.957, 0.927, 0.038, '#211f1e')
    panel(k, x, 1.952, -6.769, 0.541, 0.069, '#faaf58')
    for (let j = 0; j < 6; j++) {
      const y = 1.801 - j * 0.092
      panel(k, x - 0.083, y, -6.768, j % 2 ? 0.425 : 0.55, 0.023, '#ead9bc')
      panel(k, x + 0.32, y, -6.768, 0.092, 0.023, '#e5a556')
    }
  }
}

function pendantAtTable(k: Kit) {
  for (const p of [-0.355, 0, 0.355]) pendant(k, p, 2.112 + Math.abs(p) * 0.179)
}

const model: BuildingDetail = {
  id: 'w135035482',
  name: 'Rotana Big Grill',
  aliases: ['50 Mill Road', 'Big Grill'],
  view: [1222.05, 353.01, 1216.8, 360.65, 3.41],
  shopOpenings: [{ from: [1219.6, 362.5], to: [1214, 358.8], span: [0.094, 0.906], head: 2.73 }],
  ...windmillShop([1219.6, 362.5], red, 7.193, (k, w) => {
    parapet(k, w)
    const pier = 0.665,
      width = w / 2 - pier - 1.035
    k.at(0, 0.043, 0.036, 0, () => bigGrill(k, w - 2 * pier + 0.02))
    surround(k, w, pier, 3.563, navy, rim)
    const face = w - pier * 2
    k.box(0, 3.143, 0.238, face, 0.663, 0.067, '#474b55')
    k.sign(0.114, 3.151, 0.284, 2.197, 0.518, 'Big Grill', 'transparent', ivory, 0, {
      height: 1.039,
      raised: true,
    })
    k.sign(-2.214, 3.327, 0.285, 0.752, 0.164, 'ROTANA', 'transparent', '#e4e9e7', 0, {
      ...sans,
      height: 0.962,
      weight: 500,
    })
    vinyl(k, -2.307, 2.943, 0.284, 0.519, 0.069, '50 Mill Road', ivory)
    k.sign(1.912, 2.977, 0.284, 1.301, 0.181, 'Mediterranean', 'transparent', ivory, 0, {
      ...sans,
      height: 1.019,
      weight: 500,
    })
    for (const s of [-1, 1]) {
      sash(k, s * 1.27 - 0.169)
      board(k, (s * (w - pier)) / 2)
      glazedDoor(k, s * 0.519, 1.032, navy, -s, 0.815, true)
      panel(k, s * 0.553, 2.278, 0.181, 0.197, 0.029, '#98968e')
      panel(k, s * 0.519, 0.456, 0.163, 0.851, 0.649, s < 0 ? '#afb4b7' : '#daeced')
      const x = s * (width / 2 + 1.035)
      k.box(x, 0.081, 0.131, width, 0.206, 0.227, navy)
      k.box(x, 1.45, 0.224, width - 0.008, 2.559, 0.012, 'plateGlass:#bfced5')
      k.box(s * 1.041, 1.415, 0.161, 0.065, 2.661, 0.173, navy)
      k.box(s * (1.035 + width - 0.023), 1.441, 0.168, 0.063, 2.635, 0.153, navy)
      k.at(0, 0.043, 0, 0, () => seating(k, x))
      k.at(x, 0.043, -0.837, 0, () => pendantAtTable(k))
      if (s < 0) {
        const u = x - 0.545
        k.cyl(u, 0.227, -0.168, 0.125, 0.086, 0.368, '#6e5751', 8)
        for (let j = -4; j < 5; j++) {
          const a = u + j * 0.047
          k.tri(
            [u - 0.024, 0.394, -0.153 + j * 0.016],
            [a, 0.96 - Math.abs(j) * 0.061, -0.19 + j * 0.016],
            [u + 0.024, 0.394, -0.153 + j * 0.016],
            j % 2 ? '#3c503b' : '#636648'
          )
        }
      }
    }
    k.box(0, 2.528, 0.109, 2.046, 0.394, 0.011, 'plateGlass:#b8c5c9')
    ellipse(k, -0.061, 2.582, 0.132, 0.162, 0.083, '#cdd7cf', 16)
    vinyl(k, -0.061, 2.581, 0.138, 0.225, 0.052, 'HALAL', '#495660')
  }),
}
export default model
