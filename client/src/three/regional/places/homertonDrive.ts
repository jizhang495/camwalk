import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { creeper } from '../defrevilleParts'
import { clump, strapGrass } from '../hauserParts'
import { coat, panel, type Coat } from '../homeFinish'
import { bollard } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { alongParts, lampColumn, pave } from '../placeParts'
import { masonry, palings, stand, stripe } from '../yardParts'
import {
  at,
  boards,
  bollards,
  lamp,
  north,
  northPier,
  signals,
  south,
  southPier,
  yaw,
} from './plans/homertonDrive'

// Harrison Drive, looking south across Hills Road. John Sutton,
// 23 April 2024, https://www.geograph.org.uk/photo/7756539.
const stock = masonry('gault:#a49a81:#d3ceb9:1')
const foot = masonry('gault:#746b58:#ada78d:1')
const coping = masonry('gault:#b8ac89:#cdc3a9:0.9')
const pale = coat('gault:#bcaf8e:#e2dbc4:1')
const dressed = coat('gault:#cabd9e:#efe8d0:1')

// The north run and the piers are considerably paler than the south
// wall. Use the full gain of the stock brick on these exposed faces.
function shaft(k: Kit, w: number, d: number, low: number, high: number, paint: Coat, phase = 0) {
  rigid(k, k.ground(0, 0), () => {
    for (const s of [-1, 1]) {
      panel(k, (-s * w) / 2, (s * w) / 2, low, high, (s * d) / 2, paint, phase, 0.78, 1.07)
      k.at(0, 0, 0, (s * Math.PI) / 2, () =>
        panel(k, -d / 2, d / 2, low, high, w / 2, paint, phase + w / 2, 0.78, 1.07)
      )
    }
  })
}

// Weathered courses at the foot and a narrow brick-on-edge coping.
function* wall(k: Kit, line: Vec2[], h: number) {
  yield* alongParts(k, line, 3, (w, i) => {
    k.box(0, 0.015, 0, w, 0.41, 0.265, foot)
    if (line === north) shaft(k, w, 0.25, 0.22, h - 0.12, pale, (i + 0.5) * w)
    else k.box(0, (h + 0.1) / 2, 0, w, h - 0.34, 0.25, stock)
    k.box(0, h - 0.06, 0, 0.12, w, 0.28, coping, 0, 0, Math.PI / 2)
  })
}

function pier(k: Kit, p: Vec2) {
  stand(k, p, yaw, () => {
    k.box(0, 0.06, 0, 0.51, 0.44, 0.51, foot)
    shaft(k, 0.49, 0.49, 0.28, 2.08, dressed)
    k.box(0, 2.125, 0, 0.545, 0.09, 0.545, coping)
    k.box(0, 2.205, 0, 0.59, 0.07, 0.59, stock)
    k.box(0, 2.27, 0, 0.55, 0.06, 0.55, 'stone:#b2a992')
    k.box(0, 2.335, 0, 0.685, 0.07, 0.685, 'stone:#d4cdb6')
  })
}

// Only the layout of the white and yellow notices is legible.
function notices(k: Kit) {
  stand(k, southPier, yaw - Math.PI / 2, () => {
    const white = 'enamel:#e7e6dc'
    for (const x of [0.52, 1.18, 1.56]) k.box(x, 1, 0.028, 0.044, 1.22, 0.044, 'matte:#655640')
    k.box(0.86, 1.32, 0.067, 0.92, 0.72, 0.04, white)
    k.box(0.86, 1.55, 0.093, 0.26, 0.075, 0.012, '#415666')
    for (const [i, w] of [0.72, 0.64, 0.78, 0.57].entries())
      k.box(0.49 + w / 2, 1.4 - i * 0.11, 0.093, w, 0.032, 0.012, '#4d5051')
    k.box(1.62, 1.32, 0.067, 0.42, 0.25, 0.04, white)
    k.box(1.02, 0.78, 0.067, 1.2, 0.2, 0.04, white)
    k.box(1.02, 0.78, 0.093, 0.91, 0.048, 0.012, '#323734')
    k.box(1.02, 0.54, 0.067, 1.2, 0.2, 0.04, 'enamel:#e2cb31')
    k.box(1.02, 0.54, 0.093, 0.72, 0.048, 0.012, '#45412b')
    rigid(k, k.ground(0, 0), () =>
      creeper(
        k,
        [
          [2.56, 0.16],
          [2.27, 0.74],
          [2.46, 1.33],
        ],
        0.48,
        44,
        ['#486237', '#394d26', '#596d3d'],
        0.24
      )
    )
  })
}

// A thin grassy margin behind the track, ending before the return
// into Harrison Drive. Keep the grass off the mapped cycleway.
function* verge(k: Kit) {
  const r = rng(7756539)
  const tuft = { ...strapGrass, width: 0.19, blade: 0.011, count: 4 }
  let n = 0
  for (let s = -46; s < -28.25; s += 0.09 + r(0.32)) {
    clump(k, at(s, 7.21 + r(0.26)), { ...tuft, height: 0.1 + r(0.13) }, r)
    if (++n % 24 === 0) yield
  }
  // Thin worn line at the foot of the kerb on the eastern side.
  stripe(k, [at(0, 0), at(1, 0)], [-53, -30.2], -3.97, { wide: 0.038, finish: 'marking:#cbb67e' })
}

function crossing(k: Kit) {
  // Green to running traffic, like the shared heads on Newmarket Road.
  // Leave the crossing itself flush and keep the two noses narrow.
  const ahead = yaw + Math.PI / 2
  for (const [i, p] of bollards.entries()) {
    const facing = ahead + (i ? 0 : Math.PI)
    stand(k, p, facing, () => {
      k.box(0, 0.01, -0.48, 0.71, 0.16, 1.59, 'stone:#a59e92')
      k.at(0, 0.075, 0, 0, () => bollard(k, 0, 0, 0))
    })
    signal(k, signals[i], [ahead, ahead + Math.PI], true)
  }
  signal(k, signals[2], [ahead], true)
}

export default {
  *paint(k) {
    // A narrow grass margin separates w566807935 from the public walk.
    // Meet both sides of the drive behind its existing raised footways.
    for (const [a, b, rear] of [
      [-68.4, -27.52, 10.4],
      [-18.8, -0.96, 10.12],
    ])
      pave(k, [at(a, 7.61), at(b, 7.61), at(b, rear), at(a, rear)], -0.028, 'asphalt:#938b81')
    yield
    yield* wall(k, north, 1.98)
    yield* wall(k, south, 1.75)
    pier(k, northPier)
    pier(k, southPier)
    // Small white service marker against the foot of the north wall.
    stand(k, at(-30.55, 10.22), yaw + Math.PI, () => {
      k.box(0, 0.22, 0, 0.165, 0.59, 0.115, 'stone:#cdc5b3')
      k.box(0, 0.38, 0.063, 0.14, 0.174, 0.018, 'enamel:#ece9e0')
      k.box(0, 0.19, 0.063, 0.067, 0.184, 0.016, 'metal:#514d3e')
    })
    yield
    palings(k, boards, 1.75, '#786b4a')
    notices(k)
    lampColumn(k, ...lamp, yaw + Math.PI, 8.5, 'metal:#888e8e')
    yield
    yield* verge(k)
    crossing(k)
  },
} satisfies Place
