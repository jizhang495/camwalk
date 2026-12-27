import { hallHalf } from '../arcadePlan'
import type { Kit } from '../kit'
import { leftBays, rightBays } from './bays'
import { display, type Stock } from './displays'
import { uniqlo } from './uniqlo'

// Inward from St Andrew’s Street. The three openings in the merged unit
// are display, entrance, display. K3/K4 has no confirmed long-term tenant.
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf
// https://www.grandarcade.co.uk/stores/
type Bay = Stock | 'uniqlo' | 'panel'
const left: Bay[] = [
  'bubble',
  'nobody',
  'pandora',
  'kiko',
  'rituals',
  'kuoni',
  'doughnuts',
  'anonymous',
  'panel',
  'panel',
]
const right: Bay[] = ['uniqlo', 'uniqlo', 'uniqlo', 'hollister', 'schuh', 'north', 'miele', 'gant']

const black = 'metal:#28272b',
  silver = 'metal:#c4c7c6',
  brass = 'metal:#d4ac76',
  white = '#fffaf0',
  warm = '!#fff0cf'
const colours: Record<Stock, [frame: string, back: string, floor: string]> = {
  bubble: [black, '#a9dacb', '#efd4ae'],
  nobody: ['#f5ede1', '#ffefd9', '#d5af80'],
  pandora: [brass, '#f6dce1', '#f6ede5'],
  kiko: [silver, '#d3c8df', '#edeef6'],
  rituals: [black, '#895e45', '#b28c6b'],
  kuoni: ['metal:#405257', '#d76b96', '#e2b98d'],
  doughnuts: ['#23674e', '#fff7ec', '#cfbdaf'],
  anonymous: [brass, '#c18451', '#855739'],
  hollister: ['#212635', '#3f4759', '#daa26a'],
  schuh: [silver, '#d5d2cb', '#ededee'],
  north: [black, '#af8360', '#cac4bb'],
  miele: [black, '#5a5551', '#cfc9be'],
  gant: ['#252d40', '#35425d', '#ba885e'],
}

// Individual sign boxes are visible end-on from the lobby. Keep the faces
// within the line of the piers. Trim and display depths are estimated.
// https://www.geograph.org.uk/photo/6499384
// https://www.abelectricalonline.co.uk/north-face-grand-arcade/
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
function fascia(k: Kit, kind: Stock, w: number) {
  const sans = 'Arial,sans-serif',
    serif = 'Georgia,serif'
  function board(y: number, width: number, h: number, tint: string) {
    k.box(0, y, -0.105, width, h, 0.34, tint)
    k.box(0, y - h / 2, -0.103, width * 0.95, 0.02, 0.029, warm)
    if (width < w) for (const s of [-1, 1]) k.box(s * width * 0.37, 4.04, -0.1, 0.045, 0.32, 0.045, silver)
  }
  function letters(
    text: string,
    y: number,
    width: number,
    h: number,
    tint: string,
    font = sans,
    weight = 700,
    tracking = 0.04
  ) {
    k.sign(0, y, 0.097, width, h, text, 'transparent', tint, 0, {
      font,
      weight,
      tracking,
      height: 0.91,
      raised: true,
      border: false,
    })
  }
  switch (kind) {
    case 'bubble':
      board(3.61, w, 0.88, '!#f9f6f2')
      letters('Bubbleology', 3.61, w * 0.87, 0.44, '#211e23', sans, 700, -0.03)
      break
    case 'nobody':
      board(3.54, w, 1.14, '#fff9f2')
      letters('nobody’s child', 3.55, 3, 0.5, '#702228', serif, 400, -0.025)
      break
    case 'pandora':
      board(3.73, w, 0.96, '!#fcf6ec')
      letters('PANDORA', 3.7, 2.75, 0.44, '#201e1f', sans, 600, 0.1)
      for (const i of [-1, 0, 1])
        k.box(0.398 + i * 0.064, 3.93, 0.085, 0.026, 0.085, 0.032, black, 0, 0, -i * 0.32)
      break
    case 'kiko':
      board(3.59, w, 1.07, '#efedf3')
      letters('KIKO', 3.59, 1.76, 0.68, '#211e23', sans, 400, 0.075)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.074), 1.53, 0.041, 0.084, 3.05, 0.046, '!#ca70ee')
      break
    case 'rituals':
      // Fine letters sit across smoked glass, with the timber visible behind.
      k.box(0, 3.59, -0.84, w - 0.1, 1.21, 0.077, '#654730')
      for (let i = -12; i <= 12; i++) k.box((i * w) / 26, 3.59, -0.765, 0.049, 1.21, 0.09, '#9a6843')
      k.box(0, 3.04, -0.057, w, 0.385, 0.054, '#382c27')
      letters('RITUALS...', 3.04, 2.75, 0.38, white, sans, 500, 0.23)
      break
    case 'kuoni':
      board(3.62, w * 0.67, 0.99, '#34444d')
      letters('KUONI', 3.63, 2.13, 0.51, white)
      break
    case 'doughnuts':
      board(3.38, w, 0.91, '#196b4d')
      k.box(0, 3.44, 0.066, 2.52, 0.58, 0.034, '!#fff9ec')
      letters('Krispy Kreme', 3.44, 2.4, 0.46, '#bc1931', serif, 700, -0.045)
      break
    case 'anonymous':
      board(3.59, w, 0.78, '#503934')
      for (let i = -3; i <= 3; i++)
        k.box(0.204 * i, 3.59, 0.071, 0.027, 0.46 - 0.09 * Math.abs(i), 0.042, brass)
      break
    case 'hollister':
      board(3.64, w, 1.15, '#262936')
      k.at(0.44, 0, 0, 0, () => letters('HOLLISTER', 3.62, 2.74, 0.72, '#f5fbff', sans, 700, 0.11))
      for (const x of [-2.56, -1.54, 1.54, 2.56])
        for (const d of [-0.08, 0.08]) k.box(x + d, 4.088, 0.084, 0.056, 0.053, 0.03, warm)
      // Low silhouette of the gull left of the narrow lettering.
      k.tri([-1.52, 3.5, 0.09], [-0.98, 3.74, 0.09], [-1.19, 3.79, 0.09], warm)
      k.tri([-1.52, 3.5, 0.09], [-1.68, 3.65, 0.09], [-1.94, 3.54, 0.09], warm)
      k.tri([-1.52, 3.5, 0.09], [-1.41, 3.595, 0.09], [-1.61, 3.586, 0.09], warm)
      break
    case 'schuh': {
      board(3.6, w * 0.75, 1.08, '#414757')
      // The charcoal centre gives way to angled grey and lilac facets.
      for (const s of [-1, 1]) {
        const x = s * w * 0.375
        const facet = (a: number, b: number, c: number, d: number, tint: string) =>
          k.tri(
            [s > 0 ? a : c, s > 0 ? b : d, 0.077],
            [s > 0 ? c : a, s > 0 ? d : b, 0.077],
            [x * 0.42, 3.3, 0.077],
            tint
          )
        facet(x, 3.06, x, 4.14, '#969cb6')
        facet(x, 4.14, x * 0.5, 4.14, '#686d84')
        facet(x * 0.23, 3.06, x, 3.06, '#72778d')
      }
      // A pair of crossing tube lights above the left shoe plinth.
      for (const s of [-1, 1]) {
        const z = -0.62 + s * 0.025
        k.box(-w * 0.29 + 0.07 * s, 2.52, z, 0.035, 1.05, 0.035, '!#fffafa', 0, 0, s * 0.81)
        k.box(-w * 0.29 - 0.3 * s, 3.503, z, 0.011, 1.274, 0.011, silver)
      }
      letters('schuh', 3.6, 1.8, 0.54, '#44ff6b')
      break
    }
    case 'north':
      board(3.68, 3.27, 1.02, '#242427')
      letters('THE NORTH FACE', 3.68, 2.93, 0.47, white, sans, 900, 0)
      break
    case 'miele': {
      const x = w * 0.4
      board(3.67, x * 2, 0.81, silver)
      k.tri([-x, 3.265, 0.074], [x, 3.265, 0.074], [x, 4.075, 0.074], 'perforated:#e7e7e9')
      k.tri([-x, 3.265, 0.074], [x, 4.075, 0.074], [-x, 4.075, 0.074], 'perforated:#e7e7e9')
      k.box(0, 3.67, 0.071, 1.83, 0.61, 0.035, '!#bc001d')
      letters('Miele', 3.67, 1.65, 0.49, '#ffffff', serif, 900)
      break
    }
    case 'gant':
      board(3.65, w, 0.92, '#24334a')
      letters('GANT', 3.65, 2.34, 0.51, white, sans, 600, 0.22)
  }
}

function windowBay(k: Kit, kind: Stock, w: number) {
  const [frame, back, floor] = colours[kind]
  const half = w / 2,
    door = kind === 'bubble' ? 0.51 : w > 6 ? 1.02 : 0.81,
    head = kind === 'rituals' ? 2.77 : w > 6 ? 2.94 : 2.64
  // Brighter upper corners suggest the pool of light under the recessed track.
  const low = 0.62,
    high = 1.82
  k.tri([-half, 0, -1.36], [half, 0, -1.36], [half, 4.24, -1.36], back, undefined, [low, low, high])
  k.tri([-half, 0, -1.36], [half, 4.24, -1.36], [-half, 4.24, -1.36], back, undefined, [low, high, high])
  k.box(0, 0.003, -0.68, w, 0.034, 1.36, floor)
  k.box(0, 4.19, -0.68, w, 0.1, 1.36, frame)
  k.box(0, 4.095, -0.51, w - 0.13, 0.065, 0.072, black)
  const linear = kind === 'north' || kind === 'miele'
  const lamps = linear ? 4 : Math.round(w / 0.81)
  for (let i = 0; i < lamps; i++) {
    const x = w * ((i + 0.5) / lamps - 0.5)
    if (linear) k.box(x, 4.033, -0.697, 0.052, 0.061, 1.19, '!#fffaf1')
    else k.box(x, 4.025, -0.5, 0.091, 0.116, 0.091, warm, 0.18)
  }
  k.at(0, 0.02, 0, 0, () => display(k, kind, w, door))

  // Set the doors slightly back from the sidelights. No overlapping panes.
  const pane = kind === 'rituals' || kind === 'hollister' ? 'plateGlass:#6f838c' : 'plateGlass:#b0ccd5'
  const slim = kind === 'schuh' || kind === 'miele' || kind === 'rituals'
  const inset = w > 6 ? 0.103 : 0.041
  const sill = kind === 'bubble' || kind === 'doughnuts' ? 0.285 : frame === black ? 0.172 : 0.109
  k.box(0, 4.15, -0.01, w, 0.18, 0.08, frame)
  k.box(0, (4.1 + head) / 2, 0, 2 * door, 4.1 - head, 0.009, pane)
  k.box(0, head, -0.046, slim ? w : 2 * door, slim ? 0.021 : 0.046, 0.156, frame)
  k.box(0, 0.029, -0.046, 2 * door, 0.058, 0.156, silver)
  k.box(0, head / 2, -inset, 2 * door, head, 0.009, 'plateGlass:#cadde2')
  if (kind !== 'bubble') k.box(0, head / 2, 0.015 - inset, 0.013, head, 0.031, silver)
  for (const side of [-1, 1]) {
    const mid = (side * (half + door)) / 2
    k.box(mid, 2.06, 0, half - door, 4.08, 0.009, pane)
    k.box(mid, sill / 2, 0.018, half - door, sill, 0.068, frame)
    k.box(side * (half - 0.029), 2.12, -0.68, 0.058, 4.24, 1.36, back)
    k.box(side * (half - 0.04), 2.12, 0, 0.08, 4.24, 0.084, frame)
    k.box(side * door, head / 2, -0.04, slim ? 0.014 : 0.036, head, 0.158, slim ? silver : frame)
    if (kind === 'bubble' && side < 0) continue
    const x = side * (kind === 'bubble' ? 0.395 : 0.102)
    const pull = kind === 'hollister' ? 1.55 : slim ? 0.43 : 0.91
    const centre = kind === 'hollister' ? 1 : 1.2
    k.box(x, centre, 0.082 - inset, 0.034, pull, 0.037, frame)
    for (const d of [-0.4, 0.4]) k.box(x, centre + d * pull, 0.036 - inset, 0.031, 0.046, 0.08, silver)
  }
  fascia(k, kind, w)
}

// Past the kiosks the John Lewis shell is directly behind the glass.
// Keep the unlettered campaign boards and brass mouldings under 12 cm.
function panel(k: Kit, w: number, alternate: boolean) {
  k.box(0, 2.12, -0.001, w, 4.24, 0.032, '#302f33')
  const ground = alternate ? '#305661' : '#7b343c'
  const paper = alternate ? '#cba769' : '#e3b1a0'
  const r = w / 2 - 0.09
  k.box(0, 2.12, 0.023, 2 * r, 4.04, 0.01, ground)
  k.tri([-r, 0.1, 0.032], [r, 0.1, 0.032], [r, 3.67, 0.032], paper)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.252
    k.box(x, 2.12, 0.042, 0.205, 2.09 - Math.abs(i) * 0.41, 0.009, i % 2 ? '#e5cfb8' : ground, 0, 0, -0.31)
  }
  k.box(0, 2.12, 0.069, w - 0.092, 4.11, 0.01, 'plateGlass:#afbbc3')
  for (const y of [0.093, 4.147]) k.box(0, y, 0.061, w, 0.041, 0.076, brass)
}

export function shopfronts(k: Kit) {
  function row(side: number, bays: readonly number[], shops: Bay[]) {
    shops.forEach((kind, i) => {
      const s = (bays[i] + bays[i + 1]) / 2
      const w = bays[i + 1] - bays[i] - 0.5
      k.at(side * (hallHalf + 0.12), 0, -s, (-side * Math.PI) / 2, () => {
        k.later(() => {
          if (kind === 'uniqlo') uniqlo(k, i, w)
          else if (kind === 'panel') panel(k, w, i % 2 === 1)
          else windowBay(k, kind, w)
        })
      })
    })
  }
  row(-1, leftBays, left)
  row(1, rightBays, right)
}
