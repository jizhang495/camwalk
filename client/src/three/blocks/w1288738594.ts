import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bow, bowWidth, joint } from '../regional/johnsBow'
import { back, bowFlags, on, pink, pinkFront, ridge, tile } from '../regional/johnsBowFront'
import { felt, gault, iron, lead, shell } from '../regional/johnsRow'
import { stack } from '../regional/magdaleneStreet'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { along } from '../regional/wallFrame'
import { foundationLevel, wallProfile } from '../foundations'
import type { BuildingDetail } from './types'

// 63 to 65 Bridge Street and 16 and 17 St John's Street, the pink stucco house
// round the corner opposite the Round Church. Its front goes on in w1288738597.
// Sources beside the shared front in regional/johnsBowFront.ts. The mint green
// shopfront with gold letters is that of March 2026. The hanging sign:
// https://commons.wikimedia.org/wiki/File:Cambridge,_Shop_sign_for_Pocket_Watch_%5E_Petticoats_-_geograph.org.uk_-_7533992.jpg (4 July 2023)
const model: BuildingDetail = {
  id: 'w1288738594',
  name: '63 to 65 Bridge Street and 16 and 17 St John’s Street',
  aliases: ['Pocket Watch & Petticoats'],
  view: [73.2, -492.6, 71.2, -481.1, 4.6],
  wall: pink,
  roof: tile,
  eaves: 9,
  roofRise: 1.95,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 9) return false
    const level = k.scope === 'building' ? 0 : foundationLevel(site),
      foot = (a: Vec2, b: Vec2) => (k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base)
    pinkFront(k, site, joint, bowWidth)
    bowFlags(k, joint, 10, 2.6)
    bowFlags(k, 10, bowWidth, 4.6)
    // A second range behind, with its ridge a metre from the party wall.
    const party = shell(k, site, 0),
      { map } = party.frame,
      deep = (s: number): Vec2 => bow(s, -back + 0.06).p,
      q = ([x, z]: Vec2, h: number): Point => [x, h, z],
      end = 9.4,
      low = 8.65,
      high = 10.3
    const run = Math.hypot(p[0][0] - p[8][0], p[0][1] - p[8][1]),
      side = (d: number): Vec2 => [
        p[8][0] + ((p[0][0] - p[8][0]) * d) / run,
        p[8][1] + ((p[0][1] - p[8][1]) * d) / run,
      ],
      crest = side(run - 1.02),
      eaves = side(run - 2.95)
    pitch(k, [q(p[0], 9.6), q(map([end + 0.4, 0]), 9.6), q(map([end, 1]), high), q(crest, high)], tile)
    pitch(k, [q(eaves, low), q(map([end - 1.3, 2.9]), low), q(map([end, 1]), high), q(crest, high)], tile)
    pitch(
      k,
      [
        q(bow((joint + bowWidth) / 2, -5.1).p, low),
        q(deep(bowWidth - 9.1), low),
        q(side(back), low),
        q(eaves, low),
        q(map([end - 1.3, 2.9]), low),
        q(deep(joint), low),
        q(deep(11.2), low),
      ],
      felt
    )
    along(k, p[8], p[0], (w) => {
      const f = foot(p[8], p[0])
      plate(
        k,
        [
          [0, f],
          [w, f],
          [w, 9.58],
          [w - 1.02, high - 0.02],
          [w - 2.95, low],
          [back, low],
          [-ridge[0], ridge[1] - 0.03],
          [0.3, 8.97],
          [0, 8.97],
        ],
        [],
        gault
      )
      k.box((back + w - 2.95) / 2, low + 0.05, -0.1, w - 2.95 - back, 0.12, 0.24, lead)
    })
    // The brick stack seen over the curve.
    on(k, 19.9, () => stack(k, 0.3, -4.2, 1.35, 1.0, 8.6, 12.8, 'stock:#e6d8c0', 4))
    // Hanging sign at the joint with No. 15.
    on(k, 30.1, () => {
      const y = 4.85
      k.rod(0, y, 0, 0, y, 1.02, 0.02, iron, 7)
      k.ball(0, y, 1.05, 0.035, 0.035, 0.035, iron)
      k.box(0, y + 0.02, 0.02, 0.09, 0.34, 0.03, iron)
      for (let i = 0; i < 6; i++) {
        const [a, b] = [i, i + 1].map((j) => (j / 6) * Math.PI)
        k.rod(
          0,
          y + 0.02 + 0.13 * Math.sin(a),
          0.34 - 0.3 * Math.cos(a),
          0,
          y + 0.02 + 0.13 * Math.sin(b),
          0.34 - 0.3 * Math.cos(b),
          0.011,
          iron,
          5
        )
      }
      for (const z of [0.3, 0.86]) k.rod(0, y - 0.02, z, 0, y - 0.14, z, 0.009, iron, 5)
      k.box(0, y - 0.56, 0.58, 0.03, 0.84, 0.76, 'enamel:#f3f1ec')
      for (const s of [-1, 1])
        k.at(s * 0.017, y - 0.56, 0.58, (s * Math.PI) / 2, () => {
          const style = { border: false, weight: 700, height: 0.86, pixelsPerMetre: 520, font: 'Georgia,serif' }
          ;['Pocket', 'Watch', '&', 'Petticoats'].forEach((t, i) =>
            k.sign(
              -0.17 - 0.01 * i,
              0.28 - 0.13 * i,
              0.002,
              t.length > 6 ? 0.36 : 0.27,
              0.12,
              t,
              'transparent',
              '#17181a',
              0,
              style
            )
          )
          k.sign(
            0,
            -0.37,
            0.002,
            0.7,
            0.05,
            'CAMBRIDGE · BURY ST EDMUNDS · IPSWICH',
            'transparent',
            '#17181a',
            0,
            style
          )
          // The woman in the black skirt.
          k.tri([0.2, -0.02, 0.003], [0.03, -0.29, 0.003], [0.35, -0.29, 0.003], '#17181a')
          k.tri([0.13, 0.15, 0.003], [0.2, -0.04, 0.003], [0.26, 0.15, 0.003], '#c98d8d')
          k.ball(0.195, 0.23, 0.002, 0.04, 0.055, 0.004, '#17181a')
        })
    })
    return true
  },
}
export default model
