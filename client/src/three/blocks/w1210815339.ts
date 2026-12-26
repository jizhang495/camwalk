import { arch, cottage, door, face, grille, pipe, sash, stack } from './littleStMarysLane'
import { laneLamp } from './laneWindows'
import { plainSash } from './sashWindow'

// No. 1. The three large sashes share a line above the cellar grille.
// The SE gas lamp sits on the return towards the old Emmanuel church.
// https://commons.wikimedia.org/wiki/File:1_Little_St_Mary%27s_Lane,_Cambridge.jpg
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf#page=4
// https://capturingcambridge.org/centre/little-st-marys-lane/1-little-st-marys-lane/
const gault = 'stock:#d5c3a7'
const head = 'stock:#e1c39c'
export default cottage({
  id: 'w1210815339',
  name: '1 Little St Mary’s Lane',
  view: [36.02, 302.32, 28.89, 300.5, 4.17],
  wall: gault,
  roof: 'slate:#807d79',
  corners: [3, 2, 0, 1],
  pavement: 0.084,
  eaves: 8.921,
  rise: 2.279,
  backs: [[1, 0, 2]],
  backLights: 2,
  front(k, w, h) {
    k.box(0, h + 0.204, -0.098, w, 0.408, 0.251, gault)
    k.box(0, h + 0.438, -0.087, w + 0.092, 0.086, 0.364, 'stone:#cbbc9e')
    const x = -0.641
    grille(k, x, 1.589, 0.613)
    for (const [y, width, height] of [
      [2.061, 1.501, 1.742],
      [4.874, 1.432, 1.717],
      [7.599, 1.406, 1.545],
    ]) {
      sash(k, x, y, width, height, 4)
      arch(k, x, y + height / 2 + 0.046, width + 0.143, head, 0)
    }
    door(k, 1.43, 0.865, 0.257, 'enamel:#ebebe5', true)
    arch(k, 1.43, 2.408, 1.06, head, 0)
    pipe(k, -w / 2 + 0.073, h - 0.075)
    stack(k, -1.776, h - 0.58, -2.189, 3.298, 2, gault)
  },
  sides(k, p, h) {
    face(k, p[2], p[1], (w) => {
      k.at(-w / 2 + 0.028, 0, 0.016, -Math.PI / 4, () => laneLamp(k, 0, 3.774))
      for (const y of [1.923, 4.699, h - 1.338]) plainSash(k, w / 2 - 1.455, y, 0.02, 1.066, 1.497)
    })
  },
})
