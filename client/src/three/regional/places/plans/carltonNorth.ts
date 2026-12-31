import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Timber posts both sides of the approach at No. 85, seen from the path
// across the road. Council report, 21 March 2019, appendix C, item 36.
// https://democracy.cambridge.gov.uk/documents/b12400/Second%20Circulation%20Agenda%2021st-Mar-2019%2017.00%20Environment%20and%20Community%20Scrutiny%20Committee.pdf?T=9#page=33
export const posts: Vec2[] = [
  [205.87, -2211.83],
  [208.77, -2218.56],
]
export const railYaw = -1.9563
export const rack: Vec2 = [223.23, -2209.03]
export const front = frameAt([199.98, -2214.83], 1.3175)

const ways = ['w356317764', 'w4075985', 'w400576768', 'w928562990']

export default {
  bounds: [199, -2242, 237, -2208],
  ways,
  unraised: ways,
  solids: [
    ['south-post', post(posts[0], 0.17), 1.08],
    ['north-post', post(posts[1], 0.17), 1.08],
    ['cycle-rack', plot(rack, railYaw, 1.95, 0.45), 0.4],
    ['garden-tree', post(front(5.81, 2.25), 0.09), 1.64],
  ],
  // EA 1 m first and last returns, 2022. The taller crowns extend over
  // the kerb. Stems stand on the open grass between the drive cuts.
  trees: [
    [152, -2051.9, 8.8, 4.1],
    [160.8, -2070.2, 13.6, 9.2],
    [145.4, -2078.1, 12.2, 7],
    [146.5, -2083.1, 13.6, 9.4],
    [169.3, -2085.6, 14, 8],
    [147.8, -2092.1, 13.3, 10.5],
    [156.9, -2093.8, 5.6, 7.7],
    [162, -2104.6, 6.6, 4.5],
    [176.6, -2139.2, 9, 7],
    [208.2, -2197.6, 9.9, 8.1],
    [210.8, -2201.6, 17, 8.3],
    [209.2, -2219.3, 5.5, 5.2],
    [212.1, -2226.3, 11.6, 9.6],
    [220.6, -2226.1, 18.9, 10.4],
    [213.8, -2230.2, 19.2, 10.9],
    [225.2, -2237.7, 15.9, 8.1],
    [221.1, -2247.1, 19.9, 9.8],
    [236.1, -2253.7, 12.6, 7.7],
    [227.2, -2261.3, 9.8, 8.4],
    [229.5, -2266.7, 18.3, 10.6],
    [233.5, -2275.8, 4.9, 4.1],
  ],
} satisfies PlacePlan
