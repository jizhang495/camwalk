import type { Feature } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { door, downpipe, fronted, light, pierced, type Opening } from '../ironworksParts'
import { seg, stripe } from '../madingleyRoad'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, gardenWall, lampColumn, pave, pitched, shrub, stack } from '../placeParts'
import { strip, thicket, tuft } from '../ruralParts'
import w171273436 from '../streets/w171273436'
import w565064570 from '../streets/w565064570'
import w148830912 from '../streets/w148830912'
import plan, { at, gate, lamps, signs } from './plans/longRutherford'

// Mr Ignavy, 10 April 2026, looking towards 83 from the Long Road verge.
// The gate, upper window, tall projecting chimney and lower eaves show
// over the hedge. Estimate the screened lower floor and the backs.
// https://www.geograph.org.uk/photo/8292173
const brick = 'stock:#dcb289',
  white = 'render:#efe8d9'
function eightyThree(k: Kit, site: Feature) {
  fronted(k, site, 3, (width, depth) => {
    const w = width / 2,
      d = depth / 2,
      eaves = 5.49
    const window = (x: number, y: number, length: number, shade = 0): Opening => ({
      x,
      y,
      w: length,
      h: 1.55,
      deep: 0.14,
      plain: true,
      lining: white,
      fill: light({ frame: '#f3f0e9', tint: 'glass:#505e65', rail: 1.07, cols: length > 2 ? 3 : 2, shade }),
    })
    pierced(
      k,
      [-w, w],
      [-0.65, eaves],
      brick,
      [
        window(-4.17, 0.77, 2.55),
        window(-0.65, 0.77, 2.83, 0.31),
        { x: 3.81, y: 0.071, w: 1.03, h: 2.09, deep: 0.18, plain: true, fill: door('matte:#5c4c39', white) },
        window(-4.17, 3.46, 2.53, 0.31),
        window(-0.56, 3.46, 2.47),
        window(4.14, 3.46, 1.86, 0.51),
      ],
      [[2.83, eaves, white]]
    )
    // Upper panels set between projecting brick piers.
    for (const x of [-w + 0.21, -2.36, 1.63, w - 0.22]) k.box(x, 4.11, 0.054, 0.42, 2.73, 0.213, brick)
    stack(k, 1.91, 0.254, 6.78, 7.86, 'brick:#d0996f', 1)
    k.box(1.91, 3.36, 0.262, 0.87, 6.89, 0.71, 'brick:#d0996f')
    k.box(3.83, 2.24, 0.296, 1.67, 0.112, 0.71, 'metal:#57544d')
    k.box(3.83, 0.046, 0.184, 1.31, 0.161, 0.465, 'stone:#b9ac99')
    for (const s of [-1, 1]) {
      downpipe(k, s * (w - 0.118), -0.16, eaves - 0.09, 'metal:#514e49')
      k.at(s * w, 0, -d, (s * Math.PI) / 2, () => {
        pierced(k, [-d, d], [-0.64, eaves], brick, [
          window(-1.91, 0.81, 1.21, 0.2),
          window(1.31, 3.44, 1.48, 0.48),
        ])
      })
    }
    k.at(0, 0, -depth, Math.PI, () => {
      pierced(
        k,
        [-w, w],
        [-0.83, eaves],
        brick,
        [-3.96, 0, 3.89].flatMap((x) => [window(x, 0.73, 2.02), window(x, 3.44, 1.81, 0.23)])
      )
    })
    k.at(0, 0, -d, 0, () =>
      pitched(k, { w, d, eaves, ridge: 7.86, finish: 'concreteTile:#6d5b50', trim: '#ddd6c8', wall: brick })
    )
  })
}

// Fernweh, 25 January 2014 and Mr Ignavy, 15 April 2017. The paired
// no-through-road plates and street names flank the dropped crossing.
// https://www.geograph.org.uk/photo/3854376
// https://www.geograph.org.uk/photo/5506781
function junction(k: Kit) {
  for (const [i, p] of signs.entries())
    stand(k, p, i === 3 ? 1.3 : -0.12, () => {
      if (i < 2) {
        if (i) k.cyl(0, 1.124, 0, 0.041, 0.047, 2.45, 'metal:#737776', 8)
        k.box(0, 2.003, 0.071, 0.532, 0.537, 0.043, '#ece9df')
        k.box(0, 2.003, 0.104, 0.492, 0.491, 0.026, 'enamel:#245784')
        k.box(0, 1.971, 0.127, 0.082, 0.31, 0.018, '#f6f3ea')
        k.box(0, 2.159, 0.129, 0.327, 0.101, 0.019, 'enamel:#aa3b3b')
        return
      }
      const w = i === 2 ? 1.62 : 1.18
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.09), 0.4, 0, 0.049, 1.14, 0.056, 'metal:#4f504c')
      k.sign(0, 0.885, 0.044, w, 0.21, i === 2 ? 'RUTHERFORD ROAD' : 'LONG ROAD', '#efeee1', '#303533', 0)
    })
}

// Approach off the south end of No 83's drive, between the new street tree
// and the weathered timber screen. The right-hand leaf folds into the garden.
function screen(k: Kit) {
  along(k, gate, Infinity, (w, _i, last) => {
    const n = Math.round(w / 0.145)
    for (let j = 0; j < n; j++) {
      const finish = last ? 'matte:#934f30' : j % 3 ? 'matte:#645843' : 'matte:#706450'
      k.box(((j + 0.5) / n - 0.5) * w, 0.925, 0, w / n - 0.006, 1.89, 0.081, finish)
    }
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.034), 0.914, 0, 0.097, 1.993, 0.109, 'matte:#514937')
    if (!last) k.sign(1.44, 1.384, 0.058, 0.424, 0.326, '83', '#20262a', '#f3f0e5', 0)
  })
}

// The path, open lawn and deciduous screen, April 2026.
// https://www.geograph.org.uk/photo/8292175
// https://www.geograph.org.uk/photo/8292176
// Estimate widths between the mapped homes. Keep the northern cycle
// path continuous across the drive mouths.
const drives: [x: number, depth: number, offset: number, end: number][] = [
  [265.86, 24.12, 0.13, 6.34],
  [287.64, 27.58, 0.46, 6.84],
  [306.47, 26.93, 1.04, 7.81],
  [327.79, 30.31, 1.86, 9.93],
  [347.86, 30.95, 1.17, 11.35],
  [368.14, 22.86, 1.72, 11.76],
  // Three drives meet w878871552, the separate service lane.
  [385.36, 22.92, 2.73, 6.9],
  [414.04, 19.59, 0.12, 6.46],
  [427.05, 16.7, 0.42, 6.14],
  [449.64, 14.13, 0.91, 7.82],
  [472.38, 14.38, 0.91, 5.93],
  [517.13, 13.79, 0.64, 3.93],
  [534.13, 15.3, 2.18, 3.73],
  [552.17, 14.74, 5.9, 3.97],
]

// Continue the low kerb from the exchange. Leave gaps at the drives,
// service lane and Rutherford Road. Distances measured from each segment start.
const edge: Record<string, { surface: string; gaps: number[][] }> = {
  w171273436: { ...w171273436, gaps: [[44.53, 66.52], [6.47, 28.28], [11.46], [7.53, 21.87]] },
  w565064570: { ...w565064570, gaps: [[], [9.78, 28.43, 51.18]] },
  w148830912: { ...w148830912, gaps: [[23.82, 40.95], [9.22]] },
}
const ribbon: NonNullable<Place['ribbon']> = (k, way, i, section) => {
  const { d, half } = section
  const { surface, gaps } = edge[way.id]
  strip(k, section, -half, half, surface, -0.009)
  let start = way.id === 'w148830912' && !i ? 5.37 : 0
  const end = way.id === 'w565064570' && i === 1 ? d - 4.86 : d
  function kerb(to: number) {
    strip(k, section, -half - 0.16, -half, 'stone:#b6ab99', 0.008, start / d, to / d)
    strip(k, section, -half, -half + 0.15, 'asphalt:#776d61', -0.005, start / d, to / d)
  }
  for (const at of gaps[i]) {
    kerb(at - 2.64)
    start = at + 2.64
  }
  kerb(end)
  for (let s = 2.31; s + 3.47 < d; s += 8.1)
    strip(k, section, -0.054, 0.054, 'marking:#d9d7ce', 0.005, s / d, (s + 3.47) / d)
}

function gardens(k: Kit) {
  for (const [x, depth, dx, end] of drives) {
    const h = x === 414.04 ? 2.18 : 1.645
    pave(
      k,
      [
        at(x + dx - h, -depth),
        at(x + dx + h, -depth),
        at(x + h, 1.55),
        // Lap the dropped edge where the kerb runs at an angle to the cycleway.
        at(x + h + 0.78, end + 0.28),
        at(x - h - 0.89, end + 0.28),
        at(x - h, 1.55),
      ],
      -0.0035,
      'asphalt:#998e7f'
    )
  }
  terrain(k, () => {
    const mouth = seg(488.41, 2655.76, 498.67, 2656.12)
    stripe(k, mouth, 0.05, 0.127, 'marking:#d7d5cb', 0.83, 0.53)
    stripe(k, seg(493.61, 2655.98, 498.67, 2656.12), -0.194, 0.127, 'marking:#d7d5cb', 0.83, 0.53)
    for (const s of [3.612, 3.77]) {
      stripe(k, seg(378.86, 2653.7, 395.2, 2655.1), -s, 0.076, 'marking:#c6ad60')
      stripe(k, seg(395.2, 2655.1, 421.1, 2657.3), -s, 0.076, 'marking:#c6ad60')
      stripe(k, seg(421.1, 2657.3, 488.18, 2659.45), -s, 0.076, 'marking:#c6ad60')
      stripe(k, seg(498.17, 2660.24, 541.94, 2665.65), -s, 0.076, 'marking:#c6ad60')
    }
  })
}

const place: Place = {
  homes: { w171642010: eightyThree },
  ribbon,
  *paint(k) {
    gardens(k)
    yield
    screen(k)
    junction(k)
    for (const p of lamps) lampColumn(k, ...p, -0.117, 8.46)
    yield
    for (const [id, row, d, h] of plan.walls) {
      if (id === 'timber') continue
      if (id.startsWith('brick-')) gardenWall(k, row, h, 'stock:#c4a679', 'stone:#aa9275', d)
      else
        thicket(k, row, d, h, {
          core: ['#40562c', '#4a6535', '#526e3a'],
          rough: 0.141,
          sprays: 2.63,
          size: 0.84,
        })
      yield
    }
    for (const [x, r, size, tint] of [
      [250.13, -4.11, 4.27, '#4b632c'],
      [274.44, -5.62, 4.15, '#496734'],
      [289.42, -6.94, 5.68, '#48602a'],
      [299.13, -10.41, 4.82, '#3f5927'],
      [319.13, -5.48, 5.22, '#4d7138'],
      [322.17, -9.14, 5.68, '#557538'],
      [330.45, -10.48, 3.73, '#4e6929'],
      [333.37, -12.28, 3.56, '#597437'],
      [337.34, -13.89, 3.79, '#476035'],
      [343.86, -13.75, 5.03, '#739441'],
      [355.65, -7.52, 4.6, '#4d6736'],
      [378.44, -8.33, 6.67, '#526838'],
      [390.73, -6.14, 6.73, '#618549'],
      [397.52, -4.35, 3.65, '#455929'],
      [403.13, -3.67, 2.39, '#8f6f48'],
      [404.86, -3.92, 2.64, '#758246'],
      [407.19, -3.42, 1.42, '#52682a'],
      [417.89, -7.17, 5.63, '#673637'],
      [420.12, -7.85, 4.22, '#466034'],
      [435.19, -7.77, 4.44, '#556f3d'],
      [452.25, -6.11, 4.93, '#405b37'],
      [462.17, -6.89, 4.91, '#485a34'],
      [480.51, -5.03, 3.19, '#4a6229'],
      [506.89, -5.46, 6.46, '#374d29'],
      [521.28, -6.1, 4.21, '#355624'],
      [529.19, -8.82, 4.07, '#4a6835'],
      [539.68, -5.83, 4.46, '#47623b'],
      [558.32, -6.02, 4.07, '#577531'],
      [567.58, -5.44, 4.72, '#485b33'],
    ] satisfies [number, number, number, string][]) {
      shrub(k, ...at(x, r), size, tint)
    }
    yield
    for (const x of [271.11, 309.81, 311.72, 315.4, 393.81, 398.5, 406.33]) {
      for (let i = 0; i < 8; i++)
        tuft(
          k,
          ...at(x + Math.sin(i), 2.62 + 0.48 * Math.cos(3 * i)),
          0.27 + (i % 3) * 0.105,
          i % 3 ? '#70873a' : '#8a973b'
        )
    }
  },
}
export default place
