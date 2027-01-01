import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { fenceBoards, fenceLight } from '../../materials'
import { clump } from '../../plants'
import { blockPlans } from '../homeBlockPlan'
import { dim } from '../homeFinish'
import { homePlans, lengthOf, longest, roofHeight, toWorld, type Edge, type HomePlan } from '../homePlan'
import { paired } from '../milneHouses'
import type { Place } from '../placePainters'
import { along, gravelUV, hedge, pave, sheet, shrub, type P3 } from '../placeParts'
import { studies } from '../streetStudies'
import { beds, boards, garden, gate, milne, privet, screens } from './plans/milneNorth'

// Bennett Construction photographs 28–30. The arrays run along the
// south-facing slopes. The flat roofs have two short racks instead.
function panels(k: Kit, home: HomePlan) {
  const { frame, wide, main } = home
  function pane(l: number, r: number, a: number, b: number, lift: number, finish: string) {
    const at = (u: number, v: number): P3 => [u, roofHeight(main.planes, [u, v]) + lift, -v]
    sheet(k, [at(l, a), at(r, a), at(r, b), at(l, b)], finish)
  }
  const rail = 'metal:#67707e'
  const blue = 'enamel:#192441'
  if (home.type === 'cubeTown') {
    for (const back of [3.86, 8.48]) {
      const w = (wide - 0.86) / 3
      pane(0.36, wide - 0.36, back - 1.87, back, 0.12, rail)
      for (let i = 0; i < 3; i++) pane(0.43 + i * w, 0.39 + (i + 1) * w, back - 1.82, back - 0.05, 0.145, blue)
    }
    return
  }
  const u = wide * (frame.dz > 0 ? 0.75 : 0.25)
  const l = u - 0.64,
    r = u + 0.64
  pane(l - 0.04, r + 0.04, 0.86, 8.62, 0.085, rail)
  for (let i = 0; i < 7; i++) {
    const v = 0.9 + i * 1.1
    pane(l, r, v, v + 1.066, 0.105, blue)
  }
  pane(u - 0.007, u + 0.007, 0.9, 8.56, 0.114, 'metal:#828b97')
}

// The bronze reveals around the garden doors and the entrances in the
// links are wider than the window frames. Follow each skew in the survey.
function surround(k: Kit, edge: Edge, entry: boolean) {
  const { p, q } = edge
  const long = lengthOf(edge)
  const finish = 'metal:#87683e'
  const w = entry ? long - 0.14 : 3.54
  const side = entry ? (w - 1.05) / 2 : 0.28
  const h = entry ? 2.2 : 2.15
  k.at((p[0] + q[0]) / 2, 0, -(p[1] + q[1]) / 2, Math.atan2(q[1] - p[1], q[0] - p[0]), () => {
    for (const s of [-1, 1]) k.box((s * (w - side)) / 2, h / 2, 0.038, side, h, 0.1, finish)
    k.box(0, h + 0.145, 0.038, w, 0.29, 0.1, finish)
  })
}

function house(k: Kit, p: HomePlan) {
  const { frame, datum, main, wings, side } = p
  const rear = longest(main, 'rear')!
  const link = wings.find((w) => w.place === (side > 0 ? 'right' : 'left'))
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      panels(k, p)
      surround(k, rear, false)
      if (link) {
        const front = longest(link, 'front')!
        surround(k, front, true)
        const x = (front.p[0] + front.q[0]) / 2
        const y = link.wing!.eaves
        k.box(x, y + 0.047, -3.21, 0.91, 0.109, 0.76, 'metal:#bcb9ad')
        k.box(x, y + 0.119, -3.21, 0.83, 0.056, 0.69, 'glass:#939ea4')
      }
    })
  )
  // Reduce the patios at the corners, where the lanes meet the plots.
  // At the westernmost end the paving of the rear lane already reaches the wall.
  if (p.id === 'w1463172892') return
  const sideGate = ['w1463172898', 'w1463172872', 'w1302322165'].includes(p.id)
  const half = sideGate ? 1.15 : 1.87
  const u = (rear.p[0] + rear.q[0]) / 2,
    v = (rear.p[1] + rear.q[1]) / 2
  const at = (a: number, b: number) => toWorld(frame, [u + a, v + b])
  pave(k, [at(-half, -0.1), at(half, -0.1), at(half, 3.01), at(-half, 3.01)], -0.009, 'flags:#c6bcab')
  if (link) {
    const w = lengthOf(longest(link, 'front')!) / 2
    const foot = (a: number, b: number) => toWorld(frame, [p.door + a, b])
    pave(k, [foot(-w, -0.15), foot(w, -0.15), foot(w, 0.67), foot(-w, 0.67)], -0.011, 'flags:#c9c1af')
  }
}

// Rotate the fence scan so the long grain follows the garden screens.
// Their narrow slats butt into square posts with a single board on top.
function boardsAlong(k: Kit, line: Vec2[], h: number, slats: number) {
  const finish = 'fence:' + dim('#af8157', fenceLight)
  along(k, line, 1.81, (w, i, last) => {
    const l = -w / 2,
      r = w / 2
    for (const s of [-1, 1]) {
      const z = s * 0.021,
        a = (i % 5) / fenceBoards,
        b = a + slats / fenceBoards
      k.tri([l, -0.07, z], [r, -0.07, z], [r, h, z], finish, [
        [a, 0],
        [a, 1],
        [b, 1],
      ])
      k.tri([l, -0.07, z], [r, h, z], [l, h, z], finish, [
        [a, 0],
        [b, 1],
        [b, 0],
      ])
    }
    k.box(l, h / 2, 0, 0.09, h + 0.05, 0.09, '#886444')
    if (last) k.box(r, h / 2, 0, 0.09, h + 0.05, 0.09, '#886444')
    k.box(0, h, 0, w, 0.046, 0.072, '#b28962')
  })
}

function court(k: Kit) {
  const bronze = 'metal:#645033'
  along(k, gate, 2, (w) => {
    for (const s of [-1, 1]) k.box((s * w) / 2, 0.53, 0, 0.063, 1.2, 0.069, bronze)
    for (const y of [0.07, 1.11]) k.box(0, y, 0, w, 0.045, 0.043, bronze)
    for (let i = 1; i < 11; i++) k.box((i / 11 - 0.5) * w, 0.58, 0, 0.025, 1.02, 0.025, bronze)
    k.box(-0.5, 0.95, 0, 0.133, 0.024, 0.103, 'metal:#92897a')
  })
  pave(
    k,
    [garden(4.4, 6.06), garden(5.77, 6.06), garden(5.77, 7.73), garden(4.4, 7.73)],
    -0.008,
    'flags:#beb7ae'
  )
  for (const [l, r] of [
    [0.51, 4.38],
    [5.82, 11.39],
  ]) {
    pave(
      k,
      [garden(l, 6.07), garden(r, 6.07), garden(r, 6.75), garden(l, 6.75)],
      -0.017,
      'aggregate:#6c523f',
      gravelUV
    )
    for (let u = l + 0.24; u < r; u += 0.59)
      shrub(k, ...garden(u, 6.42), 0.39 + 0.14 * Math.cos(u * 5), '#728542')
  }
}

function torchLily(k: Kit, u: number) {
  const [x, z] = milne(u, 6.01 + 0.08 * Math.cos(u))
  rigid(k, k.ground(x, z), () => {
    const h = 0.83 + 0.16 * Math.sin(u * 2.1)
    clump(k, [x, -0.02, z], 0.41, 0.61, '#798438', { seed: u, cards: 10 })
    k.cyl(x, h / 2, z, 0.009, 0.014, h, '#7f883e', 5)
    k.cyl(x, h, z, 0.049, 0.034, 0.09, '#e6bf5b', 7)
    k.cyl(x, h + 0.099, z, 0.019, 0.049, 0.126, '#c34622', 7)
  })
}

// The Milne pavement is continuous. There is a narrow gravel bed against
// the houses, then planting between the cycleway and kerb, never across it.
function pavement(k: Kit) {
  for (const [l, r, from, to] of [
    [-18.9, 19.33, -0.17, 0.34],
    [29.66, 81.76, 0.37, 0.96],
    [91.43, 143.5, 1.09, 1.06],
  ]) {
    const v = (u: number) => from + ((to - from) * (u - l)) / (r - l)
    for (let a = l; a < r; a += 4) {
      const b = Math.min(r, a + 4)
      pave(
        k,
        [milne(a, -v(a) + 0.95), milne(b, -v(b) + 0.95), milne(b, 3.34), milne(a, 3.34)],
        -0.024,
        'flags:#c7c3bc'
      )
      pave(
        k,
        [milne(a, -v(a) - 0.16), milne(b, -v(b) - 0.16), milne(b, -v(b) + 0.95), milne(a, -v(a) + 0.95)],
        -0.024,
        'aggregate:#ddd4c2',
        gravelUV
      )
    }
  }
}

// Block C faces the three-storey houses. View 28 shows two stretches of
// bronze rail on the terrace. The solar array sits on the roof behind it.
function terraces(k: Kit) {
  const { frame, datum, volumes } = blockPlans.get('w1463230882')!
  const [main, top] = volumes
  const edge = main.deck + 0.02
  const roof = top.deck
  const bronze = 'metal:#68583f'
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (const [l, r] of [
        [16.61, 26.84],
        [43.54, 48.99],
      ]) {
        const n = Math.round((r - l) / 0.135)
        for (const h of [0.16, 1.04]) k.box((l + r) / 2, edge + h, -1.39, r - l, 0.046, 0.057, bronze)
        for (const x of [l, r]) {
          k.box(x, edge + 1.04, -0.85, 0.052, 0.046, 1.08, bronze)
          k.box(x, edge + 0.53, -0.31, 0.048, 1.07, 0.052, bronze)
        }
        for (let i = 0; i <= n; i++) {
          const x = l + ((r - l) * i) / n
          const post = i === n || i % 10 === 0
          k.box(x, edge + 0.53, -1.39, post ? 0.042 : 0.019, 1.07, post ? 0.052 : 0.023, bronze)
        }
      }
      for (const u of [44.91, 51.76]) {
        k.cyl(u, edge + 0.34, -4.43, 0.149, 0.149, 0.71, 'metal:#858981', 9)
        k.cyl(u, edge + 0.72, -4.43, 0.196, 0.196, 0.071, 'metal:#777e7c', 9)
      }
      for (const v of [15.82, 17.58])
        for (let i = 0; i < 11; i++) k.box(16.39 + 1.71 * i, roof + 0.26, -v, 1.66, 0.04, 1, '#1d2735', 0.2)
    })
  )
}

export default {
  *paint(k) {
    for (const way of ['w501347149', 'w119245509', 'w1370120814']) {
      for (const row of studies.get(way)?.homes ?? []) {
        if (row.upper !== paired.upper) continue
        for (const [id] of row.homes) {
          house(k, homePlans.get(id)![0])
          yield
        }
      }
    }
    for (const line of boards) {
      boardsAlong(k, line, 1.72, 15)
      yield
    }
    for (const line of screens) {
      boardsAlong(k, line, 1.81, 24)
      yield
    }
    court(k)
    yield
    terraces(k)
    yield
    pavement(k)
    yield
    for (const [i, [a, b]] of beds.entries()) {
      hedge(k, privet[i], 0.94, 0.46, '#475d33')
      for (let u = a; u < b; u += 3) {
        const end = Math.min(b, u + 3)
        pave(
          k,
          [milne(u, 5.92), milne(end, 5.92), milne(end, 7.53), milne(u, 7.53)],
          -0.016,
          'aggregate:#675238',
          gravelUV
        )
        shrub(k, ...milne(u + 0.24, 6.54), 0.69, '#738646')
        torchLily(k, u + 0.48)
        yield
      }
    }
  },
} satisfies Place
