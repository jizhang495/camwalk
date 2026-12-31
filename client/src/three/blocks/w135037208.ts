import type { Kit } from '../kit'
import { bevel, consoleBracket, disc, handle } from '../regional/millGuestJoinery'
import { smallPrint } from '../regional/millLettering'
import { millOrielShop } from '../regional/millOrielParade'
import { ellipse, panel, strip } from '../regional/millPanels'
import { bistro, counter } from './displayJoinery'
import { frontRoom, millOpening, shade } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// March 2015, 2021 and April 2026. The two picture panels, brushed metal
// entrance and bilingual boards survive the changes of trim and lighting.
// https://millroadtraders.wordpress.com/2015/03/08/noodles-plus/
// https://www.cbtravelguide.co.uk/dumplings-from-shanghai-in-mill-road/
// https://www.google.com/maps/@?api=1&map_action=pano&pano=OBjSZhYRyE54BJqLavhoOg&heading=247&pitch=6&fov=70
const green = '#245546',
  silver = 'metal:#d1d1ca',
  gold = '#ffdda1',
  lime = '#9cc340',
  charcoal = '#2b302a'
const lettering = { height: 1.07, weight: 600, tracking: 0.027 }

function fascia(k: Kit, x: number, w: number) {
  k.box(x, 3.08, 0.129, w - 0.024, 0.762, 0.217, green)
  k.box(x, 3.294, 0.231, w - 0.036, 0.323, 0.048, 'enamel:#175349')
  k.box(x, 2.915, 0.231, w - 0.036, 0.427, 0.048, 'enamel:#2d6e57')
  k.sign(x, 3.294, 0.26, 1.674, 0.291, '八 方 小 厨', 'transparent', gold, 0, {
    font: 'sans-serif',
    weight: 600,
    height: 0.873,
  })
  k.sign(x, 2.921, 0.26, 3.473, 0.392, 'Noodles Plus +', 'transparent', gold, 0, lettering)
  for (const y of [2.695, 3.131, 3.449]) k.box(x, y, 0.251, w - 0.012, 0.026, 0.052, '#bca467')
  k.box(x, 3.497, 0.153, w, 0.083, 0.398, '#40443c')
  for (const dx of [-0.894, 0.894]) k.box(x + dx, 3.464, 0.372, 0.039, 0.04, 0.247, charcoal)
  k.box(x, 3.437, 0.495, 2.309, 0.065, 0.079, '#b9b9a6')
  panel(k, x, 3.435, 0.541, 2.053, 0.048, '!#fff7c5')
  const blade = x - w / 2 + 0.32
  k.box(blade, 3.067, 0.7, 0.095, 0.68, 0.748, '#194438')
  for (const s of [-1, 1]) {
    k.box(blade, 3.065 + s * 0.327, 0.564, 0.122, 0.027, 1.081, '#ba9a57')
    k.at(blade + s * 0.053, 3.064, 0.704, (s * Math.PI) / 2, () => {
      smallPrint(k, 0, 0, 0, 0.676, 0.095, 'NOODLES PLUS +', gold)
    })
  }
}

// Miniatures in the two printed panels. The dishes are original colour
// shapes. No photographic material is loaded on the shop glass.
function menu(k: Kit, x: number, flip: boolean) {
  panel(k, x, 0.778, 0.212, 1.055, 0.722, '#6fa17e')
  panel(k, x, 0.778, 0.216, 0.984, 0.658, '#f4efcf')
  for (let i = 0; i < 4; i++) {
    const u = x + ((i % 2) - 0.5) * 0.479,
      v = 0.778 + (Math.floor(i / 2) - 0.5) * 0.321,
      dish = (i + (flip ? 2 : 0)) % 4
    panel(k, u, v, 0.221, 0.466, 0.307, dish === 2 ? '#282423' : dish === 1 ? '#976043' : '#70503a')
    ellipse(k, u, v, 0.224, 0.207, 0.139, dish === 2 ? '#37342a' : '#e7e1cd', 8)
    if (dish === 2) {
      for (let j = 0; j < 5; j++) {
        const a = (Math.PI * j * 2) / 5
        const dx = u + 0.127 * Math.cos(a),
          dy = v + 0.087 * Math.sin(a)
        disc(k, dx, dy, 0.228, 0.054, '#edc587')
        strip(k, dx - 0.027, dy + 0.013, dx + 0.008, dy + 0.024, 0.232, 0.015, '#fff0be')
      }
    } else {
      ellipse(k, u, v, 0.228, 0.168, 0.102, ['#718941', '#c78f55', '#473323', '#993922'][dish], 8)
      for (let j = 0; j < 3; j++) {
        const a = 2.094 * j + dish * 0.51
        ellipse(
          k,
          u + 0.113 * Math.cos(a),
          v + 0.057 * Math.sin(a),
          0.233,
          0.043,
          0.03,
          j % 2 ? '#f3cd85' : dish === 3 ? '#712419' : '#c4b76a',
          5
        )
      }
      for (let j = -2; j <= 2; j++) {
        const t = j * 0.024
        strip(
          k,
          u + t - 0.064,
          v - 0.041 + t * 0.35,
          u + t + 0.048,
          v + 0.041 + t * 0.35,
          0.235,
          0.015,
          dish === 1 ? '#c2522c' : dish === 3 ? '#b83e24' : '#f7e9c7'
        )
      }
    }
  }
}

// The perforated bamboo steamers at the front are seen over the frosted
// menu film. Stack them at different heights, leaving one tray uncovered.
function steamers(k: Kit, x: number, z: number, levels: number, open = false) {
  for (let i = 0; i < levels; i++) {
    const y = 1.351 + i * 0.116
    k.cyl(x, y, z, 0.175, 0.175, 0.115, i % 2 ? '#a66a3b' : '#c48b55', 12)
    k.cyl(x, y + 0.046, z, 0.18, 0.18, 0.022, '#e6ba7b', 12)
    k.box(x + 0.088, y, z + 0.153, 0.037, 0.114, 0.017, '#8b5832', 0, 0.523)
  }
  const y = 1.294 + levels * 0.116
  if (open) {
    for (let i = 0; i < 5; i++) {
      const a = (i * (Math.PI * 2)) / 5
      k.ball(x + 0.09 * Math.sin(a), y + 0.033, z + 0.09 * Math.cos(a), 0.048, 0.045, 0.048, '#f6e7c0')
    }
  } else {
    k.cyl(x, y + 0.012, z, 0.161, 0.177, 0.024, '#e3bb7b', 12)
    k.box(x, y + 0.053, z, 0.087, 0.061, 0.037, '#956039')
  }
}

function dumplingBar(k: Kit, x: number, w: number) {
  frontRoom(
    k,
    x,
    w,
    6.906,
    '#bdd272',
    '#a38c76',
    () => {
      k.box(-1.119, 0.621, -0.779, 3.443, 1.242, 0.754, green)
      k.box(-1.119, 1.266, -0.779, 3.498, 0.054, 0.793, silver)
      for (let i = 0; i < 6; i++) steamers(k, -2.532 + i * 0.409, -0.729, 3 - (i % 3), i === 5)
      k.at(1.494, 0, -0.912, Math.PI, () => counter(k, 1.617, '#648140', silver))
      for (const z of [-3.204, -5.246]) {
        for (const u of [-2.481, -1.488, 2.13]) {
          k.at(u, 0, z, Math.PI / 2, () => bistro(k, '#98663e', '#6f4331'))
          k.cyl(u, 0.796, z - 0.099, 0.132, 0.082, 0.092, '#fff2df', 10)
          for (const s of [-1, 1])
            k.box(u + 0.044, 0.848, z - 0.088 + s * 0.017, 0.308, 0.011, 0.011, '#a94529', 0, 0.211)
        }
        for (const u of [-1.985, 2.13]) shade(k, u, z, 2.212, '#b8482d')
      }
      // Green surround at the pass, light strips and red/gold motifs from
      // the kitchen photograph. The apron stops short of the clear aisle.
      k.box(-0.578, 1.416, -6.802, 3.481, 2.818, 0.118, '#769c38')
      k.box(-0.578, 1.485, -6.713, 2.448, 1.104, 0.089, '#473b34')
      k.box(-0.578, 0.918, -6.454, 2.614, 0.093, 0.602, silver)
      for (const s of [-1, 1]) {
        const u = -0.578 + s * 1.431
        k.box(u, 2.203, -6.719, 0.318, 0.338, 0.089, '#882c1c')
        disc(k, u, 2.203, -6.664, 0.115, '#d9b679', 0.007, 8)
        k.box(-0.578 + s * 0.607, 1.982, -6.599, 1.033, 0.052, 0.116, 'light:#fff6c4')
        k.cyl(-0.578 + s * 0.847, 1.071, -6.361, 0.161, 0.103, 0.215, '#e8e3d2', 10)
      }
    },
    0.162
  )
}

function kitchen(k: Kit, x: number, w: number) {
  k.box(x, 1.417, 0.105, w, 0.069, 0.147, silver)
  panel(k, x, 0.768, 0.186, w, 1.19, '#a9c8be')
  panel(k, x, 0.767, 0.204, 1.294, 0.806, '#7ac19e')
  panel(k, x, 0.767, 0.209, 1.203, 0.723, '#e5e8c8')
  k.sign(x, 0.87, 0.214, 1.132, 0.199, 'Noodles Plus +', '#e5e8c8', green, 0, {
    height: 0.943,
    weight: 700,
  })
  k.sign(x, 0.611, 0.214, 1.084, 0.163, 'Freshly Cooked Food', '#e5e8c8', '#654831', 0, {
    height: 0.806,
    weight: 600,
  })
  for (const s of [-1, 1]) menu(k, x + s * w * 0.315, s === 1)
  k.box(x, 1.346, 0.239, w - 0.049, 2.34, 0.014, 'plateGlass:#b7cdc5')
  // Paper menus, hours and a small hanging OPEN sign by the handle.
  const notice = x + w / 2 - 0.958
  panel(k, notice, 1.534, 0.174, 1.353, 0.319, '#efe8d3')
  for (const dx of [-0.44, -0.026, 0.407]) {
    panel(k, notice + dx, 1.622, 0.182, 0.324, 0.034, '#817d61')
    if (dx < 0) {
      disc(k, notice + dx - 0.11, 1.505, 0.193, 0.068, '#daa879')
      disc(k, notice + dx - 0.114, 1.499, 0.196, 0.049, '#926445', 0.004)
    }
    for (const dy of [-0.062, -0.002, 0.059]) panel(k, notice + dx, 1.501 + dy, 0.184, 0.244, 0.011, '#68685e')
  }
  const open = x + w / 2 - 0.24
  for (const s of [-1, 1]) strip(k, open, 2.014, open + s * 0.144, 1.836, 0.18, 0.007, '#cdcaca')
  panel(k, open, 1.805, 0.182, 0.348, 0.112, '#eaeada')
  panel(k, open, 1.805, 0.185, 0.341, 0.105, charcoal)
  smallPrint(k, open, 1.805, 0.188, 0.25, 0.072, 'OPEN', '#eaeada')
}

function noodles(k: Kit, w: number) {
  const left = 0.617 - w / 2,
    right = w / 2 - 0.21,
    door = w / 2 - 0.831,
    edge = door - 0.621,
    pane = edge - left,
    x = left + pane / 2
  dumplingBar(k, (left + right) / 2, right - left - 0.045)
  k.box(0, 2.973, 0.025, w - 0.015, 1.042, 0.049, green)
  k.box(-w / 2 + 0.323, 1.211, 0.025, 0.631, 2.479, 0.049, green)
  k.box(w / 2 - 0.115, 1.211, 0.025, 0.215, 2.479, 0.049, green)
  // The little recessed return and console are separate from the opening.
  panel(k, -w / 2 + 0.226, 1.673, 0.067, 0.415, 3.369, charcoal)
  consoleBracket(k, -w / 2 + 0.161, 0.264, '#e5dfd2', '#bdb9a9')
  for (const u of [left - 0.098, right + 0.098]) {
    k.box(u, 1.354, 0.119, 0.198, 2.759, 0.219, lime)
    bevel(k, u, 1.294, 0.252, 0.163, 2.466, 0.024, lime, '#69883b')
    k.box(u, 0.221, 0.143, 0.209, 0.491, 0.249, green)
  }
  kitchen(k, x, pane)
  k.box(x, 0.065, 0.144, pane, 0.198, 0.236, green)
  k.box(x, 0.172, 0.191, pane, 0.058, 0.166, silver)
  k.box(door, 2.411, 0.068, 1.242, 0.322, 0.053, charcoal)
  k.box(door, 1.129, 0.167, 1.038, 2.141, 0.012, 'plateGlass:#afbfb7')
  for (const s of [-1, 1]) k.box(door + s * 0.559, 1.147, 0.148, 0.079, 2.288, 0.112, silver)
  for (const y of [0.056, 1.096, 2.246]) k.box(door, y, 0.161, 1.136, 0.112, 0.117, silver)
  panel(k, door + 0.216, 1.09, 0.224, 0.285, 0.048, charcoal)
  handle(k, door - 0.478, 1.089, 0.2, 0.473, silver)
  for (const u of [left + 0.033, edge - 0.029, right - 0.034])
    k.box(u, 1.311, 0.169, 0.071, 2.61, 0.188, silver)
  panel(k, (left + right) / 2, 2.579, 0.211, right - left, 0.238, '#b2afa6')
  for (let i = 0; i < 6; i++)
    panel(k, (left + right) / 2, 2.476 + 0.039 * i, 0.218, right - left, 0.011, '#72716b')
  fascia(k, (left + right) / 2, right - left + 0.402)
}
const model: BuildingDetail = {
  id: 'w135037208',
  name: 'Noodles Plus +',
  aliases: ['24 Mill Road', '24A Mill Road'],
  shopOpenings: millOpening([1118.9, 301.9], [1112.8, 297.8], 0.64, 0.229, 2.496),
  view: [1122.35, 290.01, 1115.85, 299.85, 3.97],
  ...millOrielShop(24, [1118.9, 301.9], noodles),
}
export default model
