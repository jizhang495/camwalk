import { arcadeHouse, black, chimney, ivory, sash, shopDoor, shopGlass, sides } from './andrewArcadeRow'

// The former clinic closed in December 2025. Retain the shop fittings,
// the upper stair entrance and their unequal cornices without a trade name.
// https://commons.wikimedia.org/wiki/File:23_St_Andrew%27s_Street,_Cambridge.jpg
// https://www.johnlewis.com/our-services/cavendish-clinic
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
const brick = 'brick:#ca8974',
  coping = 'stone:#ab9784'

export default arcadeHouse({
  id: 'w1212210959',
  name: 'Four-storey shop house at 23 St Andrew’s Street',
  view: [384.444, 3.753, 375.548, 8.825, 5.805],
  shopTop: 4.312,
  threshold: -0.651,
  inside: 'plaster:#716357',
  wall: brick,
  eaves: 12.9,
  roof: 'slate:#675d59',
  profile: [[0.626, 1.07]],
  street(k, w) {
    for (const x of [-1.027, 1.027]) {
      sash(k, x, 4.583, 1.267, 2.367, 3, 'brick:#d49a85')
      sash(k, x, 7.725, 1.244, 2.105, 3, 'brick:#d79f83')
      sash(k, x, 10.523, 1.205, 1.416, 3, 'brick:#d09a80')
    }
    for (const y of [7.544, 10.381, 12.296]) {
      k.box(0, y - 0.059, 0.052, w, 0.156, 0.155, 'brick:#a46f58')
      k.box(0, y + 0.03, 0.081, w, 0.049, 0.225, coping)
    }
    k.box(0, 12.929, 0.033, w + 0.03, 0.079, 0.211, coping)
    k.box(-w / 2 + 0.081, 8.572, 0.073, 0.069, 8.68, 0.088, black)
    chimney(k, -1.763, 14.252, -2.941, brick)

    // Two steps lead to the right-hand stair. The shop is level.
    k.box(0, 3.91, -0.079, w, 0.832, 0.278, 'paintedStock:#f0e9db')
    const stair = 1.919
    k.box(stair, 1.762, -0.093, 1.302, 3.552, 0.185, black)
    k.box(stair, 1.478, -0.004, 1.027, 2.439, 0.075, '#323239')
    for (const x of [stair - 0.222, stair + 0.222]) {
      for (const y of [0.878, 1.988]) {
        k.box(x, y, 0.044, 0.374, 0.979, 0.057, black)
        k.box(x, y, 0.073, 0.29, 0.881, 0.044, '#2b2d35')
      }
    }
    k.box(stair, 3.035, -0.003, 1.027, 0.561, 0.052, 'glass:#686254')
    k.sign(stair, 3.034, 0.028, 0.292, 0.182, '23', 'transparent', ivory, 0, { font: 'Georgia, serif' })
    for (const s of sides) k.box(stair + s * 0.562, 1.819, 0.043, 0.124, 3.328, 0.145, black)
    k.box(stair, 3.497, 0.058, 1.342, 0.123, 0.28, '#38363b')
    k.box(stair, 0.018, 0.049, 1.272, 0.236, 0.371, coping)
    k.box(stair, 0.18, -0.005, 1.162, 0.134, 0.244, coping)
    k.ball(stair + 0.382, 1.131, 0.134, 0.043, 0.043, 0.042, 'metal:#b39865')

    const shop = -0.636
    shopGlass(k, shop, 3.507, 3.157, black, 0.266)
    shopDoor(k, shop, 0.984, 2.571, black, 'metal:#b2ada1')
    k.box(shop, 2.573, 0.046, 3.542, 0.049, 0.093, black)
    k.box(shop, 3.519, 0.073, 3.545, 0.798, 0.209, '#191b22')
    k.box(shop, 3.946, 0.117, 3.617, 0.087, 0.235, '#35363e')
    for (const s of sides) {
      const x = shop + s * 1.71
      k.box(x, 1.94, 0.063, 0.206, 3.939, 0.21, black)
      k.box(x, 3.53, 0.136, 0.271, 0.707, 0.198, '#2c2b31')
      k.cyl(x, 3.915, 0.148, 0.138, 0.138, 0.17, black, 10, Math.PI / 2)
      k.box(x, 3.13, 0.133, 0.281, 0.108, 0.213, '#393a40')
      k.box(x + s * 0.159, 2.031, 0.012, 0.126, 4.076, 0.136, 'paintedStock:#efe9df')
      const u = shop + s * 1.102
      k.box(u, 1.447, -1.443, 1.059, 2.874, 0.193, '#4c4039')
      for (const y of [0.746, 1.423, 2.127]) {
        k.box(u, y, -1.177, 0.933, 0.061, 0.442, '#ae9077')
        k.box(u, y - 0.044, -0.98, 0.792, 0.018, 0.038, '!#ffe8bb')
      }
      k.box(u, 0.62, -0.549, 0.618, 1.234, 0.564, '#80695b')
      k.box(u, 1.271, -0.549, 0.673, 0.069, 0.623, '#dbc9b3')
    }
    k.box(shop, 1.364, -1.693, 1.119, 2.728, 0.128, '#252328')
    k.box(1.067, 3.552, 0.504, 0.086, 0.588, 0.743, black)
  },
})
