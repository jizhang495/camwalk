import { arcadeHouse, black, chimney, ivory, sash, sides } from './andrewArcadeRow'

// The retained red brick house now serves as another entrance to the
// department store. Its own doors are set back behind the fluted pilasters.
// https://commons.wikimedia.org/wiki/File:25_St_Andrew%27s_Street,_Cambridge.jpg
// https://www.johnlewis.com/our-shops/cambridge
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
const steel = 'metal:#aba99d',
  blue = '#181c27',
  brick = 'brick:#d19681'

export default arcadeHouse({
  id: 'w1212210958',
  name: 'Department store doors at 25 St Andrew’s Street',
  view: [389.155, 14.296, 380.662, 18.728, 4.365],
  shopTop: 4.15,
  threshold: 0,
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

    // A separate header above the metal doors, with the old brass line
    // continuing behind the two sidelights. Close the unseen end of the lobby.
    k.box(0, 1.392, -1.652, 2.92, 2.77, 0.18, '#191819')
    k.box(0, 0.034, -0.447, w, 0.044, 0.966, 'stone:#69605b')
    k.box(0, 2.865, -1.177, 4.53, 0.06, 0.233, '!#f6deb3')
    k.box(0, 1.537, -0.24, w - 0.54, 3.07, 0.02, 'plateGlass:#a1b7be')
    k.box(0, 2.73, -0.185, w - 0.54, 0.14, 0.117, steel)
    k.box(0, 3.072, -0.179, w - 0.54, 0.111, 0.129, black)
    for (const s of sides) {
      const post = s * (w / 2 - 0.176)
      k.box(post, 1.713, -0.326, 0.356, 3.43, 0.866, black)
      k.box(post, 0.189, 0.112, 0.363, 0.68, 0.198, 'stone:#897b6f')
      for (const d of [-0.097, 0, 0.097]) k.box(post + d, 1.798, 0.13, 0.052, 2.543, 0.094, '#36343a')
      k.box(post, 3.145, 0.109, 0.422, 0.099, 0.189, '#3b393f')
      for (const p of [0.875, 1.772, 2.595]) {
        k.box(s * p, 1.591, -0.174, 0.067, 3.085, 0.11, steel)
        k.box(s * (p - 0.399), 0.205, -0.177, 0.745, 0.222, 0.103, steel)
      }
      k.box(s * 0.044, 1.4, -0.166, 0.068, 2.665, 0.09, steel)
      k.rod(s * 0.173, 0.708, 0.005, s * 0.173, 1.512, 0.005, 0.028, steel)
      for (const y of [0.773, 1.459]) k.rod(s * 0.173, y, -0.183, s * 0.173, y, 0.005, 0.026, steel)
      k.box(s * 1.91, 1.08, -0.199, 2.06, 0.056, 0.056, '#d1d1bf')
      k.box(s * 2.325, 1.459, -1.46, 1.479, 2.956, 0.188, s === 1 ? '#24585a' : '#463d37')
      k.box(s * 2.238, 1.117, -1.138, 0.892, 0.963, 0.368, '#272929')
      k.box(s * 2.238, 1.312, -0.936, 0.656, 0.345, 0.06, 'glass:#416175')
      k.box(s * 2.238, 1.036, -0.94, 0.451, 0.031, 0.093, steel)
    }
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
