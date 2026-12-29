import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, panel, sheet, type Point } from './homeFinish'
import { along } from './wallFrame'

// John Sutton, Blinco Grove, 23 January 2025. The local axes follow
// the edges of w172265143. The ridge fittings use the office datum.
// https://www.geograph.org.uk/photo/7962942
const white = '#f0f1e9'
const lead = 'metal:#878b8d'
const iron = '#24282c'
const panes = ['glass:#798a87', 'glass:#687879', 'glass:#86918d', 'glass:#677470']

// A pair of sashes in each light. Carry the painted head in short
// segments under a shallow gauged arch. The occasional darker top pane
// and the broad meeting rails are visible even from across the road.
function windowBank(k: Kit, x: number, w: number, sill: number, top: number, n: number, seed: number, bow = 0) {
  const left = x - w / 2
  const wide = w / n
  const height = top - sill
  const rail = sill + height * (bow ? 0.675 : 0.58)
  const arch = (t: number) => top + bow * 4 * t * (1 - t)
  k.box(x, sill - 0.064, 0.083, w + 0.2, 0.112, 0.202, 'stone:#b7ad94')
  k.box(x, sill - 0.131, 0.039, w + 0.105, 0.025, 0.094, '#665d50')
  for (let i = 0; i <= n; i++) {
    const a = left + wide * i
    const high = arch(i / n)
    if (!i || i === n) k.box(a, (sill + high) / 2, 0.049, 0.147, high - sill, 0.118, '#564f45')
    k.box(a, (sill + high) / 2, 0.109, 0.079, high - sill, 0.077, white)
    if (i === n) break
    const b = a + wide
    const next = arch((i + 1) / n)
    const middle = (a + b) / 2
    sheet(k, a, b, sill, rail, 0.046, panes[(seed + i) % panes.length])
    const tint = panes[(seed + 1 + i) % panes.length]
    k.tri([a, rail, 0.038], [b, rail, 0.038], [b, next, 0.038], tint)
    k.tri([a, rail, 0.038], [b, next, 0.038], [a, high, 0.038], tint)
    const angle = Math.atan2(next - high, wide)
    const y = (high + next) / 2
    const run = Math.hypot(next - high, wide)
    k.box(middle, y + 0.047, 0.043, run + 0.01, 0.1, 0.119, '#766b53', 0, 0, angle)
    k.box(middle, y - 0.023, 0.103, run + 0.01, 0.066, 0.074, white, 0, 0, angle)
    sheet(k, middle - 0.013, middle + 0.013, sill, y - 0.039, 0.077, white)
  }
  k.box(x, rail, 0.107, w, 0.076, 0.096, white)
  k.box(x, sill + 0.032, 0.111, w, 0.069, 0.115, white)
  const lower = bow ? [1 / 3, 2 / 3] : [0.5]
  for (const y of [...lower.map((t) => sill + (rail - sill) * t), rail + (top - rail) * 0.5])
    sheet(k, left, left + w, y - 0.016, y + 0.016, 0.084, white)
}

function downpipe(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2 - 0.18, 0.127, 0.053, 0.053, h, iron, 8)
  k.rod(x, h - 0.21, 0.127, x, h - 0.055, 0.25, 0.055, iron, 8)
  k.box(x, h - 0.029, 0.237, 0.21, 0.155, 0.234, iron)
  for (const y of [0.33, h - 0.62]) k.box(x, y, 0.101, 0.129, 0.04, 0.173, '#393932')
}

function fronts(k: Kit, w: number) {
  const pitch = 19.64 / 3
  const run = pitch / 2
  const bottom = 3.7
  const rise = 7.55 - bottom
  const angle = Math.atan2(rise, run)
  const length = Math.hypot(run, rise)
  panel(k, 0, w, -0.2, 0.67, 0.024, coat('gault:#887451:#968365:0.95'))
  k.box(w / 2, 0.64, 0.069, w, 0.079, 0.154, '#77634a')
  for (let i = 0; i < 3; i++) {
    const x = run + i * pitch
    // The east slope continues over the re-entrant corner behind the hip.
    for (const s of [-1, 1]) {
      const u = x + (s * run) / 2
      const y = bottom + rise / 2
      // The exposed top of the eastern return reaches 0.35 m out
      // above the hip. Carry the white rake past that change of wall.
      const out = i === 2 && s > 0 ? 0.451 : 0.299
      k.box(u, y - 0.097, (out + 0.072) / 2, length + 0.064, 0.184, out - 0.072, white, 0, 0, -s * angle)
      k.box(u, y - 0.216, out - 0.026, length, 0.039, 0.074, '#c9ccc1', 0, 0, -s * angle)
      for (const t of [0.35, 0.71])
        k.box(x + s * run * t, 7.55 - rise * t - 0.28, out / 2, 0.133, 0.115, out + 0.015, '#c0beb2')
    }
    k.box(x, 6.33, 0.047, 0.305, 0.653, 0.113, '#303234')
    for (let j = 0; j < 6; j++) k.box(x, 6.056 + j * 0.105, 0.102, 0.277, 0.054, 0.058, '#555656', 0.26)
    windowBank(k, x - 2.1, 0.97, 0.82, 3.42, 2, i, 0.056)
    windowBank(k, x, 1.57, 0.82, 4.54, 3, i + 3, 0.098)
    if (i < 2) {
      windowBank(k, x + 2.1, 0.97, 0.82, 3.42, 2, i + 2, 0.056)
      downpipe(k, x + run, bottom)
    } else {
      // Only a narrow light fits beside the return into the small room.
      windowBank(k, w - 0.32, 0.395, 0.82, 3.42, 1, 2, 0.025)
    }
  }
}

function lantern(k: Kit) {
  const cream = '#e1dbc4'
  k.cyl(0, 7.54, 0, 0.393, 0.549, 1.31, cream, 8)
  k.cyl(0, 8.497, 0, 0.337, 0.337, 0.699, '#9d9986', 8)
  for (let i = 0; i < 8; i++) {
    const turn = (i * Math.PI) / 4
    k.box(0.332 * Math.sin(turn), 8.51, 0.332 * Math.cos(turn), 0.081, 0.726, 0.091, white, 0, turn)
  }
  for (const y of [8.155, 8.844]) k.cyl(0, y, 0, 0.441, 0.425, 0.092, cream, 8)
  k.cyl(0, 8.937, 0, 0.552, 0.532, 0.109, iron, 8)
  k.cyl(0, 9.089, 0, 0.15, 0.553, 0.206, lead, 8)
  k.rod(0, 9.16, 0, 0, 9.94, 0, 0.026, iron, 6)
}

// The open gate path ends on the axis of the lower bank. Preserve
// access and divide the glazed leaves to match the two lights above
// the fence. Neither the lower panels nor the plaque text is legible.
function smallRoom(k: Kit, sill: number) {
  const plinth = coat('gault:#887451:#968365:0.95')
  const head = 2.18
  windowBank(k, 0.57, 0.48, 0.63, head, 1, 2)
  windowBank(k, 6.17, 0.97, 0.63, head, 2, 1)
  for (const y of [1.35, 1.77]) k.box(4.53, y, 0.06, 0.29, 0.217, 0.057, 'enamel:#30496a')
  k.box(1.54, 1.018, 0.057, 0.56, 0.653, 0.069, 'enamel:#323a37')
  const x = 3.47
  for (const [a, b] of [
    [0, x - 0.62],
    [x + 0.62, 7],
  ]) {
    panel(k, a, b, -0.2, 0.53, 0.022, plinth)
    k.box((a + b) / 2, 0.51, 0.045, b - a, 0.07, 0.114, '#73614a')
  }
  k.box(x, sill - 0.048, 0.063, 1.38, 0.134, 0.175, 'stone:#aaa390')
  k.box(x, (sill + head) / 2, 0.046, 1.25, head - sill, 0.11, white)
  for (const s of [-1, 1]) {
    const u = x + s * 0.29
    sheet(k, u - 0.246, u + 0.246, 0.63, head - 0.07, 0.107, s > 0 ? panes[1] : panes[3])
    k.box(u, 1.37, 0.126, 0.032, 1.49, 0.029, white)
    for (const y of [1.06, 1.53, 1.836]) k.box(u, y, 0.132, 0.5, y === 1.53 ? 0.074 : 0.032, 0.041, white)
    k.box(x + s * 0.061, 0.977, 0.161, 0.023, 0.201, 0.063, lead)
    k.box(u, (sill + 0.59) / 2, 0.11, 0.483, 0.44 - sill, 0.04, '#d9d8cc')
  }
  k.box(3.5, 2.278, 0.234, 7.46, 0.128, 0.213, iron)
  downpipe(k, 5.112, 2.302)
}

// The short east return is blind beside the rainwater pipe. A pale
// flush cupboard with a darker frame catches light above the rail.
function returnWall(k: Kit, w: number) {
  panel(k, 0, w, -0.2, 0.53, 0.022, coat('gault:#887451:#968365:0.95'))
  k.box(w / 2, 0.51, 0.045, w, 0.07, 0.114, '#73614a')
  k.box(0.96, 1.06, 0.044, 0.97, 0.92, 0.124, '#686255')
  k.box(0.96, 1.06, 0.113, 0.894, 0.856, 0.057, 'enamel:#c1bdae')
  k.box(1.316, 1.06, 0.15, 0.037, 0.13, 0.042, iron)
  k.box(1.354, 2.437, 0.231, 3.16, 0.122, 0.207, iron)
}

// Fold the flashing onto both roof planes. The front slope runs
// 1.685 m to the eaves, the side 3.64 m for the same 2.07 m fall.
function hipRoll(k: Kit, side: number) {
  const x = 62.13 + 3.64 * side
  const apex: Point = [62.13, 4.714, 3.785]
  const foot: Point = [x, 2.644, 5.47]
  const front: Point = [x - side * 0.32, 2.644, 5.47]
  const end: Point = [x, 2.644, 5.304]
  const fold = (a: Point, b: Point) => (side > 0 ? k.tri(apex, a, b, lead) : k.tri(apex, b, a, lead))
  fold([62.13, 4.532, 3.933], front)
  fold(front, foot)
  fold(foot, end)
  fold(end, [62.13, 4.714, 3.645])
  k.rod(62.13, 4.771, 3.785, x, 2.701, 5.47, 0.065, 'metal:#abb0b1', 7)
}

export function morleyClassrooms(k: Kit, site: Feature) {
  const p = site.points
  along(k, p[10], p[11], (w) => fronts(k, w))
  along(k, p[12], p[13], () => {
    const sill = k.scope === 'district' ? k.ground(3.47, 0.077) - foundationLevel(site) : 0
    smallRoom(k, sill)
  })
  along(k, p[13], p[14], (w) => returnWall(k, w))
  along(k, p[6], p[7], () => {
    k.at(56.976, 0, -2.4, 0, () => lantern(k))
    for (const s of [-1, 1]) hipRoll(k, s)
    k.cyl(62.13, 4.822, 3.785, 0.048, 0.069, 0.331, lead, 8)
    k.cyl(62.13, 5.026, 3.785, 0.063, 0.082, 0.096, iron, 8)
  })
}
