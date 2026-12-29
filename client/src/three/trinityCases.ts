import type { Kit } from './kit'
import { dressForm } from './blocks/displayForms'

const iron = 'metal:#2b2928',
  sill = 'stone:#d9d0c1'

export function clothingRail(k: Kit, x: number, z: number, shades: string[]) {
  k.box(x, 1.997, z, 0.758, 0.028, 0.028, iron)
  for (const s of [-1, 1]) k.box(x + s * 0.369, 1.231, z, 0.028, 1.53, 0.028, iron)
  shades.forEach((shade, i) => {
    const u = x + (i - (shades.length - 1) / 2) * 0.126
    const h = 0.717 + 0.113 * (i % 3)
    k.box(u, 1.908, z, 0.014, 0.178, 0.014, 'metal:#cdb179')
    k.box(u, 1.836 - h / 2, z, 0.106, h, 0.193, shade, 0, -0.22)
    k.box(u + 0.026, 1.515, z + 0.081, 0.091, 0.599, 0.101, shade, -0.073, -0.22)
  })
}

// A dressed display with a warm, recessed back and a single outdoor pane.
// The deeper end of No. 32 also takes the plant beside its rail of coats.
function displayPlant(k: Kit, x: number) {
  type Point = [number, number, number]
  const z = 0.363
  k.cyl(x, 0.655, z, 0.161, 0.116, 0.328, '#ba7953', 10)
  k.cyl(x, 0.811, z, 0.178, 0.17, 0.056, '#df9864', 10)
  k.cyl(x, 0.841, z, 0.154, 0.154, 0.009, '#604133', 10)
  for (const [i, side] of [-1, 1, -1, 1, 0].entries()) {
    const dx = side * (0.216 - 0.027 * i)
    const top = 1.14 + 0.157 * i
    const depth = 0.29 + (i % 3) * 0.074
    k.rod(x, 0.827, z, x + dx, top, depth, 0.008, '#637345', 4)
    // Two folded blades on each shoot. Keep the leaves inside the shallow case.
    for (const s of [-1, 1]) {
      const drop = s === side ? 0.119 : 0.012
      const u = x + dx * (1 - drop / (top - 0.827))
      const v = top - drop
      const reach = 0.16 + 0.031 * Math.sin(1.63 * i + s)
      const root: Point = [u, v, depth]
      const crown: Point = [u + s * reach, v + 0.211, depth + 0.049]
      const vein: Point = [u + s * reach * 0.51, v + 0.14, depth + 0.074]
      for (const t of [-1, 1]) {
        const wing: Point = [u + s * (reach * 0.51 + t * 0.061), v + 0.131 - t * 0.043, depth]
        const paint = t < 0 ? '#759453' : '#355b3f'
        if (s === t) {
          k.tri(root, wing, vein, paint)
          k.tri(vein, wing, crown, paint)
        } else {
          k.tri(root, vein, wing, paint)
          k.tri(vein, crown, wing, paint)
        }
      }
    }
  }
}

// Reference elevations and tenancy dates in docs/places/trinity-approaches.md.
// A recessed glass door, two display bays and separate fanlights fit the
// measured span of each shop, including the change in bearing at no. 30.
export function boutique(k: Kit, w: number, h: number, number: 29 | 30 | 32, southInset = 0) {
  const monsoon = number === 32
  const frame = monsoon ? '#302426' : '#19344e'
  const trim = monsoon ? '#55403a' : '#2b4a63'
  const paint = monsoon ? '#e2c281' : '#ece6d6'
  const door = monsoon ? 1.85 : 1.51
  // No. 32 shares its southern end with a private door. The public entrance
  // stays on the surveyed centreline and only the left window narrows.
  const left = -w / 2 + southInset
  const caseWidth = (side: number) => (w - door) / 2 - (side < 0 ? southInset : 0)
  const spring = h - 1.7
  k.box(southInset / 2, h / 2, 0.061, w - southInset, h, 0.139, frame)
  for (const y of [0.185, h - 0.776, h - 0.143])
    k.box(southInset / 2, y, 0.183, w - southInset, 0.092, 0.237, trim)
  k.sign(
    southInset / 2,
    h - 0.449,
    0.145,
    (w - southInset) * 0.56,
    0.46,
    monsoon ? 'MONSOON' : 'SEASALT',
    'transparent',
    paint,
    0,
    {
      font: monsoon ? 'Georgia' : 'Arial',
      tracking: monsoon ? 0.118 : 0.183,
      weight: 500,
      raised: true,
    }
  )
  // Two glazed leaves set back from the cases. The landing stays flush.
  k.box(0, spring / 2, 0.148, door - 0.158, spring, 0.027, monsoon ? '#725039' : '#776450')
  k.box(0, 0.05, 0.255, door - 0.159, 0.089, 0.293, 'metal:#927653')
  k.box(0, spring - 0.165, 0.185, door - 0.25, 0.036, 0.034, '!#f6d9b9')
  k.box(0, spring / 2, 0.33, door - 0.16, spring, 0.008, 'plateGlass:#afc0c8')
  k.box(0, spring / 2, 0.334, 0.047, spring, 0.052, trim)
  for (const y of [0.167, spring - 0.056]) k.box(0, y, 0.337, door - 0.165, 0.108, 0.049, trim)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.129, 1.17, 0.413, 0.017, 0.017, 0.621, 'metal:#d7b074', 8)
    for (const y of [0.91, 1.43]) k.box(side * 0.129, y, 0.37, 0.024, 0.024, 0.092, 'metal:#c19e67')
    const bay = side * (door / 2 - 0.245)
    k.box(bay, spring / 2, 0.182, 0.275, spring - 0.412, 0.033, '#403431')
    for (let i = 0; i < 4; i++) {
      const y = 0.513 + 0.352 * i
      k.box(bay, y, 0.236, 0.309, 0.03, 0.143, '#bc9369')
      k.box(bay, y + 0.08, 0.243, 0.219, 0.126, 0.077, ['#a69475', '#805050', '#788b86', '#dfb57e'][i])
    }
    const span = caseWidth(side)
    const x = (side * (door + span)) / 2
    const radius = span / 2 - 0.136
    const timber = monsoon ? '#74533d' : '#8c8476'
    const mid = (spring + 0.43) / 2
    k.box(x, mid, 0.154, radius * 2, spring - 0.43, 0.034, monsoon ? '#9f7856' : '#8a9083')
    const panel = monsoon ? (side > 0 ? '#c7a078' : '#b89265') : side > 0 ? '#bbbcaa' : '#cca884'
    // A lit timber recess with a darker foot, set behind the stock.
    const edge = x + side * 0.125
    const a = edge - radius * 0.585,
      b = edge + radius * 0.585
    const high = spring - 0.11
    k.tri([a, 0.43, 0.18], [b, 0.43, 0.18], [a, high, 0.18], panel, undefined, [0.31, 0.42, 1.33])
    k.tri([b, 0.43, 0.18], [b, high, 0.18], [a, high, 0.18], panel, undefined, [0.42, 1.22, 1.33])
    for (const u of [a, b]) k.box(u, mid, 0.184, 0.019, spring - 0.43, 0.016, timber)
    k.box(x, spring - 0.103, 0.237, radius * 1.87, 0.031, 0.075, '!#ffe5bf')
    for (const s of [-1, 1]) {
      k.box(x + s * (radius - 0.063), mid, 0.213, 0.056, spring - 0.43, 0.073, timber)
      k.cyl(x + 0.52 * s * radius, spring - 0.062, 0.419, 0.069, 0.084, 0.051, '!#fbe6bc', 8)
    }
    if (monsoon) {
      k.box(x, 0.112, 0.322, span - 0.17, 0.517, 0.407, '#352728')
      k.box(x, 0.247, 0.531, span - 0.322, 0.155, 0.024, '#4f3631')
      if (side > 0) displayPlant(k, x + radius - 0.48)
    }
    if (side === 1 && radius > 0.95) {
      const coats = monsoon
        ? ['#413733', '#6a5445', '#a57454', '#d6bc9b', '#ece4cd']
        : ['#324453', '#b45539', '#425d60', '#d5bb8e']
      clothingRail(k, x - radius + 0.47, 0.306, coats)
    } else {
      // Two low shelves of folded knitwear, clear of the figure and its
      // reflection. The adjacent narrow case has room for just one pile.
      const u = x - side * (radius - 0.31)
      const hues = monsoon ? ['#a77051', '#ddbd84', '#794645'] : ['#d5c5a8', '#426a74', '#a24a37']
      for (let i = 0; i < 2; i++) {
        const y = 0.79 + 0.44 * i
        k.box(u, y, 0.32, 0.51, 0.032, 0.29, timber)
        for (let j = 0; j < 3; j++)
          k.box(u, y + 0.049 + 0.066 * j, 0.335, 0.37, 0.061, 0.231, hues[(j + i + number) % 3], 0, j * 0.039)
      }
    }
    k.box(x, mid, 0.548, radius * 2, spring - 0.43, 0.008, 'plateGlass:#b0bbbf')
    k.box(x, 0.43, 0.338, span - 0.164, 0.12, 0.465, trim)
    for (const s of [-1, 1]) k.box(x + s * radius, mid, 0.37, 0.053, spring - 0.43, 0.397, trim)
    k.box(x, spring, 0.374, 2 * radius + 0.052, 0.078, 0.395, trim)
    k.at(x, 0.486, 0.113, 0, () =>
      dressForm(
        k,
        side * 0.131,
        0,
        monsoon ? (side > 0 ? '#407362' : '#b65042') : side > 0 ? '#344f7d' : '#c84a34',
        monsoon ? 'skirt' : number === 30 ? 'jacket' : 'breton'
      )
    )
  }
  for (const x of [left + 0.075, -door / 2, door / 2, w / 2 - 0.075])
    k.box(x, (h - 0.75) / 2, 0.231, 0.144, h - 0.75, 0.255, trim)
  for (const side of [-1, 0, 1]) {
    const span = caseWidth(side)
    const x = (side * (door + span)) / 2
    const r = (side ? span : door) / 2 - 0.128
    const edge = (a: number) =>
      [x + r * Math.cos(a), spring + 0.806 * Math.sin(a), 0.194] as [number, number, number]
    k.box(x, spring, 0.219, 2 * r + 0.11, 0.072, 0.12, trim)
    for (let j = 0; j < 12; j++) {
      const a = edge((j * Math.PI) / 12),
        b = edge(((j + 1) * Math.PI) / 12)
      k.tri([x, spring, 0.194], a, b, 'glass:#463e32')
      k.rod(...a, ...b, 0.044, monsoon ? '!#ffdfaa' : trim, 6)
      if (number !== 30 && j && j % 3 === 0) k.rod(x, spring, 0.216, ...a, 0.017, paint, 5)
    }
  }
}

export function balcony(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y, z + 0.16, w + 0.12, 0.085, 0.37, sill)
  for (let i = 0; i <= 10; i++) {
    const u = x + w * (i / 10 - 0.5)
    k.cyl(u, y + 0.295, z + 0.305, 0.012, 0.012, 0.568, iron, 6)
    if (i % 2 === 0) k.ball(u, y + 0.41, z + 0.305, 0.026, 0.048, 0.026, iron)
  }
  for (const dy of [0.086, 0.449, 0.595]) k.box(x, y + dy, z + 0.305, w + 0.06, 0.031, 0.033, iron)
  for (const side of [-1, 1]) k.box(x + side * w * 0.5, y + 0.595, z + 0.164, 0.033, 0.033, 0.323, iron)
}
