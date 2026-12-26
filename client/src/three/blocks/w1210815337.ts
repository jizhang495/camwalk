import {
  arch,
  chalk,
  cottage,
  doorcase,
  dormer,
  gutter,
  lantern,
  lime,
  lower,
  sash,
  stack,
  tile,
  trim,
} from './littleStMarysLane'

// No. 3. The wide small-pane sashes sit on the same axis, west of the
// joint doorcases. The tall party stack divides the two dormers.
// https://www.cambridge2000.com/cambridge2000/html/2012/P51356184e.html
// https://www.geograph.org.uk/photo/1823998
// https://capturingcambridge.org/centre/little-st-marys-lane/3-little-st-marys-lane/
export default cottage({
  id: 'w1210815337',
  name: '3 Little St Mary’s Lane',
  view: [26.2, 306.7, 20.903, 303.794, 3.059],
  wall: chalk,
  roof: tile,
  corners: [1, 0, 2, 3],
  pavement: 0.054,
  eaves: 5.556,
  rise: 2.747,
  backs: [[3, 2, 1]],
  backLights: 3,
  backBrick: lime,
  front(k, w, h) {
    lower(k, w, 2.567, lime)
    k.box(0, 2.577, 0.047, w, 0.052, 0.104, '#b3aa99')
    doorcase(k, w / 2 - 0.683, 'enamel:#eeeeea')
    lantern(k, w / 2 - 1.497, 2.103)
    arch(k, -0.641, 2.272, 1.452, lime)
    sash(k, -0.641, 1.502, 1.348, 1.501, 5)
    sash(k, -0.649, 3.912, 1.294, 1.465, 5)
    k.box(-0.649, 4.689, 0.086, 1.43, 0.063, 0.176, trim)
    gutter(k, w, h)
    dormer(k, -0.365, h, 1.314, 'hip')
    stack(k, 1.611, h, -3.466, 3.434, 2)
  },
})
