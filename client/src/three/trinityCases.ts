import type { Kit } from './kit'
import { counter } from './blocks/displayJoinery'
import { knitwear, rail, taperedRoom } from './blocks/marketHillDisplays'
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

// Reference elevations and tenancy dates in docs/places/trinity-approaches.md.
// A recessed glass door, two display bays and separate fanlights fit the
// measured span of each shop, including the change in bearing at no. 30.
export function boutique(k: Kit, w: number, h: number, number: 29 | 30) {
  const frame = '#19344e'
  const trim = '#2b4a63'
  const paint = '#ece6d6'
  const door = 1.51
  const left = -w / 2
  const caseWidth = (w - door) / 2
  const spring = h - 1.7
  const hues =
    number === 29
      ? ['#284458', '#d5c5a8', '#be573f', '#9ca8a0', '#577082']
      : ['#b4a18d', '#335075', '#738784', '#e3b151', '#864d42']
  // Two sales rooms, each with its own bearing and threshold. No. 29
  // narrows towards the party wall, No. 30 stops before the private stair.
  k.at(0, 0.094, 0, 0, () => {
    taperedRoom(k, w / 2 - 0.147, spring + 0.062, 5.62, number === 29 ? 0.72 : 0, '#eae3d1', '#bba17f')
    for (const side of [-1, 1]) {
      k.at(side * 1.569, 0, -5.096, 0, () => rail(k, hues, frame))
      const x = side * (w / 2 - 0.946)
      k.at(x, 0, -2.184, (-side * Math.PI) / 2, () => rail(k, hues))
    }
    if (number === 29) k.at(0.353, 0, -3.851, 0, () => counter(k, 2.46, trim, '#d2ac7c'))
    else k.at(-0.366, 0, -2.363, 0.327, () => knitwear(k, hues))
    // Navy and white Breton stripes on the folded top at the till.
    if (number === 29) {
      k.box(-0.266, 0.998, -3.749, 0.448, 0.115, 0.271, frame)
      for (let i = 0; i < 5; i++) k.box(-0.266, 1.056, -3.866 + i * 0.053, 0.436, 0.006, 0.021, paint)
    }
  })
  k.box(0, (h + spring) / 2, 0.061, w, h - spring, 0.139, frame)
  for (const side of [-1, 1]) {
    k.box((side * (door + caseWidth)) / 2, 0.215, 0.061, caseWidth, 0.43, 0.139, frame)
    for (const x of [(side * door) / 2, side * (w / 2 - 0.069)])
      k.box(x, spring / 2, 0.061, 0.142, spring, 0.139, frame)
  }
  for (const y of [0.185, h - 0.776, h - 0.143]) k.box(0, y, 0.183, w, 0.092, 0.237, trim)
  k.sign(0, h - 0.449, 0.145, w * 0.56, 0.46, 'SEASALT', 'transparent', paint, 0, {
    font: 'Arial',
    tracking: 0.183,
    weight: 500,
    raised: true,
  })
  // Two glazed leaves set back from the cases. The landing stays flush.
  k.box(0, 0.063, 0.062, door - 0.158, 0.061, 0.135, frame)
  k.box(0, 0.05, 0.255, door - 0.159, 0.089, 0.293, 'metal:#927653')
  k.box(0, spring - 0.165, 0.185, door - 0.25, 0.036, 0.034, '!#f6d9b9')
  k.box(0, spring / 2, 0.33, door - 0.16, spring, 0.008, 'plateGlass:#afc0c8')
  k.box(0, spring / 2, 0.334, 0.047, spring, 0.052, trim)
  for (const y of [0.167, spring - 0.056]) k.box(0, y, 0.337, door - 0.165, 0.108, 0.049, trim)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.129, 1.17, 0.413, 0.017, 0.017, 0.621, 'metal:#d7b074', 8)
    for (const y of [0.91, 1.43]) k.box(side * 0.129, y, 0.37, 0.024, 0.024, 0.092, 'metal:#c19e67')
    const span = caseWidth
    const x = (side * (door + span)) / 2
    const radius = span / 2 - 0.136
    const timber = '#8c8476'
    const mid = (spring + 0.43) / 2
    k.box(x, spring - 0.103, 0.237, radius * 1.87, 0.031, 0.075, '!#ffe5bf')
    for (const s of [-1, 1]) {
      k.box(x + s * (radius - 0.063), mid, 0.213, 0.056, spring - 0.43, 0.073, timber)
      k.cyl(x + 0.52 * s * radius, spring - 0.062, 0.419, 0.069, 0.084, 0.051, '!#fbe6bc', 8)
    }
    if (side === 1 && radius > 0.95) {
      const coats = ['#324453', '#b45539', '#425d60', '#d5bb8e']
      clothingRail(k, x - radius + 0.47, 0.306, coats)
    } else {
      // Two low shelves of folded knitwear, clear of the figure and its
      // reflection. The adjacent narrow case has room for just one pile.
      const u = x - side * (radius - 0.31)
      for (const s of [-1, 1]) k.box(u + s * 0.224, 0.85, 0.213, 0.032, 0.752, 0.042, timber)
      for (let i = 0; i < 2; i++) {
        const y = 0.79 + 0.44 * i
        k.box(u, y, 0.32, 0.51, 0.032, 0.29, timber)
        for (let j = 0; j < 3; j++)
          k.box(
            u,
            y + 0.049 + 0.066 * j,
            0.335,
            0.37,
            0.061,
            0.231,
            hues[(j + i + number) % hues.length],
            0,
            j * 0.039
          )
      }
    }
    k.box(x, mid, 0.548, radius * 2, spring - 0.43, 0.008, 'plateGlass:#b0bbbf')
    k.box(x, 0.43, 0.338, span - 0.164, 0.12, 0.465, trim)
    for (const s of [-1, 1]) k.box(x + s * radius, mid, 0.37, 0.053, spring - 0.43, 0.397, trim)
    k.box(x, spring, 0.374, 2 * radius + 0.052, 0.078, 0.395, trim)
    k.at(x, 0.486, 0.113, 0, () =>
      dressForm(k, side * 0.131, 0, side > 0 ? '#344f7d' : '#c84a34', number === 30 ? 'jacket' : 'breton')
    )
  }
  for (const x of [left + 0.075, -door / 2, door / 2, w / 2 - 0.075])
    k.box(x, (h - 0.75) / 2, 0.231, 0.144, h - 0.75, 0.255, trim)
  for (const side of [-1, 0, 1]) {
    const span = caseWidth
    const x = (side * (door + span)) / 2
    const r = (side ? span : door) / 2 - 0.128
    const edge = (a: number) =>
      [x + r * Math.cos(a), spring + 0.806 * Math.sin(a), 0.194] as [number, number, number]
    k.box(x, spring, 0.219, 2 * r + 0.11, 0.072, 0.12, trim)
    for (let j = 0; j < 12; j++) {
      const a = edge((j * Math.PI) / 12),
        b = edge(((j + 1) * Math.PI) / 12)
      k.tri([x, spring, 0.194], a, b, 'glass:#463e32')
      k.rod(...a, ...b, 0.044, trim, 6)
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
