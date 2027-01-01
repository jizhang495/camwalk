import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { wall, shopWindow, streetDoor } from './magdaleneStreet'
import { cup } from './shopProps'

const pale = '#ece8dc',
  maple = 'weatheredOak:#b88c62',
  charcoal = '#302b28'
const tin = ['#354549', '#bb7669', '#4e7f72', '#dfa55a', '#aa7355']

function teaTin(k: Kit, x: number, y: number, z: number, paint: string) {
  cup(k, x, y + 0.094, z, 0.08, 0.08, 0.187, paint, 7)
  cup(k, x, y + 0.069, z, 0.082, 0.082, 0.049, pale, 7)
}

// The old bicycle shop had a higher sill. The present lower windows share
// a shallow display, with a short splay to the pair of recessed doors.
// https://tea-apothecary.co.uk/pages/about-us
export function apothecary(k: Kit, g: (x: number) => number, blue: string) {
  const floor = g(3.04) + 0.084,
    sill = floor + 0.223
  for (const [x, w] of [
    [1.202, 1.699],
    [4.566, 1.767],
  ]) {
    shopWindow(k, {
      x,
      w,
      sill,
      top: 2.52,
      cols: 3,
      foot: g(x),
      riser: pale,
      ledge: blue,
      stock: 'clear',
      seed: 22,
    })
    k.box(x, g(x), 0.024, w, 0.129, 0.049, charcoal)
    k.box(x, sill - 0.007, -0.359, w, 0.042, 0.636, maple)
  }
  wall(k, [2.043, -0.022], [2.445, -0.347], sill, 2.524, 'plateGlass:#9ab0b8')
  wall(k, [2.043, 0.019], [2.445, -0.335], floor - 0.419, sill, pale)
  k.rod(2.035, sill, 0.025, 2.432, sill, -0.326, 0.038, blue, 5)
  k.box(2.236, 2.493, -0.138, 0.547, 0.054, 0.081, pale, 0, 0.683)
  k.box(3.035, floor - 0.034, -0.187, 1.248, 0.062, 0.486, 'stone:#c4b9a9')
  streetDoor(k, {
    x: 3.037,
    w: 1.206,
    foot: floor,
    top: 2.52,
    paint: blue,
    leaves: 2,
    glass: 0.318,
    clear: true,
    z: -0.36,
  })
  k.box(3.658, 1.171, -0.144, 0.069, 2.734, 0.444, pale)

  k.at(2.946, floor, -0.022, 0, () => {
    lining(k, 5.147, 2.729 - floor, 4.816, '#e5d5be', maple)
    k.at(-0.223, 0, -3.552, 0, () => counter(k, 2.679, '#614735', maple))
    for (const s of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const y = 0.66 + 0.428 * j
        k.box(s * 2.334, y - 0.023, -2.517, 0.379, 0.046, 3.154, maple)
        for (let i = 0; i < 9; i++) teaTin(k, s * 2.216, y, -1.182 - i * 0.337, tin[(i + j) % tin.length])
        k.box(s * 2.149, y - 0.049, -2.517, 0.021, 0.012, 3.029, 'light:#ffd898')
      }
      for (const z of [-0.621, -1.62, -2.619]) {
        k.box(s * 1.233, 2.623 - floor, z, 0.104, 0.178, 0.099, charcoal, -0.32)
        k.box(s * 1.233, 2.535 - floor, z + 0.027, 0.091, 0.014, 0.091, 'light:#ffe0a4', -0.32)
      }
    }
    k.box(0.944, 1.26, -4.748, 0.779, 1.138, 0.031, '#543831')
    k.box(0.944, 1.26, -4.728, 0.692, 1.041, 0.021, '#4d6a5b')
    // A stack of pink canisters and tea packets visible above the two sills.
    for (const x of [-1.75, 1.537]) {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3 - i; j++)
          teaTin(k, x + (j - (2 - i) / 2) * 0.168, 0.237 + i * 0.187, -0.353, i === 2 ? '#326c6b' : '#d45d7a')
      for (const s of [-1, 1]) {
        k.box(x + s * 0.46, 0.393, -0.357, 0.247, 0.297, 0.18, s < 0 ? '#599178' : '#a48060')
        k.box(x + s * 0.46, 0.409, -0.258, 0.177, 0.129, 0.012, pale)
      }
    }
  })
}
