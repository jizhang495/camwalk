import { arch, cottage, door, dormer, gutter, iron, lime, lower, sash, tile, trim } from './littleStMarysLane'

// No. 4. A narrow red door under a short hood, two first-floor sashes
// above the wider small-pane sash. The painted brick stops at the beam.
// https://www.cambridge2000.com/cambridge2000/html/2012/P51356184e.html
// https://www.geograph.org.uk/photo/7480224
// https://capturingcambridge.org/centre/little-st-marys-lane/4-little-st-marys-lane/
export default cottage({
  id: 'w1210815336',
  name: '4 Little St Mary’s Lane',
  view: [22.573, 307.903, 17.006, 305.435, 3.023],
  wall: 'plaster:#f4f2ea',
  roof: tile,
  corners: [1, 0, 2, 3],
  pavement: 0.073,
  eaves: 5.503,
  rise: 2.747,
  backs: [[3, 2, 2]],
  backLights: 2,
  backBrick: lime,
  front(k, w, h) {
    lower(k, w, 2.583, lime)
    k.box(0, 2.594, 0.041, w, 0.058, 0.097, '#aba498')
    const x = -w / 2 + 0.611
    door(k, x, 0.785, 0.144, 'enamel:#a8232b')
    k.box(x, 2.267, 0.087, 1.008, 0.117, 0.193, trim)
    k.box(x, 2.364, 0.103, 1.164, 0.056, 0.309, iron, 0.096)
    arch(k, 0.565, 2.291, 1.414, lime)
    sash(k, 0.565, 1.473, 1.349, 1.563, 5)
    for (const u of [-0.871, 0.792]) sash(k, u, 3.914, 0.924, 1.387, 2)
    gutter(k, w, h)
    dormer(k, -0.056, h, 1.395, 'flat')
  },
})
