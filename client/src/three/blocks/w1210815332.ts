import { casement, cottage, door, gutter, lower, sash, stack, trim } from './littleStMarysLane'

// No. 8. The casement at eaves level differs from the tall sashes
// below. A short stock chimney rises against the side of No. 7.
// https://www.geograph.org.uk/photo/4076625
// https://www.geograph.org.uk/photo/2740498
// https://capturingcambridge.org/centre/little-st-marys-lane/9-little-st-marys-lane/
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf#page=4
export default cottage({
  id: 'w1210815332',
  name: '8 Little St Mary’s Lane',
  view: [6.1, 313.56, 0.648, 311.694, 3.123],
  wall: 'plaster:#f2ede2',
  roof: 'slate:#8a837c',
  corners: [1, 0, 2, 3],
  pavement: 0.305,
  eaves: 7.447,
  rise: 1.196,
  backs: [[3, 2, 2]],
  backLights: 3,
  backBrick: 'stock:#ccac88',
  front(k, w, h) {
    const x = -w / 2 + 0.658
    lower(k, w, 2.528, 'stock:#d9ac84')
    door(k, x, 0.824, 0.101, 'enamel:#e2dfd1')
    k.box(x, 2.345, 0.062, 1.013, 0.364, 0.149, trim)
    k.box(x, 2.369, 0.131, 0.917, 0.261, 0.047, 'glass:#484e4e')
    k.box(x, 2.171, 0.106, 1.052, 0.078, 0.163, trim)
    sash(k, 0.632, 1.535, 1.405, 1.599, 3)
    k.box(0.632, 2.406, 0.078, 1.536, 0.073, 0.151, trim)
    k.at(0, 0, 0.092, 0, () => {
      k.box(0, (h + 2.528) / 2, -0.055, w, h - 2.528, 0.11, 'plaster:#f2ede2')
      sash(k, 0.399, 3.754, 1.248, 1.554, 3)
      k.box(0.399, 4.606, 0.084, 1.429, 0.093, 0.202, trim)
      casement(k, 0.402, 6.134, 1.683, 1.101, 4, 3)
      k.box(0.402, 5.526, 0.078, 1.804, 0.094, 0.189, trim)
      gutter(k, w, h, trim)
    })
    stack(k, 1.436, h, -3.612, 2.424, 2)
  },
})
