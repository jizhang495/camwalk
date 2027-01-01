import type { Kit } from '../kit'
import { lining } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { both, plain, underJetty, type Front } from './castleEndTimber'
import { cup, disc } from './shopProps'

const glaze = '#faf6e8',
  cobalt = '#284572',
  fire = '#77252d',
  china = '#efede6'

// The windows hold standing plates, smaller blue bowls and strings of
// pennants. Shelves further into the room are seen through that display.
// https://countrytraditionals.co.uk/shops-poster/
function dresser(k: Kit, width: number, count: number, rows: number, front: boolean) {
  const base = front ? 0.894 : 0.541
  k.box(0, base / 2, 0, width, base, 0.376, china)
  for (let row = 0; row < rows; row++) {
    const h = base + row * 0.45
    k.box(0, h - 0.014, 0, width, 0.028, 0.38, china)
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * ((width - 0.106) / count),
        key = row * 5 + i
      if (key % 3 === 0) {
        const radius = front ? 0.163 : 0.134
        disc(k, x, h + radius, 0.061, radius, cobalt, 12)
        disc(k, x, h + radius, 0.063, radius * 0.846, glaze, 12)
        disc(k, x, h + radius, 0.065, radius * 0.435, cobalt, 8)
        if (front)
          for (let j = 0; j < 8; j++) {
            const a = (j * Math.PI) / 4
            disc(k, x + Math.sin(a) * 0.103, h + radius + Math.cos(a) * 0.103, 0.067, 0.016, '#688596', 5)
          }
      } else {
        const high = key % 2 === 0 ? 0.167 : 0.109
        cup(k, x, h + high / 2, 0.014, 0.121, 0.074, high, key % 2 ? cobalt : glaze, 7)
        cup(k, x, h + high + 0.017, 0.014, 0.135, 0.121, 0.034, key % 2 ? glaze : cobalt, 7)
      }
    }
  }
  for (const side of both)
    k.box(side * (width / 2 - 0.021), base + (rows - 1) * 0.225, 0, 0.042, (rows - 1) * 0.45, 0.353, china)
}

function room(k: Kit, w: number, threshold: number) {
  k.at((w + 0.3) / 2, threshold, -0.057, 0, () =>
    lining(k, w - 0.506, 3.229 - threshold, 4.922, '#e4daca', 'weatheredOak:#a2886e')
  )
  for (let i = 0; i < 3; i++) k.at(1.984 + 2.7 * i, threshold, -4.671, 0, () => dresser(k, 2.64, 6, 5, false))
  for (const side of both)
    k.at(side < 0 ? 0.764 : w - 0.421, threshold, -2.767, (-side * Math.PI) / 2, () =>
      dresser(k, 2.713, 6, 5, false)
    )
  k.at(2.119, 0, -0.367, 0, () => dresser(k, 2.672, 6, 3, true))
  k.at(7.187, 0, -0.367, 0, () => dresser(k, 2.73, 6, 2, true))
  // A short string of bunting in the upper half of the right display.
  for (let i = 0; i < 10; i++) {
    const x = 5.925 + i * 0.277,
      h = 1.957 - 0.063 * Math.sin((Math.PI * i) / 9)
    k.tri([x - 0.111, h, -0.135], [x, h - 0.163, -0.135], [x + 0.111, h, -0.135], i % 2 ? china : '#90a4ad')
  }
  for (let i = 0; i < 7; i++) {
    const x = 6.033 + i * 0.363,
      y = 2.465 + 0.255 * Math.sin(i * 8.326),
      z = -0.61 - (i % 2) * 0.058
    k.rod(x, 1.297, z, x + 0.114, y, z, 0.014, '#465c37', 5)
    disc(k, x + 0.114, y, z, 0.123, '#eabc41')
    disc(k, x + 0.114, y, z + 0.002, 0.067, '#714d2b')
  }
}

export function countryTraditionals(f: Front) {
  const { k, w, base, grade } = f,
    threshold = Math.max(grade(4.562, -0.534) + 0.101, 0.083),
    head = 3.165,
    centre = 4.554,
    displays = [
      { x: 2.119, y: 0.793, w: 2.778, h: head - 0.793 },
      { x: 7.187, y: 0.793, w: 2.908, h: head - 0.793 },
    ]
  plain(k, 0.3, w, base, 3.929, -0.03, 'paintedStock:#ecdcd5', [
    ...displays,
    { x: centre, y: base, w: 1.383, h: head - base },
  ])
  for (const [i, o] of displays.entries()) {
    const mid = o.y + o.h / 2
    panel(k, o.x, mid, -0.037, o.w, o.h, 'plateGlass:#b1bdc1')
    for (const s of both) {
      k.box(o.x + s * (o.w / 2 - 0.025), mid, -0.017, 0.05, o.h, 0.081, china)
      k.box(o.x, mid + s * (o.h / 2 - 0.025), -0.017, o.w, 0.052, 0.08, china)
    }
    k.box(o.x, mid, -0.003, o.w, 0.071, 0.101, china)
    k.box(o.x, o.y - 0.046, 0.018, o.w + 0.199, 0.092, 0.169, fire)
    if (i) k.box(o.x, mid, -0.009, 0.054, o.h, 0.072, china)
    else
      for (const side of both) k.box(o.x + (side * o.w) / 6, mid - o.h / 4, -0.009, 0.056, o.h / 2, 0.07, china)
  }
  for (const x of [0.573, 3.658, 5.437, w - 0.286]) {
    k.box(x, (head + base) / 2, 0.004, 0.273, head - base, 0.129, fire)
    k.box(x, head - 0.098, 0.041, 0.331, 0.06, 0.16, '#622228')
  }
  for (const s of both) {
    k.box(centre + s * 0.692, (head + base) / 2, -0.346, 0.046, head - base, 0.685, '#ecd5c9')
    k.box(centre + s * 0.786, (head + base) / 2, -0.018, 0.156, head - base, 0.045, '#eed9ce')
  }
  k.box(centre, head + 0.016, -0.348, 1.416, 0.032, 0.679, fire)
  k.box(centre, (base + threshold) / 2, -0.354, 1.406, threshold - base, 0.718, 'stone:#b7ab99')
  underJetty(k, f, [
    [3.862, 0],
    [5.246, 0],
    [5.246, -0.729],
    [3.862, -0.729],
  ])
  const cap = 2.583
  k.box(centre, threshold + 0.338, -0.656, 1.327, 0.676, 0.074, fire)
  for (const s of both) {
    const x = centre + s * 0.268
    k.box(x, threshold + 0.308, -0.602, 0.417, 0.271, 0.044, '#932c36')
    k.box(x, threshold + 0.308, -0.577, 0.339, 0.195, 0.021, fire)
    k.box(centre + s * 0.58, (head + threshold) / 2, -0.663, 0.178, head - threshold, 0.102, fire)
    const low = threshold + 0.655
    panel(k, x, (low + cap) / 2, -0.671, 0.47, cap - low, 'plateGlass:#95a4ae')
    for (const edge of both) k.box(x + 0.229 * edge, (low + cap) / 2, -0.639, 0.02, cap - low, 0.042, china)
    for (const y of [low, cap - 0.038]) k.box(x, y, -0.639, 0.471, 0.035, 0.042, china)
  }
  k.box(centre, (cap + threshold) / 2, -0.644, 0.06, cap - threshold, 0.085, fire)
  k.box(centre, cap, -0.652, 1.322, 0.132, 0.106, fire)
  panel(k, centre, (cap + head) / 2, -0.677, 1.075, head - cap, 'plateGlass:#9baeb6')
  const mid = (w + 0.3) / 2
  k.box(mid, 3.487, 0.026, w - 0.3, 0.6, 0.138, '#f0f0ed')
  k.box(mid, 3.183, 0.078, w - 0.332, 0.104, 0.155, fire)
  k.box(mid, 3.839, 0.12, w - 0.262, 0.114, 0.323, '#523c36')
  k.box(mid, 3.935, 0.103, w - 0.246, 0.073, 0.385, '#564d46')
  const ink = '#242533'
  k.sign(mid, 3.48, 0.099, 4.94, 0.475, 'COUNTRY TRADITIONALS', '#f0f0ed', ink, 0, {
    border: false,
    height: 0.52,
  })
  for (const side of both)
    k.sign(mid + side * 3.927, 3.489, 0.099, 0.352, 0.188, '18', '#f0f0ed', ink, 0, {
      border: false,
      height: 0.64,
    })
  room(k, w, threshold)
}
