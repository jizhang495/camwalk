import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { kerbside } from './castleEndGround'
import { downpipe, onLine, plane, side, soldiers, type Item } from './catharineParts'
import { door, sash, sill, stack, type Bands } from './gwydirParts'
import { coat, shaded, type Coat, type Point } from './homeFinish'

// 8, 9 and 10 Shelly Row, three cottages of 1849 at the end of the old row: gault brick
// and slate, two sashes and a door to each, and the date over the party wall.
// Seen: https://www.geograph.org.uk/photo/1569186 (November 2009),
// https://www.rightmove.co.uk/properties/151042724 (No. 11, photographs of 2024 with these
// fronts beside it: the colours of the doors).
// Measured: ridge and the long rear slope in the Environment Agency 1 m survey.
// Estimates: the rear, the end wall, and the height of the front eaves, for which the survey
// gives 6.4 m and the photographs nearer 5.5 m.
const gault = coat('gault:#ac9870'),
  slate = coat('slate:#666b74'),
  onEnd: Coat = { ...shaded(gault, 0.93), turn: Math.PI / 2 },
  walls: Bands = [[99, gault]],
  white = '#eeece4'
const pitch = 3.88
const flatSash = (at: number, w: number, low: number, top: number, rows: number, across: number): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: across, rows })
    soldiers(k, at - w / 2 - 0.08, at + w / 2 + 0.08, top, onEnd, { high: 0.23 })
    sill(k, o, '#d9d4c6', 0.07, 0.08, 0.08)
  },
})

export function cottages(k: Kit, b: Feature) {
  const p = b.points
  onLine(k, b, p[4], p[1], (s) => {
    const w = s.width,
      y = s.grade(w / 2, 0.7),
      e = y + 5.55,
      run = 2.65,
      ridge = y + 7.55,
      back = -8.44,
      slope = 0.4,
      height = (z: number) => ridge + (z + run) * slope,
      rear = height(back)
    // From the left: Nos. 10, 9 and 8.
    const front = [white, '#46262a', '#3f6384'].flatMap((paint, i): Item[] => {
      const x = i * pitch,
        g = s.grade(x + 0.95, 0.4)
      return [
        {
          from: x + 0.5,
          to: x + 1.4,
          top: g + 2.52,
          deep: 0.12,
          paint: (kit, o) => {
            door(kit, o, { paint, frame: white, over: 0.36, kind: i ? 'glazed' : 'panels', step: '#b5afa2' })
            soldiers(kit, x + 0.42, x + 1.48, o.top, onEnd, { high: 0.23 })
          },
        },
        flatSash(x + 2.72, 0.98, y + 0.92, y + 2.5, 2, 3),
        flatSash(x + 2.72, 0.95, y + 3.55, y + 5.12, 1, 2),
      ]
    })
    side(k, s, [0, 0], [w, 0], { tops: e, bands: walls, items: front }, () => {
      k.box(w / 2, e - 0.09, 0.07, w, 0.17, 0.13, '#e3e0d6')
      k.box(w / 2, e + 0.0, 0.18, w + 0.05, 0.09, 0.12, '#26282a')
      downpipe(k, 0.1, y - 0.1, e - 0.05)
      downpipe(k, 2 * pitch + 0.12, y - 0.1, e - 0.05)
      // Date stone right of the party line of 10 and 9.
      k.box(pitch + 0.5, y + 3.6, 0.0, 0.78, 0.3, 0.024, '#c0ab7f')
      k.sign(pitch + 0.5, y + 3.6, 0.014, 0.74, 0.26, 'RL 1849', '#c0ab7f', '#75664a', 0, { height: 0.62 })
    })
    const [r, l]: Vec2[] = [s.local(p[2]), s.local(p[3])],
      depth = Math.hypot(r[0] - w, r[1])
    side(k, s, [w, 0], r, { tops: [[0, e], [(depth * run) / -back, ridge], [depth, rear]], bands: walls }) // prettier-ignore
    side(k, s, l, [0, 0], { tops: [[0, rear], [depth * (1 + run / back), ridge], [depth, e]], bands: walls }) // prettier-ignore
    const n = r[0] - l[0],
      g = s.grade(w / 2, back - 0.6)
    side(k, s, r, l, {
      tops: rear,
      bands: walls,
      items: [0, 1, 2].flatMap((i): Item[] => {
        const x = (i * n) / 3
        return [
          { from: x + 0.6, to: x + 1.5, top: g + 2.1, deep: 0.1, paint: (kit, o) => door(kit, o, { paint: ['#3f6384', '#5b4334', white][i], frame: white, kind: 'glazed' }) },
          flatSash(x + 2.6, 1.0, g + 0.95, g + 2.2, 1, 2),
          flatSash(x + 2.0, 0.9, g + 3.35, g + 4.65, 1, 2),
        ]
      }),
    }, (m) => {
      k.box(m / 2, rear - 0.05, 0.07, m, 0.16, 0.13, '#e3e0d6')
      k.box(m / 2, rear + 0.02, 0.18, m, 0.09, 0.12, '#26282a')
      for (const i of [1, 2]) downpipe(k, (i * n) / 3, g - 0.1, rear - 0.05)
    }) // prettier-ignore
    const o = 0.2,
      tilt = (ridge - e) / run,
      x = (z: number, right: boolean) => (right ? w + 0.06 + ((r[0] - w) * z) / back : (l[0] * z) / back)
    const at = (z: number, right: boolean, h: number): Point => [x(z, right), h, z]
    plane(k, s, slate, e, at(o, false, e - o * tilt + 0.05), at(o, true, e - o * tilt + 0.05), at(-run, true, ridge + 0.05), at(-run, false, ridge + 0.05)) // prettier-ignore
    plane(k, s, slate, rear, at(back - o, true, rear - o * slope + 0.05), at(back - o, false, rear - o * slope + 0.05), at(-run, false, ridge + 0.05), at(-run, true, ridge + 0.05)) // prettier-ignore
    const [a, z] = [at(-run, false, ridge), at(-run, true, ridge)]
    k.rod(a[0], ridge + 0.07, -run, z[0], ridge + 0.07, -run, 0.09, '#5e6168', 6)
    for (const i of [1, 2]) stack(k, { x: i * pitch - 0.05, z: -run - 0.35, wide: 0.62, long: 1.05, low: ridge - 0.7, top: ridge + 1.05, pots: i === 1 ? 3 : 4, brick: gault }) // prettier-ignore
  })
  if (k.scope === 'district') kerbside(k, [p[4], p[0], p[1]], ['w1587154165', 'w141699666', 'w1059610260'])
}
