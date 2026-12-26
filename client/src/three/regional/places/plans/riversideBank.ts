import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Riverside w3875326, looking west towards Abbey Road, October 2024.
// The two lanterns share a post on the river kerb. Pale vertical bars
// and two close upper rails continue round the bend towards the bridge.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=cRLdPAxhae4xbfp7CV_cPg&heading=275.90&pitch=-6.30&fov=90
// White paint on galvanised steel, March 2012 appraisal, pp. 17–18.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/RIVERSIDE%20CAA.pdf#page=21

// Estimate the post line 24 cm inland from the Cam (w304067419).
// Beyond Priory Road the bank pinches in. Bring it to within 15 cm
// of the water past Saxon Road to retain the full raised footway.
// The 2017 Riverside options appraisal §4.1 describes vertical infill
// and former gates. Estimate one closed panel opposite Priory Road.
// https://democracy.cambridge.gov.uk/documents/s38209/Appendix%20D%20-%20Riverside%20Options%20Appraisal%20FINAL%20dated%20030317.pdf
const hinge: Vec2 = [1456.9, -785.81]
const latch: Vec2 = [1458.12, -785.68]
const west: Vec2[] = [
  [1364.55, -792.4],
  [1367.35, -793.17],
  [1375.23, -794.66],
  [1392.2, -794.96],
  [1402.08, -794.46],
  [1410.77, -793.56],
  [1429.76, -790.36],
  [1450.27, -786.46],
  hinge,
]
const east: Vec2[] = [
  latch,
  [1470.49, -784.46],
  [1493.62, -784.56],
  [1510.76, -787.37],
  [1525.95, -792.16],
  [1557.56, -804.56],
  [1559.1, -805.25],
]
export const bank = [...west, ...east]
// Estimated 18 cm behind the kerb, 9.5 m into segment 1.
export const lamp: Vec2 = [1386.38, -791.19]
const [x, z] = lamp

export default {
  bounds: [1364, -806, 1560, -776],
  walls: [
    ['abbey', west, 0.14, 1.14],
    ['gate', [hinge, latch], 0.14, 1.14],
    ['saxon', east, 0.14, 1.14],
  ],
  solids: [
    [
      'lamp',
      [
        [x - 0.08, z - 0.08],
        [x + 0.08, z - 0.08],
        [x + 0.08, z + 0.08],
        [x - 0.08, z + 0.08],
      ],
      5.74,
    ],
  ],
} satisfies PlacePlan
