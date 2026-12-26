import { casement, chalk, cottage, door, gutter, lower, pipe, rangeRoof, sash, trim } from './littleStMarysLane'

// No. 9, looking east from the mansard pair. The wide, low sash and
// two curved glazing bars sit under a round-headed fanlight.
// https://www.geograph.org.uk/photo/4076625
// https://www.geograph.org.uk/photo/7198865
// https://www.geograph.org.uk/photo/2740498
// https://capturingcambridge.org/centre/little-st-marys-lane/9-little-st-marys-lane/
const roof = 'slate:#85817e'
export default cottage({
  id: 'w1210815331',
  name: '9 Little St Mary’s Lane',
  view: [1.46, 315.05, -3.605, 313.274, 3.055],
  wall: chalk,
  roof,
  corners: [1, 0, [-8.973, 306.656], 5],
  pavement: 0.34,
  eaves: 7.484,
  rise: 1.196,
  backBrick: 'stock:#c7a17e',
  backs: [
    [5, 4, 1],
    [3, 2, 1],
  ],
  front(k, w, h) {
    const x = w / 2 - 0.706
    lower(k, w, 2.493, 'stock:#ddb38a')
    pipe(k, -w / 2 + 0.084, h, trim)
    door(k, x, 0.872, 0.07, 'enamel:#e8e4dc')
    const arch = (i: number): [number, number, number] => [
      x + 0.487 * Math.cos((i * Math.PI) / 12),
      2.154 + 0.332 * Math.sin((i * Math.PI) / 12),
      0.144,
    ]
    for (let i = 0; i < 12; i++) {
      const a = arch(i),
        b = arch(i + 1)
      k.tri([x, 2.154, 0.144], a, b, 'glass:#373d3e')
      k.rod(...a, ...b, 0.023, trim, 5)
    }
    for (const sign of [-1, 1]) {
      const curve = (i: number): [number, number, number] => [
        x + sign * 0.316 * (1 - Math.cos((i * Math.PI) / 8)),
        2.154 + 0.264 * Math.sin((i * Math.PI) / 8),
        0.159,
      ]
      for (let i = 0; i < 4; i++) k.rod(...curve(i), ...curve(i + 1), 0.016, trim, 5)
    }
    k.box(x, 2.135, 0.136, 1.019, 0.061, 0.094, trim)
    sash(k, -0.598, 1.489, 1.694, 1.51, 4)
    k.box(-0.598, 2.309, 0.066, 1.778, 0.064, 0.141, trim)
    k.at(0, 0, 0.093, 0, () => {
      k.box(0, (h + 2.493) / 2, -0.055, w, h - 2.493, 0.11, chalk)
      sash(k, -0.628, 3.733, 1.228, 1.524, 3)
      k.box(-0.628, 4.571, 0.091, 1.443, 0.095, 0.224, trim)
      casement(k, -0.615, 6.105, 1.537, 1.285, 3, 4)
      for (const s of [-1, 1]) k.box(-0.615 + s * 0.24, 6.105, 0.138, 0.094, 1.264, 0.059, trim)
      k.box(-0.615, 5.414, 0.075, 1.64, 0.088, 0.173, trim)
      gutter(k, w, h, trim)
    })
  },
  sides(k, p, h) {
    rangeRoof(k, p, [[-8.973, 306.656], 4, 2, 3], h, 0.698, roof, chalk)
  },
})
