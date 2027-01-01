import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { dormer, iron, light, panels, rail, screen, silver, stock, volume } from './avalonMeadows'
import { garageDoor, pitched, sheet } from './placeParts'
import type { House, Range } from './places/plans/avalonMeadows'

const gold = 'stock:#fff3d5:#cbb694:0.47'
const oak = 'wood:#a36033'
const clay = 'plainClay:#b37652'
const trim = 'enamel:#676969'

function bay(k: Kit, x: number) {
  k.box(x, 1.388, 0.197, 1.571, 1.674, 0.448, trim)
  k.at(0, 0, 0.424, 0, () => light(k, x, 0.647, 1.417, 1.481))
  k.box(x, 2.216, 0.191, 1.655, 0.084, 0.567, silver)
}

// The two upper rooms span the drives at different levels. Leave the
// private street shutters down and the photographed rear open.
export function coveredRoom(
  k: Kit,
  r: Range,
  sign: number,
  brick: string,
  finish: string,
  pier: number,
  openings: () => void
) {
  const { width: w, depth: d, eaves, ridge, lift, origin, yaw } = r
  k.at(origin[0], lift, origin[1], yaw, () => {
    k.box(0, (eaves + 2.372) / 2, -d / 2, w, eaves - 2.372, d, brick)
    k.box(0, 2.337, -d / 2, w, 0.089, d, 'enamel:#a59b8d')
    k.box(pier * (w / 2 - 0.088), 1.019, -d / 2, 0.176, 2.732, d, brick)
    k.box(0, 1.012, -0.086, w, 2.679, 0.172, brick)
    k.at(0, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves,
        ridge,
        wall: brick,
        finish,
        over: 0.119,
        verge: 0.015,
        trim: iron,
      })
    )
    // The two roof planes die into the transverse gable short of its
    // ridge. Extend only the tile planes past the garage jamb.
    const u = (-sign * w) / 2
    const join = u - sign * (ridge - eaves) * 0.964
    for (const z of [0, -d])
      sheet(
        k,
        [
          [u, eaves, z],
          [u, ridge, -d / 2],
          [join, ridge, -d / 2],
        ],
        finish
      )
    openings()
  })
}

function carport(k: Kit, r: Range, sign: number, brick: string) {
  const { depth: d, width: w } = r
  coveredRoom(k, r, sign, brick, clay, -1, () => {
    panels(k, r, 0, 2, 1, 1)
    light(k, 0, 3.197, 1.312, 1.426)
    garageDoor(k, 0, 0, w - 0.37, sign > 0 ? 'wood:#754125' : 'wood:#583821', 'wood:#38271d')
    k.box(sign * (w / 2 - 0.096), 2.646, 0.081, 0.074, 5.648, 0.082, iron)
    k.at(0, 0, -d, Math.PI, () => light(k, 0, 3.176, 1.182, 1.246))
  })
}

// The wide elevation with dormers faces the side street. On the return,
// the two upper lights are unequal and the long kitchen window is low.
export function corner(k: Kit, h: House, garage: Range, sign: number) {
  const {
    roofs: [r],
    doors: [door],
  } = h
  const brick = sign > 0 ? stock : gold
  volume(
    k,
    r,
    brick,
    () => {
      const x = -sign * 2.826
      bay(k, x)
      light(k, x + sign * 0.165, 2.797, 1.125, 2.063)
      k.box(x - sign * 0.588, 3.823, 0.027, 0.353, 2.064, 0.061, 'wood:#89604a')
      for (let i = 1; i < 13; i++) panel(k, x - sign * 0.588, 2.793 + i * 0.152, 0.061, 0.348, 0.014, '#61442c')
      light(k, sign * 0.639, 3.817, 0.428, 0.979)
      light(k, -x, 0.611, 1.414, 1.472)
      light(k, -x, 3.404, 1.41, 1.44)
      for (const s of [-1, 1]) dormer(k, r, 2.761 * s, 1.774)
      panels(k, r, 0, 2, 1, 1)
      k.box(sign * (r.width / 2 - 0.162), 2.639, 0.069, 0.07, 5.81, 0.084, iron)
      k.at((sign * r.width) / 2, 0, -r.depth / 2, (sign * Math.PI) / 2, () => {
        light(k, -sign * r.depth * 0.257, 0.127, 1.457, 2.102)
        light(k, -sign * r.depth * 0.257, 3.022, 1.361, 1.508)
        light(k, sign * r.depth * 0.239, 1.238, 1.566, 1.041)
        light(k, sign * r.depth * 0.284, 3.692, 0.435, 1.007)
      })
      k.at((-sign * r.width) / 2, 0, -r.depth / 2, (-sign * Math.PI) / 2, () => {
        for (const j of [-1, 1]) {
          light(k, j * 1.319, 0.142, j === sign ? 1.243 : 1.722, 2.076)
          light(k, j * 1.319, 3.202, j === sign ? 0.879 : 1.45, 1.291)
        }
      })
    },
    'plainClay:#8e634c'
  )
  screen(k, door)
  if (sign > 0)
    k.at(door.origin[0], door.lift, door.origin[1], door.yaw, () => {
      panel(k, -0.668, 1.101, 0.081, 0.283, 1.965, 'glass:#504c42')
      k.box(1.349, 1.768, 0.067, 0.261, 0.142, 0.143, iron)
      panel(k, 1.349, 1.771, 0.144, 0.194, 0.045, '#c6af80')
    })
  carport(k, garage, sign, brick)
}

export function villa(k: Kit, h: House, end = false) {
  const {
    roofs: [main, wing],
    doors: [door],
  } = h
  const side = -door.side
  volume(
    k,
    main,
    stock,
    () => {
      bay(k, side * 1.347)
      light(k, side * 1.347, 2.933, 1.331, 1.817)
      light(k, -side * 1.274, 3.152, 0.599, 1.273)
      panels(k, main, 0, 4)
      if (!end) {
        const x = main.width / 2 - 0.364
        k.box(x, main.ridge + 0.294, -main.depth / 2, 0.601, 2.057, 0.669, silver)
        k.box(x, main.ridge + 1.359, -main.depth / 2, 0.701, 0.101, 0.769, iron)
      }
      k.at(0, 0, -main.depth, Math.PI, () => {
        light(k, 1.55, 0.152, 1.836, 2.106)
        light(k, -1.54, 0.566, 1.371, 1.659)
        light(k, 1.55, 3.055, 1.389, 1.443)
        light(k, -1.54, 3.072, 0.73, 1.396)
      })
      k.at(-main.width / 2, 0, -main.depth / 2, -Math.PI / 2, () => {
        light(k, 0.235, 3.171, 0.659, 1.564)
      })
      if (end)
        k.at(main.width / 2, 0, -main.depth / 2, Math.PI / 2, () => {
          for (const u of [-1.637, 1.645]) light(k, u, 3.289, 0.561, 1.393)
        })
    },
    'plainClay:#b47a56'
  )
  screen(k, door)
  volume(k, wing, stock, () => garageDoor(k, 0, 0, wing.width - 0.476, oak, 'wood:#604435'), clay)
}

// Four houses turn around the green. The two pairs meet at a small
// angle, with a step at the eaves and a gap in the fence at each path.
export function bend(k: Kit, h: House) {
  h.roofs.forEach((r, i) => {
    volume(k, r, stock, () => {
      const side = i < 2 ? 1 : -1
      const x = side * (i === 2 ? 0.371 : i < 2 ? 0.783 : 0.621)
      dormer(k, r, x, i === 2 ? 1.846 : 1.622)
      light(k, x, 1.004, 1.238, 1.167)
      light(k, x, 3.158, 1.317, 1.458)
      light(k, -side * (r.width / 2 - 0.951), 3.236, 0.436, 1.346)
      if (i === 2) {
        for (const floor of [1.029, 3.174]) light(k, -1.992, floor, 0.434, 1.241)
        panels(k, r, 1.887, 1, 2, 1)
        panels(k, r, 0.965, 1, 1, 1)
      } else if (i < 2) {
        panels(k, r, -1.31, 1, 2, 1)
        panels(k, r, -0.388, 1, 1, 1)
        if (i === 0) {
          k.box(-1.996, r.ridge + 0.23, -r.depth / 2, 0.47, 1.591, 0.661, silver)
          k.box(-1.996, r.ridge + 1.04, -r.depth / 2, 0.544, 0.069, 0.721, iron)
        }
      }
      k.box(-r.width / 2 + 0.088, 2.519, 0.075, 0.077, 5.978, 0.078, iron)
      k.at(0, 0, -r.depth, Math.PI, () => {
        light(k, 0, 0.136, 1.842, 2.075)
        light(k, 0, 2.94, 1.447, 1.965)
        rail(k, 0, 2.938, 1.535)
      })
    })
    const door = h.doors[i]
    screen(k, door)
    k.at(door.origin[0], door.lift, door.origin[1], door.yaw, () => {
      panel(k, 0, 1.571, 0.122, 0.648, 0.172, 'glass:#464443')
      if (i < 3)
        k.sign(0, 1.821, 0.124, 0.157, 0.092, String(24 - i * 2), '#88512e', '#e0d3b2', 0, { border: false })
    })
  })
}

// One tiled roof over three houses, each with a shorter perpendicular
// ridge and an open parking space below the upper storey.
export function court(k: Kit, h: House, bays: Range[], baySide: 1 | -1 = -1) {
  bays.forEach((bay, i) => {
    const body = h.roofs[i * 2]
    const wing = h.roofs[i * 2 + 1]
    const { origin, yaw, depth: d, width: w, eaves, ridge } = bay
    k.at(origin[0], bay.lift, origin[1], yaw, () => {
      k.box(0, (eaves + 2.449) / 2, -d / 2, w, eaves - 2.449, d, stock)
      k.box(baySide * (w / 2 - 0.111), 1.078, -d / 2, 0.222, 2.967, d, stock)
      k.box(0, 2.379, -d / 2, w, 0.144, d, 'enamel:#988879')
      k.box(0, 2.223, -0.077, w, 0.235, 0.171, 'wood:#85532f')
      light(k, baySide * 0.413, 3.102, 1.555, 1.478)
      k.at(0, 0, -d, Math.PI, () => light(k, 0, 3.116, 1.443, 1.369))
    })
    k.at(body.origin[0], body.lift, body.origin[1], yaw, () => {
      k.box(0, eaves / 2 - 0.283, -d / 2, body.width, eaves + 0.566, d, stock)
      k.at((baySide * w) / 2, 0, -d / 2, 0, () => {
        pitched(k, {
          w: (body.width + w) / 2,
          d: d / 2,
          eaves,
          ridge,
          wall: stock,
          finish: clay,
          over: 0.117,
          verge: 0.009,
          trim: iron,
        })
      })
      if (baySide === -1) panels(k, body, -1.427, 4, 1, 1)
      light(k, -baySide * 1.423, 0.357, 1.123, 1.824)
      light(k, -baySide * 1.371, 3.205, 1.235, 1.371)
      light(k, baySide * 1.454, 3.39, 0.58, 1.216)
      k.box(baySide * (body.width / 2 - 0.227), 2.524, 0.092, 0.073, 5.548, 0.075, iron)
    })
    k.at(wing.origin[0], wing.lift, wing.origin[1], yaw, () => {
      k.box(0, eaves / 2 - 0.269, -wing.depth / 2, wing.width, eaves + 0.538, wing.depth, stock)
      k.at(0, 0, (d / 2 - wing.depth) / 2, Math.PI / 2, () =>
        pitched(k, {
          w: wing.depth / 2 + d / 4,
          d: wing.width / 2,
          eaves,
          ridge: wing.ridge,
          wall: stock,
          finish: clay,
          over: 0.116,
          verge: 0.023,
          trim: iron,
        })
      )
      k.at(0, 0, -wing.depth, Math.PI, () => {
        light(k, -1.024, 0.091, 1.612, 2.084)
        light(k, 1.083, 3.113, 1.42, 1.444)
      })
    })
    screen(k, h.doors[i])
  })
}

// The first four fronts have an upper pair of lights backed by a
// Juliet guard and a narrower light over the door. The fifth turns.
export function gables(k: Kit, h: House, east = false) {
  const cream = 'stock:#fffce7:#d6c69f:0.49'
  h.roofs.forEach((r, i) => {
    const { origin, yaw, width, depth, eaves, ridge, lift } = r
    k.at(origin[0], lift, origin[1], yaw, () => {
      k.box(0, eaves / 2 - 0.336, -depth / 2, width, eaves + 0.672, depth, cream)
      k.at(0, 0, -depth / 2, Math.PI / 2, () =>
        pitched(k, {
          w: depth / 2,
          d: width / 2,
          eaves,
          ridge,
          wall: cream,
          finish: 'slate:#535856',
          over: 0.003,
          verge: 0.082,
          trim: iron,
        })
      )
      const w = east ? 0.814 : 1.494
      for (const j of [-1, 1]) {
        const x = j * 1.083
        light(k, x, 2.833, j < 0 ? 0.766 : w, 2.196)
        light(k, x, 5.651, j < 0 ? 0.766 : w, 2.091)
        if (!east && j > 0) {
          rail(k, x, 2.831, 1.596, 0.129)
          rail(k, x, 5.661, 1.596, 0.129)
        }
      }
      light(k, 1.078, 0.699, w, 1.467)
      k.box(width / 2 - 0.011, 4.027, 0.082, 0.083, 8.713, 0.112, iron)
      if (east) {
        light(k, -1.089, 0.679, 1.248, 1.482)
        k.at(width / 2, 0, -depth / 2, Math.PI / 2, () => {
          for (const x of [-2.915, -0.691]) {
            light(k, x, 2.833, 0.643, 2.121)
            light(k, x, 5.636, 0.667, 2.128)
          }
          light(k, -2.913, 0.639, 0.925, 1.502)
        })
      }
      k.at(0, 0, -depth, Math.PI, () => {
        for (const floor of [0.267, 3.153, 6.042]) light(k, 0.102, floor, 1.876, 1.526)
      })
    })
    screen(k, h.doors[i])
  })
}
