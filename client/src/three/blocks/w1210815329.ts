import {
  arch,
  chalk,
  cottage,
  door,
  dormer,
  face,
  gutter,
  lime,
  lower,
  pipe,
  rangeRoof,
  sash,
  stack,
  tile,
  trim,
} from './littleStMarysLane'

// No. 11. The short dark-brick return and white diamond fanlight mark
// the passage. The rear of the L wraps around the back of No. 10.
// https://commons.wikimedia.org/wiki/File:10-11_Little_St_Mary%27s_Lane,_Cambridge.jpg
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf#page=4
export default cottage({
  id: 'w1210815329',
  name: '11 Little St Mary’s Lane',
  view: [-11.895, 324.704, -14.368, 316.823, 3.25],
  wall: chalk,
  roof: tile,
  corners: [6, 0, 5, 1],
  pavement: 0.18,
  eaves: 5.6,
  rise: 3.1,
  mansard: true,
  backs: [[3, 4, 4]],
  backLights: 2,
  front(k, w, h) {
    lower(k, w, 2.745, lime)
    k.box(0, 2.762, 0.046, w, 0.058, 0.082, trim)
    const x = -w / 2 + 0.949
    pipe(k, -w / 2 + 0.164, h)
    door(k, x, 0.894, 0.236, 'enamel:#202f54')
    k.box(x, 2.542, 0.065, 1.045, 0.394, 0.136, trim)
    k.box(x, 2.542, 0.132, 0.938, 0.322, 0.031, 'glass:#3a4144')
    for (const sign of [-1, 1]) {
      for (const up of [-1, 1])
        k.rod(x, 2.542 + up * 0.156, 0.158, x + sign * 0.244, 2.542, 0.158, 0.017, trim, 5)
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 6,
          b = a + Math.PI / 6
        const u = (t: number) => x + sign * (0.44 - 0.148 * Math.sin(t))
        k.rod(u(a), 2.542 + 0.156 * Math.cos(a), 0.16, u(b), 2.542 + 0.156 * Math.cos(b), 0.16, 0.017, trim, 5)
      }
    }
    arch(k, 0.57, 2.345, 1.119, lime)
    sash(k, 0.57, 1.563, 1.064, 1.52, 2)
    sash(k, 0.565, 4.187, 1.123, 1.334, 2)
    gutter(k, w, h)
    dormer(k, 0.55, h, 1.232, 'mansard')
    stack(k, 1.836, h, -3.56, 3.91, 3)
  },
  sides(k, p, h) {
    face(k, p[5], p[6], (w) => {
      lower(k, w, 2.897, 'stock:#c5ab82')
      k.box(0, 2.919, 0.039, w, 0.059, 0.074, trim)
      sash(k, -2.03, 1.74, 0.928, 1.148, 2)
      sash(k, -2.03, 4.237, 0.928, 1.118, 2)
      pipe(k, -w / 2 + 0.111, h)
      k.rod(w / 2, h, 0.018, 0.21 * w, h + 2.45, 0.018, 0.052, '#6e5e51', 5)
      k.rod(0.21 * w, h + 2.45, 0.018, 0, h + 3.1, 0.018, 0.052, '#6e5e51', 5)
      k.rod(0, h + 3.1, 0.018, -w / 2, h, 0.018, 0.052, '#6e5e51', 5)
    })
    face(k, p[4], p[5], (w) => {
      lower(k, w, h, 'stock:#cbb18c')
      sash(k, -0.983, 1.657, 1.152, 1.452, 2)
      sash(k, -1.021, 4.162, 1.152, 1.366, 2)
      sash(k, 1.057, 4.162, 0.863, 1.366, 1)
      k.box(-0.983, 2.464, 0.041, 1.276, 0.112, 0.104, 'stone:#bdae8c')
      for (const x of [-w / 2, w / 2]) k.rod(x, h, 0.018, 0, h + 1.92, 0.018, 0.051, '#6a6057', 5)
    })
    rangeRoof(k, p, [5, 2, 4, 3], h, 1.92, 'slate:#8b887d', 'stock:#cbb18c')
  },
})
