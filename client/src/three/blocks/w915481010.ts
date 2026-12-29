import type { Kit } from '../kit'
import { blockPlans, type Wall } from '../regional/homeBlockPlan'
import type { Point } from '../regional/homeFinish'
import type { Hole } from '../regional/homeFronts'
import { between } from '../regional/homeModern'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Mr Ignavy, Homerton College sports ground, 17 April 2022.
// https://www.geograph.org.uk/photo/7172048
// The street plan w915481009 provides both intersecting roofs and
// the recessed openings. The gable ends weather darker than the yard.
const ends = ['#42332b', '#483930', '#4f4036', '#46352a', '#534239']
const yard = ['#7f492e', '#724128', '#895434', '#734228', '#804c31']
const pale = '#d9d9ce'
const iron = 'enamel:#383b3a'

// About 150 mm of each board shows. Cut the running laps back at the
// reveals and rake the ends under the verge. V follows the timber grain.
function boards(k: Kit, wall: Wall, w: number, eaves: number, datum: number) {
  const edge = wall.source[0]
  const gable = edge === 2 || edge === 5
  const tones = gable ? ends : yard
  const holes: Hole[] = wall.openings.map(({ x, w, low, top, deep, lights, letter }) => {
    const entry = /[LdG]/.test(letter)
    const step = k.scope === 'district' ? k.ground(x, 0.4) - datum + 0.06 : 0.03
    return {
      kind: entry ? 'door' : 'window',
      x,
      w: w + 0.024,
      low: entry ? -1 : low - 0.047,
      top: top + (entry ? step : 0) + 0.015,
      lights,
      deep,
    }
  })
  const inset = (y: number) => (gable ? Math.max(0, ((y - eaves + 0.108) * w) / (2 * (5.8 - eaves))) : 0)
  const limit = gable ? 5.68 : eaves - 0.095
  for (let i = 0; ; i++) {
    const low = 0.105 + i * 0.151
    const top = Math.min(low + 0.138, limit)
    if (top <= low + 0.014) break
    const a = inset(low)
    const b = inset(top)
    const finish = 'weatheredOak:' + tones[(i + edge) % tones.length]
    for (const [l, r] of between(a, w - a, low, top, holes)) {
      const [u, v] = [Math.max(l, b), Math.min(r, w - b)]
      if (v < u + 0.002) continue
      const A: Point = [l, low, 0.047]
      const B: Point = [r, low, 0.047]
      const C: Point = [v, top, 0.021]
      const D: Point = [u, top, 0.021]
      k.tri(
        A,
        B,
        C,
        finish,
        [
          [-low, l],
          [-low, r],
          [-top, v],
        ],
        [1, 1, 0.71]
      )
      k.tri(
        A,
        C,
        D,
        finish,
        [
          [-low, l],
          [-top, v],
          [-top, u],
        ],
        [1, 0.71, 0.71]
      )
    }
  }
  for (const x of [0.035, w - 0.035]) k.box(x, eaves / 2 - 0.045, 0.025, 0.084, eaves - 0.06, 0.064, tones[1])
  if (!gable) return
  for (const { x, w, low, top, floor } of wall.openings) {
    if (!floor) continue
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 + 0.025), (low + top) / 2, 0.028, 0.062, top - low + 0.1, 0.092, pale)
    k.box(x, (low + top) / 2, -0.043, w - 0.042, 0.061, 0.051, pale)
    k.box(x, top + 0.05, 0.051, w + 0.216, 0.095, 0.147, '#6d6355')
    k.box(x, low - 0.035, 0.057, w + 0.188, 0.076, 0.16, pale)
  }
}

// Use the western wall of the short wing as datum, matching the second
// roof bar. The eastern pitch falls away from the ridge towards the yard.
function rooflights(k: Kit, width: number, eaves: number) {
  const span = 8.5
  const slope = (5.8 - eaves) / (span / 2)
  const pitch = -Math.atan(slope)
  const depth = 2.39
  const y = eaves + depth * slope
  const z = depth - span
  for (const d of [2.75, 6.2]) {
    const x = width - d
    k.box(x, y + 0.047, z, 0.875, 0.085, 1.244, 'metal:#464747', pitch)
    k.box(x, y + 0.104, z, 0.771, 0.031, 1.116, d < 3 ? 'glass:#607988' : 'glass:#8399a0', pitch)
    k.box(x, y - 0.219, z - 0.462, 0.91, 0.041, 0.112, 'metal:#aaa9a0', pitch)
  }
}

function lamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.103, 0.23, 0.192, 0.161, iron, 0.19)
  k.box(x, y - 0.029, 0.181, 0.175, 0.118, 0.045, '#e3dfd2', 0.19)
}

// White gutters and the first downpipe come from the shared roof.
// Join the outlet to that pipe, and collect the far end of the long run.
function outlet(k: Kit, x: number, eaves: number, pipe = false) {
  k.box(x, eaves - 0.164, 0.154, 0.162, 0.149, 0.161, pale)
  k.rod(x, eaves - 0.17, 0.157, x, eaves - 0.348, 0.064, 0.041, pale, 6)
  if (pipe) k.cyl(x, eaves / 2 - 0.28, 0.075, 0.042, 0.042, eaves - 0.09, pale, 7)
  for (const y of [0.37, 2.25]) k.box(x, y, 0.075, 0.117, 0.039, 0.106, '#b3b3aa')
}

export default {
  id: 'w915481010',
  name: 'Timber building beside Homerton College sports ground',
  view: [1037.72, 2120.59, 1008.47, 2099.32, 3.64],
  extra(k, site, eaves) {
    const plan = blockPlans.get(site.id)!
    if (plan.far) return
    const p = site.points
    along(k, p[4], p[5], (w) => rooflights(k, w, eaves))
    for (const i of [0, 1, 2, 5]) {
      const wall = plan.volumes[0].walls.find((a) => a.kind === 'outer' && a.source.includes(i))!
      along(k, p[i], p[(i + 1) % p.length], (w) => {
        boards(k, wall, w, eaves, plan.datum)
        if (i === 5) lamp(k, 1.52, 2.16)
        if (i === 0 || i === 1) {
          outlet(k, 0.14, eaves)
          lamp(k, i === 0 ? 0.96 : 11.28, 2.42)
        }
        if (i === 1) {
          outlet(k, w - 0.16, eaves, true)
          lamp(k, w - 0.37, 2.54)
        }
      })
    }
  },
} satisfies BuildingDetail
