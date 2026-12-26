import { fronted } from '../regional/trumpingtonRowParts'
import { bronze, bronzeStorey, court, dark, even, part, ranks } from '../regional/unionRoadParts'
import { frontage, schoolOutline } from '../regional/unionSchoolFront'
import type { BuildingDetail } from './types'

// West end of the Stephen Perse sports and learning building, completed in
// 2017. The old admin corridor was demolished under 15/1303/FUL.
// https://democracy.cambridge.gov.uk/ieDecisionDetails.aspx?AIId=15194
// https://cdcstudio.co.uk/projects/stephen-perse-foundation/
// EA 1 m returns from TL4555, P_10771, 11 December 2019. A low front at
// 6.7 m, a 10.1 m central bay and a recessed roof at 13.5 m towards the
// east. Estimate the openings, reveals and returns to the older building.
const roof = 'matte:#4d5052'
const look = { frame: dark, glass: 'glass:#3f4b53' }

const model: BuildingDetail = {
  id: 'w172029686',
  name: 'Stephen Perse sports and learning building, west wing',
  partOf: 'w172029694',
  view: [537.25, 740.1, 540, 747.8, 5.9],
  wall: court,
  roof,
  eaves: 10.1,
  roofRise: 0,
  mass(k, site) {
    if (schoolOutline(site) === site.points) return false
    const { inset, stair, link, end, linkDepth, notch, turn, rear } = frontage
    fronted(k, site, 2, () => {
      // Low brickwork below the recessed bronze storey, beside w172029697.
      part(k, {
        at: [0, stair, inset, 4],
        top: 6.75,
        wall: court,
        roof,
        coping: bronze,
        back: false,
        left: false,
        right: false,
        front: () => ({
          holes: [
            ...ranks([1.1, 5.8], 1.04, [[0.03, 2.72]], 0.22),
            ...ranks([2.12, 5.9], 2.25, [[3.75, 5.94]], 0.38),
          ],
          look,
        }),
      })
      // The inset on the east return leaves room for the rear block.
      part(k, { at: [0, stair, 4, turn], top: 9.4, wall: court, roof: false, right: false, left: false })
      part(k, {
        at: [notch, stair, turn, rear],
        top: 9.4,
        wall: court,
        roof: false,
        front: false,
        right: false,
        back: (w) => ({
          holes: ranks(even(0, w, 2), 2.2, [
            [0.35, 2.86],
            [4.2, 6.45],
          ]),
          look,
        }),
      })
      bronzeStorey(k, [0, stair, 4, turn], 13.6, { back: false, left: false })
      bronzeStorey(k, [notch, stair, turn, rear], 13.6, { front: false })

      // Taller bay, then the two-storey link to the old school.
      part(k, {
        at: [stair, link, inset, rear],
        top: 10.05,
        wall: court,
        roof,
        coping: bronze,
        front: (w) => ({
          holes: ranks(
            [w * 0.56],
            2.64,
            [
              [0.72, 2.86],
              [4.06, 5.94],
              [7.17, 9.12],
            ],
            0.42
          ),
          look: { ...look, across: 3 },
        }),
      })
      part(k, {
        at: [link, end, inset, linkDepth],
        top: 6.65,
        wall: court,
        roof,
        left: false,
        front: (w) => ({
          holes: ranks(
            [w / 2],
            1.72,
            [
              [0.96, 2.74],
              [4.12, 5.92],
            ],
            0.18
          ),
          look,
        }),
      })
    })
    return true
  },
}
export default model
