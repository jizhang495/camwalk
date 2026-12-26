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

// No. 12. Dark blue shutters and door below the jetty. A single
// small light in the return looks towards the passage beside No. 11.
// https://www.geograph.org.uk/photo/4075805
// https://www.geograph.org.uk/photo/4185246
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf#page=1
// https://capturingcambridge.org/centre/little-st-marys-lane/13-14-little-st-marys-lane/
const blue = 'enamel:#213a5a'
export default cottage({
  id: 'w136330936',
  name: '12 Little St Mary’s Lane',
  view: [-18.82, 321.54, -23.449, 320.008, 2.708],
  wall: chalk,
  roof: tile,
  corners: [5, 4, 6, 3],
  pavement: 0.063,
  eaves: 5.325,
  rise: 2.655,
  backLights: 2,
  backs: [
    [1, 0, 1],
    [0, 6, 1],
  ],
  front(k, w, h) {
    lower(k, w, 2.652, lime)
    const entry = -w / 2 + 0.868
    k.at(0, 0, -0.048, 0, () => door(k, entry, 0.821, 0.435, blue))
    k.box(entry, 0.088, 0.11, 1.166, 0.224, 0.268, 'stone:#ab9f8a')
    grille(k, -1.058, 1.026, 0.468)
    for (const x of [-0.352, 1.918]) {
      sash(k, x, 1.717, 0.916, 1.247, 3)
      k.box(x, 1.017, 0.111, 1.062, 0.089, 0.171, blue)
      for (const s of [-1, 1]) {
        const u = x + s * 0.713
        k.box(u, 1.699, 0.082, 0.427, 1.392, 0.104, blue)
        for (const y of [1.329, 2.033]) k.box(u, y, 0.142, 0.355, 0.579, 0.034, 'enamel:#243f63')
        for (const y of [1.207, 2.192]) k.box(u - s * 0.149, y, 0.159, 0.139, 0.039, 0.044, 'metal:#303336')
      }
    }
    const projection = 0.342
    jetty(k, w, h, 2.688, projection)
    const drainX = -w / 2 + 0.132
    pipe(k, drainX, 2.394, blue)
    k.rod(drainX, 2.304, 0.108, drainX, 2.571, projection + 0.105, 0.043, blue, 7)
    k.at(0, 0, projection, 0, () => {
      casement(k, 0.141, 3.978, 1.576, 1.201, 6, 4)
      k.box(0.141, 3.328, 0.062, 1.707, 0.083, 0.142, blue)
      gutter(k, w, h, blue)
      k.cyl(drainX, (h + 2.563) / 2, 0.105, 0.043, 0.043, h - 2.563, blue, 7)
    })
    dormer(k, 0.151, h, 1.723, 'gable')
    stack(k, 1.271, h, -2.897, 3.02, 2)
  },
  sides(k, p, h) {
    face(k, p[4], p[3], (w) => {
      lower(k, w, 2.673, lime)
      k.box(0, 2.702, 0.032, w, 0.052, 0.072, '#e3dbc9')
      k.box(0, 0.107, 0.025, w, 0.246, 0.062, 'paintedStock:#d7d0bf')
      for (const x of [-w / 2, w / 2]) k.rod(x, h, 0.024, 0, h + 2.655, 0.024, 0.047, '#826751', 5)
      casement(k, 1.271, 3.926, 0.702, 1.09, 2, 3)
      k.box(1.271, 3.332, 0.079, 0.843, 0.073, 0.166, blue)
    })
    rangeRoof(k, p, [6, 2, 0, 1], h, 0.872, tile, chalk)
  },
})
