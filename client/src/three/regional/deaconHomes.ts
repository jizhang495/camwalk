import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import type { Kit } from '../kit'
import { kitchen } from './anchorKitchen'
import { coat } from './homeFinish'
import { ploughBack, ploughFront, ploughWall } from './ploughmanHouses'
import { ploughRoof } from './ploughmanRoofs'
import { metal } from './railwayLights'
import { opening, pipe } from './renardLights'
import type { House } from './deaconPlots'

const red = coat('brick:#ae6146:#b49c89:0.42')
const russet = coat('brick:#a2614b:#ceb497:0.47')
const buff = coat('gault:#c8ae79:#decb9c:0.48')

// Slatted shutters at 48 are set just behind the black intermediate
// casement rail. More light passes between the ground-floor slats.
function shutters(k: Kit, w: number) {
  for (const x of [w * 0.325, w * 0.679]) {
    const study = x > w / 2
    for (const j of study ? [-1, 0, 1] : [0, 1]) {
      const low = j === -1 ? 0.928 : 2.951 + 2.681 * j,
        top = j === -1 ? 2.211 : 4.979 + 2.681 * j
      const num = j < 0 ? 10 : 15
      panel(k, x, (low + top) / 2, -0.107, 0.775, top - low, 'glass:#999c98')
      for (let i = 0; i < num; i++) {
        const y = low + ((i + 0.5) * (top - low)) / num
        panel(k, x, y, -0.104, 0.752, ((top - low) / num) * (j < 0 ? 0.581 : 0.755), 'glass:#d6d3cb')
      }
      panel(k, x, (low + top) / 2, -0.1, 0.041, top - low, 'glass:#d0d2cc')
    }
  }
}

function charger(k: Kit, x: number) {
  k.box(x, 1.189, 0.073, 0.199, 0.301, 0.134, metal)
  panel(k, x, 1.217, 0.144, 0.166, 0.192, 'metal:#181c22')
  panel(k, x, 1.274, 0.149, 0.077, 0.009, '#8db1be')
  k.rod(x, 1.119, 0.089, x - 0.101, 0.683, 0.109, 0.017, metal, 5)
  for (let i = 0; i < 13; i++) {
    const a = (2 * Math.PI * i) / 13,
      b = (2 * Math.PI * (i + 1)) / 13
    k.rod(
      x + 0.129 * Math.cos(a),
      0.451 + 0.339 * Math.sin(a),
      0.106,
      x + 0.129 * Math.cos(b),
      0.451 + 0.339 * Math.sin(b),
      0.106,
      0.014,
      metal,
      5
    )
  }
}

export function deaconHouse(k: Kit, f: Feature, house: House) {
  const { n, pair, right } = house
  const p = pair ? [...f.points.slice(1), f.points[0]] : house.ring
  const [a, b, c, d] = p
  const high = pair ? 5.409 : 7.927,
    ridge = pair ? 7.671 : 10.142
  const peak = pair ? undefined : ridge
  const pale = [12, 14, 15, 24, 25, 26, 35, 52].includes(n)
  const brick = pale ? buff : n % 3 ? red : russet
  // Collectors appear on alternate side slopes, including the pitch
  // just beyond the study house. Neither paired front has an array.
  const panels = [5, 9, 28, 32, 40, 44, 50].includes(n)
  ploughRoof(k, n === 5 || n === 9 ? [c, d, a, b] : p, high, ridge, !pair, panels ? 4 : 0)
  edge(k, a, b, (w) => {
    ploughFront(k, w, brick, n, right, high, pair, peak)
    if (n === 48) shutters(k, w)
  })
  edge(k, c, d, (w) => {
    if (n === 12) kitchen(k, w, brick, high, ridge)
    else ploughBack(k, w, brick, n, right, high, pair, peak)
  })
  function side(w: number, left: boolean) {
    const terminal = n === 15 || n === 25 || n === 35
    const bathroom = !pair && n >= 14 && n !== 50 && (!left || terminal)
    const holes = bathroom
      ? [1, 2].map((j) => opening(w * (left ? 0.442 : 0.558), 0.612, 2.681 * j + 1.175, 2.681 * j + 2.162))
      : []
    if (terminal) holes.push(opening(w * (left ? 0.442 : 0.558), 0.552, 1.171, 2.156))
    ploughWall(k, w, high, brick, holes, n + 2, pair ? ridge : undefined)
    if (!pair) pipe(k, left ? w - 0.119 : 0.119, high)
    if ((left === right || pair) && n >= 14) {
      for (let i = 0; i < 2; i++) {
        const x = left ? w - 0.461 - i * 0.467 : 0.461 + i * 0.467
        k.box(x, 0.913, 0.053, 0.426, 0.566, 0.129, metal)
        panel(k, x, 0.927, 0.123, 0.359, 0.508, 'metal:#45454a')
      }
      if (!left && (n === 48 || n === 42)) charger(k, w * 0.576)
    }
  }
  if (!pair || right) edge(k, b, c, (w) => side(w, false))
  if (!pair || !right) edge(k, d, a, (w) => side(w, true))
}
