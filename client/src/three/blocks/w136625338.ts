import { wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { sheet } from '../regional/homeFinish'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Golden Dragon, 175 Victoria Road. Stephen Craven, 27 April 2024.
// https://www.geograph.org.uk/photo/7785743
// Scale the two boards and the shop windows from the 5.71 m party line span.
// The returns into the doorway and the contents behind the glass are estimates.
const claret = 'enamel:#a5283c'
const dark = '#651d2d'
const gold = '#ffb80a'
const ink = 'enamel:#34332f'
const plate = 'plateGlass:#9ea8aa'
const head = 2.54

// Two folded menu sheets, each with a row of coloured headings over small columns.
function menu(k: Kit, x: number, w: number) {
  k.at(x, 1.428, -0.115, 0, () => {
    k.box(0, 0, 0, w, 0.485, 0.012, '#d9d8c6')
    const cell = w / 4
    for (let i = 0; i < 4; i++) {
      const l = cell * (i - 1.93)
      const r = l + cell * 0.85
      sheet(k, l, r, -0.016, 0.014, 0.009, i === 3 ? '#82425c' : '#cda65b')
      for (const y of [-0.19, -0.145, -0.1, -0.055, 0.061, 0.108, 0.155, 0.202])
        sheet(k, l, r - (i % 2 ? 0.024 : 0), y, y + 0.012, 0.009, '#9e9e8c')
    }
    sheet(k, cell, cell * 1.93, -0.196, -0.03, 0.012, '#64384b')
  })
}

function windowBay(k: Kit, l: number, r: number, base: number, left: boolean) {
  const x = (l + r) / 2
  const w = r - l
  const sill = 0.631
  const transom = 2.253
  // Glazed black tiles with pale bed joints that continue under the projecting sill.
  k.box(x, (base + sill) / 2, -0.211, w, sill - base, 0.44, 'enamel:#41403b')
  for (let i = 1; i < 6; i++) {
    const u = l + (w * i) / 6
    sheet(k, u - 0.005, u + 0.005, base, sill, 0.012, '#817969')
  }
  for (const y of [0.019, 0.319]) sheet(k, l, r, y, y + 0.011, 0.013, '#857e72')
  k.box(x, sill, -0.164, w, 0.078, 0.49, claret)
  // The right-hand transom catches more sky. Keep the waiting area
  // behind the menu sheets in shadow and the glass clear of the lamps.
  sheet(k, l, r, sill, head, -0.498, left ? '#4b4232' : '#454543')
  sheet(k, l, r, transom, head, -0.195, left ? 'glass:#586064' : 'glass:#929b9c')
  k.box(x, 2.217, -0.291, w, 0.057, 0.41, '#635645')
  k.box(x, 0.901, -0.401, w, 0.215, 0.185, '#492a28')
  k.box(x, 1.003, -0.361, w, 0.034, 0.209, '#a39475')
  k.box(left ? l : r, (head + sill) / 2, -0.219, 0.061, head - sill, 0.544, claret)
  menu(k, x + (left ? 0.17 : 0.033), left ? 0.649 : 0.793)
  if (left) {
    const u = r - 0.224
    k.box(u, 0.862, -0.13, 0.322, 0.409, 0.025, '#e3d8bb')
    k.cyl(u, 0.929, -0.113, 0.082, 0.082, 0.012, '#658478', 10, Math.PI / 2)
    k.cyl(u, 0.929, -0.105, 0.058, 0.058, 0.012, '#dbb778', 10, Math.PI / 2)
    for (const y of [0.725, 0.762, 0.799]) sheet(k, u - 0.109, u + 0.109, y, y + 0.011, -0.113, '#836858')
  } else {
    k.box(l + 0.188, 1.454, -0.103, 0.214, 0.106, 0.022, '#e5decc')
    k.box(l + 0.188, 1.454, -0.09, 0.166, 0.054, 0.011, dark)
    k.box(x, 0.96, -0.14, 0.212, 0.216, 0.026, '#e4ddd1')
    for (const y of [0.919, 0.948, 0.977]) sheet(k, x - 0.072, x + 0.072, y, y + 0.011, -0.12, '#836858')
    for (const u of [x - 0.37, x + 0.64]) {
      k.box(u, 0.689, -0.201, 0.271, 0.142, 0.053, ink)
      k.box(u, 0.764, -0.201, 0.253, 0.018, 0.046, 'metal:#9b9a8d')
    }
  }
  k.box(x, transom, -0.01, w, 0.053, 0.09, claret)
  for (const i of [1, 2])
    k.box(l + (w * i) / 3, (transom + head) / 2, -0.013, 0.052, head - transom, 0.085, claret)
  sheet(k, l, r, sill, head, -0.041, plate)
}

function entrance(k: Kit, step: number, base: number) {
  const top = step + 1.996
  k.box(0, (step + base) / 2, -0.204, 1.06, step - base, 0.45, '#c9c2ac')
  // Black and white threshold, contained within the reveal.
  for (let i = 0; i < 12; i++)
    for (let j = i % 2; j < 4; j += 2) {
      const x = (i - 6) * 0.08
      const y = step + 0.004
      const z = -0.017 - j * 0.08
      k.tri([x, y, z], [x + 0.08, y, z], [x, y, z - 0.08], ink)
      k.tri([x + 0.08, y, z], [x + 0.08, y, z - 0.08], [x, y, z - 0.08], ink)
    }
  k.box(0, (step + head) / 2, -0.69, 1.068, head - step, 0.076, '#332d26')
  k.box(0, (top + head) / 2, -0.449, 1.066, head - top, 0.053, dark)
  for (const s of [-1, 1]) {
    k.box(s * 0.51, step + 0.998, -0.51, 0.057, 1.996, 0.307, dark)
    k.box(s * 0.45, step + 0.998, -0.422, 0.085, 1.996, 0.086, claret)
    k.box(s * 0.535, (head + 0.595) / 2, -0.219, 0.057, head - 0.595, 0.544, claret)
    k.box(s * 0.533, 0.257, -0.18, 0.059, 0.677, 0.411, ink)
  }
  // The low band of food illustrations is visible through the door.
  k.box(0, 1.016, -0.578, 0.921, 0.235, 0.036, '#a59b86')
  for (const s of [-1, 1]) {
    k.cyl(s * 0.204, 1.011, -0.551, 0.105, 0.105, 0.014, '#d8cbb5', 10, Math.PI / 2)
    k.cyl(s * 0.204, 1.011, -0.54, 0.078, 0.078, 0.014, s < 0 ? '#644836' : '#b67c32', 8, Math.PI / 2)
  }
  sheet(k, -0.412, 0.412, step + 0.639, top, -0.416, plate)
  k.box(0, step + 0.319, -0.42, 0.842, 0.638, 0.075, claret)
  k.box(0, step + 0.551, -0.372, 0.237, 0.045, 0.021, ink)
  for (const y of [step + 0.662, top]) k.box(0, y, -0.412, 0.941, 0.083, 0.072, claret)
  k.box(-0.423, step + 0.984, -0.352, 0.022, 0.156, 0.079, 'metal:#c3a575')
}

function boards(k: Kit, w: number) {
  k.box(0, 3.114, -0.136, w, 1.19, 0.49, claret)
  k.box(0, 3.304, 0.119, w - 0.403, 0.777, 0.05, gold)
  k.box(0, 3.738, 0.084, w + 0.017, 0.073, 0.25, ink)
  k.box(0, 2.879, 0.136, w, 0.068, 0.258, dark)
  k.box(0, 2.693, 0.114, w - 0.471, 0.304, 0.04, gold)
  k.sign(-0.256, 3.397, 0.153, 3.726, 0.553, 'Golden Dragon', 'transparent', '#291a1a', 0, {
    font: '"Monotype Corsiva", "URW Chancery L", cursive',
    weight: 400,
    height: 0.88,
  })
  const strap = 'Authentic Chinese, Thai & English Meals To Take Away'
  k.sign(-0.258, 3.011, 0.153, 2.671, 0.137, strap, 'transparent', '#421e16', 0, {
    font: 'Arial, sans-serif',
    height: 0.81,
    weight: 500,
  })
  k.sign(-1.145, 2.701, 0.14, 2.449, 0.225, 'Chinese Take Away', 'transparent', '#7e1a26', 0, {
    font: 'Arial, sans-serif',
    height: 0.93,
    weight: 800,
  })
  for (const x of [-1.502, 1.741]) {
    k.rod(x, 3.769, 0.053, x, 3.815, 0.392, 0.018, ink, 6)
    k.box(x, 3.81, 0.397, 0.211, 0.146, 0.101, ink, 0.65)
  }
  // Cream alarm with a pitched cap and small red indicator on the end panel.
  const u = w / 2 - 0.209
  const cream = '#efdea6'
  k.box(u, 3.201, 0.193, 0.276, 0.204, 0.133, cream)
  for (const z of [0.127, 0.259]) k.tri([u - 0.158, 3.302, z], [u + 0.158, 3.302, z], [u, 3.417, z], cream)
  for (const s of [-1, 1]) k.box(u + s * 0.081, 3.363, 0.193, 0.204, 0.023, 0.154, cream, 0, 0, -s * 0.612)
  k.box(u, 3.281, 0.265, 0.038, 0.035, 0.018, '#98242e')
}

export default {
  id: 'w136625338',
  name: 'Golden Dragon',
  view: [-219.51, -1294.56, -220.46, -1289, 2.12],
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [volume] = plan.volumes
    const [a, b] = site.points.slice(2)
    // Keep the kit's upper wall, parapet, stepped roofs, sides and back.
    const walls = volume.walls.map((wall) => (wall.source.includes(2) ? { ...wall, foot: head } : wall))
    paintBlockPlan(k, { ...plan, volumes: [{ ...volume, walls }] })
    facing(k, a, b, (w) => {
      const r = w / 2
      const district = k.scope === 'district'
      const base = district ? wallProfile(a, b, plan.datum, -0.12).base : 0
      const step = district ? walkHeight(-220.48, -1289.35) - plan.datum + 0.048 : 0.04
      windowBay(k, -r + 0.112, -0.535, base, true)
      windowBay(k, 0.535, r - 0.154, base, false)
      for (const s of [-1, 1])
        k.box(s * (r - 0.074), (base + head) / 2, -0.183, 0.148, head - base, 0.474, claret)
      k.cyl(r - 0.062, 1.274, 0.072, 0.036, 0.036, 2.62, '#dfddd4', 6)
      entrance(k, step, base)
      boards(k, w)
      // Carry the forecourt to the back edge of the Victoria Road footway.
      if (district)
        terrain(k, () =>
          k.convexGround(
            [
              [-r, 3.36],
              [r + 0.081, 3.25],
              [r, 0],
              [-r, 0],
            ],
            0.03,
            'asphalt:#a29a8c'
          )
        )
    })
    return true
  },
} satisfies BuildingDetail
