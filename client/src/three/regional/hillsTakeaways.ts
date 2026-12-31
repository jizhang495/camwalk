import { bistro, counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { booth, cornerRoom, pendant } from './hillsDisplay'

const chalk = '#fff8e7',
  dark = '#272329',
  steel = 'metal:#c8ceca',
  oak = '#b48355',
  red = '#a72e2c'
const toppings = ['#e68560', '#80a147', '#edc551', '#78566a', '#9cc966', '#cd7446']

// Backlit menus with the dishes picked out in relief.
function menu(k: Kit, poke: boolean) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.03
    k.box(x, 0, 0, 1, 0.62, 0.05, dark)
    panel(k, x, 0, 0.026, 0.95, 0.56, poke ? 'light:#dceae2' : '#412c25')
    panel(k, x, 0.23, 0.031, 0.95, 0.1, poke ? '#27676c' : red)
    if (poke) {
      k.cyl(x - 0.25, -0.05, 0.039, 0.151, 0.151, 0.012, '#a5714a', 12, Math.PI / 2)
      for (let j = 0; j < 4; j++)
        panel(
          k,
          x - 0.305 + (j % 2) * 0.11,
          -0.105 + Math.floor(j / 2) * 0.11,
          0.049,
          0.11,
          0.11,
          toppings[(i + j) % 6]
        )
    } else {
      for (const [j, tint] of ['#df9143', '#764020', '#99ac55', '#ffc775'].entries()) {
        panel(k, x - 0.25, -0.155 + j * 0.07, 0.041, j === 3 ? 0.29 : 0.34, 0.066, tint)
      }
    }
    for (let j = 0; j < 4; j++) {
      panel(k, x + 0.136, 0.091 - j * 0.091, 0.041, 0.225 + 0.05 * ((i + j) % 2), 0.025, poke ? dark : chalk)
      panel(k, x + 0.38, 0.091 - j * 0.091, 0.041, 0.063, 0.026, poke ? red : '#efbd57')
    }
  }
}

function bowl(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.043, z, 0.132, 0.081, 0.086, '#bc8e64', 10)
  for (const [i, tint] of toppings.entries()) {
    const a = (i * Math.PI) / 3
    k.box(x + 0.068 * Math.cos(a), y + 0.096, z + 0.068 * Math.sin(a), 0.065, 0.028, 0.066, tint, 0, -a)
  }
}

// No. 19. Keep the diagonal door sightline past the tables to the counter.
// The blue tiles and menu screens are based on the Poke Stop interior.
// https://img3.restaurantguru.com/cfda-Poke-Stop-Cambridge-interior.jpg
export function pokeStop(k: Kit) {
  cornerRoom(
    k,
    [
      [0.06, -0.03],
      [6.02, -0.03],
      [6.76, -1.75],
      [5.81, -5.64],
      [5.24, -7.55],
      [-1.3, -7.55],
    ],
    3,
    3.15,
    '#e4dcc3',
    '#c5aa84'
  )
  for (const [x, z] of [
    [1.48, -1.27],
    [4.15, -1.27],
    [4.6, -3.18],
    [0.86, -3.52],
  ]) {
    k.at(x, 0, z, x > 4.5 ? Math.PI / 2 : 0, () => {
      bistro(k, oak, '#45695a')
      bowl(k, -0.114, 0.75, -0.067)
    })
    pendant(k, x, z, 3.15, '#246550')
  }
  k.at(2.21, 0, -5.58, 0, () => {
    counter(k, 4.6, chalk, chalk)
    for (let i = 0; i < 18; i++)
      panel(k, (i - 8.5) * 0.246, 0.688, 0.32, 0.238, 0.246, i % 4 ? '#23798a' : '#4d96a1')
    k.box(-0.68, 0.987, 0, 2.44, 0.094, 0.58, steel)
    for (let i = 0; i < 6; i++) {
      for (const s of [-1, 1])
        k.box(-0.68 + (i - 2.5) * 0.398, 1.045, s * 0.14, 0.367, 0.022, 0.244, toppings[(i + s + 1) % 6])
    }
    for (const x of [-1.91, 0.55]) k.box(x, 1.2, 0.31, 0.026, 0.52, 0.03, steel)
    panel(k, -0.68, 1.23, 0.31, 2.46, 0.444, 'plateGlass:#bdcdd1')
    k.box(-0.68, 1.46, 0.3, 2.5, 0.027, 0.055, steel)
    for (const x of [1.56, 1.92]) bowl(k, x, 0.94, 0.12)
  })
  k.at(1.8, 2.1, -7.46, 0, () => menu(k, true))
  k.box(2, 0.48, -7.1, 5.6, 0.96, 0.76, '#3f786f')
  k.box(2, 0.98, -7.1, 5.65, 0.04, 0.78, steel)
}

// No. 27. The side window wraps the recessed post on Cambridge Place.
export function smashburger(k: Kit) {
  cornerRoom(
    k,
    [
      [0.96, -2.22],
      [0.96, -0.32],
      [4.53, -0.32],
      [4.53, -7.36],
      [0.07, -7.36],
      [0.07, -2.22],
    ],
    2,
    3.08,
    '#d2c8ab',
    '#696263'
  )
  k.at(2.25, 0, -5.67, 0, () => {
    counter(k, 3.13, '#39353a', steel)
    k.box(0, 0.69, 0.32, 3.06, 0.11, 0.02, red)
    for (let i = 0; i < 3; i++) {
      k.box(-1.14, 1.02 + i * 0.137, 0, 0.41, 0.115, 0.31, i === 1 ? red : chalk)
    }
  })
  k.at(2.24, 2.13, -7.29, 0, () => menu(k, false))
  k.box(2.27, 0.46, -6.99, 4.14, 0.92, 0.58, dark)
  k.box(2.27, 0.94, -6.99, 4.2, 0.04, 0.64, steel)
  k.box(4.48, 1.61, -2.75, 0.07, 0.43, 4.72, red)
  for (const [x, z] of [
    [1.73, -1.34],
    [0.53, -3.08],
    [0.53, -4.62],
  ]) {
    k.at(x, 0, z, Math.PI / 2, () => {
      booth(k, 1.4, red)
      k.box(0, 0.814, 0.72, 0.45, 0.028, 0.32, red)
      k.cyl(-0.09, 0.86, 0.72, 0.096, 0.079, 0.064, '#d68e42', 9)
      k.cyl(-0.09, 0.914, 0.72, 0.102, 0.098, 0.044, '#663c25', 9)
      k.box(-0.09, 0.944, 0.72, 0.161, 0.016, 0.161, '#efb026', 0, 0.27)
      k.cyl(-0.09, 0.98, 0.72, 0.078, 0.096, 0.056, '#e6a950', 9)
      k.box(0.119, 0.883, 0.72, 0.115, 0.11, 0.092, red)
      for (let j = -2; j <= 2; j++)
        k.box(0.119 + j * 0.022, 0.957, 0.72, 0.016, 0.089, 0.018, '#f9c461', 0, 0, -j * 0.1)
    })
    pendant(k, x + 0.72, z, 3.08, red)
  }
  pendant(k, 3.41, -4.95, 3.08, dark)
}
