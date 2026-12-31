import type { Vec2 } from '../../../../geo'
import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The wooden table stands on the lawn behind Williams House. Its
// position and size follow the view in the college guide, p. 8.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=8
export const picnic: Vec2 = [-1169.49, 662.62]
export const yaw = -0.176

// The clinic in Morrison House has one 18 cm step. Keep the cycles
// clear of the path through the gap in the existing yew hedge.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-students
// https://www.wolfson.cam.ac.uk/news/i-consider-person-rather-just-presenting-issue-meet-college-nurse-sally-maccallum
export const side = ruler([
  [-1149.1, 679.2],
  [-1148.2, 669.6],
])
export const rack = ruler([side.at(0.46, 1.26), side.at(3.61, 1.26)])
export default {
  bounds: [-1172, 660, -1145, 680],
  solids: [
    ['table', boxAt(picnic, yaw, 1.67, 1.46), 0.78],
    ['cycles', boxAt(rack.at(rack.long / 2, 0), rack.yaw(0), rack.long - 0.26, 1.75), 0.83],
  ],
} satisfies PlacePlan
