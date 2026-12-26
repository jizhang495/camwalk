import {
  arch,
  cottage,
  dormer,
  fanDoor,
  gutter,
  lantern,
  pargetting,
  pipe,
  sash,
  tile,
  trim,
} from './littleStMarysLane'

// Western half. Charcoal four-panel door paired with the green
// entrance to No. 6. White timber bands continue across both houses.
// https://www.geograph.org.uk/photo/7480224
// https://www.geograph.org.uk/photo/3324706
// https://capturingcambridge.org/centre/little-st-marys-lane/6-little-st-marys-lane/
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf#page=1
export default cottage({
  id: 'w1210815333',
  name: '7 Little St Mary’s Lane',
  view: [10.1, 312.15, 4.634, 310.179, 3.133],
  wall: 'brick:#ac7661',
  roof: tile,
  corners: [1, 0, 2, 3],
  pavement: 0.158,
  eaves: 5.832,
  rise: 3.017,
  backs: [[3, 2, 2]],
  backLights: 2,
  front(k, w, h) {
    fanDoor(k, w / 2 - 0.642, 'enamel:#403d45')
    lantern(k, w / 2 - 1.428, 2.067)
    sash(k, -0.718, 1.583, 1.312, 1.604, 2)
    arch(k, -0.718, 2.411, 1.421, 'brick:#9f523b')
    pargetting(k, w, h, 'plaster:#afb38e')
    pipe(k, -w / 2 + 0.06, h, trim)
    gutter(k, w, h)
    dormer(k, -1.013, h, 1.335, 'hip')
  },
})
