import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat, door, flightOf, onWall, panel, railings, roof, skew, stack, type Look, type Sash } from '../regional/causewayParts' // prettier-ignore
import { course } from '../regional/defrevilleParts'
import { black, elevation, house, land, pipe, plainDoor, skylight, slate, stand, welsh, white, type Pane } from '../regional/parsonageParts' // prettier-ignore
import { area, evergreen, six, south } from '../regional/parsonagePlan'
import { shrub } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// 6 to 16 Parsonage Street: the old houses Nos. 6 and 8 between two infills. The new houses
// follow the height survey and an aerial photograph, and their fronts are estimates.
const soot = coat('gault:#8f7e66'),
  gauged = coat('gault:#a8926f'),
  old: Look = { brick: soot, red: gauged, stone: '#e9e6dc', frame: white },
  warm = coat('gault:#b48f63'),
  mixed = coat('brick:#9a7354'),
  clay = coat('brick:#a5563c'),
  infill: Look = { brick: warm, red: clay, stone: '#cfc6b2', frame: white },
  end: Look = { brick: mixed, red: clay, stone: '#cfc6b2', frame: white }
const deep = 9,
  joints = [0, 4.64, 9.28, 13.92, 18.56, 23.2]

/** Nos. 6 and 8: small-paned sashes in white reveals under gauged heads. */
function oldPair(k: Kit, b: Feature, g: (u: number, v: number) => number) {
  const [a, c] = [23.2, 33.4],
    lift = g(28.4, -0.3)
  stand(k, south, lift, () => {
    const foot = [g(27.3, -0.2) - lift + 0.06, g(six.door, -0.2) - lift + six.steps * six.rise]
    const sashes: Sash[] = [
      ...[1.35, 6.5].map((x): Sash => ({ x, w: 1.02, low: 0.95, top: 2.75, cols: 3, rows: 2, head: 'none' })),
      ...[1.35, 4.1, 6.5, 9.3].map((x): Sash => ({ x, w: 1.02, low: 3.65, top: 5.2, cols: 3, rows: 2, head: 'none' })), // prettier-ignore
    ]
    const ways = [
      { x: 4.1, w: 0.98, foot: foot[0], top: 2.62, deep: 0.16 },
      { x: six.door - a, w: 0.98, foot: foot[1], top: 2.85, deep: 0.16 },
    ]
    elevation(k, [a, 0], [c, 0], 5.7, old, {
      base: -1,
      sashes,
      doors: ways,
      more: (w) => {
        for (const { x, w: wide, low, top } of sashes) {
          // White painted reveals show round every sash.
          for (const s of [-1, 1]) k.box(x + s * (wide / 2 + 0.045), (low + top) / 2, 0.004, 0.09, top - low, 0.03, '#ebe8e0') // prettier-ignore
          k.box(x, top + 0.035, 0.004, wide + 0.18, 0.07, 0.03, '#ebe8e0')
          skew(k, x, top + 0.07, wide + 0.18, gauged, 0.26, 0.1, 0.014)
        }
        for (const { x, w: wide, top } of ways) skew(k, x, top, wide + 0.1, gauged, 0.27, 0.1, 0.014)
        door(k, { x: ways[0].x, w: 0.98, foot: foot[0], top: 2.22, light: 0.38, paint: '#1d1f22', z: -0.13, frame: white }) // prettier-ignore
        k.box(ways[0].x, 2.42, -0.07, 0.03, 0.34, 0.05, white)
        door(k, { x: ways[1].x, w: 0.98, foot: foot[1], top: 2.5, light: 0.33, paint: '#26344c', z: -0.13, frame: white }) // prettier-ignore
        // Light of the basement of No. 6 and the vents of No. 8.
        k.box(6.5, 0.28, 0.004, 1, 0.42, 0.03, '#d9d5ca')
        k.box(6.5, 0.28, 0.022, 0.88, 0.3, 0.02, 'glass:#2c3440')
        for (const s of [-0.22, 0, 0.22]) k.box(6.5 + s, 0.28, 0.036, 0.02, 0.32, 0.02, black)
        panel(k, 0, 3.6, -1, 0.3, 0.012, coat('gault:#6d614f'))
        for (const x of [0.12, 5.2]) pipe(k, x, 5.55, 0)
        // Eaves cornice in two plain courses.
        k.box(w / 2, 5.5, 0.02, w, 0.09, 0.07, soot.tint)
        k.box(w / 2, 5.6, 0.04, w, 0.09, 0.11, soot.tint)
        // Hood of No. 6: a small tent of lead on two iron posts, with trellis sides.
        const x = ways[1].x,
          top = 3.05
        for (const s of [-1, 1]) {
          k.rod(x + s * 0.62, foot[1] - 0.6, six.post, x + s * 0.62, top, six.post, 0.022, black, 6)
          k.box(x + s * 0.62, top, six.post / 2, 0.03, 0.03, six.post, black)
          for (const z of [0.2, 0.46]) k.box(x + s * 0.62, top - 0.14, z, 0.014, 0.26, 0.014, black)
        }
        const [l, r, z] = [x - 0.72, x + 0.72, six.post + 0.1]
        const roofing = 'matte:#6d7478'
        k.tri([l, top + 0.02, z], [r, top + 0.02, z], [r - 0.5, top + 0.52, 0], roofing)
        k.tri([l, top + 0.02, z], [r - 0.5, top + 0.52, 0], [l + 0.5, top + 0.52, 0], roofing)
        k.tri([l, top + 0.02, 0], [l, top + 0.02, z], [l + 0.5, top + 0.52, 0], roofing)
        k.tri([r, top + 0.02, z], [r, top + 0.02, 0], [r - 0.5, top + 0.52, 0], roofing)
        k.box(x, top - 0.02, z, 1.48, 0.09, 0.03, '#4c5256')
        for (const s of [-1, 1]) k.box(x + s * 0.735, top - 0.02, z / 2, 0.03, 0.09, z, '#4c5256')
        for (let i = 0; i < 9; i++) k.box(x - 0.66 + i * 0.165, top - 0.1, z, 0.08, 0.08, 0.02, '#4c5256', 0, 0, Math.PI / 4) // prettier-ignore
      },
    })
    onWall(k, [0, 0], [40, 0], () => {
      flightOf(k, { x: six.door, half: six.half, steps: six.steps, rise: six.rise, going: six.going, landing: six.landing }, 'stone:#b5ad9e', 'stone:#97907f', g(six.door, -0.5) - lift) // prettier-ignore
      const y = g(six.door, -0.6) - lift
      for (const s of [-1, 1]) {
        const x = six.door + s * (six.half + 0.05)
        k.rod(x, y, 1.02, x, y + 0.98, 1.02, 0.018, black, 6)
        k.rod(x, y + 0.98, 1.02, x, y + 1.45, 0.05, 0.018, black, 6)
        k.rod(x, y + 0.5, 1.02, x, y + 0.97, 0.05, 0.012, black, 6)
      }
      railings(k, [[area.from, 0.02], [area.from, area.out], [area.to, area.out], [area.to, 0.02]], { foot: (x, z) => g(x, -z) - lift, high: 0.98, step: 0.115 }) // prettier-ignore
    })
    // The backs, with a lower wing behind No. 6.
    elevation(k, [c, deep], [a, deep], 5.6, old, {
      base: -1,
      sashes: [1.2, 3.8, 6.4, 8.9].flatMap((x) => [
        { x, w: 0.95, low: 3.6, top: 5, cols: 3, rows: 2, head: 'red' as const },
        { x, w: 0.95, low: 1, top: 2.5, cols: 3, rows: 2, head: 'red' as const },
      ]),
    })
    const at = 4.4
    roof(k, { u: [a, c], v: [0, deep], along: 'u', eaves: [5.7, 5.6], ridge: 8.2, at, ends: ['plain', 'plain'], over: [0.2, 0.16], cover: welsh, board: '#4a453b', gutter: black }) // prettier-ignore
    for (let u = a + 0.16; u < c; u += 0.32) k.box(u, 8.22, -at, 0.3, 0.08, 0.22, '#62676b')
    // White dormer of No. 8.
    const [d, wide] = [26.75, 2.1]
    k.at(d, 6.3, -1.05, 0, () => {
      k.box(0, 0.55, -1, wide, 1.1, 2, '#e9e7e0')
      k.box(0, 0.56, 0.012, wide - 0.2, 0.86, 0.02, 'glass:#3a4652')
      for (const x of [-1, -0.34, 0.34, 1]) k.box(x * (wide / 2 - 0.09), 0.56, 0.03, 0.075, 0.94, 0.05, white)
      for (const y of [0.1, 1.02]) k.box(0, y, 0.03, wide - 0.1, 0.075, 0.05, white)
      for (const x of [-0.67, 0, 0.67]) k.box(x * (wide / 2 - 0.09), 0.56, 0.026, 0.024, 0.86, 0.03, white)
      k.box(0, 0.56, 0.026, wide - 0.2, 0.024, 0.03, white)
      k.box(0, 1.14, -0.95, wide + 0.2, 0.09, 2.2, '#7d8387')
    })
    stack(k, { u: [23.25, 24.05], v: [1.2, 2.2], foot: 6, top: 9.5, brick: soot, flare: 0.12, pots: 3, tint: '#c3a87c', high: 0.5 }) // prettier-ignore
    stack(k, { u: [28.35, 29.05], v: [3.6, 5], foot: 7, top: 9.6, brick: soot, flare: 0.12, pots: 4, tint: '#b5573d', high: 0.5 }) // prettier-ignore
  })
  if (k.scope !== 'building') {
    // Dense evergreen between the two houses, taller than the doors.
    const [u, v] = evergreen
    stand(k, south, 0, () => {
      for (const [x, z, y, size] of [[0, 0, 0, 1.35], [0.08, 0.06, 1, 1.3], [-0.04, 0.1, 2, 1.1]]) // prettier-ignore
        k.at(0, 0, 0, 0, () => tall(k, u + x, -v - z, y, size))
    })
  }
}
/** One ball of leaves of a tall evergreen, at a height over the ground. */
function tall(k: Kit, x: number, z: number, y: number, size: number) {
  if (y === 0) return shrub(k, x, z, size, '#3d5433')
  k.at(0, y, 0, 0, () => shrub(k, x, z, size, '#435c37'))
}

/** Nos. 10 to 16, five narrow houses of the 1980s. */
function terrace(k: Kit, g: (u: number, v: number) => number) {
  const parts: [from: number, to: number][] = [[0, 2], [2, 5]] // prettier-ignore
  for (const [from, to] of parts) {
    const [u0, u1] = [joints[from], joints[to]],
      lift = g((u0 + u1) / 2, -0.3) + (from ? -0.15 : 0.1),
      brick: Look = from ? infill : { ...infill, brick: warm }
    stand(k, south, lift, () => {
      const homes = Array.from({ length: to - from }, (_, i) => i)
      const wide = 4.64
      house(k, {
        u: [u0, u1],
        v: [0, deep],
        look: brick,
        eaves: [5.6, 5.5],
        ridge: 9.5,
        at: 4.4,
        ends: ['gable', 'gable'],
        over: 0.25,
        cover: slate,
        board: '#ece9e1',
        gutter: black,
        base: -1.2,
        panes: {
          front: homes.flatMap((i): Pane[] => {
            const x = i * wide,
              turn = (a: number) => (i % 2 ? wide - a : a)
            return [
              { x: x + turn(1.45), w: 1.5, low: 0.9, top: 2.2, lights: [1, 1], bar: 0.72 },
              { x: x + turn(1.2), w: 1.15, low: 3.55, top: 4.8, lights: [1, 1], bar: 0.72 },
              { x: x + turn(3.45), w: 1.15, low: 3.55, top: 4.8, lights: [1, 1], bar: 0.72 },
            ]
          }),
          back: homes.flatMap((i): Pane[] => [
            { x: i * wide + 1.4, w: 1.9, low: 0.15, top: 2.2, lights: [1, 1] },
            { x: i * wide + 3.5, w: 0.9, low: 1, top: 2.15 },
            { x: i * wide + 1.3, w: 1.3, low: 3.5, top: 4.7, lights: [1, 1] },
            { x: i * wide + 3.4, w: 1.1, low: 3.5, top: 4.7, lights: [1, 1] },
          ]),
        },
        doors: { front: homes.map((i) => ({ x: i * wide + (i % 2 ? wide - 3.6 : 3.6), w: 0.95, foot: g(u0 + i * wide + 3, -0.2) - lift + 0.08, top: 2.2, deep: 0.3 })) }, // prettier-ignore
        more: {
          front: (w) => {
            course(k, w, 2.75, 0.075, clay)
            course(k, w, 5.25, 0.075, clay)
            homes.forEach((i) => {
              const x = i * wide
              const at = x + (i % 2 ? wide - 3.6 : 3.6),
                foot = g(u0 + i * wide + 3, -0.2) - lift + 0.08
              for (const [a, y, l] of [[x + (i % 2 ? wide - 1.45 : 1.45), 2.2, 1.5], [at, 2.2, 0.95], [x + 1.2, 4.8, 1.15], [x + 3.45, 4.8, 1.15]]) // prettier-ignore
                panel(k, a - l / 2 - 0.1, a + l / 2 + 0.1, y, y + 0.22, 0.013, { ...clay, turn: Math.PI / 2 })
              plainDoor(k, at, 0.95, foot, 2.2, ['#3f5563', '#6a3b35', '#44584a', '#2f3d4f', '#7a7d78'][i + from], { z: -0.24, boards: 5, pane: [0.62, 0.86] }) // prettier-ignore
              if (i % 2 === 0) pipe(k, x + 0.12, 5.4, 0)
            })
          },
          left: (w) => {
            // The warm north gable of No. 16 is plain, with two pipes and a flue.
            if (from) return
            for (const x of [w - 3.2, w - 3.75]) pipe(k, x, 4.2, -0.3, '#4a4a46')
            k.box(w - 6.3, 4.6, 0.02, 0.24, 0.24, 0.06, '#e6e3da')
          },
        },
      })
      for (const i of homes) {
        const u = u0 + i * wide
        skylight(k, u + 1.4, 2.4, [0, 5.6], [4.4, 9.5], 0.75, 1.1)
        skylight(k, u + 3.2, 6.6, [deep, 5.5], [4.4, 9.5], 0.75, 1.1)
        k.box(u + 3.4, 9.56, -4.4, 0.42, 0.14, 0.26, '#3c4146')
        k.at(u + 3.5, 5.6 + (3.1 * 3.9) / 4.4 + 0.1, -3.1, 0, () => k.box(0, 0, 0, 0.3, 0.16, 0.34, '#3c4146', 0.72)) // prettier-ignore
      }
      for (let u = u0 + 0.16; u < u1; u += 0.32) k.box(u, 9.52, -4.4, 0.3, 0.08, 0.22, '#4d5257')
    })
  }
}

/** The brick house at the corner of the garden wall, in mixed red and yellow stocks. */
function corner(k: Kit, g: (u: number, v: number) => number) {
  const [u0, u1] = [33.4, 45.5],
    lift = g(39.4, -0.3)
  stand(k, south, lift, () => {
    house(k, {
      u: [u0, u1],
      v: [0, 8],
      look: end,
      eaves: [5.7, 5.7],
      ridge: 9.4,
      ends: ['gable', 'hip'],
      hip: 3.4,
      over: 0.25,
      cover: slate,
      board: '#ece9e1',
      gutter: black,
      base: -1.2,
      panes: {
        front: [1.6, 6.05, 10.5].flatMap((x): Pane[] => [
          { x: x === 6.05 ? 4.6 : x, w: 1.6, low: 0.9, top: 2.25, lights: [1, 1], bar: 0.72 },
          { x, w: 1.3, low: 3.6, top: 4.9, lights: [1, 1], bar: 0.72 },
        ]),
        back: [1.8, 5.4, 9.6].flatMap((x): Pane[] => [
          { x, w: 1.5, low: 3.6, top: 4.9, lights: [1, 1] },
          { x: x - 0.1, w: 1.5, low: 0.9, top: 2.2, lights: [1, 1] },
        ]),
        right: [{ x: 4, w: 1.1, low: 3.6, top: 4.9, lights: [1, 1] }],
      },
      doors: { front: [{ x: 7.6, w: 1, foot: 0.08, top: 2.25, deep: 0.3 }] },
      more: {
        front: (w) => {
          course(k, w, 2.8, 0.075, clay)
          for (const [x, y, l] of [[1.6, 2.25, 1.6], [4.6, 2.25, 1.6], [10.5, 2.25, 1.6], [7.6, 2.25, 1], [1.6, 4.9, 1.3], [6.05, 4.9, 1.3], [10.5, 4.9, 1.3]]) // prettier-ignore
            panel(k, x - l / 2 - 0.1, x + l / 2 + 0.1, y, y + 0.22, 0.013, { ...clay, turn: Math.PI / 2 })
          plainDoor(k, 7.6, 1, 0.08, 2.25, '#38463f', { z: -0.24, boards: 5, pane: [0.62, 0.86] })
          pipe(k, 0.3, 5.5, 0)
          pipe(k, w - 0.15, 5.5, 0)
        },
      },
    })
    for (const u of [36, 41]) skylight(k, u, 2.2, [0, 5.7], [4, 9.4], 0.75, 1.1)
    // Garden room behind.
    house(k, { u: [30.75, 38], v: [8, 9.95], look: end, eaves: 2.8, base: -1.2, board: '#7f8386', panes: { back: [{ x: 2.2, w: 2.6, low: 0.15, top: 2.3, lights: [1, 1, 1] }] } }) // prettier-ignore
  })
}

export default {
  id: south.id,
  name: '6 to 16 Parsonage Street',
  view: [984.6, -497.5, 994.2, -489.8, 3.4],
  mass: (k, b) => {
    const g = land(k, b, south)
    terrace(k, g)
    oldPair(k, b, g)
    corner(k, g)
    return true
  },
} satisfies BuildingDetail
