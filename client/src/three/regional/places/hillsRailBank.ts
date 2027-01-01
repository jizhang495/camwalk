import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { flange, railOverhead, web, wire } from '../railOverhead'
import {
  bank,
  bankYaw,
  lineYaw,
  masts,
  portal,
  shoulder,
  slope,
  span,
  steelYaw,
  track,
} from './plans/hillsRailBank'

// The railway side of Hills Road in Geograph 7171006. The bank flares
// away from the bridge. End the grass below the ground on all three
// exposed sides, short of the fence and the near leg of the portal.
function earth(k: Kit) {
  const sections = slope.map(([u, toe, top]): P3[] => [
    [u, k.ground(u, shoulder(u)) - 0.25, shoulder(u)],
    [u, top, shoulder(u)],
    [u, top - 0.17, 9.8],
    [u, k.ground(u, toe) - 0.23, toe],
  ])
  for (let i = 1; i < sections.length; i++) {
    const a = sections[i - 1],
      b = sections[i]
    for (let j = 1; j < a.length; j++)
      sheet(k, [a[j - 1], a[j], b[j], b[j - 1]], j === 1 ? 'aggregate:#635d4a' : 'grass:#767f40')
  }
  sheet(k, sections[0], 'grass:#747848')
  sheet(k, sections.at(-1)!.slice().reverse(), 'grass:#747848')
}

// A fine twig only a few pixels across. Taper its two-sided strip from
// root to tip, turning with the direction of each piece of an arch.
function twig(k: Kit, a: P3, b: P3, w: number, colour: string) {
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
  const edge = ([x, y, z]: P3, r: number): P3 => [x - Math.sin(angle) * r, y + Math.cos(angle) * r, z]
  const p = edge(a, w),
    q = edge(a, -w),
    r = edge(b, -0.65 * w),
    s = edge(b, 0.65 * w)
  k.tri(p, q, r, colour)
  k.tri(p, r, s, colour)
}

// Dry arching canes on top of the darker leafy mass.
function thorns(k: Kit) {
  const rand = rng(7171006)
  const briar = { ...foliage('#88973b'), light: 1.68 }
  for (let i = 0; i < 49; i++) {
    const u = 12.5 + (i % 17) * 1.08 + rand(0.4)
    const r = 7.78 + Math.floor(i / 17) * 1.65 + rand(0.67)
    const y = 15.1 - 0.03 * (u - 12) - Math.max(0, r - 9.7) * 0.36
    const height = u < 16 ? 1.92 : u > 19.2 ? 2.18 : 1.51
    leafyShrub(k, [u, y - 0.25, r], 2.02, height + rand(0.32), briar, {
      seed: i,
      cards: u < 22 ? 54 : 24,
      size: 0.55,
    })
  }
  for (let i = 0; i < 270; i++) {
    const u = 14.1 + rand(7.3),
      v = 7.72 + rand(3.5),
      y = 15.86 + rand(0.49) + (u < 16 || u > 19.3 ? 0.28 : 0) - Math.max(0, v - 10) * 0.17
    const reach = (i % 2 ? 1 : -1) * (0.23 + rand(0.71))
    const wood = ['#675643', '#c0b49b', '#857662', '#ddd4b2', '#68533b'][i % 5]
    const elbow: P3 = [u - 0.39 * reach, y - 0.14 - rand(0.29), v - 0.14]
    const tip: P3 = [u + 0.54 * reach, y - rand(0.18), v + 0.14]
    twig(k, [u - reach, y - 0.81, v - 0.31], elbow, 0.009, wood)
    twig(k, elbow, [u, y, v], 0.007, wood)
    twig(k, [u, y, v], tip, 0.006, wood)
    twig(k, tip, [u + reach, y - 0.1 - rand(0.5), v + 0.28], 0.004, wood)
    if (i % 3 !== 0) {
      const rise = 0.08 + rand(0.16),
        lean = reach * 0.28
      leafCard(
        k,
        (p, t) => [u + lean * t - rise * p * 0.35, y + rise * t + lean * p * 0.35, v + 0.08 * p],
        i % 4 ? '#d0e58e' : '#fbeb78',
        [0.88, 1.72]
      )
    }
  }
}

function shoots(k: Kit) {
  const rand = rng(41722)
  for (const [u, v, top, lean] of [
    [14.1, 11.7, 17.8, 0.3],
    [14.9, 11.3, 17.88, -0.11],
    [15.1, 11.8, 17.38, 0.75],
    [15.4, 10.6, 17.69, 0.19],
    [15.8, 11.1, 17.18, 0.4],
    [18.5, 11.6, 17.48, 0.18],
    [20.1, 11.3, 16.97, -0.3],
    [21, 11.85, 18.32, -0.5],
    [21.4, 11.7, 18.88, -1.61],
  ]) {
    const start = 15.47,
      sparse = u >= 21,
      thin = u > 18 && u < 19
    let last: P3 = [u, start, v]
    for (let i = 0; i < 14; i++) {
      const t = 0.18 + i * 0.062,
        x = u + lean * t + rand(0.05),
        y = start + (top - start) * t
      twig(k, last, [x, y, v], 0.014 - 0.01 * t, '#534629')
      last = [x, y, v]
      const side = i % 2 ? -1 : 1
      const length = (0.16 + rand(0.32)) * (1.41 - t) * (thin ? 0.34 : 1)
      const du = side * length,
        dr = rand(0.4) - 0.2,
        rise = 0.08 + rand(0.16)
      const end: P3 = [x + du, y + rise, v + dr]
      twig(k, last, end, 0.005, '#504026')
      if (sparse) twig(k, end, [x + du * 1.31, y + rise * 2, v + dr - 0.1], 0.003, '#61513f')
      const width = sparse ? 0.038 : thin ? 0.05 : 0.085
      leafCard(
        k,
        (p, q) => [x + du * q + p * width, y + rise * 1.25 * q - p * width * side, v + dr * q + p * width],
        i % 3 ? '#dbe676' : '#eef5b4',
        [0.75, 1.65]
      )
    }
  }
}

// Flanged legs and two diagonal braces beneath a level transverse beam.
function gantry(k: Kit) {
  const beam = 16.73
  k.box(span / 2, beam, 0, span + 0.6, 0.28, 0.16, web)
  for (const h of [-0.15, 0.15]) k.box(span / 2, beam + h, 0, span + 0.65, 0.03, 0.38, flange)
  for (const u of [0, span]) {
    const base = k.ground(u, 0) - 0.18,
      h = beam - 0.165 - base
    k.box(u, base + h / 2, 0, 0.45, h, 0.095, web)
    k.box(u, base + 0.28, 0, 0.57, 0.56, 0.68, 'castConcrete:#a49f92')
    for (const side of [-1, 1]) {
      k.box(u + 0.215 * side, base + h / 2, 0, 0.041, h, 0.41, flange)
      const reach = u === 0 ? 1.7 : -1.7
      k.rod(u, beam - 1.93, side * 0.145, u + reach, beam - 0.135, side * 0.145, 0.067, web, 4)
    }
    k.box(u, beam - 0.22, 0, 0.57, 0.1, 0.52, flange)
  }
}

// The first contact wire hangs from the portal over the outer line.
function overhead(k: Kit) {
  const [x, z] = portal(13, 0)
  const contact: P3 = [x, 16.12, z]
  k.rod(x, 16.57, z, ...contact, 0.047, wire, 6)
  railOverhead(
    k,
    masts.map((u) => ({ foot: track(u, 2.9), yaw: lineYaw, height: 8.8 })),
    contact
  )
}

function verge(k: Kit) {
  const rand = rng(89356187)
  const leaves = foliage('#536b34')
  // Patches of ivy hang over the rail fence, with a looser toe of grass.
  for (let i = 0; i < 73; i++) {
    const u = 2.4 + i * 0.94 + rand(0.52)
    const [x, z] = track(u, 3.42 + rand(1.16))
    const foot: P3 = [x, k.ground(x, z) - 0.05, z]
    clump(k, foot, 0.18 + rand(0.3), 0.94, '#9d9850', { seed: i, cards: 4 })
    if (Math.sin(u * 0.46) + rand() < 0.22) continue
    const [a, b] = track(u, 2.84 + rand(0.26))
    leafyShrub(k, [a, k.ground(a, b), b], 1.4, 0.7 + rand(0.87), leaves, {
      seed: i,
      cards: 19,
      sides: 5,
    })
  }
}

export default {
  *paint(k) {
    for (const step of [earth, thorns, shoots]) {
      const [x, z] = bank(0, 0)
      absolute(k, () => k.at(x, 0, z, bankYaw, () => step(k)))
      yield
    }
    const [x, z] = portal(0, 0)
    absolute(k, () => k.at(x, 0, z, steelYaw, () => gantry(k)))
    yield
    absolute(k, () => overhead(k))
    yield
    absolute(k, () => verge(k))
  },
} satisfies Place
