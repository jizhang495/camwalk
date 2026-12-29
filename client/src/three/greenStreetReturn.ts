import type { Kit } from './kit'
import { masonry, opening, panel, sash, stroke, type Opening } from './blocks/botolphMasonry'
import { marketBlind } from './blocks/marketJoinery'
import { gauged } from './blocks/peasHillFronts'
import { letters, white } from './GreenNorth'

// Kim Fyson, looking west, 2002 and 2006. The white grid and blind belong
// beside No. 3. The glazed supermarket corner is at the other end of this wall.
// https://www.geograph.org.uk/photo/4002176
// https://www.geograph.org.uk/photo/3989644
const stock = 'stock:#d0d7e2:#aaa297:0.81',
  lime = 'paintedStock:#f7f4ea',
  iron = 'enamel:#25252a',
  face = 0.171,
  division = 5.76,
  shopStart = 10.79

// The downpipes on the return are narrower than the drain between shops.
// Two jog past the projecting blind and the supermarket fascia.
export function returnPipe(k: Kit, x: number, h: number, jog = 0) {
  const z = face + 0.052
  const breakAt = jog > 0 ? 3.964 : 3.204
  k.cyl(x, breakAt / 2 - 0.086, z, 0.034, 0.034, breakAt - 0.068, iron, 8)
  k.rod(x, breakAt - 0.117, z, x + jog, breakAt + 0.101, z, 0.034, iron)
  k.cyl(x + jog, (breakAt + 0.1 + h) / 2, z, 0.034, 0.034, h - breakAt - 0.1, iron, 8)
  for (const y of [0.124, 1.345, breakAt - 0.151, breakAt + 0.157, 5.716, 7.893, h - 0.544])
    k.cyl(x + (y > breakAt ? jog : 0), y, z, 0.046, 0.046, 0.056, iron, 8)
}

// Boxes are visible through the first-floor sashes at No. 3 in Mr Ignavy's
// 25 October 2021 view, https://www.geograph.org.uk/photo/7023920.
function stockroom(k: Kit, { x, w, sill, head, depth }: Opening, east: boolean) {
  const h = head - sill,
    y = sill + h / 2
  panel(k, x, y, -depth, w, h, '#343c40', 0.54, 1)
  for (let i = 0; i < 3; i++) {
    const u = x + (i - 1) * 0.304
    const count = (east ? [7, 9, 6] : [6, 10, 8])[i]
    for (let j = 0; j < count; j++) {
      const colour = ['#c6b49f', '#e0d8c7', '#d3c8b3', '#918579', '#cdc4ad'][(j + 2 * i) % 5]
      panel(k, u, sill + 0.163 + j * 0.128, -0.104, 0.297, 0.118, colour, 0.93, 0.68)
    }
  }
  panel(k, x, y, -0.08, w, h, 'plateGlass:#9aadb7')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.036), y, -0.051, 0.075, h, 0.077, white)
    panel(k, x, y + s * (h / 2 - 0.032), -0.025, w - 0.114, 0.067, white)
    panel(k, x + (s * (w - 0.143)) / 6, y, -0.053, 0.024, h - 0.108, white)
    panel(k, x, y + (s * h) / 4, -0.047, w - 0.12, 0.022, white)
  }
  k.box(x, y, -0.041, w - 0.137, 0.067, 0.063, white)
  k.box(x, sill - 0.043, 0.024, w + 0.166, 0.086, 0.32, white)
}

// The top of each deep first-floor guard rolls out towards the street.
function guard(k: Kit, { x, sill, w }: Opening) {
  const high = 0.268,
    z = 0.231
  for (const y of [sill + 0.016, sill + high]) {
    k.box(x, y, z, w, 0.013, 0.013, iron)
    for (const s of [-1, 1]) k.box(x + (s * w) / 2, y, z / 2, 0.013, 0.013, z, iron)
  }
  for (let i = 0; i <= 10; i++) {
    const u = x + w * (i / 10 - 0.5)
    k.box(u, sill + high / 2, z, 0.01, high, 0.01, iron)
    k.at(u, sill + high, z, -Math.PI / 2, () => {
      for (let j = 0; j < 7; j++) {
        const a = (j * Math.PI) / 4,
          b = a + Math.PI / 4
        stroke(
          k,
          0.064 * (1 - Math.cos(a)),
          0.064 * Math.sin(a),
          0.064 * (1 - Math.cos(b)),
          0.064 * Math.sin(b),
          0,
          0.009,
          iron
        )
      }
    })
  }
}

// Preserve each range's separate floor lines. Measure the centres of the
// two guarded windows from the party wall rather than continuing the shop pitch.
function upper(k: Kit, w: number, h: number, centres: number[], range: 'shops' | 'blind' | 'corner') {
  const guarded = range === 'blind',
    painted = range === 'corner',
    base = guarded ? 3.254 : painted ? 4 : 3.42,
    sill = guarded ? 3.831 : painted ? 4.243 : 3.991
  const holes = centres.flatMap((u, i) => {
    const low = range === 'shops' && i >= 4 ? 3.802 : sill
    return [
      opening(
        u - w / 2,
        guarded ? 1.026 : 1.117,
        low,
        low + (painted ? 2.215 : guarded ? 1.915 : 2.018),
        0.126
      ),
      opening(u - w / 2, 1.076, sill + 3.19, sill + 4.875, 0.117),
    ]
  })
  k.at(w / 2, 0, face, 0, () => {
    masonry(k, w, base, h, painted ? lime : stock, holes, painted ? '#e4e0d4' : '#c8bca6')
    holes.forEach((hole, i) => {
      const { x, head, w } = hole
      if (range === 'shops' && (i === 8 || i === 10)) stockroom(k, hole, i === 10)
      else sash(k, hole, ['#78837e', '#879499', '#606c6d', '#798889'][i % 4], false, i === 5 ? 0.48 : 0)
      if (!painted) gauged(k, x, head - 0.056, w, '#ad9c81', '#cfc3aa')
      if (guarded) guard(k, hole)
    })
    k.box(0, h - 0.053, -0.046, w, 0.123, 0.253, painted ? white : 'portland:#bdb5a4')
    k.box(0, h - 0.597, -0.011, w, 0.103, 0.095, painted ? lime : stock)
  })
}

export function greenShopUpper(k: Kit, w: number, h: number) {
  const centres = Array.from({ length: 6 }, (_, i) => ((i + 0.5) * w) / 6)
  centres[4] += 0.132
  centres[5] -= 0.158
  k.at(-w / 2, 0, 0, 0, () => upper(k, w, h, centres, 'shops'))
}

function blindFront(k: Kit, h: number) {
  upper(k, division, h, [2.135, 4.071], 'blind')
  const left = 2.038,
    right = 4.624,
    sill = 0.804,
    head = 2.885
  const x = (left + right) / 2,
    w = right - left
  k.at(division / 2, 0, face, 0, () => {
    masonry(k, division, -0.28, 3.254, lime, [
      opening(0.922 - division / 2, 0.86, 0.015, 2.828, 0.135),
      opening(x - division / 2, w, sill, head, 0.115),
    ])
  })
  // The door stands back from a deep, cream-painted brick jamb.
  panel(k, 0.922, 1.423, 0.037, 0.86, 2.83, '#182a4a')
  for (const y of [0.563, 1.614]) {
    panel(k, 0.922, y, 0.048, 0.614, 0.85, '#253757')
    panel(k, 0.922, y, 0.058, 0.562, 0.798, '#142442')
  }
  panel(k, 0.922, 2.531, 0.05, 0.86, 0.596, '#dedbd0')
  panel(k, 0.922, 2.531, 0.063, 0.594, 0.376, '#cdc9bd')
  for (const s of [-1, 1]) k.box(0.922 + s * 0.392, 1.433, 0.072, 0.079, 2.845, 0.067, white)
  k.box(0.922, 2.206, 0.075, 0.835, 0.086, 0.077, white)
  k.box(0.922, 0.024, 0.126, 0.856, 0.112, 0.201, 'stone:#a89f90')
  k.box(0.622, 1.066, 0.092, 0.115, 0.025, 0.069, 'metal:#b7a079')
  k.cyl(0.922, 1.546, 0.072, 0.017, 0.017, 0.03, 'metal:#ba9957', 8, Math.PI / 2)
  marketBlind(k, x, sill, head, w, 0.057, '#c2d7bd')
  panel(k, x, (sill + head) / 2, 0.099, w, head - sill, 'plateGlass:#b9cbb6')
  for (let i = 0; i <= 6; i++)
    k.box(
      left + (i * w) / 6,
      (head + sill) / 2,
      0.126,
      i === 0 || i === 6 ? 0.083 : 0.044,
      head - sill,
      0.076,
      white
    )
  for (let j = 0; j <= 4; j++)
    k.box(x, sill + (j * (head - sill)) / 4, 0.133, w + 0.073, j === 0 ? 0.067 : 0.037, 0.077, white)
  k.box(x, sill - 0.067, 0.147, w + 0.172, 0.103, 0.16, white)
  for (const u of [2.126, 3.406, 4.541]) {
    panel(k, u, 0.466, 0.181, 0.209, 0.087, '#77726a')
    for (let j = -1; j <= 1; j++) panel(k, u, 0.466 + 0.023 * j, 0.191, 0.211, 0.011, '#cecbbf')
  }
  k.box(0.244, -0.016, 0.135, 0.488, 0.482, 0.104, '#333234')
  k.box((division + 1.36) / 2, -0.016, 0.135, division - 1.36, 0.482, 0.104, '#333234')
  // Boxed blind with a shallow lead drip and slotted, tapered end plates.
  k.box(2.755, 3.079, 0.249, 5.079, 0.331, 0.168, '#e8e2d6')
  k.box(2.755, 3.249, 0.27, 5.104, 0.044, 0.237, 'metal:#898888')
  k.box(2.755, 3.197, 0.331, 5.069, 0.044, 0.081, white)
  k.box(2.755, 2.919, 0.326, 5.08, 0.047, 0.049, white)
  for (const u of [0.209, 5.301]) {
    k.tri([u, 3.235, 0.252], [u, 2.852, 0.138], [u, 2.852, 0.497], white)
    for (const z of [0.237, 0.395])
      for (let j = 0; j < 3; j++) k.box(u, 2.878 + j * 0.024, z, 0.015, 0.009, 0.073, iron)
  }
  for (const u of [4.092, 4.323]) {
    k.cyl(u, 3.909, 0.259, 0.103, 0.077, 0.155, '#a64d32', 8)
    k.cyl(u, 3.977, 0.259, 0.115, 0.115, 0.031, '#bb6236', 8)
    k.cyl(u, 3.994, 0.259, 0.09, 0.09, 0.01, '#50342d', 8)
  }
}

// The white-painted bay between the grid and the supermarket has a slim
// sash and service door. Its position follows the pipes in Magnus Manske's
// undated view, https://commons.wikimedia.org/wiki/File:1_And_2,_Green_Street.jpg
function serviceBay(k: Kit) {
  const w = shopStart - division
  k.at(division + w / 2, 0, face, 0, () => {
    const light = opening(-0.859, 1.137, 0.768, 3.012, 0.128)
    const door = opening(1.434, 0.917, 0.038, 2.894, 0.127)
    masonry(k, w, -0.28, 4, lime, [light, door])
    sash(k, light, '#67757b')
    panel(k, door.x, 1.466, -door.depth, door.w, 2.856, '#ddd9cc')
    for (const s of [-1, 1]) k.box(door.x + s * 0.411, 1.467, -0.092, 0.084, 2.856, 0.087, white)
    for (const y of [1.399, 2.531]) panel(k, door.x, y, -0.109, 0.657, y > 2 ? 0.624 : 1.308, 'glass:#434644')
    k.box(door.x, 2.157, -0.067, 0.766, 0.077, 0.108, white)
    k.box(door.x, 0.008, -0.013, door.w, 0.089, 0.223, 'stone:#b7ae9d')
    const plinth = door.x - door.w / 2
    k.box((plinth - w / 2) / 2, -0.016, -0.043, w / 2 + plinth, 0.482, 0.116, '#333234')
    k.box(2.208, -0.016, -0.043, 0.611, 0.482, 0.116, '#333234')
    k.box(0.695, 3.658, 0.077, 0.403, 0.343, 0.174, '#c7c5b6')
    k.box(-0.249, 3.533, 0.04, 1.593, 0.026, 0.037, '#7b776c')
    k.box(-1.046, 3.299, 0.037, 0.024, 0.469, 0.035, '#7b776c')
  })
}

// Ian Rob, https://www.geograph.org.uk/photo/519036 and Hugh Venables,
// https://www.geograph.org.uk/photo/3363338. Display widths are estimates.
export function greenStreetReturn(k: Kit, w: number, h: number) {
  blindFront(k, h)
  serviceBay(k)
  returnPipe(k, division, h)
  returnPipe(k, shopStart - 0.078, h, 0.16)
  k.at(division, 0, 0, 0, () => upper(k, w - division, h, [1.638, 3.95, 6.29, 8.54, 11.86, 14.47], 'corner'))
  const span = w - shopStart
  k.at(shopStart, 0, 0, 0, () => {
    const frame = '#4a5253',
      mid = span / 2
    k.box(mid, 3.586, 0.106, span, 0.839, 0.245, '#f3f1e9')
    k.box(mid, 3.995, 0.175, span, 0.103, 0.322, 'metal:#a1a19e')
    k.box(mid, 3.152, 0.168, span, 0.084, 0.193, white)
    k.sign(span - 2.29, 3.516, 0.243, 2.334, 0.486, 'Sainsbury’s', 'transparent', '#b04319', 0, letters)
    k.sign(span - 2.671, 4.395, 0.184, 1.31, 0.173, 'GREEN STREET', '#292d30', white, 0, { height: 0.81 })
    const piers = [0, 3.345, 6.89, span]
    for (let i = 1; i < piers.length; i++) {
      const a = piers[i - 1],
        b = piers[i],
        x = (a + b) / 2,
        width = b - a
      k.box(x, 0.059, 0.094, width, 0.741, 0.192, frame)
      k.box(x, 0.427, 0.125, width, 0.057, 0.209, frame)
      panel(k, x, 2.825, 0.117, width, 0.636, 'glass:#313538')
      marketBlind(k, x, 0.443, 2.553, width, 0.031, i < 3 ? '#a4b1ac' : '#9e9380')
      panel(k, x, 1.49, 0.116, width, 2.127, 'plateGlass:#91a4ab')
      k.box(x, 2.542, 0.154, width, 0.095, 0.101, frame)
      for (const s of [-1, 1]) k.box(x + (s * width) / 6, 1.791, 0.144, 0.055, 2.712, 0.065, frame)
      k.box(a + 0.193, 1.438, 0.084, 0.386, 3.404, 0.233, lime)
      if (i === 1) continue
      for (const y of [0.903, 1.41, 1.917]) {
        k.box(x, y, 0.072, width - 0.66, 0.033, 0.08, white)
        for (let j = 0; j < 6; j++)
          panel(
            k,
            x + (j - 2.5) * 0.43,
            y + 0.153,
            0.092,
            0.329,
            0.264,
            ['#808355', '#b47949', '#a39575', '#934533'][(j + i) % 4]
          )
      }
    }
    k.box(span - 0.073, 1.784, 0.097, 0.146, 2.691, 0.188, frame)
    k.box(span - 0.074, (h + 4) / 2, 0.072, 0.148, h - 4, 0.182, lime)
  })
}
