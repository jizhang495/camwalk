import type { Kit } from '../kit'
import { foodStorePrint } from '../regional/millFoodStorePrint'
import { doorway, glazing, panel, quad, room, run, threshold } from '../regional/millTenisonShops'
import { terraceShop } from '../regional/millTenisonTerrace'
import { counter, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 96 Mill Road. Keith Edkins' 2020 record identifies the blue frames,
// glazed brick piers and double doors. Sign proportions, lettering, fruit
// and bottles follow Hugh Venables' view along Mill Road, 30 May 2017.
// https://www.geograph.org.uk/photo/6713620
// https://www.geograph.org.uk/photo/5419370
const blue = 'enamel:#2465ae',
  tile = 'paintedStock:#dfd6bf',
  head = 2.29,
  grocery = ['#b45b39', '#c59b3b', '#558351', '#d6bd99', '#944232', '#476688']

// Four rows of bottles, close behind the right pane. Keep the pale labels
// on the glass bodies and the narrow necks above the shelf-edge tickets.
function offLicence(k: Kit, x: number) {
  const bottles = ['#4c3927', '#384534', '#683e23', '#383b30', '#6c6349']
  const labels = ['#f4e8cb', '#412f1f', '#f8f6ec', '#ac4933', '#d3b67e']
  // Open-backed shelving lets the aisles and ceiling lights show through.
  for (const s of [-1, 1]) k.box(x + s * 0.75, 1.36, -0.34, 0.03, 1.72, 0.064, '#554431')
  for (let row = 0; row < 4; row++) {
    const shelf = 0.63 + row * 0.39
    k.box(x, shelf - 0.02, -0.2, 1.53, 0.04, 0.31, '#725238')
    for (let i = 0; i < 11; i++) {
      const n = (i * 7 + row * 3) % 13
      if (n === 9) continue
      const u = x + (i - 5) * 0.137 + ((n % 3) - 1) * 0.009,
        h = 0.166 + (n % 4) * 0.024,
        glass = bottles[n % bottles.length],
        r = 0.04 + (n % 3) * 0.008,
        neck = r * 0.38
      // Turn the hexagon so a flat facet faces the street. A forward
      // vertex otherwise bisects the paper labels at close range.
      const turn = Math.PI / 6,
        front = -0.16 + r * Math.cos(turn)
      k.cyl(u, shelf + h / 2, -0.16, r, r, h, glass, 6, 0, turn)
      k.cyl(u, shelf + h + 0.02, -0.16, neck, r, 0.04, glass, 6, 0, turn)
      k.cyl(u, shelf + h + 0.074, -0.16, neck, neck, 0.068, n % 3 ? glass : '#bf9954', 6, 0, turn)
      panel(k, u, shelf + h * 0.5, front + 0.003, r, h * 0.53, labels[n % labels.length])
      panel(k, u, shelf + h * 0.61, front + 0.005, r * 0.8, 0.016, n % 2 ? '#f1ca86' : '#854427')
      panel(k, u, shelf + h + 0.098, -0.157 + neck, neck, 0.02, n % 3 ? '#e4dcb2' : '#852e25')
      if (n % 3 === 1) panel(k, u, shelf - 0.018, -0.04, 0.09, 0.028, '#f9eac0')
    }
  }
}

// N Chadwick, 16 February 2019. The view through the centre doors goes
// well beyond both windows. The shelf runs and till positions are inferred.
// https://www.geograph.org.uk/photo/6544135
function aisles(k: Kit, left: number, right: number) {
  const frame = '#675a49'
  k.at(left + 0.19, 0.025, -2.72, Math.PI / 2, () => shelves(k, 4.12, frame, grocery, 5))
  k.at(right - 0.19, 0.025, -3.81, -Math.PI / 2, () => shelves(k, 1.94, frame, grocery, 4))
  k.at(right - 0.42, 0.025, -1.66, -Math.PI / 2, () => counter(k, 1.95, '#664333', '#a3885f'))
  for (const x of [-1.25, 1.25]) k.at(x, 0.025, -5.12, 0, () => shelves(k, 2.48, frame, grocery, 5))
  // Display tins on the end of a low island, leaving a clear central aisle.
  k.at(-0.92, 0.025, -3.1, 0, () => {
    k.box(0, 0.61, 0, 0.81, 1.22, 1.4, '#9e7950')
    for (const y of [0.58, 0.84, 1.1]) {
      k.box(0, y, 0.8, 0.81, 0.034, 0.21, frame)
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 0.149
        k.cyl(x, y + 0.115, 0.795, 0.063, 0.063, 0.196, grocery[i], 8)
        k.cyl(x, y + 0.219, 0.795, 0.064, 0.064, 0.012, 'metal:#bbb9a5', 8)
        panel(k, x, y + 0.13, 0.86, 0.079, 0.066, '#eadbb7')
      }
    }
  })
  for (const x of [-1.9, 1.9]) k.box(x, head - 0.065, -2.95, 0.084, 0.045, 3.72, 'light:#fff6df')
}

function display(k: Kit, leftBay: number, rightBay: number) {
  offLicence(k, rightBay)
  // Produce stacked above the lower papers in the left window.
  k.box(leftBay, 0.85, -0.3, 1.54, 0.85, 0.4, '#624931')
  for (let i = 0; i < 3; i++) {
    const x = leftBay + (i - 1) * 0.51
    k.box(x, 1.29, -0.3, 0.49, 0.125, 0.36, '#a37b4a')
    for (let j = 0; j < 10; j++)
      k.ball(
        x - 0.18 + (j % 5) * 0.09,
        1.37 + (j % 3) * 0.015,
        -0.38 + Math.floor(j / 5) * 0.16,
        0.05,
        0.05,
        0.05,
        ['#d8792d', '#7f9c3b', '#b8392d'][i]
      )
  }
  for (const x of [-1.7, 1.7]) k.box(x, head - 0.03, -0.9, 1.4, 0.035, 0.08, 'light:#fff6df')
  k.box(leftBay, 2.1, -0.064, 1.61, 0.235, 0.044, blue)
}

// Narrow fruit stand tucked into the left reveal, clear of the pavement.
function fruitStand(k: Kit) {
  const steel = 'metal:#a39d8e'
  for (const x of [-0.77, -0.39]) {
    k.box(x, 0.66, -0.065, 0.021, 1.19, 0.021, steel)
    k.cyl(x, 0.075, -0.115, 0.04, 0.04, 0.04, '#302e2b', 6, Math.PI / 2)
  }
  for (let i = 0; i < 4; i++) {
    const y = 0.13 + i * 0.29
    k.box(-0.58, y, -0.185, 0.4, 0.035, 0.29, steel)
    k.box(-0.58, y + 0.095, -0.045, 0.39, 0.014, 0.015, steel)
    k.ball(-0.58, y + 0.13, -0.186, 0.154, 0.117, 0.121, i === 3 ? '#aebb4f' : '#446a2d')
  }
  // A cut melon on the top tray and a pack of water against the other jamb.
  k.box(-0.58, 1.27, -0.185, 0.41, 0.026, 0.29, steel)
  k.ball(-0.58, 1.328, -0.178, 0.132, 0.051, 0.102, '#b7c680')
  k.ball(-0.58, 1.344, -0.151, 0.126, 0.045, 0.09, '#d84443')
  for (const x of [0.365, 0.451, 0.537]) {
    k.cyl(x, 0.145, -0.525, 0.041, 0.041, 0.22, 'glass:#8da2ad', 6)
    k.cyl(x, 0.271, -0.525, 0.016, 0.041, 0.032, 'glass:#a7b5b5', 6)
    k.cyl(x, 0.297, -0.525, 0.018, 0.018, 0.02, blue, 6)
  }
  k.box(0.451, 0.195, -0.525, 0.262, 0.058, 0.089, '#5985ae')
}

const model: BuildingDetail = {
  id: 'w135028963',
  name: 'International Food Store',
  aliases: ['96 Mill Road'],
  view: [1353.15, 439.1, 1349.1, 445.45, 3.4],
  ...terraceShop(
    {
      front: 3,
      single: 1.7,
      triple: -1,
      frame: '#b9c3c7',
      dormer: ['#33322f', '#efeee9'],
      curtain: 0.7,
      stacks: ['left'],
      pots: [3, 1],
      rear: (site, main) => [site.points[1], main[2], site.points[5], site.points[0]],
      form: 'right',
      rearLights: [
        [],
        [[0.9, 0.95, 0.9, 1.25]],
        [
          [-1.6, 0.95, 0.9, 1.25],
          [1.5, 0.95, 0.9, 1.25],
        ],
      ],
    },
    (k, w) => {
      const l = -w / 2,
        r = w / 2 - 0.2
      const left = l + 0.6,
        right = r - 0.42
      room(k, { l: left, r: right, depth: 5.35, head, tint: '#aca593', floor: '#968e7f' })
      for (const [a, b] of [
        [l + 0.02, left],
        [right, r],
      ]) {
        k.box((a + b) / 2, 1.72, -0.04, b - a, 3.44, 0.14, tile)
        k.box((a + b) / 2, 0.16, 0.0, b - a, 0.34, 0.09, '#24262a')
      }
      const light = (span: number) => {
        k.box(0, 0.24, -0.05, span, 0.5, 0.14, '#202226')
        glazing(k, span, 0.5, head, blue, { stile: 0.078, rail: 0.085 })
        k.box(0, 0.515, 0.026, span, 0.036, 0.09, '#ddd5c6')
      }
      const lobby: [number, number][] = [
        [-0.88, 0],
        [-0.72, -0.75],
        [0.66, -0.75],
        [0.94, 0],
      ]
      const leftBay = (left + lobby[0][0]) / 2,
        rightBay = (right + lobby[3][0]) / 2
      aisles(k, left, right)
      display(k, leftBay, rightBay)
      fruitStand(k)
      run(k, [left, 0], lobby[0], light)
      run(k, lobby[0], lobby[1], light)
      run(k, lobby[2], lobby[3], light)
      run(k, lobby[3], [right, 0], light)
      run(k, lobby[1], lobby[2], (span) => {
        doorway(k, 0, span, head, '#b4b1a8', { double: true, transom: 2.06, kick: 0.49 })
        for (const s of [-1, 1]) {
          const x = (s * (span - 0.14)) / 4
          panel(k, x, 0.275, 0.021, 0.46, 0.385, '#292929')
          panel(k, x, 1.56, 0.012, 0.21, 0.11, s === 1 ? '#e2d9bc' : '#d3a34d')
        }
      })
      threshold(k, lobby[0][0], lobby[3][0], 0)
      const floor = lobby.map(([x, z]): [number, number, number] => [x, 0.032, z])
      quad(k, floor[0], floor[3], floor[2], floor[1], '#8e8a81')
      const top = lobby.map(([x, z]): [number, number, number] => [x, head - 0.01, z])
      quad(k, top[0], top[1], top[2], top[3], '#756c5e')
      // The deep box sign extends nearly to the head of the doors.
      const x = (left + right) / 2,
        span = right - left + 0.24
      k.box(x, 2.875, 0.05, span, 1.17, 0.2, '#e9ebe6')
      k.box(x, 3.483, 0.06, span + 0.08, 0.05, 0.34, '#bdb7a4')
      k.box(x, 2.274, 0.055, span + 0.04, 0.04, 0.28, '#a49d8d')
      k.cyl(l + 0.3, 2.88, 0.088, 0.17, 0.17, 0.12, '#d9a62f', 6, Math.PI / 2)
      foodStorePrint(k, x, span, leftBay, rightBay, l + 0.3)
      k.box(l + 0.09, 1.7, 0.05, 0.05, 3.4, 0.05, '#e7e5dc')
    }
  ),
}
export default model
