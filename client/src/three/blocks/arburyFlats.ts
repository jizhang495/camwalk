import type { Kit } from '../kit'
import { bars, slab, south } from '../regional/arburyCourtPlan'
import { cheek } from '../regional/groveParts'
import { flat, rect, sides, wall, type Opening } from '../regional/hillsVillas'

// The galleries are on the eastern sides of both tall wings and face
// inward over the southern shops. Each has a full brick storey above it.
// https://www.geograph.org.uk/photo/5713024
// https://www.geograph.org.uk/photo/8179852
// https://www.cambridge.gov.uk/media/ye1hruic/blob.png
export const stock = 'stock:#fbdba6:#a18c6e:0.57'
const pale = '#e9e5d8',
  grey = 'castConcrete:#b9b29f',
  iron = 'metal:#343739'
const colours = ['#853334', '#28515c', '#5c5348', '#a13936', '#30445c']

function light(x: number, y: number, w: number, i: number): Opening {
  return {
    ring: rect(x, y, w, 1.332),
    frame: pale,
    cols: w > 1.8 ? [0.246, 0.754] : w > 1 ? [0.5] : [],
    rows: i % 3 === 0 ? [0.739] : [],
    bar: 0.038,
    blind: [0, 0.719, 0.372, 0, 0.205, 0.926][i % 6],
    sill: 'castConcrete:#c7bda9',
    glass: i % 2 ? 'glass:#485565' : 'glass:#535960',
  }
}

function street(k: Kit, w: number, h: number) {
  const n = Math.max(3, Math.round(w / 4.94)),
    pitch = w / n
  const lights: Opening[] = []
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch
    if (h === south) lights.push(light(x, h - 2.442, 2.271, i + 3))
    else {
      // Pairs of smaller lights above the wider living-room windows.
      for (const s of [-1, 1]) lights.push(light(x + (s * pitch) / 4, h - 2.476, 1.254, i + (s + 1) * 2))
      lights.push(light(x, 6.942, 2.254, i + 3))
    }
    if (i % 2) lights.push(light(x, 3.991, 2.272, i))
    else {
      const l = x - 1.938,
        r = x + 1.938
      lights.push({
        ring: rect(x, 3.476, r - l, 2.217),
        deep: 0.367,
        frame: pale,
        cols: [0.32, 0.671],
        blind: i % 3 ? 0.56 : 0.16,
        glass: 'glass:#4d555a',
      })
      k.box(x, 3.486, -0.016, r - l, 0.154, 0.338, grey)
      k.box(x, 3.977, -0.057, r - l - 0.04, 0.901, 0.087, '#d1c8b5')
      for (const u of [l + 0.034, x, r - 0.034]) k.box(u, 4.016, 0.014, 0.036, 0.978, 0.041, iron)
      k.box(x, 4.508, 0.014, r - l, 0.044, 0.045, iron)
    }
  }
  wall(k, [0, w, slab, h], stock, lights)
  for (let i = 2; i < n; i += 2)
    k.cyl(i * pitch, (h + slab) / 2, 0.093, 0.047, 0.047, h - slab, 'metal:#655544', 7)
}

function gallery(k: Kit, w: number, h: number) {
  const low = slab + 0.191,
    count = h > south ? 2 : 1
  const head = h - 2.989,
    rise = (head - low) / count
  const n = Math.max(2, Math.round(w / 5.736)),
    pitch = w / n
  const lights: Opening[] = []
  for (let i = 0; i < n; i++) {
    lights.push(light((i + 0.306) * pitch, h - 2.429, 2.124, i))
    lights.push(light((i + 0.802) * pitch, h - 2.429, 0.774, i + 2))
  }
  wall(k, [0, w, head, h], stock, lights)
  for (const s of [0, w]) cheek(k, s, slab, head, -1.379, 0, stock, s ? 1 : -1)
  for (let j = 0; j < count; j++) {
    const y = low + j * rise
    k.box(w / 2, y - 0.104, -0.612, w, 0.208, 1.558, pale)
    const units: Opening[] = []
    for (let i = 0; i < n; i++) {
      const x = pitch * (i + 0.29)
      units.push(light(x, y + 0.901, 1.776, i + j))
      const door = (i + 0.758) * pitch
      k.box(door, y + 1.094, -1.316, 1.061, 2.176, 0.088, pale)
      k.box(door, y + 1.061, -1.256, 0.944, 2.084, 0.057, colours[(i + j) % colours.length])
      k.box(door + 0.337, y + 0.906, -1.206, 0.136, 0.043, 0.084, iron)
      k.box(door, y + 0.744, -1.216, 0.28, 0.061, 0.024, 'metal:#b9a268')
      if ((i + j) % 3 === 1) k.box(i * pitch + 0.846, y + 0.535, 0.061, 1.646, 0.985, 0.069, '#c5d5d3')
      for (const f of [0.04, 0.37, 0.7]) k.box((i + f) * pitch, y + 0.532, 0.127, 0.032, 1.064, 0.036, iron)
    }
    for (const z of [0.067, 0.943, 1.083]) k.box(w / 2, y + z, 0.128, w, 0.036, 0.043, iron)
    k.at(0, 0, -1.356, 0, () => wall(k, [0, w, y, y + rise], 'paintedStock:#bcb9b2', units))
  }
  k.box(w / 2, head - 0.092, -0.612, w, 0.184, 1.545, pale)
  for (let i = 0; i <= n; i++) k.box(i * pitch, 0.5 * (head + low), 0.009, 0.128, head - low, 0.121, pale)
}

// The 2018 work by eL Seed faces Arbury Road. Suggest its colour and
// scale with loose curved strokes, without reproducing the inscription.
// https://www.cambridge2000.com/gallery2/html/2019/P21615968m.html
function mural(k: Kit, w: number, h: number) {
  flat(k, 0.256, w - 0.256, slab, h - 0.167, 0.021, '#aaa7ac')
  const palette = ['#53becd', '#d4658e', '#84d6dc', '#a4c3cf', '#629fbc']
  // A few broad strokes behind the smaller broken marks hold the
  // colour together in the view from the opposite car park.
  for (let band = 0; band < 5; band++) {
    const radius = 0.971 + band * 0.541
    const arc = (i: number, offset: number): [number, number, number] => {
      const a = 1.73 * band + i * 0.278
      const r = radius + 0.179 * Math.sin(a * 3 + band) + offset
      return [w / 2 + 0.966 * r * Math.cos(a), 7.563 + 1.062 * r * Math.sin(a), 0.025 + 0.001 * band]
    }
    for (let i = 0; i < 19; i++) {
      if ((i + band) % 7 === 0) continue
      const a = arc(i, 0),
        b = arc(i, 0.298),
        c = arc(i + 1, 0.298),
        d = arc(i + 1, 0)
      const colour = palette[(band + Math.floor(i / 4)) % palette.length]
      k.tri(a, b, c, colour)
      k.tri(a, c, d, colour)
    }
  }
  for (let i = 0; i < 31; i++) {
    const u = ((i % 6) - 2.5) * 1.25 + Math.sin(i * 1.82) * 0.392
    const v = (Math.floor(i / 6) - 2) * 1.16 + Math.cos(i * 2.31) * 0.361
    if (Math.hypot(u, v) > 3.684) continue
    k.at(w / 2 + u, 7.486 + v, 0.035 + 0.0015 * i, 0, () => {
      const turn = -0.716 + 0.824 * Math.cos(3.397 * i)
      const at = (x: number, y: number): [number, number, number] => [
        x * Math.cos(turn) - y * Math.sin(turn),
        x * Math.sin(turn) + y * Math.cos(turn),
        0,
      ]
      const paint = palette[i % palette.length]
      const a = at(-0.832, 0.293),
        b = at(0.132, -0.336),
        c = at(0.074, 0.054)
      k.tri(a, b, c, paint)
      k.tri(c, b, at(0.916, -0.103), paint)
      k.tri(at(-0.398, 0.327), at(0.742, 0.157), at(0.37, 0.412), palette[(i + 2) % palette.length])
    })
  }
}

// The 2025 view from the Gurdwara shows a projecting brick stair
// with three glazed landings between the two gallery heights. It
// starts above the through route. Its depth is an estimate.
function stairs(k: Kit) {
  const x = 35.109,
    z = 5.694,
    depth = 4.487,
    width = 5.889,
    top = 9.788
  const deep = 'stock:#ccae79:#856e57:0.571'
  k.box(x, (slab + top) / 2, z, depth, top - slab, width, deep)
  k.box(x, top, z, depth + 0.316, 0.133, width + 0.353, '#65625d')
  k.at(x + depth / 2, 0, z - 0.487, Math.PI / 2, () => {
    k.box(0, 6.449, 0.046, 2.314, 6.618, 0.139, '#373e43')
    for (let i = 0; i < 3; i++) {
      const y = 4.286 + i * 2.137
      for (const s of [-1, 1])
        k.box(s * 0.536, y, 0.125, 0.998, 2.032, 0.051, i === 0 ? 'glass:#465255' : 'glass:#5e6971')
      k.box(0, y - 0.946, 0.159, 2.222, 0.142, 0.068, grey)
    }
    for (const u of [-1.099, 0, 1.099]) k.box(u, 6.425, 0.169, 0.071, 6.531, 0.086, grey)
  })
}

export function upperStoreys(k: Kit) {
  stairs(k)
  for (const [i, [l, r, a, b, h]] of bars.entries()) {
    const x = (l + r) / 2,
      z = (a + b) / 2
    k.box(x, slab + 0.039, z, r - l, 0.078, b - a, '#c2bba9')
    // Light roof decks above the darker service roofs in the council aerial.
    // https://www.cambridge.gov.uk/media/dwydhrag/arbury-court-proposed-redevelopment-area-720x480.jpg
    k.box(x, h - 0.041, z, r - l + 0.227, 0.132, b - a + 0.238, '#c9c4bb')
    sides(k, [l, r], [a, b], (w, side) =>
      k.at(-w / 2, 0, 0, 0, () => {
        if (i === 1 && side === 'back') gallery(k, r - bars[0][1], h)
        else if (side === 'right' && i !== 1) gallery(k, w, h)
        else if (side === 'left' && i === 3) street(k, bars[1][2] - a, h)
        else if ((side === 'left' && i !== 1) || (side === 'front' && i === 1)) street(k, w, h)
        else {
          flat(k, 0, w, slab, h, 0, stock)
          if (i === 2 && side === 'back') mural(k, w, h)
        }
        k.box(w / 2, h - 0.119, 0.077, w + 0.243, 0.147, 0.173, pale)
      })
    )
  }
}
