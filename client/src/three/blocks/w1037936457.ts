import { backFront, pipe, plot, side } from '../regional/fitzroyParts'
import { apron, rakedPipe, wall } from '../regional/fitzroySouthParts'
import { framed, fronts, hanging, iron, opening, range, red, solid } from '../regional/burleighParts'
import type { Vec2 } from '../../geo'
import { arena, oriental, heartFoundation } from './burleighDisplays'
import type { BuildingDetail } from './types'

// 8 to 12 Burleigh Street, 1950s: three storeys of red brick with a plain bay at
// each end. Between them the first floor is a band of dark brick with its
// windows close together under a thin concrete slab.
// https://www.geograph.org.uk/photo/7826231 (16 July 2023, whole front)
// https://www.geograph.org.uk/photo/1570060 (2009, from the other end)
// https://www.geograph.org.uk/photo/7036345 (29 October 2021, both cafés and the charity shop)
// Grafton Daylight and Sunlight Report, July 2023, photographs of nos 10, 11 and 12:
// https://greatercambridgeplanning.org/media/al1b4arq/cd1019a-grafton-centre-redevelopment-daylight-sunlight-report-part-1.pdf
// Heights follow the 2019 survey. The bays are measured from the photographs,
// the rear is an estimate. Nos 11 and 12 belong to the site of the Grafton Centre
// redevelopment. The model shows the row of 2023, without the names of shops that have closed.
const dark = 'gault:#7f6250',
  soldier = solid('brick:#8d4a38')
const top = 9.1,
  head = 3.05,
  rear = 3.5

const model: BuildingDetail = {
  id: 'w1037936457',
  name: '8–12 Burleigh Street',
  view: [1013.4, -248.9, 1018.4, -255.7, 5.4],
  wall: red,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    // Tarmac between these walls and Burleigh Place. The map leaves the yards open.
    apron(
      k,
      'asphalt:#a5a29b',
      [[1013.5, -271.9], [1014.8, -270.4], [1017.4, -272.9], [1014.1, -274.2]],
      [[1017.4, -272.9], [1024.1, -266.2], [1032.8, -275.1], [1027.8, -277.1], [1023.2, -275.3]],
      [[1032.8, -275.1], [1038.7, -269.4], [1041.4, -271.8], [1035.5, -277.2]],
      [[1038.7, -269.4], [1045.5, -266.2], [1045.8, -267.7], [1041.4, -271.8]],
      [[1031.3, -261.2], [1036.3, -256.7], [1045.5, -266.2], [1038.7, -269.4]]
    )
    plot(k, site, 7, (p) => {
      const { w, ring: r, base } = p
      const back: Vec2[] = [[25.3, 7], [0.12, 7]]
      const upper = framed({ paint: 'enamel:#f1f1ef' }),
        [b1, t1, b2, t2] = [4.12, 5.5, 6.85, 8.05]
      range(k, {
        ring: [r[0], r[1], ...back],
        // The next house stands against the right end up to its parapet.
        low: (i) => (i === 1 ? 7.45 : i === 2 ? rear - 0.1 : base),
        top,
        tint: red,
        skip: [0],
        coping: 'metal:#54504c',
        holes: { 2: [2, 5, 8.4, 11.8, 15.2, 18.6, 22].flatMap((x) => [opening(x, 1.4, 4.4, 5.6, upper), opening(x, 1.4, b2, t2, upper)]) },
      })
      // Front: plain bays, and the band between them.
      const [a, b] = [4.55, 18.7],
        bays = [5.7, 7.9, 10.1, 12.3, 14.6, 17]
      const part = (l: number, q: number, low: number, high: number, tint: string, xs: number[], sill: number, lintel: number) =>
        wall(k, [l, 0], [q, 0], low, high, tint, xs.map((x) => opening(x - l, 1.45, sill, lintel, upper)))
      for (const [l, q, x] of [[0, a, 2.1], [b, w, 22.5]]) {
        part(l, q, head, 5.62, red, [x], b1, t1)
        part(l, q, 5.62, top, red, [x], b2, t2)
      }
      part(a, b, head, 5.62, dark, bays, b1, t1)
      part(a, b, 5.62, top, red, bays, b2, t2)
      k.box((a + b) / 2, 5.6, 0.07, b - a, 0.1, 0.24, 'portland:#b3a892')
      k.box((a + b) / 2, 4.03, 0.05, b - a, 0.08, 0.16, 'portland:#b3a892')
      k.box(w / 2, 8.86, 0.004, w - 0.02, 0.3, 0.03, soldier)
      k.box(w / 2, top - 0.03, -0.08, w + 0.02, 0.1, 0.38, 'metal:#54504c')
      k.box(b, (head + top) / 2 + 0.6, 0.004, 0.03, top - head - 1.3, 0.012, 'matte:#6b4a3e')

      const brown = 'enamel:#33211d',
        heart = 'enamel:#c1202c',
        lilac = 'enamel:#a88fd0',
        navy = 'enamel:#2c3440'
      fronts(
        k,
        p,
        [
          { l: 0.25, r: 3.1, goods: 'clear', clearDoor: true, trim: brown, door: [0.95, 1.1], board: { low: 2.95, high: 3.85, tint: brown, text: 'ARENA', at: [1.67, 3.45, 2.26, 0.59] } },
          { l: 3.35, r: 8.1, goods: 'clear', clearDoor: true, trim: brown, door: [5.6, 1.5], board: { low: 2.95, high: 3.85, tint: brown, text: 'Cafe Oriental', at: [5.72, 3.45, 3.66, 0.51] } },
          { l: 8.45, r: 14, goods: 'clear', clearDoor: true, trim: heart, door: [11.2, 1.2], board: { low: 2.8, high: 3.95, tint: heart, text: 'British Heart Foundation', at: [11.2, 3.38, 4.7, 0.62] }, over: [8.3, 14.1] },
          { l: 14.35, r: 17.7, goods: 'prints', trim: 'enamel:#d9d7de', board: { low: 2.9, high: 3.85, tint: lilac }, over: [14.15, 18.9] },
          { l: 17.7, r: 18.7, goods: 'home', trim: 'enamel:#4c3f7d', door: [18.2, 0.95], board: { low: 2.94, high: 3.8, tint: lilac }, deep: 0.8 },
          { l: 19.2, r: 25.2, goods: 'home', trim: navy, door: [20.1, 1.1], board: { low: 2.9, high: 3.9, tint: navy }, over: [19, 25.5] },
        ],
        head,
        solid('gault:#5b4a43')
      )
      arena(k, p)
      oriental(k, p)
      heartFoundation(k, p)
      hanging(k, 14.05, 3.55, 0.62, 0.8, heart)
      hanging(k, 18.95, 4.2, 0.6, 0.66, 'enamel:#8a72bb')
      // Awnings of nos 9 and 12.
      for (const [l, q, tint, out] of [[3.4, 8.1, 'matte:#9d3a3f', 1.2], [19.4, 25.2, 'matte:#dcd9d0', 1.35]] as const) {
        const tilt = Math.atan2(0.42, out)
        k.box((l + q) / 2, 2.72, 0.12 + out / 2, q - l, 0.03, Math.hypot(out, 0.42), tint, tilt)
        k.box((l + q) / 2, 2.41, 0.12 + out, q - l, 0.2, 0.03, tint)
      }

      // Stores behind, along Burleigh Place.
      range(k, { ring: [back[1], back[0], ...r.slice(2)], low: base, top: rear, tint: 'gault:#99755f', skip: [0, 1] })
      for (const i of [3, 4, 5, 6])
        side(k, r[i], r[(i + 1) % 8], (long) => k.at(0, 0, 0.012, 0, () => backFront(k, long, base, rear, { every: 3 })))
      for (const x of [4.75, 18.55]) pipe(k, x, head + 0.9, top - 0.5, 0.09, iron)
      side(k, back[0], back[1], (long) => {
        for (const x of [3.5, long - 3.6]) rakedPipe(k, x, rear, top - 0.3, 0.2, iron)
      })
      k.box(6, top + 0.35, -3.6, 1.4, 1.1, 1.2, solid('gault:#99755f'))
      k.rod(17.5, top - 0.2, -3, 17.5, top + 2.6, -3, 0.025, iron, 5)
      for (const y of [2.1, 2.5]) k.box(17.5, top + y, -3, 1.3 - y * 0.2, 0.03, 0.03, iron)
    })
    return true
  },
}
export default model
