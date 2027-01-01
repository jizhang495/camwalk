import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { estateRooflight } from '../estateRooflight'
import { homePlans, toWorld } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import { bench, benchYaw, cycle, cycleYaw, gardens } from './plans/lingholmeClose'

// The garage lane and narrow entrance path meet the public footway
// at a slight angle. Each garage drive is on the right of its path.
function approaches(k: Kit) {
  const drives: [string, number, number, number][] = [
    ['w126946655', 3.56, 6.7, 10.53],
    ['w430114075', 3.5, 6.64, 10.36],
    ['w430114078', 3.5, 6.64, 10.31],
    ['w430114079', 3.5, 6.64, 10.22],
    ['w430114084', 3.64, 6.73, 10.18],
  ]
  for (const [id, l, r, d] of drives) {
    const { frame, garden, options } = homePlans.get(id)![0]
    const surface = (ring: Vec2[], finish: string) =>
      pave(
        k,
        ring.map((p) => toWorld(frame, p)),
        0.013,
        finish
      )
    surface(
      [
        [l, -0.02],
        [l, -d],
        [r, -d],
        [r, -0.02],
      ],
      options.paving === 'block' ? 'herringbone:#a99582' : 'asphalt:#afa99c'
    )
    const path = garden?.paving[0]
    if (!path) continue
    const [a, b] = path
    if (Math.min(a[1], b[1]) > -d) surface([a, [a[0], -d], [b[0], -d], b], 'flags:#bcb3a4')
  }
}

// Vertical boarding between the upstairs windows in the garden
// view at No. 28. The right edge of the image includes No. 27.
// https://www.rightmove.co.uk/house-prices/details/5dd02268-c81c-46f9-9115-4dcc4c670ba1
function gardenPanels(k: Kit) {
  for (const id of ['w430114078', 'w430114075']) {
    const { frame, datum, main } = homePlans.get(id)![0]
    const { p, q } = main.edges.find((e) => e.face === 'rear')!
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
        alongEdge(k, p, q, (w) => {
          k.box(
            0.284 * w,
            5.82,
            0.017,
            2.17,
            1.39,
            0.043,
            id === 'w430114078' ? 'plank:#995737' : 'plank:#744c40'
          )
          if (id === 'w430114078') k.box(0.179 * w, 0.632, 0.017, 1.57, 0.956, 0.043, 'plank:#864729')
        })
      })
    )
  }
}

// A single rooflight sits above each porch at Nos. 38 and 39.
function porch(k: Kit, id: string, x: number) {
  const { frame, datum, wings } = homePlans.get(id)![0]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () =>
      estateRooflight(k, wings[0].planes[0], x, 1.07, 0.96)
    )
  )
}

// A low timber seat under the single casement on the smaller wing.
function seat(k: Kit) {
  rigid(k, k.ground(...bench), () =>
    k.at(bench[0], 0, bench[1], benchYaw, () => {
      for (const x of [-0.65, 0.65]) {
        for (const z of [-0.207, 0.207]) k.box(x, 0.191, z, 0.058, 0.47, 0.058, 'metal:#41423e')
        k.box(x, 0.38, 0, 0.073, 0.057, 0.546, 'metal:#41423e')
        k.rod(x, 0.35, -0.204, x, 0.874, -0.26, 0.032, 'metal:#41423e', 6)
      }
      for (const z of [-0.16, 0, 0.16]) k.box(0, 0.436, z, 1.68, 0.046, 0.143, 'matte:#937957')
      for (const y of [0.596, 0.764]) k.box(0, y, -0.167 - y * 0.044, 1.68, 0.13, 0.039, 'matte:#90775a')
    })
  )
}
export default {
  *paint(k) {
    approaches(k)
    gardenPanels(k)
    rigid(k, k.ground(...cycle), () => k.at(cycle[0], 0, cycle[1], cycleYaw, () => lightBicycle(k, 3)))
    seat(k)
    porch(k, 'w885693259', 4.94)
    porch(k, 'w885693260', 0.99)
    yield
    yield* paintYard(k, gardens)
  },
} satisfies Place
