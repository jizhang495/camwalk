import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { opening } from '../accordiaParts'
import { atFront, roof } from '../bartonCloseParts'
import { coat } from '../homeFinish'
import { light, pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { verge } from './plans/fendonCorner'

// Fendon Road, looking across both crossings.
// David Howard, https://www.geograph.org.uk/photo/6564545 (9 August 2020)
// The cream house was already extended over the garage by then. Keep its
// dark joinery and dormer. Omit temporary paint on the garden fence.
// Estimated heights from TL4555, December 2019. Returns and rear openings
// follow the measured footprints but are estimates beyond the photograph.
const pale = 'render:#eee1ca'
const russet = coat('brick:#a6604c').tint
const dark = '#383a3b'
const trim = '#ebe8dd'
const gutter = 'metal:#524e48'
const concrete = coat('concrete:#78675a').tint
const tile = coat('concrete:#835d47').tint
const windowCut = (x: number, y: number, w: number, frame = trim, h = 1.32, cols = w > 1.48 ? 3 : 2) =>
  opening(x, y, w, h, light({ frame, cols }), 0.124)
const door = (x: number, colour: string) =>
  opening(x, 0.12, 1.06, 2.14, (k) => houseDoor(k, 0, 0, colour), 0.146)

function cream(k: Kit, site: Feature) {
  const eaves = 5.27
  walls(k, site, eaves, ({ w }, base, i) => {
    const low = i === 3 ? 2.74 : eaves
    if (i === 2) {
      const end = -w / 2
      const cuts = [
        windowCut(end + 2.42, 0.79, 2.15, dark, 1.44),
        windowCut(end + 2.42, 3.83, 2.12, dark, 1.21),
        door(end + 5.14, dark),
        windowCut(end + 5.14, 3.86, 1.04, dark, 1.18),
        windowCut(end + 8.2, 0.8, 1.92, dark, 1.39),
        windowCut(end + 8.2, 3.76, 1.76, dark, 1.28),
      ]
      pierced(k, [end, end + 10.49], [base, eaves], pale, cuts)
      pierced(k, [end + 10.49, w / 2], [base, 2.74], pale, [
        opening(w / 2 - 1.94, 0.07, 2.63, 2.23, (k) => garageDoor(k, 0, 0, 2.48, dark, dark), 0.135),
      ])
      // Raking junction between the two-storey front and lower garage eaves.
      k.tri([end + 10.49, 2.74, 0], [end + 11.72, 2.74, 0], [end + 10.49, eaves, 0], pale)
      return
    }
    const openings: Opening[] = []
    if (!i) {
      const split = -w / 2 + 4.05
      pierced(k, [-w / 2, split], [base, 2.74], pale, [windowCut(-4.91, 0.83, 1.74, dark)])
      for (const x of [-1.72, 1.72, 4.91]) {
        openings.push(windowCut(x, 0.83, 1.74, dark), windowCut(x, 3.65, 1.56, dark))
      }
      pierced(k, [split, w / 2], [base, eaves], pale, openings)
      return
    }
    if (i === 1) openings.push(windowCut(0.47, 3.62, 0.94, dark))
    pierced(k, [-w / 2, w / 2], [base, low], pale, openings)
  })
  atFront(k, site, 2, () => {
    roof(k, [0, 10.55, 0, 7.31], {
      eaves,
      ridge: 7.42,
      wall: pale,
      finish: concrete,
      trim: dark,
      over: 0.19,
      verge: 0.08,
    })
    roof(
      k,
      [4.98, 10.46, -0.063, 3.77],
      {
        eaves: eaves + 0.03,
        ridge: 7.34,
        wall: pale,
        finish: concrete,
        hips: [2.49, 0],
        over: 0.24,
        trim: dark,
      },
      true
    )
    // The main ridge turns down over the drive, behind a single flat dormer.
    roof(k, [9.46, 14.58, 0, 7.32], {
      eaves: 2.74,
      ridge: 7.42,
      wall: pale,
      finish: concrete,
      hips: [0, 2.02],
      over: 0.16,
      trim: dark,
    })
    k.box(12.24, 4.24, -1.36, 1.91, 1.58, 1.59, dark)
    k.box(12.24, 5.06, -1.21, 2.14, 0.13, 1.94, 'metal:#4b5054')
    k.at(12.24, 0, -0.56, 0, () => glazed(k, 0, 3.61, 1.57, 1.24, { frame: dark, sill: '' }))
    stack(k, 9.92, -2.23, 5.41, 7.86, russet, 1)
    for (const x of [0.05, 10.62, 14.55]) {
      const h = x < 10 ? 5.16 : 2.61
      k.cyl(x, h / 2 - 0.08, 0.083, 0.049, 0.049, h + 0.19, gutter, 7)
    }
  })
}

function brickHouse(gable: boolean) {
  const finish = gable ? coat('brick:#94513f').tint : russet
  const eaves = gable ? 5.36 : 5.53
  const ridge = gable ? 7.86 : 7.95
  return (k: Kit, site: Feature) => {
    walls(k, site, eaves, ({ w }, base, i) => {
      const cuts: Opening[] = []
      if (i === 2) {
        cuts.push(door(1.36, gable ? '#445345' : trim), windowCut(1.36, 3.3, 0.94, trim, 1.63))
        for (const y of [0.79, 3.6]) cuts.push(windowCut(-0.9, y, gable ? 1.57 : 1.72, trim, 1.56))
        if (gable)
          roof(k, [0.34, 2.39, -0.71, 1.03], {
            eaves: 2.46,
            ridge: 3.09,
            wall: finish,
            finish: tile,
            hips: [0.83, 0.83],
            over: 0.081,
          })
      } else if (i === 4) {
        for (const y of [0.77, 3.55])
          cuts.push(windowCut(0.02, y, gable ? 3.34 : 1.82, trim, 1.59, gable ? 5 : 3))
        if (gable) k.box(0, 5.19, 0.15, w, 0.26, 0.32, trim)
      } else if (i === 3) {
        for (const y of [0.86, 3.72]) cuts.push(windowCut(0.02, y, 0.61, trim, 1.21, 1))
      } else if (i === 0) {
        for (const y of [0.87, 3.63]) for (const s of [-1, 0, 1]) cuts.push(windowCut(s * 3.05, y, 1.43))
      } else {
        cuts.push(windowCut(w * 0.28, 3.58, 0.81))
      }
      pierced(k, [-w / 2, w / 2], [base, eaves], finish, cuts)
    })
    atFront(k, site, 2, () => {
      const width = gable ? 10.19 : 9.84
      const deep = gable ? 11.06 : 8.23
      roof(k, [0, width, 0, deep], {
        eaves,
        ridge,
        wall: finish,
        finish: tile,
        hips: [4.04, 4.04],
        trim,
        over: 0.264,
      })
      const front = gable ? 5.33 : 1.84
      const left = gable ? 4.41 : 4.93
      const right = gable ? 9.99 : 9.86
      roof(
        k,
        [left, right, -front, deep * 0.5],
        {
          eaves,
          ridge: ridge - 0.2,
          wall: gable ? 'render:#f4f0e4' : finish,
          finish: tile,
          hips: [gable ? 0 : 2.55, 0],
          trim,
          over: 0.24,
          verge: 0.27,
        },
        true
      )
      if (gable) {
        const x = (left + right) / 2
        k.box(x, 5.45, front + 0.056, right - left, 0.157, 0.12, trim)
        k.box(x, 6.21, front + 0.054, 0.105, 1.71, 0.108, dark)
        k.box(x, 6.28, front + 0.054, 2.91, 0.105, 0.091, dark)
        for (const s of [-1, 1]) k.box(x + s * 1.1, 5.75, front + 0.056, 0.075, 1.03, 0.096, dark)
      }
      stack(k, gable ? 9.33 : 5.37, gable ? 0.73 : -2.08, 5.35, gable ? 7.78 : 8.41, finish, 2)
      for (const x of [0.06, right - 0.06])
        k.cyl(x, eaves / 2 - 0.136, x > 1 ? front + 0.06 : 0.059, 0.042, 0.051, eaves, gutter, 7)
    })
  }
}
export default {
  homes: { w172946395: cream, w172946404: brickHouse(false), w172946393: brickHouse(true) },
  *paint(k) {
    yield* paintYard(k, verge)
  },
} satisfies Place
