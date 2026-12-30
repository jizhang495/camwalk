import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { adviceDesk, brochures, takeaway } from './andrewDisplays'
import { bistro, counter, lining } from './displayJoinery'
import { bankDisplay } from '../ChristsLane'
import { walks } from '../coveredWalks'
import { ivory, lead, pale, rainPipe, sans, sash, terrace } from '../AndrewWest'

function society(k: Kit, w: number) {
  const navy = '#23304d',
    gold = '#c59232',
    berry = '#ae4274'
  lining(k, w, 2.511, 5.23, '#d8d4ca', '#888789')
  k.box(0, 0.007, -0.791, 2.182, 0.014, 1.403, '#4a515e')
  // Forms station on the wall beside KFC and a timber screen behind the bench.
  for (let i = 0; i < 8; i++) k.box(0.456 + 0.306 * i, 1.596, -5.137, 0.181, 1.776, 0.062, '#c9aa7d')
  k.at(-3.396, 0, -1.749, Math.PI / 2, () => {
    k.box(0, 0.986, 0, 1.912, 0.056, 0.484, '#be9667')
    for (const side of [-1, 1]) {
      k.box(side * 0.871, 0.482, 0, 0.061, 0.957, 0.377, navy)
      k.box(side * 0.412, 1.038, 0.039, 0.279, 0.048, 0.331, ivory)
    }
    k.box(0, 1.645, -0.214, 1.736, 0.883, 0.055, navy)
    for (const [i, tint] of [gold, berry, '#627ca1'].entries()) {
      const x = (i - 1) * 0.506
      k.box(x, 1.638, -0.176, 0.367, 0.535, 0.032, ivory)
      k.box(x, 1.718, -0.15, 0.328, 0.323, 0.022, tint)
    }
  })
  // Carry the three-colour motif from the fascia behind the reception.
  k.box(-1.844, 1.28, -5.133, 3.138, 2.56, 0.064, navy)
  for (const [i, tint] of [gold, berry, '#4e729e'].entries())
    k.box(-2.281 + i * 0.437, 1.829, -5.08, 0.374, 0.487 + i * 0.202, 0.054, tint)
  k.at(-1.716, 0, -3.758, 0, () => counter(k, 2.481, '#be9667', ivory))
  k.at(1.984, 0, -2.347, -0.613, () => adviceDesk(k, ivory, navy))
  k.at(-2.284, 0, -1.232, 0.294, () => brochures(k, navy, gold))
  // Bench with alternating upholstery and a low circular side table.
  for (const [i, tint] of [berry, navy, berry].entries()) {
    const x = 0.942 + i * 0.69
    k.box(x, 0.239, -4.785, 0.671, 0.478, 0.674, tint)
    k.box(x, 0.702, -5.022, 0.671, 0.456, 0.19, tint)
  }
  k.cyl(2.992, 0.241, -4.401, 0.16, 0.16, 0.482, navy, 8)
  k.cyl(2.992, 0.502, -4.401, 0.337, 0.337, 0.049, '#be9667')
}

function chickenShop(k: Kit, w: number) {
  const red = '#c5292b'
  lining(k, w, 2.579, 5.943, '#dcc7ac', '#79716a')
  for (let i = 0; i < 4; i++) k.box(1.522 + i * 0.398, 1.343, -5.868, 0.191, 2.468, 0.037, red)
  k.at(-0.807, 0, -4.786, 0, () => takeaway(k, true))
  // Self-order screen at the end of the entrance mat.
  k.box(-1.751, 0.008, -0.711, 2.337, 0.016, 1.28, '#484343')
  // Centre the kiosk between the two campaign posters when seen from the street.
  k.at(1.016, 0, -1.37, -0.295, () => {
    k.box(0, 0.465, 0, 0.388, 0.93, 0.218, lead)
    k.box(0, 1.386, 0, 0.675, 1.169, 0.179, lead)
    k.box(0, 1.445, 0.094, 0.61, 0.953, 0.013, '!#e9d9c9')
    k.box(0, 1.797, 0.104, 0.608, 0.242, 0.012, red)
    k.box(0, 0.881, 0.139, 0.273, 0.094, 0.149, '#3d4044')
    k.box(0, 0.892, 0.219, 0.186, 0.016, 0.019, '#90b393')
    for (const y of [1.109, 1.314, 1.519])
      for (const x of [-0.138, 0.138]) k.box(x, y, 0.106, 0.22, 0.136, 0.012, x > 0 ? '#b17836' : '#925740')
  })
  for (const z of [-1.236, -3.698]) {
    k.at(2.178, 0, z, Math.PI / 2, () => bistro(k, '#aa754c', red))
    k.cyl(2.178, 2.283, z, 0.009, 0.009, 0.592, lead, 6)
    k.cyl(2.178, 1.962, z, 0.166, 0.226, 0.208, red)
    k.cyl(2.178, 1.855, z, 0.218, 0.218, 0.01, '!#ffdaa3')
  }
}

// https://www.geograph.org.uk/photo/7662590
// https://www.geograph.org.uk/photo/7481457
// https://historicengland.org.uk/listing/the-list/list-entry/1068665
// Five bays rather than equal subdivisions: paired at No 5, then three
// over the society and carriage opening. Sizes estimated from both views.
export default {
  id: 'w274090660',
  name: 'KFC',
  aliases: ['5 St Andrew’s Street', '5 Saint Andrew’s Street', 'Kentucky Fried Chicken'],
  view: [330.42, -90.01, 325.07, -87.33, 2.79],
  // The covered walk uses the reverse winding below the upper frontage.
  // Fit the infill behind the fascias here so it stays inside the glass line.
  shopOpenings: [{ from: [319.99, -97.54], to: [326.78, -83.92], head: 3.375 }],
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) < 0.82 || w < 13) return false
    const passage = walks.w274090660
    const right = w / 2 - passage.width
    const split = -0.5 * passage.width
    const span = right - split
    terrace(k, w, h, 'stock:#e1d6b9')
    k.box(split, 3.027, -0.046, 2 * span, 0.697, 0.091, ivory)
    k.box(split, 1.338, -0.041, 0.178, 2.678, 0.116, ivory)
    k.box(-w / 2 + 0.693, 1.338, -0.041, 1.386, 2.678, 0.116, ivory)
    for (const x of [-0.387 * w, -0.174 * w]) {
      sash(k, x, 5.008, 1.174, 1.825, 3)
      sash(k, x, 7.818, 1.144, 1.469, 3)
      for (const y of [6.028, 8.658]) k.box(x, y, 0.07, 1.493, 0.184, 0.104, 'stock:#ccb990')
    }
    for (const i of [-1, 0, 1]) {
      const x = 3.82 + 3.358 * i,
        wide = !!i
      for (const [y, tall] of [
        [5.034, 1.825],
        [7.819, 1.442],
      ]) {
        const width = wide ? 2.261 : 1.437
        k.box(x, y, 0.088, width + 0.214, tall + 0.312, 0.091, ivory)
        sash(k, x, y, 1.169, tall, 2)
        if (wide) for (const s of [-1, 1]) sash(k, x + s * 0.924, y, 0.434, tall, 1)
        k.box(x, y + tall / 2 + 0.187, 0.164, width + 0.373, 0.116, 0.228, ivory)
        if (y < 6)
          for (const s of [-1, 1])
            k.box(x + s * width * 0.457, y + tall / 2 + 0.021, 0.174, 0.131, 0.272, 0.207, pale)
      }
    }
    rainPipe(k, split, h - 0.453, 3.39)
    k.at(split, 0, 0, 0, () => bankDisplay(k, span - 0.04))
    // Floor levels differ across the slope. Keep both fitted floors
    // above the interpolated ground that continues under the shops.
    const bank = split + span / 2 - 0.02
    k.at(bank, 0.171, 0.064, 0, () => society(k, span - 0.148))
    k.box(bank, 0.113, 0.136, 2.327, 0.124, 0.248, 'metal:#b4b4b0')
    // Broad white door stiles and blue safety markers in the May 2023 view.
    for (const s of [-1, 1]) {
      k.box(bank + s * 1.196, 1.246, 0.218, 0.157, 2.193, 0.229, ivory)
      k.box(bank + s * 0.603, 1.094, 0.168, 1.032, 0.174, 0.007, s < 0 ? '#4192a8' : '#d2d6d4')
      k.cyl(bank + s * 0.42, 1.094, 0.18, 0.052, 0.052, 0.016, ivory, 8, Math.PI / 2)
    }
    k.box(right + passage.width / 2, passage.clearance + 0.14, 0.101, passage.width, 0.29, 0.17, ivory)
    k.box(w / 2 - 0.048, passage.clearance / 2, 0.087, 0.225, passage.clearance, 0.241, pale)
    k.box(w / 2 - 0.048, 0.245, 0.11, 0.275, 0.491, 0.282, 'stone:#968d82')
    // A narrow red side door, red-framed glass leaves, then the broad
    // black-framed display with its poster. Keep the covered walk free.
    const ink = '#22232a',
      red = '#942127',
      x = split - span / 2
    k.at(x + 0.646, 0.266, 0.175, 0, () => chickenShop(k, span - 1.482))
    k.box(x + 0.646, 1.361, 0.201, span - 1.511, 2.604, 0.013, 'plateGlass:#574939')
    k.box(x, 3.118, 0.112, span, 0.765, 0.218, ink)
    for (const y of [2.72, 3.44, 3.517]) k.box(x, y, 0.181, span, 0.076, 0.186, lead)
    k.sign(x - span * 0.354, 3.095, 0.233, 1.731, 0.602, 'KFC', 'transparent', ivory, 0, {
      ...sans,
      weight: 900,
      height: 0.965,
    })
    for (const s of [-1, 1]) k.box(split - 0.713 + s * 0.224, 3.121, 0.233, 0.126, 0.526, 0.017, '#d92729')
    k.sign(split - 0.713, 3.118, 0.246, 0.316, 0.442, 'KFC', ivory, ink, 0, {
      ...sans,
      weight: 900,
      height: 0.445,
    })
    const door = -w / 2 + 0.63
    k.box(door, 1.36, 0.116, 1.129, 2.704, 0.174, '#53211d')
    k.box(-w / 2 + 1.279, 1.36, 0.156, 0.182, 2.703, 0.188, pale)
    k.box(door, 1.265, 0.211, 1.023, 2.463, 0.036, red)
    for (const y of [0.704, 1.909]) k.box(door, y, 0.238, 0.821, 0.947, 0.029, '#71171b')
    k.box(door + 0.372, 1.037, 0.262, 0.034, 0.215, 0.041, 'metal:#bc955b')
    for (const side of [-w / 2 + 0.084, split - 0.087]) k.box(side, 1.359, 0.128, 0.172, 2.71, 0.233, pale)
    for (const i of [0, 1, 2, 3, 4, 5]) {
      const u = -w / 2 + 1.412 + (i * (span - 1.556)) / 5
      k.box(u, 1.368, 0.152, 0.084, 2.705, 0.137, i < 3 ? red : ink)
      if (i > 1 && i < 5) {
        k.box(u + 0.61, 0.32, 0.143, 1.226, 0.375, 0.192, 'stone:#a99883')
        k.box(u + 0.61, 0.516, 0.169, 1.226, 0.049, 0.159, ink)
      }
    }
    k.box(x + 0.664, 2.217, 0.167, span - 1.531, 0.071, 0.109, ink)
    k.box(x - 1.184, 2.448, 0.221, 2.333, 0.368, 0.039, '#d5cfbe')
    k.sign(x - 1.184, 2.463, 0.247, 1.59, 0.228, 'COME ON IN', 'transparent', ink, 0, sans)
    // Red perimeter on the pair of glazed doors and the check pattern
    // below the display posters (Geograph 7662590 and 7481457).
    k.box(x - 1.184, 0.223, 0.173, 2.436, 0.093, 0.327, 'stone:#a79889')
    k.box(x - 1.184, 0.336, 0.199, 2.436, 0.139, 0.103, red)
    k.box(x - 1.184, 2.143, 0.199, 2.436, 0.081, 0.103, red)
    for (let j = 0; j < 42; j++) {
      const u = x - 2.306 + j * 0.141
      const y = j % 2 ? 0.79 : 0.742
      k.tri([u - 0.043, y, 0.213], [u, y - 0.043, 0.213], [u + 0.043, y, 0.213], ivory)
      k.tri([u - 0.043, y, 0.213], [u + 0.043, y, 0.213], [u, y + 0.043, 0.213], ivory)
    }
    for (const s of [-1, 1]) {
      const pull = x - 1.184 + s * 0.137
      k.rod(pull, 0.952, 0.295, pull, 1.472, 0.295, 0.024, 'metal:#c7c1ae')
      for (const y of [0.981, 1.443]) k.rod(pull, y, 0.202, pull, y, 0.295, 0.017, lead, 6)
    }
    const poster = split - 0.793
    k.box(poster, 1.462, 0.129, 0.921, 1.211, 0.039, '#bd2928')
    for (const i of [-1, 0, 1]) k.box(poster + i * 0.126, 1.968, 0.163, 0.056, 0.19, 0.019, ivory)
    for (const [i, word] of ['WE’RE', 'HIRING'].entries())
      k.sign(poster, 1.593 - i * 0.227, 0.16, 0.825, 0.249, word, 'transparent', ivory, 0, {
        ...sans,
        height: 0.91,
        weight: 900,
      })
    for (const y of [1.072, 1.139]) k.box(poster, y, 0.167, 0.612, 0.024, 0.017, ivory)
    const feast = poster - 2.385
    k.box(feast, 1.453, 0.127, 0.935, 1.218, 0.032, '#8c3028')
    k.sign(feast, 1.823, 0.16, 0.818, 0.192, 'FAMILY FEAST', 'transparent', ivory, 0, sans)
    for (let j = 0; j < 6; j++)
      k.ball(
        feast + ((j % 3) - 1) * 0.148,
        1.478 + Math.floor(j / 3) * 0.095,
        0.152,
        0.1,
        0.089,
        0.029,
        '#c3864e'
      )
    k.tri([feast - 0.248, 1.478, 0.164], [feast - 0.181, 1.038, 0.164], [feast + 0.181, 1.038, 0.164], ivory)
    k.tri([feast - 0.248, 1.478, 0.164], [feast + 0.181, 1.038, 0.164], [feast + 0.248, 1.478, 0.164], ivory)
    for (const side of [-1, 1])
      k.box(feast + side * 0.137, 1.26, 0.174, 0.079, 0.436, 0.027, red, 0, 0, -side * 0.131)
    return true
  },
} satisfies BuildingDetail
