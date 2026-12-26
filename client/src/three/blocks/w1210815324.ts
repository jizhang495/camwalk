import {
  casement,
  chalk,
  cottage,
  door,
  dormer,
  face,
  grille,
  gutter,
  jetty,
  lime,
  lower,
  pipe,
  rangeRoof,
  sash,
  stack,
  tile,
} from './littleStMarysLane'

// The mapped No. 14 includes both former cottages. The jetty extends
// over the yellow door at the east and the grille at the narrow west end.
// https://capturingcambridge.org/centre/little-st-marys-lane/13-14-little-st-marys-lane/
// https://www.geograph.org.uk/photo/4185246
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf#page=1
const returnBrick = 'stock:#b7ae9a'
export default cottage({
  id: 'w1210815324',
  name: '13–14 Little St Mary’s Lane',
  view: [-24.47, 323.57, -29.432, 322.179, 2.549],
  wall: chalk,
  roof: tile,
  corners: [2, 1, 3, 0],
  pavement: 0.028,
  eaves: 5.132,
  rise: 2.563,
  backLights: 2,
  backs: [
    [0, 7, 1],
    [6, 5, 1],
    [5, 4, 1],
  ],
  front(k, w, h) {
    lower(k, w, 2.539, lime)
    grille(k, 0.224, 0.814, 0.322)
    grille(k, -2.526, 0.432, 0.292)
    door(k, -1.225, 0.783, 0.253, 'enamel:#dfd3b5')
    door(k, 2.507, 0.783, 0.249, 'enamel:#e3c254')
    casement(k, -2.464, 1.649, 0.862, 1.109, 6, 6, '#685f52')
    sash(k, 0.703, 1.618, 1.444, 1.268, 4)
    const projection = 0.379
    jetty(k, w, h, 2.547, projection)
    pipe(k, -w / 2 + 0.077, 2.456)
    const x = -w / 2 + 0.077
    k.rod(x, 2.379, 0.108, x, 2.584, projection + 0.099, 0.043, 'enamel:#222626', 7)
    k.at(0, 0, projection, 0, () => {
      k.cyl(x, (h + 2.58) / 2, 0.099, 0.043, 0.043, h - 2.58, 'enamel:#222626', 7)
      casement(k, -1.852, 3.903, 1.13, 0.974, 3, 2)
      casement(k, 1.098, 3.875, 1.466, 1.118, 4, 3)
      gutter(k, w, h)
    })
    dormer(k, -1.773, h, 1.212, 'flat')
    dormer(k, 1.087, h, 1.403, 'flat')
    // The Royal Commission records a stack in the north wall of the
    // western tenement. Its height and pot are estimates.
    stack(k, -1.597, h, -4.481, 2.919, 1, returnBrick)
  },
  sides(k, p, h) {
    // Looking east from the mill, the unpainted gable and alarm box
    // stand just behind the white corner boards of the projecting floor.
    face(k, p[3], p[2], (w) => {
      const l = -w / 2,
        r = w / 2,
        peak = h + 2.563
      lower(k, w, h, returnBrick)
      k.tri([l, h, 0.023], [r, h, 0.023], [0, peak, 0.023], returnBrick)
      for (const x of [l, r]) k.rod(x, h, 0.025, 0, peak, 0.025, 0.051, '#6b5648', 5)
      k.cyl(r - 0.253, 3.83, 0.058, 0.165, 0.165, 0.103, '#e4dfd2', 6, Math.PI / 2)
      k.box(r - 0.253, 3.848, 0.112, 0.109, 0.029, 0.009, '#596258')
      k.box(r - 0.024, h / 2, 0.056, 0.068, h, 0.084, lime)
    })
    rangeRoof(k, p, [4, 7, 5, 6], h, 0.821, 'slate:#877a70', chalk)
  },
})
