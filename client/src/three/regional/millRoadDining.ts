import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { glazedEntrance } from '../blocks/shopDisplays'

// Two adjacent Mill Road windows, each set to the grade of its own door.
// The aluminium strip and fascia project outside the window. Leave enough
// depth for a continuous counter behind the glass and for the transom.
export function millRoadDining(k: Kit, b: Feature, grill: boolean) {
  const edge = grill ? 2 : 1
  const a = b.points[edge],
    c = b.points[edge + 1],
    yaw = yawOf(a, c),
    w = length(a, c)
  const door = grill ? 1.04 : 1.24
  const side = grill ? 1 : -1
  const trim = grill ? '#225281' : '#484a50'
  const ink = grill ? '#e0be7a' : '#f0e9dd'
  const x = side * (w / 2 - 0.17 - door / 2)
  const u = (a[0] + c[0]) / 2,
    v = (a[1] + c[1]) / 2
  const y =
    k.scope === 'building'
      ? 0
      : walkHeight(u + x * Math.cos(yaw) + 0.25 * Math.sin(yaw), v - x * Math.sin(yaw) + 0.25 * Math.cos(yaw)) -
        foundationLevel(b)
  const head = 2.42 - y,
    span = w - door - 0.34
  k.at(u, y, v, yaw, () => {
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.09), head / 2, 0.1, 0.18, head + 0.04, 0.23, trim)
    k.at(x, 0, 0, 0, () => glazedEntrance(k, door, head, grill ? '#765442' : trim, false))
    k.box(0, head + 0.301, 0.115, w - 0.025, 0.6, 0.25, trim)
    k.box(0, head + 0.611, 0.15, w, 0.065, 0.34, 'metal:#3f4142')
    k.sign(
      0,
      head + 0.318,
      0.247,
      grill ? 2.23 : 3.54,
      0.35,
      grill ? 'Al Casbah' : 'Bibimbap House',
      'transparent',
      ink,
      0,
      { font: grill ? 'Georgia,serif' : 'Arial,sans-serif', border: false, tracking: 0.035 }
    )
    k.at((-side * door) / 2, 0, 0, 0, () => {
      k.box(0, 0.237, 0.122, span, 0.49, 0.276, trim)
      k.box(0, (head + 0.47) / 2, 0.027, span, head - 0.47, 0.055, 'glass:#363536')
      k.box(0, 0.71, 0.112, span, 0.42, 0.144, grill ? '#605f57' : '#875c3f')
      k.box(0, 0.94, 0.132, span, 0.047, 0.174, grill ? '#adaaa4' : '#bb8657')
      if (grill) {
        // A polished hood and the grill at the front window, recorded
        // by Mill Road Bridges in 2021. Keep the appliance within the case.
        k.box(0, head - 0.544, 0.117, span * 0.7, 0.21, 0.155, 'metal:#858583')
        k.box(0, 1.019, 0.123, span * 0.65, 0.121, 0.145, 'metal:#615855')
        for (let i = -4; i <= 4; i++)
          k.box(i * span * 0.065, 1.123, 0.153, 0.047, 0.08, 0.088, i % 2 ? '#d38149' : '#b75232')
      } else {
        for (const s of [-1, 1]) {
          const t = s * span * 0.249
          k.cyl(t, head - 0.29, 0.138, 0.012, 0.012, 0.58, '#383631', 6)
          k.cyl(t, head - 0.66, 0.138, 0.045, 0.098, 0.166, '#e2ba78', 8)
          for (let i = -1; i <= 1; i++) k.cyl(t + i * 0.31, 1.015, 0.137, 0.099, 0.042, 0.096, '#d8cdb8', 8)
        }
      }
      k.box(0, (head + 0.51) / 2, 0.26, span - 0.03, head - 0.51, 0.014, 'plateGlass:#a4baba')
      const count = grill ? 2 : 3
      for (let i = 0; i <= count; i++)
        k.box(span * (i / count - 0.5), (head + 0.48) / 2, 0.266, 0.067, head - 0.48, 0.073, trim)
      k.box(0, head - 0.36, 0.262, span, 0.063, 0.084, trim)
      k.box(0, 0.49, 0.217, span, 0.075, 0.25, 'stone:#c7bb9f')
    })
  })
}
