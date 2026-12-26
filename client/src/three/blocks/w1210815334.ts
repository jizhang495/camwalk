import { arch, casement, cottage, dormer, fanDoor, gutter, pargetting, pipe, tile } from './littleStMarysLane'

// Eastern half of the red-brick infill. A single central dormer straddles
// the two doorways. The other two sit over the outer casements.
// https://www.geograph.org.uk/photo/7480224
// https://www.geograph.org.uk/photo/3324706
// https://www.geograph.org.uk/photo/2740498
// https://capturingcambridge.org/centre/little-st-marys-lane/6-little-st-marys-lane/
export default cottage({
  id: 'w1210815334',
  name: '6 Little St Mary’s Lane',
  view: [13.24, 311.04, 8.449, 308.759, 3.164],
  wall: 'brick:#aa735e',
  roof: tile,
  corners: [1, 0, 2, 6],
  pavement: 0.304,
  eaves: 5.978,
  rise: 3.017,
  backLights: 2,
  backs: [
    [6, 5, 1],
    [4, 3, 1],
  ],
  front(k, w, h) {
    const x = 0.739
    fanDoor(k, -w / 2 + 0.641, 'enamel:#15483b')
    casement(k, x, 1.583, 1.334, 1.604, 3, 2)
    k.box(x, 0.719, 0.088, 1.501, 0.118, 0.191, 'stone:#c8bba3', 0.081)
    arch(k, x, 2.411, 1.44, 'brick:#a1533e')
    pargetting(k, w, h, 'plaster:#adae88')
    pipe(k, w / 2 - 0.055, h)
    gutter(k, w, h)
    dormer(k, -w / 2, h, 1.405, 'hip')
    dormer(k, 1.054, h, 1.342, 'hip')
  },
})
