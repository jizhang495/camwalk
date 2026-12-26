import type { Vec2 } from '../../geo'
import { beside } from './dollsClosePlan'
import { backs, gated, laid, oldBrick, oldCap, type Gate } from './kiteGrounds'
import { carportPosts, maidsEnds } from './kiteOpenings'
import type { PlacePlan } from './places'
import { guards, merge, plot, type Edge, type Shed, type Yard } from './yardPlan'

// The ground behind the terraces between New Square, Salmon Lane and Brunswick Terrace.
//
// Measured: the depth of the gardens, the taller trees, the sheds and garages and the tall side
// walls of Brunswick Terrace, from the Environment Agency 1 m height survey of 2022.
// Seen: Brunswick Terrace from above in the particulars of No 9 (2025),
// https://www.rightmove.co.uk/properties/165689528: gardens of about ten metres with brick walls and
// boards between them, a shed at many ends, then a lane with a brick wall on its far side. The garden side of
// Brunswick Gardens (about 2024), https://www.onthemarket.com/details/11457935: reddish slabs and
// thick evergreens. The wall of the yard south of Denmore Lodge is in its particulars,
// https://www.rightmove.co.uk/properties/88156830.
// Estimates: every other party wall, all gates, sheds of less than two metres, paths, beds and plants.
export type Ground = {
  yard: Yard
  gates: Gate[]
  trees: NonNullable<PlacePlan['trees']>
  /** Parts that a model draws outside its outline. */
  more?: NonNullable<PlacePlan['solids']>
}
type Doors = [s: number, w: number, tint: string][]
const wall = (line: Vec2[], height = 1.9, tint = oldBrick): Edge => ({ kind: 'wall', line, height, tint, coping: oldCap }),
  boards = (line: Vec2[], height = 1.8, tint = '#7d6c56'): Edge => ({ kind: 'board', line, height, tint })
const every = (from: number, step: number, n: number) => Array.from({ length: n + 1 }, (_, i) => from + i * step)
const paints = ['#51604f', '#5b4f42', '#3f4d59', '#6a5a47', '#47564e', '#62564c', '#2f3a45']
const doors = (list: number[], w = 0.95, seed = 0): Doors => list.map((s, i) => [s, w, paints[(i * 3 + seed) % paints.length]])
const store = (at: Vec2, yaw: number, size: Shed['size'], walls = 'stock:#a8a595', roof = '#66686a'): Shed => ({
  at,
  yaw,
  size,
  walls,
  roof,
  door: '#4b5550',
})

// Nos 36 to 48 New Square. The western gardens reach Willow Walk. The eastern ones end at the
// new terrace of Fair Street.
const square = laid([718.8, -328.5], [795.5, -305.6])
const behindFair: Vec2[] = [[773.4, -339.2], [777, -336.6], [795, -334.6], [803.5, -333.6]] // prettier-ignore
export const newSquareBacks: Ground = {
  yard: merge(
    backs({
      at: square,
      parties: [5.4, 12.3, 18.45, 24.6, 30.75, 36.9],
      near: [13, 9.3, 9.3, 9.3, 9.4, 9.4],
      far: [[722, -346.1], [733.2, -345.8], [733.3, -353.1], [761.6, -355.4], [761.3, -345.7], [761.5, -338]], // prettier-ignore
      short: 0.15,
      seed: 1,
      sheds: [2, 4],
    }),
    backs({
      at: square,
      parties: [36.9, 43.05, 49.2, 55.35, 61.5, 67.65, 73.8],
      near: [9.4, 9.5, 9.5, 9.6, 9.6, 11.1, 9.8],
      far: [[761.6, -338.3], ...behindFair],
      short: 0.12,
      seed: 4,
      skip: [0],
      sheds: [1, 3],
    }),
    backs({
      at: laid([773, -346.7], [793.3, -348.6], -1),
      parties: [0, 4.9, 9.8, 14.7, 19.6],
      near: 0.1,
      far: behindFair.slice(0, 3),
      short: 0.12,
      seed: 2,
      skip: [0, 4],
    }),
    { edges: [wall(behindFair), wall([[761.3, -345.8], [762.1, -355.2]])] } // prettier-ignore
  ),
  gates: [],
  trees: [
    [709, -338.2, 7.5, 4],
    [696.2, -346.8, 6, 3.6],
    [786.2, -342.4, 6.4, 4],
    [787, -331.4, 6.6, 4.6],
    [747.4, -349.4, 5, 3.4],
  ],
}

// The yards of Willow Walk and the gardens of the villas on both sides of the service lane.
const laneSide = (from: number, to: number, out: number): Vec2[] =>
  every(from, (to - from) / 4, 4).map((x) => beside(x, out))
export const dollsBacks: Ground = {
  yard: merge(
    backs({
      at: laid([698.1, -365.4], [771.5, -370.1]),
      parties: [0, 10.5, 21, 29.4, 41.1, 51.3, 58.5, 73.2],
      near: 0.1,
      far: laneSide(688, 778, 1.62),
      seed: 0,
      skip: [0, 7],
      brick: 'all',
      yards: true,
    }),
    backs({
      at: laid([684, -389.5], [780, -396], -1),
      parties: [3.6, 13.6, 26.6, 40.8, 54, 68.4],
      near: [0.4, 0.2, 3, 3.1, 0.2, -2],
      far: laneSide(686, 754, -1.62),
      seed: 3,
      skip: [0, 1, 2, 3, 4, 5],
    }),
    { sheds: [store([701.7, -381.7], 0.06 + Math.PI, [5, 4.4, 2.6, 3.8], 'stock:#a8a595', 'slate:#77797c')] }
  ),
  gates: [],
  trees: [
    [719.5, -383.6, 10.7, 6.5],
    [707.4, -386.6, 4.8, 3.6],
    [690, -384.6, 5, 4],
    [743.4, -385.6, 5.5, 4],
    [785.6, -394.2, 5.7, 3.6],
  ],
}

// 24 to 62 Maids' Causeway, down to Salmon Lane.
const salmon: Vec2[] = [[813.3, -387.4], [829, -388], [843.5, -389.4]] // prettier-ignore
const fairWall = gated([[803.35, -403.4], [805.05, -395.25]], 2.1, [[5.6, 1.1, '#3f4d59']]), // prettier-ignore
  salmonWest = gated([[813.4, -387.5], [817.6, -387.65]], 2, doors([2.6])), // prettier-ignore
  salmonEast = gated([[825.3, -387.95], [829, -388.1]], 2, doors([2], 0.95, 2)), // prettier-ignore
  salmonEnd = gated([[829, -388.1], [843.4, -389.45]], 2, [[3.4, 0.95, '#6a5a47'], [7.6, 2.8, '#51604f'], [12.4, 0.95, '#3f4d59']]), // prettier-ignore
  lowGate = gated([[855.15, -390.7], [858.05, -391.05]], 2, [[1.4, 1.8, '#5b4f42']]), // prettier-ignore
  slot = gated([[862.45, -391.4], [864.35, -391.65]], 2, [[0.95, 1, '#47564e']]), // prettier-ignore
  yardGate = gated([[868.15, -391.95], [876.45, -393.4]], 2, [[4, 3.4, '#51604f']]) // prettier-ignore
const eastRow = laid([895.7, -412.9], [993.9, -431.7], -1)
const eastFoot: Vec2[] = [eastRow(0.4, 13.5), eastRow(20.5, 13.5), eastRow(41.2, 13.5)]
export const maidsBacks: Ground = {
  yard: merge(
    backs({
      at: laid([802, -403.3], [824.1, -404.4], -1),
      parties: [10.7, 16.2, 22, 28.7],
      near: [-0.6, 0, 3, 3],
      far: salmon,
      short: 0.12,
      seed: 5,
      sheds: [2],
    }),
    backs({
      at: laid([830.9, -404], [849.9, -405.2], -1),
      parties: [0, 6.4, 13.3, 19.7, 26.4],
      near: [2.7, 0.1, 0.1, 4.4, 0],
      far: [[829, -388], [843, -389.3], [843.1, -393.6], [855, -394.8], [855.2, -390.8], [858.2, -391.1]], // prettier-ignore
      short: 0.12,
      seed: 7,
      skip: [0, 4],
      sheds: [1],
    }),
    backs({
      at: laid([867.6, -406.1], [887.7, -409.6], -1),
      parties: [0.2, 7.3, 13.3, 20.2],
      near: 0.1,
      far: [[868.1, -396.5], [875.8, -397.6], [875.9, -400.2], [888.6, -401.6]], // prettier-ignore
      short: 0.1,
      seed: 2,
      skip: [0, 3],
      yards: true,
    }),
    backs({
      at: eastRow,
      parties: [0.4, 7.6, 14.7, 20.5, 27.4, 34.3, 41.2],
      near: [0.2, -1.8, 6.8, 0.2, 0.1, -2, -2],
      far: eastFoot,
      short: 0.1,
      seed: 4,
      sheds: [0, 3],
    }),
    {
      paving: [
        { ring: [[803.3, -403.5], [805.5, -403.6], [806.3, -397], [811.2, -397.5], [812.5, -396], [805.2, -395.1]], finish: 'flags:#a8a59c' }, // prettier-ignore
{ ring: [[801.9, -403.6], [803.3, -403.6], [805.1, -395.1], [805.4, -391.2], [805.9, -387.2], [804.2, -387.1], [803.2, -395]], finish: 'flags:#a8a59c' }, // prettier-ignore
        { ring: [[804.3, -385.6], [805.9, -387.2], [813.2, -387.7], [829, -388], [843.4, -389.3], [855, -390.7], [868, -391.9], [876.4, -393.3], [889, -394.7], [888.8, -392.3], [828.8, -386.7]], finish: 'asphalt:#a7a49e' }, // prettier-ignore
        { ring: [[868.2, -396.6], [875.8, -397.7], [876.3, -393.5], [868.2, -392]], finish: 'asphalt:#9b9992' }, // prettier-ignore
      ],
      edges: [
        wall(eastFoot),
        wall([[868.1, -396.5], [872.4, -397.1]], 1.5), // prettier-ignore
        ...[fairWall, salmonWest, salmonEast, salmonEnd, lowGate, slot, yardGate].flatMap(({ edges }) => edges),
      ],
      sheds: [store([821.45, -391], 0.04, [7.5, 6.3, 2.55, 2.55]), store([836.6, -393.6], 0.09, [4.7, 4.4, 2.35, 2.35], 'gault:#a8946c')],
    }
  ),
  gates: [
    ...[fairWall, salmonWest, salmonEast, salmonEnd, lowGate, slot, yardGate].flatMap(({ gates }) => gates),
    // Two doors of the garage on the lane.
    ...[819.7, 823.2].map((x): Gate => ({ at: [x, -387.72], yaw: -0.04, w: 2.4, high: 2.1, tint: '#66706a' })),
  ],
  trees: [
    [878, -404.4, 4.8, 3.4],
    [848, -398.6, 5, 3.6],
    [929.6, -410.4, 6.9, 4.6],
    [904.4, -404, 4.4, 3.4],
  ],
  more: maidsEnds,
}

// 27 to 53 Maids' Causeway, up to Denmore Lodge.
const low = laid([846.7, -440.7], [888.3, -445]),
  tall = laid([888.3, -445], [909.7, -449.8]),
  square27 = laid([815.4, -438.3], [839.1, -440.6])
const denmoreWall: Vec2[] = [[846.3, -455.4], [855, -457.4], [864.7, -461.4], [866, -468.9], [872.5, -469.8]], // prettier-ignore
  laneFoot: Vec2[] = [[879, -471.2], [880.8, -477], [887.7, -478]], // prettier-ignore
  lastFoot: Vec2[] = [[895.4, -479.7], [903.1, -481.3]] // prettier-ignore
const north27: Vec2[] = [[814.6, -467.8], [836.7, -468.3]] // prettier-ignore
const brunswickSide = gated([[907.35, -460.9], [903.2, -481.2]], 2.2, [[12, 0.95, '#3f4d59'], [17.4, 2.6, '#51604f']]), // prettier-ignore
  side33 = gated([[837.85, -455.4], [836.75, -468.2]], 1.9, doors([4.6], 0.95, 1)) // prettier-ignore
export const causewayBacks: Ground = {
  yard: merge(
    backs({
      at: low,
      parties: [0, 8.2, 15.1, 22, 28.9, 35.8, 45],
      near: [12.6, 11.7, 11.6, 11.5, 14.2, 11.6, 11.4],
      far: [...denmoreWall, ...laneFoot, ...lastFoot],
      short: 0.12,
      seed: 1,
      skip: [0, 6],
      sheds: [4, 5],
    }),
    backs({
      at: tall,
      parties: [3.3, 12.6, 21.4],
      near: [11.5, 19.7, 11],
      far: [...laneFoot, ...lastFoot],
      short: 0.12,
      seed: 6,
      skip: [2],
    }),
    backs({
      at: square27,
      parties: [0.2, 5.3, 10.3, 16.4, 22.6],
      near: [16, 15.8, 12, 14.7, 14.8],
      far: north27,
      short: 0.12,
      seed: 3,
      skip: [0, 4],
      sheds: [2],
    }),
    {
      // The yard before 1a Brunswick Terrace.
      paving: [{ ring: [[877.2, -481.9], [878.7, -472.6], [879.2, -472.4], [880.7, -477.2], [887.5, -478.2], [886.9, -483.4]], finish: 'asphalt:#a7a49e' }], // prettier-ignore
      edges: [
        wall([[845.95, -450.3], ...denmoreWall], 2.2),
        wall(laneFoot),
        wall(lastFoot),
        wall(north27),
        { kind: 'hedge', line: [[814, -451], [814.5, -467.4]], height: 2.3, depth: 0.9, tint: '#4c6d3b' }, // prettier-ignore
        ...brunswickSide.edges,
        ...side33.edges,
      ],
    }
  ),
  gates: [...brunswickSide.gates, ...side33.gates],
  trees: [
    [822.8, -461.6, 8.8, 5],
    [850.8, -456, 4, 3],
    [882.6, -474.4, 6.8, 4.6],
    [876.4, -462, 3.6, 3],
    [813.6, -447.4, 5.7, 3.8],
    [813.9, -443.2, 5.5, 3.6],
    [818.7, -436.2, 4.2, 3.2],
  ],
}

// 1 to 10 Brunswick Walk, and Brunswick Gardens with its court.
const walkRear = laid([828, -535.8], [823.1, -469.7]),
  walkParties = [0, 8, 16, 22.3, 28.6, 34.9, 41.2, 47.4, 53.7, 60, 66]
const walkFoot: Vec2[] = [[831.25, -536.1], [831.4, -527], [836.6, -471], [836.7, -468.5]] // prettier-ignore
const walkSouth = gated([walkFoot[1], walkFoot[2]], 1.8, doors([5, 13, 18.6, 25, 31.2, 37.6, 43.8, 50])) // prettier-ignore
const southRow = laid([842.7, -491.7], [864.7, -495], -1),
  northRow = laid([859.7, -527.4], [840.7, -524.4], -1)
const southFoot: Vec2[] = [[843.6, -485.3], [866, -488.7]], // prettier-ignore
  northFoot: Vec2[] = [[841, -526.4], [845.4, -535.1], [862.5, -537.7]] // prettier-ignore
const wing = (z: number, u: number, w: number, out: number, eaves: number): Shed =>
  store([walkRear(u, out / 2)[0], z], 1.497, [w, out, eaves, eaves + 0.9], 'stock:#b1a189', 'slate:#7f858c')
export const brunswickGardens: Ground = {
  yard: merge(
    backs({ at: walkRear, parties: walkParties, near: 0.1, far: walkFoot, short: 0.12, seed: 2, skip: [0, 10] }),
    backs({ at: southRow, parties: [0, 5.56, 11.1, 16.7, 22.2], near: 0.1, far: southFoot, seed: 1 }),
    backs({ at: northRow, parties: [0, 4.8, 9.6, 14.4, 18.7], near: 0.1, far: northFoot, seed: 3, sheds: [1] }),
    {
      paving: [
        { ring: [[842.2, -517], [860.9, -519.9], [862.3, -521.1], [864.7, -503.4], [862.9, -503.5], [841.9, -500.8]], finish: 'brick:#8f7061' }, // prettier-ignore
        { ring: [[843.3, -481], [851.6, -482.1], [852.3, -477], [844, -475.8]], finish: 'asphalt:#a7a49e' }, // prettier-ignore
        { ring: [[843.2, -516.4], [849.4, -517.3], [849.6, -514.6], [843.4, -513.7]], finish: 'grass:#8b8a5c', y: -0.02 }, // prettier-ignore
      ],
      edges: [
        wall([walkFoot[0], walkFoot[1]], 1.8),
        wall([walkFoot[2], walkFoot[3]], 1.8),
        wall([[828.2, -535.8], walkFoot[0]], 1.8), // prettier-ignore
        wall([[823.3, -469.3], walkFoot[3]], 1.9), // prettier-ignore
        ...walkSouth.edges,
        boards(southFoot),
        boards(northFoot),
        wall([[842.05, -516.8], [842.1, -512.6]], 0.8, 'brick:#a9765f'), // prettier-ignore
        wall([[841.85, -501], [841.9, -504.8]], 0.8, 'brick:#a9765f'), // prettier-ignore
      ],
      sheds: [wing(-503.4, 32.6, 3.2, 5, 4.6), wing(-498.2, 37.8, 3, 5, 4.4), wing(-488.6, 47.4, 3.4, 3.2, 5.6), wing(-513.4, 22.4, 5, 6, 2.3)],
      shrubs: [
        [844.4, -515.4, 0.9, '#5d7f45'],
        [847.6, -515.8, 0.75, '#8c9a55'],
        [848.8, -515.4, 0.6, '#b5788c'],
      ],
      cars: [
        { at: [848.8, -504.4], yaw: 1.7, paint: 4, scale: 1 },
        { at: [855.2, -505.3], yaw: 1.7, paint: 1, scale: 0.96 },
      ],
      bins: [
        [862.1, -505, -1.42, '#2b2d2f'],
        [862, -505.8, -1.42, '#274a86'],
      ],
    }
  ),
  gates: walkSouth.gates,
  trees: [
    [830.6, -472.6, 5.5, 4],
    [845.8, -515.4, 7.2, 4.6],
    [856.5, -484, 18, 9],
    [862.8, -482.9, 16.6, 8.5],
    [869, -486.4, 11.8, 6],
    [845.4, -533.4, 8, 5],
    [858.2, -536.4, 5.4, 4],
    [866.2, -540.8, 7.5, 5.5],
  ],
  more: carportPosts,
}

// 1 to 25 Brunswick Terrace with the lane behind them, 2 to 24 opposite, and 55 to 71 Maids' Causeway.
const odd = laid([892.9, -488], [879.9, -547]),
  even = laid([911.7, -517.7], [916.8, -492.7]),
  seventies = laid([907.2, -557], [914.3, -518.1]),
  row55 = laid([914.2, -450.7], [964.4, -461])
const oddFoot: [Vec2, Vec2] = [[882.45, -486.3], [869.9, -543.4]] // prettier-ignore
const oddLane = gated(oddFoot, 1.8, doors(every(2.6, 4.65, 11), 0.9, 1))
const evenFoot: Vec2[] = [[930.6, -495.1], [925.5, -519.4]], // prettier-ignore
  sevenFoot: Vec2[] = [[916.4, -557], [918.9, -538.5], [922.4, -522.8], [925.5, -519.4]] // prettier-ignore
const lane71 = gated([[909.3, -486.8], [927.4, -490.4]], 2, doors([3.4, 9, 14.6], 1, 3)) // prettier-ignore
const row55Foot: Vec2[] = [[908.8, -486.7], [927.5, -490.4], [928.7, -484.7], [940.6, -487.1], [952.9, -487.6], [953.3, -479.3], [963, -481.9]] // prettier-ignore
export const brunswickOdd: Ground = {
  yard: merge(
    backs({ at: odd, parties: every(0, 4.647, 13), near: 0.1, far: oddFoot, short: 0.1, seed: 1, skip: [13], sheds: [0, 1, 3, 5, 6, 8, 11] }),
    {
      paving: [{ ring: [[880.4, -486], [882.4, -486.4], [869.9, -543.4], [867.5, -542.9]], finish: 'flags:#b5b0a5' }], // prettier-ignore
      edges: [
        ...oddLane.edges,
        wall([[879.4, -488], [876.8, -500.4]], 2), // prettier-ignore
        wall([oddFoot[1], [879.4, -545.5]], 1.9), // prettier-ignore
        wall([[871.2, -525], [867.5, -541.8]], 2), // prettier-ignore
      ],
    }
  ),
  gates: oddLane.gates,
  trees: [
    [883.9, -494.4, 16.8, 9],
    [875.8, -495.6, 16, 8],
  ],
}
export const brunswickEven: Ground = {
  yard: merge(
    backs({ at: even, parties: every(0, 5.08, 5), near: 0.1, far: evenFoot, short: 0.1, seed: 2, sheds: [1, 2, 4] }),
    backs({ at: seventies, parties: every(0, 5.65, 7), near: 0.15, far: sevenFoot, short: 0.1, seed: 5, skip: [7], brick: 'some', sheds: [1, 5] }),
    backs({
      at: row55,
      parties: [0, 6, 11.7, 17.4, 23.1, 28.8, 34.5, 40.2, 45.9, 51.1],
      near: [12.5, 10.7, 10.8, 14.2, 14, 11, 12.7, 10.7, 10.4, 10.3],
      far: row55Foot,
      short: 0.12,
      seed: 3,
      skip: [0],
      sheds: [1, 3, 6],
    }),
    {
      edges: [
        wall([[912.65, -463.3], [913.25, -465.6], [912.85, -468.2], [909.3, -486.7]], 2.4), // prettier-ignore
        ...lane71.edges,
        wall([[917.05, -492.5], evenFoot[0], evenFoot[1]], 1.9), // prettier-ignore
        boards(sevenFoot.slice(0, 2)),
        wall(sevenFoot.slice(2), 1.9),
        boards(row55Foot.slice(3, 6)),
      ],
    }
  ),
  gates: lane71.gates,
  trees: [
    [930.4, -479.6, 7.8, 5],
    [917.6, -475, 4, 3.2],
    [921.6, -545.4, 5.5, 3],
    [946.4, -478.4, 4.6, 3.6],
  ],
}

// Behind 62 to 71 Jesus Lane, up to the houses of King Street. The survey has a low wing behind Nos 62
// and 63, a wall between their yard and the next, and trees along the south side.
const jesus = laid([583, -418.6], [632.1, -407.7], -1),
  belmont = gated([[571.55, -420.7], [567.7, -404]], 2.2, [[12.4, 2.8, '#3c5c82']]) // prettier-ignore
export const jesusBacks: Ground = {
  yard: merge(
    backs({
      at: jesus,
      parties: [0.2, 12.05, 24.1, 36.1, 42.2],
      near: [0.1, 0.1, 0.1, 0.1, 1.6],
      far: [[567.9, -403.8], [590.4, -403.6], [590.7, -395.4], [620.4, -407.3], [624.1, -409.3]], // prettier-ignore
      short: 0.1,
      seed: 4,
      skip: [4],
      brick: 'all',
    }),
    {
      paving: [
        { ring: [[571.8, -420.8], [582.9, -418.3], [585.4, -406.6], [570, -407.4], [568.6, -407.6]], finish: 'asphalt:#a3a09a' }, // prettier-ignore
      ],
      edges: [...belmont.edges, wall([[567.7, -403.8], [590.4, -403.6]], 2)], // prettier-ignore
      sheds: [store([579.2, -417.1], -0.22, [5, 4.2, 4.1, 4.8], 'stock:#b1a189', 'slate:#7f858c')],
      bins: [
        [574.4, -418.6, -0.22, '#2b2d2f'],
        [573.7, -418.75, -0.22, '#274a86'],
      ],
    }
  ),
  gates: belmont.gates,
  trees: [
    [582.6, -405.6, 5.6, 4],
    [589, -405.4, 5, 3],
    [604, -409.4, 4.6, 3.4],
  ],
}

/** What stops a walker: walls, sheds, cars and shut gates. */
export function groundPlan({ yard, gates, trees, more = [] }: Ground, bounds: PlacePlan['bounds']): PlacePlan {
  const closed = guards(yard)
  return {
    bounds,
    trees,
    walls: closed.walls,
    solids: [
      ...closed.solids,
      ...gates.map(({ at, yaw, w, high }, i): [string, ReturnType<typeof plot>, number] => ['gate-' + i, plot(at, yaw, w, 0.14), high]),
      ...more,
    ],
  }
}
