import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { terrain } from '../../kit'
import { boxAt, ruler } from '../laidStreet'
import { gardenWall, pathLight, slatBench, stands, tuft } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { lightBicycle } from '../stEdmundsCycles'
import { allotments, benches, borders, lights, racks, terrace } from './plans/croftGardens'

// FCBStudios site plan and James Newton photographs of the shared garden:
// https://architecturetoday.co.uk/feilden-clegg-bradley-studios-stephen-taylor-court-kings-college-cambridge/
// King's graduate accommodation gallery shows the light paving, black path
// lamps, bicycle stands and flower beds opposite the two Adkins entrances.
const paving = 'aggregate:#f8ecd5',
  edge = 'flags:#c3bbb0'

// Beds stop short of the doors. Their extent and plant sizes are estimates.
const beds: [from: Vec2, to: Vec2, width: number, dense?: boolean][] = [
  [[-835.83, 828.87], [-829.31, 829.57], 1.52, true],
  [[-828.6, 828.65], [-826.94, 812.47], 1.44, true],
  [[-811.55, 815.43], [-804.01, 816.2], 0.74],
  [[-788.17, 816.42], [-778.87, 817.03], 0.84],
  [[-802.57, 818.51], [-803.94, 829.57], 0.94],
  [[-804.54, 831.66], [-805.04, 835.31], 0.9],
  [[-805.04, 835.31], [-807.72, 845.12], 0.9],
  [[-808.66, 847.81], [-812.43, 857.73], 1.03],
  [[-789.32, 818.52], [-790.13, 829.19], 0.96],
  [[-790.24, 831.22], [-790.46, 834.52], 0.94],
  [[-790.46, 834.52], [-789.61, 847.34], 1.03],
  [[-789.07, 850.29], [-787.28, 860.75], 1.05],
  [[-819.64, 857.52], [-813.99, 859.85], 0.91, true],
  [[-821.33, 867.14], [-816.02, 868.83], 0.96],
  [[-813.64, 869.47], [-810.05, 870.61], 1.15],
  [[-810.05, 870.61], [-800.26, 871.97], 1.19],
  [[-800.26, 871.97], [-789.92, 871.24], 1.22],
  [[-789.92, 871.24], [-786.69, 870.45], 1.14],
  [[-784.62, 869.97], [-780.54, 869.06], 1.02],
  [[-803.61, 811.22], [-797.58, 811.65], 1.51, true],
  [[-794.69, 811.97], [-787.51, 812.45], 1.64, true],
  [[-795.89, 827.03], [-796.81, 831.23], 1.94],
  [[-796.81, 831.12], [-797.03, 834.9], 2.13],
  [[-797.02, 834.81], [-796.58, 837.56], 1.62],
]

const place: Place = {
  ribbon(k, f, i, s) {
    const drive = f.tags.highway === 'service'
    const half = s.half
    // Keep the original road widths and the asphalt connections to Barton Road.
    const mouth = f.id === 'w209354823' && (i === 0 || i === f.points.length - 2)
    if (mouth) {
      const end = Math.min(1, 5.7 / s.d)
      strip(k, s, -half, half, 'asphalt:#989696', 0.004, i ? 1 - end : 0, i ? 1 : end)
    }
    const h = drive ? -0.004 : -0.012
    strip(k, s, -half, half, drive ? paving : f.id === 'w1564132014' ? 'flags:#ebe3d8' : 'aggregate:#e2cbaa', h)
    if (drive) {
      strip(k, s, -half, -half + 0.16, edge, h + 0.005)
      strip(k, s, half - 0.16, half, edge, h + 0.005)
    }
  },
  *paint(k) {
    // Connect the eastern and southern entrance screens and the villa's return door.
    for (const [a, b] of [
      [
        [-785.93, 871.02],
        [-786.85, 867.26],
      ],
      [
        [-814.96, 869.82],
        [-813.38, 865.49],
      ],
      [
        [-789.19, 830.21],
        [-793.43, 829.87],
      ],
      [
        [-788.83, 849.17],
        [-801.55, 851.04],
      ],
      [
        [-837.44, 821.53],
        [-838.82, 830.75],
      ],
      [
        [-838.82, 830.75],
        [-824.02, 832.3],
      ],
      [
        [-822.16, 813.1],
        [-823.94, 832.31],
      ],
      [
        [-838.05, 816.42],
        [-840.09, 830.57],
      ],
    ] as [Vec2, Vec2][]) {
      const line = ruler([a, b])
      pave(k, boxAt(line.at(line.long / 2, 0), line.yaw(0), line.long + 0.4, 1.4), -0.008, paving)
    }
    for (const [a, b] of borders)
      terrain(k, () => gardenWall(k, a, b, 0.36, 0.25, 'paintedStock:#d6bc91', 'stone:#dbbea3'))
    yield
    for (const [a, b, count, occupied] of racks) {
      const line = ruler([a, b])
      pave(k, boxAt(line.at(line.long / 2, 0), line.yaw(0), line.long + 0.3, 2.16), -0.009, paving)
      stands(
        k,
        a,
        b,
        count,
        occupied.map((i) => [
          i,
          (kit) => {
            if (i === 3) bicycle(kit, '#394750', true)
            else kit.at(0, 0, 0, Math.PI / 2, () => lightBicycle(kit, i + count))
          },
        ])
      )
      yield
    }
    for (const [p, yaw] of benches) slatBench(k, ...p, yaw)
    for (const [x, z] of lights) pathLight(k, x, z)
    yield
    pave(k, terrace, -0.006, 'flags:#ebe3d8')
    for (const bed of allotments) {
      const edge = (a: Vec2, b: Vec2) =>
        terrain(k, () => gardenWall(k, a, b, 0.45, 0.26, 'paintedStock:#d6b58f', 'stone:#af7850'))
      for (const p of bed) {
        const [a, b, c, d] = p
        pave(k, p, 0.36, 'aggregate:#725a42')
        edge(a, d)
        edge(b, c)
        if (p === bed[0]) edge(a, b)
        if (p === bed[bed.length - 1]) edge(c, d)
        for (const t of [0.25, 0.49, 0.72]) {
          const x = ((a[0] + d[0]) * (1 - t)) / 2 + ((b[0] + c[0]) * t) / 2
          const z = ((a[1] + d[1]) * (1 - t)) / 2 + ((b[1] + c[1]) * t) / 2
          shrub(k, x, z, 0.68, t === 0.49 ? '#738250' : '#8a8d58')
        }
      }
      yield
    }
    const green = ['#6d854f', '#8a9e62', '#516c43', '#82935b']
    const rand = rng(685)
    for (const [a, b, width, dense] of beds) {
      const line = ruler([a, b])
      pave(k, boxAt(line.at(line.long / 2, 0), line.yaw(0), line.long, width), -0.015, 'aggregate:#725b47')
      for (let s = 0.33; s < line.long; s += 0.37 + rand(0.21)) {
        const [x, z] = line.at(s, (rand() - 0.5) * width * 0.38)
        const colour = green[Math.floor(rand(green.length))]
        if (dense || rand() < 0.44) shrub(k, x, z, (dense ? 0.62 : 0.36) + rand(0.32), colour)
        if (dense || rand() < 0.72)
          tuft(k, rand, x + 0.19, z, 0.28 + rand(0.3), 0.29, colour, rand() < 0.18 ? '#e5d2bc' : undefined, 12)
      }
      yield
    }
  },
}
export default place
