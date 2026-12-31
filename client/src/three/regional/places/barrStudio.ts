import { rigid, type Kit } from '../../kit'
import { lights, opening } from '../gwydirParts'
import { sheet } from '../homeFinish'
import { rooflight } from '../norfolkCorners'
import { gardenWall, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import { at, depth, hedge, roof, wall, width, yaw } from './plans/barrStudio'

// Barr Architects, The Studio, Newnham Croft Street. Mr Ignavy's
// 2 August 2024 photograph shows the single-storey charcoal frontage,
// the recessed opening, the side grille and the tall garden hedge.
// https://www.geograph.org.uk/photo/7937201
const brick = 'paintedStock:#4a525a',
  trim = 'metal:#32383e',
  birch = '#d1b689'
const mid = width / 2,
  pier = 0.356,
  floor = 0.095,
  top = 2.156

function shell(k: Kit) {
  k.box(mid, floor - 0.161, -depth / 2, width, 0.322, depth, '#8c8070')
  for (const x of [0.105, width - 0.105]) k.box(x, roof / 2, -depth / 2, 0.21, roof, depth - 0.444, brick)
  k.box(mid, roof / 2, 0.111 - depth, width, roof, 0.222, brick)
  k.box(mid, roof - 0.082, -depth / 2, width - 0.42, 0.164, depth - 0.444, '#756f68')
  k.box(mid, 2.839, -0.137, width, 0.212, 0.274, brick)
  k.box(mid, 2.967, -0.122, width + 0.068, 0.053, 0.336, trim)
  for (const x of [pier / 2, width - pier / 2]) k.box(x, top / 2, -0.111, pier, top, 0.222, brick)
  k.box(mid, (top + roof) / 2, -0.111, width, roof - top, 0.222, brick)

  const door = opening(pier + 0.479, 0.958, floor, top, 0.174)
  const left = pier + door.w,
    right = width - pier
  const glazing = opening((left + right) / 2, right - left, floor, top, 0.163)
  lights(k, glazing, { frame: trim, parts: 1, glass: 'plateGlass:#8fa5ac' })
  // Grey timber door leaf, recessed beside the larger north light.
  lights(k, door, { frame: trim, parts: 1, glass: '#74787a' })
  for (let i = 1; i < 6; i++) {
    const x = door.x + (i - 3) * 0.143
    sheet(k, x - 0.004, x + 0.004, floor + 0.06, top - 0.06, -0.163, '#545960')
  }
  k.box(left - 0.131, 1.072, -0.117, 0.023, 0.377, 0.106, 'metal:#bebebe')
  k.box(width, 2.263, -0.641, 0.029, 0.46, 0.712, '#161c1e')
  for (let i = 0; i < 7; i++)
    k.box(width + 0.031, 2.071 + i * 0.064, -0.641, 0.056, 0.026, 0.68, '#99978b', 0, 0, -0.327)
  k.box(mid, roof + 0.067, -2.436, 1.69, 0.134, 1.092, trim)
  rooflight(k, mid, roof + 0.1, -2.436, 1.744, 1.151, 0.091)
}

// The practice describes birch ply presentation boards and the rooflight.
// The furniture positions and the drawings on the boards are estimates.
// https://www.barrarchitects.net/portfolio-3/studio
function workroom(k: Kit) {
  const back = 0.247 - depth
  k.box(mid, 1.243, back, width - 0.418, 2.486, 0.05, birch)
  for (const side of [-1, 1]) {
    const x = mid + side * (mid - 0.223)
    k.box(x, 1.254, -depth / 2, 0.026, 2.508, depth - 0.43, birch)
    for (let i = 1; i < 4; i++) k.box(x - side * 0.015, 1.255, -0.227 - i * 1.2, 0.007, 2.501, 0.01, '#8d7353')
  }
  // Pinned sheets and a strip of warm light above the worktable.
  for (const x of [0.862, 1.791, 2.691]) {
    sheet(k, x - 0.389, x + 0.389, 1.103, 1.647, back + 0.029, '#f0ead9')
    for (const y of [1.249, 1.377, 1.503]) sheet(k, x - 0.26, x + 0.26, y, y + 0.013, back + 0.033, '#8b8980')
    for (const dx of [-0.21, 0, 0.223])
      sheet(k, x + dx - 0.006, x + dx + 0.006, 1.249, 1.504, back + 0.034, '#827977')
  }
  k.box(mid, 2.455, -2.436, 1.535, 0.038, 1.024, '!#fff8e5')
  k.box(2.252, 0.762, -2.48, 1.512, 0.062, 2.137, '#e0c291')
  for (const x of [1.594, 2.91]) for (const z of [-1.536, -3.411]) k.box(x, 0.365, z, 0.056, 0.73, 0.056, trim)
  k.box(2.285, 0.807, -1.848, 0.835, 0.026, 0.493, '#eceae0', 0, 0.089)
  for (const [x, h] of [
    [2, 0.152],
    [2.198, 0.263],
    [2.422, 0.203],
  ])
    k.box(x, 0.82 + h / 2, -1.862, 0.184, h, 0.275, '#fcf6df')
  k.box(2.6, 0.886, -3.126, 0.053, 0.19, 0.071, trim)
  k.box(2.6, 1.158, -3.126, 0.684, 0.415, 0.056, trim, 0, -0.212)
  k.box(2.593, 1.158, -3.096, 0.63, 0.355, 0.012, '#65848d', 0, -0.212)
}

export default {
  *paint(k) {
    const [x, z] = at(0, 0)
    rigid(k, k.ground(...at(mid, 0)), () =>
      k.at(x, 0, z, yaw, () => {
        shell(k)
        k.at(0, floor, 0, 0, () => workroom(k))
      })
    )
    yield
    // Carry the threshold across the old garage apron to the pavement.
    pave(k, [at(0, -0.02), at(0, 1.21), at(width, 1.208), at(width, -0.02)], 0.014, 'pavers:#aaa59c')
    gardenWall(k, wall, 1.409, 'stock:#c3aa89', 'stone:#ab977e', 0.213)
    thicket(k, hedge, 0.732, 2.705, { sprays: 92, size: 0.259, rough: 0.129 })
  },
} satisfies Place
