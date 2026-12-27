import { arcadeFloor } from '../arcadePlan'
import { jlStreetFrame } from '../grandArcade/jlStreetFrame'
import { jlStreetEntrances } from '../grandArcade/jlStreetPlan'
import { arcadeHouse, black, chimney, ivory, sash, sides } from './andrewArcadeRow'

// The retained red brick house now serves as another entrance to the
// department store. Its own doors are set back behind the fluted pilasters.
// https://commons.wikimedia.org/wiki/File:25_St_Andrew%27s_Street,_Cambridge.jpg
// https://www.johnlewis.com/our-shops/cambridge
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
const steel = 'metal:#aba99d',
  blue = '#181c27',
  brick = 'brick:#d19681'
const [, entrance] = jlStreetEntrances

export default arcadeHouse({
  id: 'w1212210958',
  name: 'Department store doors at 25 St Andrew’s Street',
  // Sight just left of centre towards the rear jamb of the open passage.
  view: [389.155, 14.296, 367.739, 26.049, 8.527],
  shopTop: 4.15,
  threshold: 0,
  passage: { floor: arcadeFloor + entrance.base, head: arcadeFloor + 4.8 },
  inside: '#3c3531',
  wall: brick,
  eaves: 9.7,
  roof: 'slate:#757880',
  roofRise: 1.9,
  hipped: true,
  street(k, w) {
    for (const x of [-2.03, 0, 2.03]) {
      sash(k, x, 4.5, 1.22, 2.08, 1, 'brick:#d9a188')
      sash(k, x, 7.26, 1.19, 1.78, 3, 'brick:#c68671')
    }
    k.box(0, 9.58, 0.084, w + 0.11, 0.246, 0.3, '#413936')
    k.box(0, 9.717, 0.121, w + 0.21, 0.074, 0.369, black)
    for (let i = -11; i <= 11; i++) k.box(i * 0.276, 9.381, 0.066, 0.127, 0.166, 0.161, 'brick:#ae6f54')
    k.box(-w / 2 + 0.128, 6.831, 0.073, 0.082, 5.3, 0.083, black)
    chimney(k, 2.49, 11.78, -3.42, brick)

    jlStreetFrame(k, entrance)
    const low = entrance.head + 0.15
    k.box(0, (3.1 + low) / 2, entrance.doorZ, entrance.width, 3.1 - low, 0.072, 'glass:#39434b')
    k.box(0, 3.072, -0.179, w - 0.54, 0.111, 0.129, black)
    for (const s of sides) {
      const post = s * (w / 2 - 0.176)
      k.box(post, 1.713, -0.326, 0.356, 3.43, 0.866, black)
      k.box(post, 0.189, 0.112, 0.363, 0.68, 0.198, 'stone:#897b6f')
      for (const d of [-0.097, 0, 0.097]) k.box(post + d, 1.798, 0.13, 0.052, 2.543, 0.094, '#36343a')
      k.box(post, 3.145, 0.109, 0.422, 0.099, 0.189, '#3b393f')
      for (const p of [entrance.half + 0.034, entrance.half + 0.944])
        k.box(s * p, (3.1 + low) / 2, -0.202, 0.068, 3.1 - low, 0.11, steel)
    }
    // The teal display sits behind the right sidelight in the 2022 view.
    k.box(2.436, 1.258, -0.404, 1.116, 2.516, 0.18, '#24585a')
    k.box(2.436, 1.252, -0.293, 0.69, 1.063, 0.042, '#272929')
    k.box(2.436, 1.322, -0.266, 0.613, 0.791, 0.018, 'glass:#416175')
    k.box(2.436, 0.632, -0.155, 1.091, 0.051, 0.116, steel)
    k.box(0, 3.634, -0.181, w, 1.062, 0.734, blue)
    k.box(0, 4.176, 0.154, w + 0.07, 0.074, 0.293, 'metal:#484247')
    k.sign(0, 3.757, 0.198, 2.912, 0.373, 'JOHN LEWIS', 'transparent', ivory, 0, {
      font: 'Arial, sans-serif',
      weight: 500,
      tracking: 0.25,
      height: 0.902,
    })
    k.sign(0, 3.446, 0.199, 1.276, 0.207, '& PARTNERS', 'transparent', ivory, 0, {
      font: 'Arial, sans-serif',
      weight: 500,
      tracking: 0.25,
      height: 0.91,
    })
    k.box(-w / 2 + 0.094, 3.67, 0.46, 0.086, 0.589, 0.68, blue)
    for (const side of sides)
      k.sign(
        -w / 2 + 0.094 + side * 0.05,
        3.67,
        0.46,
        0.56,
        0.165,
        'JOHN LEWIS',
        'transparent',
        ivory,
        (side * Math.PI) / 2,
        { font: 'Arial, sans-serif', weight: 500 }
      )
  },
})
