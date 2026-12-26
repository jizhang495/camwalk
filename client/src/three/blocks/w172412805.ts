import type { Kit } from '../kit'
import type { Vec2 } from '../../geo'
import {
  archedDoor,
  at,
  black,
  cornice,
  flatDormer,
  footway,
  front,
  gault,
  gaultArch,
  gauged,
  grating,
  halfRound,
  lining,
  planes,
  roundRing,
  slate,
  wall,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { downpipe, outline } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Wortley Lodge, 29 Thompson's Lane, Grade II, list entry 1126057: gault brick
// of the early nineteenth century in three bays, its door in a broad white
// moulded surround.
// https://commons.wikimedia.org/wiki/File:29_Thompson%27s_Lane,_Cambridge.jpg (27 October 2021)
// Eaves and ridge follow the 2022 lidar surface. The back is an estimate.
const eaves = 7.65,
  ridge = 10.8,
  foot = 0.08

const model: BuildingDetail = {
  id: 'w172412805',
  name: 'Wortley Lodge',
  view: [38.6, -663.8, 34.9, -670.9, 3.4],
  wall: gault,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    along(k, p[0], p[1], (w) => {
      // Flags to the kerb, as in the view of 2021. They end under the edge of the road.
      footway(k, w, 2.45)
      const lights: Light[] = [
        { x: 1.75, sill: 1.65, w: 1.02, h: 1.85, shutters: 'louvred' },
        { x: 7.9, sill: 1.6, w: 1.3, h: 2, shutters: 'louvred' },
        { x: 1.75, sill: 4.95, w: 1, h: 1.72, shutters: 'louvred' },
        { x: 4.7, sill: 4.95, w: 1, h: 1.72, shutters: 'louvred' },
        { x: 7.9, sill: 4.95, w: 1.2, h: 1.76, shutters: 'louvred' },
      ]
      const x = 4.75,
        spring = 2.5,
        out = 0.86,
        inner = 0.52,
        low = foot + 0.2
      front(k, w, base, eaves, gault, lights, gaultArch, [roundRing(x, low, out * 2, spring)])
      halfRound(k, x, spring, out, 0.24, gaultArch)
      // White moulded surround in three steps down to the door.
      const steps = [out, 0.76, 0.62, inner]
      steps.slice(1).forEach((r, i) => {
        const z = [0.03, -0.05, -0.16][i]
        plate(
          k,
          roundRing(x, low, steps[i] * 2, spring),
          [roundRing(x, low + 0.001, r * 2, spring)],
          '#f3f1ea',
          z
        )
        lining(k, roundRing(x, low, r * 2, spring), z, [-0.05, -0.16, -0.36][i], '#f3f1ea')
      })
      archedDoor(k, x, low, inner * 2, spring, -0.32)
      k.box(x, low - 0.03, -0.1, 1.72, 0.09, 0.5, 'stone:#d2b98e')
      k.box(x, foot, 0.16, 2, 0.16, 0.62, 'stone:#b9ae99')
      // The oval plate beside the door carries the number and the name in 2021.
      k.cyl(x - 1.12, 1.75, 0.02, 0.16, 0.16, 0.03, black, 16, Math.PI / 2)
      k.sign(x - 1.12, 1.78, 0.04, 0.24, 0.12, '29', 'transparent', '#e9e6dc', 0, {
        border: false,
        weight: 600,
        height: 0.8,
        pixelsPerMetre: 400,
      })
      for (const [c, y] of [
        [3.5, 4.2],
        [6.1, 4.25],
        [9.1, 5.35],
      ])
        for (const [r, z] of [
          [0.13, 0.03],
          [0.07, 0.05],
        ])
          k.cyl(c, y, z, r, r, 0.04, black, 12, Math.PI / 2)
      grating(k, 1.8, 0.4, 0.75, 0.38)
      const blind = { x: 7.9, sill: 0.22, w: 1.35, h: 0.78, arch: 0.14 }
      gauged(k, blind, gaultArch, 0.22)
      plate(k, outline(blind), [], 'stock:#c4c0b4', 0.014)
      cornice(k, w, eaves)
      planes(
        k,
        [
          [at(0, eaves, -0.4), at(w, eaves, -0.4), at(w, ridge, 2.9), at(0, ridge, 2.9)],
          [at(0, ridge, 2.9), at(w, ridge, 2.9), at(w, 7.4, 6.5), at(0, 7.4, 6.4)],
        ],
        slate
      )
      k.box(w / 2, ridge + 0.02, -2.9, w, 0.1, 0.26, 'metal:#7f878d')
      for (const c of [1.8, 4.75, 7.8]) flatDormer(k, c, 8.2, -0.45, 1.2, 1.3, 1.9, 'metal:#4b545b', 3)
      stack(k, w - 0.45, -3, 0.75, 1.5, 9.4, 12.2, gault, 4)
      downpipe(k, w - 0.12, 0.05, eaves - 0.3, black, 0.09)
    })
    const end = (a: Vec2, b: Vec2, first: boolean) =>
      along(k, a, b, (w) =>
        plate(
          k,
          [
            [0, base],
            [w, base],
            [w, first ? 7.4 : eaves],
            [first ? 2.9 : w - 2.9, ridge],
            [0, first ? eaves : 7.4],
          ],
          [],
          gault
        )
      )
    end(p[1], p[2], true)
    end(p[3], p[0], false)
    wall(
      k,
      p[2],
      p[3],
      base,
      7.45,
      gault,
      [1.9, 4.8, 7.7].flatMap((x) => [1.4, 4.9].map((sill): Light => ({ x, sill, w: 1, h: 1.6 })))
    )
    return true
  },
}
export default model
