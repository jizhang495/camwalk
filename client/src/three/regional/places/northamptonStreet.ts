import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { bush, kerbside, pave } from '../castleEndGround'
import { pieredWall } from '../gardenIron'
import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import { thicket } from '../ruralParts'
import { masonry, stand } from '../yardParts'
import {
  clipped,
  cornerBush,
  drivePier,
  driveWall,
  driveYaw,
  gardenHedge,
  golden,
  lamps,
  lowGreen,
  planterHigh,
  planters,
  side,
  terrace,
} from './plans/northamptonStreet'

// South side of Northampton Street before numbers 21 to 30:
//   https://www.geograph.org.uk/photo/5224686 (18 June 2016), planters, hedges and
//   the buff surface beside the almshouses
//   https://www.geograph.org.uk/photo/2210785 (26 December 2010), hedge and brick piers
//   https://www.geograph.org.uk/photo/7796821 (27 April 2024), pavers in the lane
//   https://www.geograph.org.uk/photo/5224692 (18 June 2016), lamp and shrub at number 26
//   https://www.geograph.org.uk/photo/6524169 (1 July 2020), pier and wall by the drive
// The depth of the planters and the far end of the lane are estimates.
const flags = 'pavement:#d2cbbf',
  setts = 'pavement:#cdbfb2',
  buff = 'aggregate:#c7b797',
  white = 'paintedStock:#efede6',
  dark = 'brick:#b4b0a6',
  brown = masonry('gault:#9c8b74'),
  slab = 'stone:#8b8474',
  black = 'metal:#1e2123'

/** Black column with a short bracket and a flat lantern. Local +Z points to the street. */
function lamp(k: Kit) {
  k.cyl(0, 0.75, 0, 0.09, 0.1, 1.7, black, 10)
  k.cyl(0, 0.2, 0, 0.12, 0.12, 0.12, black, 10)
  k.cyl(0, 1.62, 0, 0.1, 0.1, 0.07, black, 10)
  k.cyl(0, 4.7, 0, 0.045, 0.07, 6.3, black, 8)
  k.rod(0, 7.75, 0, 0, 8.05, 0.95, 0.03, black, 6)
  k.box(0, 8.08, 1.25, 0.26, 0.09, 0.7, black, -0.1)
  k.box(0, 8.025, 1.27, 0.19, 0.015, 0.5, '#e8e4d2', -0.1)
}

function* paint(k: Kit) {
  // Pavers fill the lane between the two gables and run out behind the houses.
  pave(
    k,
    [
      [-291.8, -703.6],
      [-283.8, -694.5],
      [-280.9, -697],
      [-279, -695],
      [-280.3, -693.8],
      [-277.1, -690.2],
      [-280.4, -686.2],
      [-288.6, -691.2],
      terrace(-0.2, -6.12),
      terrace(0, 0),
      terrace(-0.4, 1.8),
    ],
    -0.034,
    setts
  )
  yield
  pave(
    k,
    [side(1.9, 0), side(20.3, 0), side(20.3, 1), side(18.4, 3.3), side(1.2, 3.3), side(0, 2.2), side(0, 0)],
    -0.034,
    buff
  )
  yield
  kerbside(k, [[-284.6, -709.9], [-291.8, -703.6], [-291.2, -702.9]], ['w3792618'], flags, 3)
  kerbside(k, [terrace(-0.1, 0), terrace(27.75, 0), terrace(30, 0.3)], ['w3792618'], flags, 3)
  yield

  // White planters, a clipped evergreen, a golden shrub and low green beside it
  for (const [a, b, out] of planters) {
    const n = Math.ceil((b - a) / 1.6),
      yaw = Math.atan2(0.7501, -0.6613)
    for (let i = 0; i < n; i++)
      stand(k, side(a + ((b - a) * (i + 0.5)) / n, out / 2), yaw, () => {
        const w = (b - a) / n
        k.box(0, planterHigh / 2 - 0.1, out / 2 - 0.11, w + 0.01, planterHigh + 0.2, 0.22, white)
        k.box(0, planterHigh - 0.05, -0.1, w + 0.01, 0.06, out - 0.24, 'matte:#4b3c2f')
      })
    for (const s of [a + 0.11, b - 0.11])
      stand(k, side(s, out / 2), yaw, () => k.box(0, planterHigh / 2 - 0.1, 0, 0.22, planterHigh + 0.2, out, white))
  }
  hedge(k, clipped, 2, 0.95, '#3f5a36')
  yield
  thicket(k, golden, 0.95, 1.4, { core: ['#8f9a45', '#7f8c3e'], tints: ['#c9c65a', '#b9bd52', '#d6d06c'] })
  thicket(k, lowGreen, 0.8, 0.85, { core: ['#4f6b3c', '#45603a'], tints: ['#6f8d52', '#5f7f48'] })
  yield

  // Low wall with piers and a hedge behind it
  pieredWall(k, gardenHedge, { height: 0.55, depth: 0.25, brick: 'brick:#c9bba6', cap: 'brick:#a89c8a', bay: 2.4, proud: 0 })
  const [a, b] = gardenHedge
  const inward = (p: Vec2): Vec2 => [p[0] - 0.24, p[1] - 0.3]
  hedge(k, [inward(a), inward(b)], 1.45, 0.62, '#4a6638')
  for (const t of [0.02, 0.98])
    stand(k, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], 0.7, () => {
      k.box(0, 0.5, 0, 0.36, 1.3, 0.36, 'brick:#c9bba6')
      k.box(0, 1.17, 0, 0.42, 0.07, 0.42, slab)
    })
  bush(k, ...cornerBush, 0.62, 1.55, 23, ['#6d9a4a', '#7fae55', '#5f8a42', '#8dbb60'])
  yield

  // Brown pier by the drive and the short wall that joins it to number 30
  pieredWall(k, driveWall, { height: 2.3, depth: 0.34, brick: dark, cap: slab, bay: 4, proud: 0 })
  stand(k, drivePier.at, driveYaw, () => {
    const { wide, height } = drivePier
    k.box(0, height / 2 - 0.2, 0, wide, height + 0.2, wide, brown)
    k.box(0, height - 0.05, 0, wide + 0.1, 0.07, wide + 0.1, brown)
    k.box(0, height + 0.05, 0, wide + 0.2, 0.13, wide + 0.2, slab)
  })
  for (const [at, yaw] of lamps) stand(k, at, yaw, () => lamp(k))
}

export default { paint } satisfies Place
