import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, thicketEnds, type Yard } from '../../yardPlan'

// The long terrace of sash windows at 9–19 faces the rendered bays
// at 10–14. The gravel drives have a separate footpath beside the hedge.
// https://www.rightmove.co.uk/house-prices/details/29643c7d-a11c-422f-b839-6a53d5d46cea
// https://www.rightmove.co.uk/house-prices/details/adcdfb92-03b7-43a6-b611-5f83cb3981e2
const sashYaw = Math.atan2(26.3, -18.4)
const sash = frameAt([1990.4, -2474.1], sashYaw)
const light = frameAt([1984.3, -2543.1], Math.atan2(-3.8, 4.3))

// The short side wall at 40B is beside a mapped drive. Only the ground
// between the salon and cycle track w167037109 needs filling.
const salon = frameAt([2060.9, -2427.6], Math.atan2(-5.3, 5.7))
const bay = frameAt([2034, -2483], -Math.PI / 4)
const end = frameAt([2015.2, -2433.6], Math.atan2(4.4, -3))
const door = frameAt([2021.2, -2424.9], Math.atan2(4.3, -3))
const arch = frameAt([2078.2, -2411.1], Math.atan2(-4.2, 4.5))
const bow = frameAt([2068.1, -2353.4], Math.atan2(3.7, -2.4))
const detached = frameAt([2094.5, -2378.4], Math.atan2(-4.5, 4.7))
const lowYaw = Math.atan2(-5.5, 6.3)
const low = frameAt([2085.5, -2395.6], lowYaw)
const flatsYaw = Math.atan2(-10.8, 13.2)
const flats = frameAt([2103.4, -2373.8], flatsYaw)
const sideYaw = Math.atan2(4, -2.1)
const side = frameAt([2080.3, -2333.5], sideYaw)
const gardenYaw = Math.atan2(5.6, -6.4)
const garden = frameAt([2128.2, -2358.7], gardenYaw)
const court = frameAt([2110.8, -2351.9], Math.atan2(-5.6, 6.4))
const porch = frameAt([2124.5, -2336.3], Math.atan2(-4, 4.5))
const nuffield = frameAt([2137.2, -2310.2], Math.atan2(-5.9, 6.4))
export const yaw = Math.atan2(-4.5, 5)
export const gable = frameAt([2049.6, -2453.8], yaw)

export const details = {
  letterbox: { at: low(3.368, 0), angle: lowYaw },
  gables: [flats(5.045, 0.876), flats(11.317, 0.876)],
  flatsYaw,
  pipes: [garden(0.143, 0), garden(3.151, 0)],
  gardenYaw,
  entrance: { at: side(4.512, -4.308), angle: sideYaw + Math.PI / 2 },
}

// In the gravel foreground, keep the bicycles on the thin hard strip
// beside the hedge. Both leave a clear walk up to the blue door.
// https://www.rightmove.co.uk/house-prices/details/5bdd284e-794b-4d3e-8ffd-deb5daf6e87c
export const cycles = [
  { at: door(7.783, 11.669), angle: Math.atan2(4.3, -3) + 0.126 },
  { at: door(8.283, 14.062), angle: Math.atan2(4.3, -3) + 0.194 },
  { at: sash(9.252, 8.836), angle: sashYaw + 0.16 },
]

export const gardens: Yard = {
  paving: [
    // Gravel crosses the narrow gap between Nos. 10 and 12 below the timber screen.
    {
      ring: [light(-0.262, 0.033), light(-0.264, 8.983), light(0.291, 8.978), light(0.286, 0.033)],
      finish: 'aggregate:#bfad93',
      y: -0.025,
    },
    // A separate path beside the hedge at 17 runs the length of the drive.
    {
      ring: [sash(10.036, 0.361), sash(10.128, 12.861), sash(11.296, 12.861), sash(11.017, 0.361)],
      finish: 'asphalt:#c1ad91',
      y: -0.004,
    },
    // The open side run at 63 extends past the covered entrance to the garage.
    // https://www.rightmove.co.uk/house-prices/details/d34354e8-b38e-49c2-844b-3f02abe9c22c
    {
      ring: [side(4.495, -9.495), side(4.495, 0.16), side(7.484, 0.16), side(7.484, -9.495)],
      finish: 'asphalt:#a49d88',
      y: -0.024,
    },
    {
      ring: [side(4.495, 0.16), side(4.495, 9.164), side(7.791, 9.164), side(7.484, 0.16)],
      finish: 'aggregate:#bfa584',
      y: -0.024,
    },
    {
      ring: [porch(-1.485, -0.789), porch(-1.461, 9.448), porch(0.152, 9.456), porch(0.152, -0.789)],
      finish: 'herringbone:#b79073',
      y: -0.023,
    },
    // The two mapped fronts at 35 and 37 meet at a fractional angle.
    // Let the gravel continue across the seam as in the 2021 listing.
    {
      ring: [door(5.021, 0.026), door(4.719, 7.838), door(5.438, 7.825), door(5.411, 0.027)],
      finish: 'aggregate:#c1ab8b',
      y: -0.026,
    },
    // Two side drives lead around the continuous wall at 60–62. They join
    // behind the planting, leaving clear routes to both recessed doors.
    // https://www.rightmove.co.uk/house-prices/details/cb0df95f-4077-4905-a384-42e3d2b56625
    {
      ring: [court(-2.824, -0.026), court(-2.824, 7.951), court(0.669, 9.402), court(0.669, -0.026)],
      finish: 'asphalt:#a2998c',
      y: -0.021,
    },
    {
      ring: [court(-2.824, -8.012), court(-2.824, -0.026), court(-0.044, -0.026), court(-0.044, -8.012)],
      finish: 'asphalt:#a2998c',
      y: -0.021,
    },
    {
      ring: [court(0.669, -0.026), court(0.669, 4.692), court(14.721, 4.692), court(14.721, -0.026)],
      finish: 'asphalt:#a2998c',
      y: -0.021,
    },
    {
      ring: [court(14.721, -0.026), court(14.721, 11.851), court(18.877, 12.521), court(18.877, -0.026)],
      finish: 'asphalt:#a2998c',
      y: -0.021,
    },
    {
      ring: [court(0.199, -18.223), court(0.199, -16.55), court(8.459, -16.55), court(8.459, -18.223)],
      finish: 'flags:#aaa598',
      y: -0.019,
    },
    {
      ring: [salon(-0.642, -0.178), salon(-0.892, 3.189), salon(7.8, 5.89), salon(7.8, -0.178)],
      finish: 'flags:#c1afa1',
      y: -0.023,
    },
    {
      ring: [door(6.511, 0.442), door(7.674, 15.666), door(8.903, 15.666), door(7.307, 0.442)],
      finish: 'asphalt:#d8c9ad',
      y: -0.004,
    },
    // Two worn tyre tracks across the turf beside the end house.
    // https://www.rightmove.co.uk/house-prices/details/13685e33-bc0a-4209-9489-9a4df5887a45
    ...[1.056, 2.771].map((x) => ({
      ring: [end(x - 0.271, 1.484), end(x - 0.222, 15.334), end(x + 0.324, 15.334), end(x + 0.214, 1.484)],
      finish: 'aggregate:#bca785',
      y: -0.018,
    })),
  ],
  edges: [
    {
      kind: 'leaves',
      line: [sash(11.342, 1.076), sash(11.362, 12.203)],
      height: 1.674,
      depth: 0.525,
      tint: '#617939',
      sprays: 1.196,
    },
    // https://www.rightmove.co.uk/house-prices/details/7006687d-efe8-4dc1-b214-5480d6fdf282
    {
      kind: 'leaves',
      line: [sash(21.021, 0.942), sash(21.016, 9.544)],
      height: 1.332,
      depth: 0.497,
      tint: '#647b39',
      sprays: 0.875,
    },
    {
      kind: 'leaves',
      line: [sash(26.104, 1.097), sash(26.272, 10.861)],
      height: 1.472,
      depth: 0.718,
      tint: '#5d7439',
      sprays: 2.533,
    },
    {
      kind: 'wall',
      line: [porch(-1.587, -0.84), porch(-1.54, 9.419)],
      height: 0.598,
      tint: 'gault:#978365',
      coping: '#9a8e75',
    },
    {
      kind: 'wall',
      line: [court(1.079, 7.953), court(14.21, 11.327)],
      height: 1.105,
      tint: 'gault:#e6d6af',
      coping: '#e0d4be',
    },
    // This is a side boundary at 70 in the council's 2016 survey.
    {
      kind: 'leaves',
      line: [nuffield(8.332, 0.991), nuffield(8.28, 9.415)],
      height: 2.378,
      depth: 0.954,
      tint: '#41592f',
      sprays: 2.137,
    },
    // The outer hedges of the gravel court at 37 splay towards the road.
    // The taller conifer hedge stands beside the tracks at 33.
    {
      kind: 'leaves',
      line: [door(1.403, 1.271), door(2.487, 8.441), door(3.758, 15.357)],
      height: 1.172,
      depth: 0.763,
      tint: '#6e8845',
      sprays: 2.72,
    },
    {
      kind: 'leaves',
      line: [door(7.195, 1.343), door(8.409, 8.769), door(9.732, 15.651)],
      height: 1.298,
      depth: 0.752,
      tint: '#687937',
      sprays: 2.577,
    },
    {
      kind: 'leaves',
      line: [end(0.184, 0.533), end(-0.277, 14.747)],
      height: 2.451,
      depth: 0.865,
      tint: '#6b844c',
      sprays: 2.24,
    },
  ],
  // One parked hatchback, left of the tall bay at No. 28.
  // https://www.rightmove.co.uk/house-prices/details/4e68e05b-7be1-48cf-9877-c49518adc858
  cars: [
    parked(bay(-0.59, 6.867), bay(-0.211, 2.902), 4, 0.957),
    parked(sash(7.751, 8.623), sash(7.739, 4.824), 6, 0.963),
    parked(light(9.197, 3.713), light(9.247, 0.92), 0, 0.94),
  ],
  bins: [
    [...gable(4.512, 6.096), yaw + 0.247, '#393b3b'],
    [...gable(5.309, 6.056), yaw + 0.134, '#2c5443'],
  ],
  shrubs: [
    [...sash(8.621, 3.214), 0.732, '#567039'],
    [...sash(9.416, 3.937), 0.518, '#768043'],
    [...sash(9.115, 4.653), 0.483, '#6c8542'],
    [...sash(22.621, 0.676), 0.429, '#44663b'],
    [...sash(24.849, 0.535), 0.382, '#708843'],
    [...light(5.03, 5.581), 0.323, '#728044'],
    [...light(5.138, 3.67), 0.327, '#5e7647'],
    [...light(2.663, 0.875), 0.301, '#617d4b'],
    [...low(0.677, 0.418), 0.288, '#728745'],
    [...low(1.376, 0.472), 0.23, '#a74753'],
    [...low(2.79, 0.428), 0.244, '#768144'],
    [...detached(0.893, 0.963), 0.966, '#536a36'],
    [...detached(1.801, 0.761), 0.627, '#657e48'],
    [...detached(2.721, 0.864), 0.882, '#516234'],
    [...detached(5.868, 0.739), 0.762, '#647344'],
    [...door(2.456, 9.39), 0.646, '#7b8541'],
    [...door(3.922, 15.524), 0.727, '#667e43'],
    [...door(8.971, 11.424), 0.842, '#597232'],
    [...low(7.839, 1.821), 1.719, '#4f6e3c'],
    [...flats(1.63, 1.26), 0.561, '#7e4f38'],
    [...flats(3.796, 1.344), 0.824, '#8a7151'],
    [...flats(6.764, 1.439), 0.935, '#576d37'],
    [...flats(9.762, 1.353), 0.85, '#6e783d'],
    [...flats(11.994, 1.422), 0.647, '#846055'],
    [...flats(14.514, 1.243), 0.835, '#516336'],
    [...court(5.643, 5.736), 1.549, '#70834b'],
    [...court(8.255, 5.569), 2.127, '#476633'],
    [...court(10.238, 5.751), 1.546, '#657537'],
    [...court(12.545, 3.342), 1.734, '#566831'],
    // https://www.rightmove.co.uk/house-prices/details/52620ffa-fc72-43f6-ad73-ea702ee5d656
    [...porch(3.524, 1.867), 1.185, '#a58a57'],
    [...porch(4.743, 1.541), 0.858, '#798348'],
    [...porch(5.814, 2.283), 1.721, '#7b6a44'],
    [...porch(6.951, 1.861), 2.623, '#7c5b44'],
    [...gable(1.184, 1.164), 2.416, '#73682e'],
    [...gable(2.201, 1.241), 1.62, '#809047'],
    // The shrub at 46 projects to the drive, hiding part of the lower bay.
    // https://www.rightmove.co.uk/house-prices/details/a325874b-61d5-4156-98ac-82e6097eb951
    [...arch(5.376, 4.083), 1.812, '#486831'],
    [...arch(5.235, 5.261), 2.539, '#486a31'],
    [...arch(5.117, 6.592), 2.927, '#557335'],
    [...arch(5.543, 7.821), 2.326, '#4c6431'],
    // https://www.rightmove.co.uk/house-prices/details/71381c49-1be8-410b-8cf0-28d7f136e698
    [...bow(-5.391, 2.722), 2.568, '#456440'],
    [...bow(-4.796, 1.291), 2.098, '#636433'],
    [...bow(-2.562, 0.532), 0.798, '#49622b'],
    [...bow(0.936, 0.932), 0.358, '#779042'],
    [...bow(2.217, 1.082), 0.486, '#71863f'],
    [...bow(3.196, 1.058), 0.423, '#627c31'],
  ],
}
const guarded = guards(gardens)
export default {
  bounds: [1975, -2544, 2145, -2296],
  trees: [
    [...court(1.813, 5.993), 6.845, 4.512],
    [...low(7.915, 2.013), 5.478, 3.217],
    [...gable(4.859, 7.106), 7.227, 3.796, 'Picea'],
    [...bow(-3.81, 1.586), 5.206, 3.496],
  ],
  walls: guarded.walls,
  solids: [
    ...guarded.solids,
    ...thicketEnds(gardens),
    ...bushes(gardens),
    ...cycles.map(({ at, angle }, i): NonNullable<PlacePlan['solids']>[number] => [
      'cycle-' + i,
      plot(at, angle, 0.581, 1.767),
      1.069,
    ]),
  ],
} satisfies PlacePlan
