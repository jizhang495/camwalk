import type { Kit } from '../kit'
import { bistro, lining } from '../blocks/displayJoinery'
import { glazedEntrance } from '../blocks/shopDisplays'
import { pubBar } from '../blocks/stAndrewBar'
import { stairHall } from '../blocks/stAndrewStairs'
import type { StreetElevation } from './groundFloor'
import { archBand, band, panel } from './libraryParts'

const black = '#212127'
const grey = '#414348'
const milk = '#faf4e4'
const cyan = '#64cddf'
const steel = 'metal:#616267'
const sans = { font: 'Arial, sans-serif', border: false, weight: 900, height: 0.84 }
const sides = [-1, 1]
const lintel = 2.755

// The four arched bays survived the conversion from Wagamama and All Bar One.
// https://www.geograph.org.uk/photo/796944
// https://images.squarespace-cdn.com/content/v1/550c9433e4b06e8da2e97f15/1758041429651-L9O6RZKDHI3P13M0B6FM/Boom%3AEH%2BCambridge.jpg
function upper(k: Kit, w: number, h: number) {
  const pitch = w / 4
  const spring = h - 0.95
  const splice = 3.84 + (spring - 3.84) * 0.57
  band(k, -w / 2, w / 2, 3.82, h, 0.048, grey)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * pitch
    const span = pitch - 0.43
    panel(k, x - span / 2, x + span / 2, 3.83, spring + 0.43, 'glass:#546270', 0.071)
    for (const y of [4.96, splice, splice + 1.13, spring - 0.13]) k.box(x, y, 0.103, span, 0.082, 0.085, black)
    k.box(x, splice + 0.565, 0.137, span, 1.08, 0.132, grey)
    k.box(x, (spring + 3.82) / 2, 0.095, 0.062, spring - 3.82, 0.083, black)
    // Paired illustrated panels behind the first-floor windows. Keep
    // only the surrounding lights, colours and simple geometric motifs.
    if (i < 2) {
      for (const s of sides) {
        const u = x + (s * span) / 4
        const y = (splice + 4.96) / 2
        const paint = s < 0 ? '#28454d' : '#4e3941'
        panel(k, u - 0.892, u + 0.892, 5.073, splice - 0.12, paint, 0.087)
        k.cyl(u, y, 0.101, 0.392, 0.392, 0.013, '#b9a274', 12, Math.PI / 2)
        k.box(u, y, 0.114, 0.469, 0.469, 0.017, black, 0, 0, Math.PI / 4)
      }
    }
    archBand(k, { x, spring, w: span, rise: 0.43 }, 0.157, 0.243, 0.071, black, {
      fill: grey,
      n: 10,
      plane: 0.163,
    })
    band(k, x - pitch / 2, x + pitch / 2, spring + 0.43, h - 0.028, 0.163, grey)
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * (pitch - 0.102)
    k.box(x, (spring + 3.82) / 2, 0.123, i % 2 || !i ? 0.39 : 0.205, spring - 3.82, 0.28, 'brick:#473b38')
  }
  band(k, -w / 2, w / 2, h - 0.08, h + 0.03, 0.249, steel)
}

function signs(k: Kit, w: number) {
  band(k, -w / 2, w / 2, lintel, 3.833, 0.326, '#2d2b2c')
  k.sign(-3.057, 3.293, 0.373, 2.295, 0.612, 'ESCAPE HUNT', black, milk, 0, { ...sans, border: true })
  k.sign(2.115, 3.462, 0.373, 1.923, 0.483, 'BOOM', 'transparent', milk, 0, sans)
  k.sign(2.115, 3.065, 0.373, 1.874, 0.277, 'BATTLE BAR', 'transparent', cyan, 0, sans)
  for (const s of sides) {
    const x = s * (w / 4)
    k.box(x, 5.215, 0.767, 0.127, 2.254, 1.066, black)
    k.box(x, 5.215, 1.304, 0.147, 2.254, 0.027, s < 0 ? 'light:#f69044' : 'light:#f758aa')
    for (const side of sides)
      k.sign(
        x + side * 0.069,
        5.215,
        0.764,
        1.986,
        0.589,
        s < 0 ? 'ESCAPE HUNT' : 'BOOM BATTLE BAR',
        'transparent',
        s < 0 ? milk : cyan,
        (side * Math.PI) / 2,
        { ...sans, vertical: true, border: s < 0 }
      )
  }
}

// The window tables, DJ booth and start of the long bar are visible from
// outside. Stop before the games at the back. The two exits at the left
// of the Escape Hunt lift lobby serve independent staircases.
// May 2025 ground-floor licensing plan, Thomas Morgan Architect, p.49.
// https://democracy.cambridge.gov.uk/documents/g4758/Public%20reports%20pack%2018th-Aug-2025%2013.00%20Licensing%20Hearing%20Panel%20Licensing%202003%20Act%20Sub%20Committee.pdf?T=10#page=49
function battleBar(k: Kit, w: number, h: number) {
  lining(k, w, h, 11.78, '#332f39', '#63483b')
  for (const [x, z] of [
    [2.13, -1.376],
    [3.991, -1.376],
    [3.991, -3.495],
    [2.13, -3.495],
  ]) {
    k.at(x, 0, z, Math.PI / 2, () => bistro(k, '#a67650', '#297379'))
  }
  for (const z of [-2.15, -5.7, -7.99]) {
    k.box(-2.733, 1.006, z, 2.532, 0.087, 0.809, '#b28056')
    for (const side of sides) {
      k.box(-2.733 + 0.901 * side, 0.487, z, 0.099, 0.974, 0.726, black)
      for (const u of [-0.822, 0, 0.822]) {
        k.cyl(-2.733 + u, 0.36, z + side * 0.701, 0.051, 0.162, 0.72, steel, 6)
        k.cyl(-2.733 + u, 0.729, z + side * 0.701, 0.188, 0.188, 0.084, '#9f4046', 8)
      }
    }
    k.box(-2.733, h - 0.093, z, 2.524, 0.082, 0.082, 'light:#f274bd')
  }
  // Turn the bar along the wall, keeping the DJ position by its end.
  k.at(3.603, 0, -9.36, -Math.PI / 2, () => pubBar(k, 4.33, '#343339'))
  k.box(3.997, 0.537, -6.241, 1.971, 1.074, 1.515, black)
  for (const x of [3.542, 4.412]) k.cyl(x, 1.097, -6.197, 0.306, 0.306, 0.046, steel, 12)
  for (const y of [0.194, 0.904]) k.box(3.958, y, -5.47, 1.911, 0.042, 0.046, 'light:#63cbd3')
  k.sign(0.012, 1.828, -11.712, 3.721, 0.724, 'BOOM', 'transparent', '#f371ad', 0, sans)
  for (const y of [1.33, 2.311]) k.box(0, y, -11.697, 3.718, 0.038, 0.033, 'light:#58ccda')
}

function entrance(k: Kit, x: number, h: number) {
  k.at(x, 0, -0.46, 0, () => glazedEntrance(k, 1.908, h, black, true, true))
  for (const s of sides) k.box(x + s * 1.008, h / 2, -0.079, 0.113, h, 0.775, black)
  k.box(x, h - 0.021, -0.076, 1.932, 0.042, 0.768, black)
  k.box(x, -0.034, 0.131, 1.925, 0.064, 0.262, steel)
}

function lights(k: Kit, left: number, right: number, count: number, h: number) {
  const width = right - left
  const axis = (right + left) / 2
  k.box(axis, 0.034, 0.113, width, 0.261, 0.264, steel)
  k.box(axis, (0.15 + h) / 2, 0.167, width, h - 0.15, 0.008, 'plateGlass:#9dadba')
  k.box(axis, 0.787, 0.182, width, 0.047, 0.096, steel)
  for (let i = 0; i <= count; i++) k.box(left + (i * width) / count, h / 2, 0.157, 0.078, h, 0.163, grey)
}

export function stAndrewLeisure(k: Kit, { w, h, ground }: StreetElevation) {
  const edge = w / 2
  upper(k, w, h)
  signs(k, w)
  const step = ground?.threshold(-3.045) ?? 0
  k.at(0, step, 0, 0, () => {
    const top = lintel - step
    k.box(-edge + 1.765, top / 2 - 0.091, 0.09, 3.532, top + 0.182, 0.218, black)
    for (const s of sides) {
      const x = -edge + 1.766 + s * 0.841
      k.box(x, 1.037, 0.209, 1.478, 2.093, 0.083, grey)
      for (const side of sides) k.box(x + side * 0.356, 1.033, 0.25, 0.612, 1.844, 0.042, black)
      k.sign(x, 2.389, 0.209, 1.377, 0.319, s < 0 ? 'ESCAPE ROOMS' : 'CITY HUNT', 'transparent', milk, 0, sans)
    }
    k.at(-3.368, 0, 0, 0, () => stairHall(k, 3.289, top, '#3a322f', true))
    entrance(k, -3.045, top)
    k.box(-4.551, top / 2 - 0.066, 0.118, 0.963, top + 0.132, 0.289, black)
    k.box(-1.863, top / 2 - 0.066, 0.118, 0.283, top + 0.132, 0.289, black)
  })
  const barStep = ground?.threshold(2.134) ?? 0
  k.at(0, barStep, 0, 0, () => {
    const top = lintel - barStep
    k.at((edge - 1.723) / 2, 0, 0, 0, () => battleBar(k, edge + 1.723, top))
    entrance(k, 2.134, top)
    lights(k, -1.723, 1.082, 3, top)
    lights(k, 3.191, edge - 0.151, 5, top)
    k.box(edge - 0.076, top / 2 - 0.077, 0.116, 0.155, top + 0.154, 0.302, grey)
  })
}
