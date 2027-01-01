// Walls near the ground where the map has something else. Some of its outlines are those of eaves and
// upper floors, with open ground, columns or a porch below them. Others leave out bays and porches.
// These are the walls that the models in ../blocks draw. No drawing code here.
import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { anchorWalls } from './anchorPlots'
import { arburyCourtWalls } from './arburyCourtPlan'
import { blueBallWalls } from './blueBallPlan'
import { cavendishMoleWalls } from './cavendishMole'
import { chestertonWmcWalls } from './chestertonWmcPlan'
import { doveWalls } from './dovePlots'
import { fenGalleryWalls } from './fenGalleryPlan'
import { fenPloughWalls } from './fenPloughPlan'
import { fenShepherdsWalls } from './fenShepherdsPlan'
import { greenDragonWalls } from './greenDragonPlan'
import { hardwickWalls } from './hardwickPlan'
import { furnessWalls, keelsonWalls } from './hillsPavilions'
import { ospreySchoolWalls } from './ospreySchoolPlots'
import { broadwayWalls } from './places/plans/broadwayCottages'
import { burntWalls } from './places/plans/burntClose'
import { burntCottageWalls } from './places/plans/burntCottage'
import { centralPassage } from './places/plans/centralAvenue'
import { chedworthWallRings } from './places/plans/chedworthWall'
import {
  clubCourtPassage,
  clubCourtRear,
  clubCourtShop,
  clubCourtTerrace,
} from './places/plans/chestertonClubCourt'
import { cromeWalls } from './places/plans/cromeDitch'
import { groveWall } from './places/plans/driftwayGrove'
import { fallowfieldCourtWalls } from './places/plans/fallowfieldCourt'
import { fenRecWalk } from './places/plans/fenRecPavilion'
import { ferryWalls } from './places/plans/ferryLane'
import { groomWalls } from './places/plans/gentleGroom'
import { grantchesterBaysWalls } from './places/plans/grantchesterBays'
import { grantchesterWestWalls } from './places/plans/grantchesterWest'
import { gardenWalls } from './places/plans/grantchesterGardens'
import { greenEndSouthWalls } from './places/plans/greenEndCourtSouth'
import { hardwickTerraceWalls } from './places/plans/hardwickTerrace'
import { hardwickWestWalls } from './places/plans/hardwickWest'
import { jubileeWalls } from './places/plans/jubileeHouse'
import { kendalCornerWalls } from './places/plans/kendalCorner'
import { berwickPassage, dovePassage } from './places/plans/kestrelRise'
import { lammasEndWall } from './places/plans/lammasEnd'
import { croftersWall, lammasToiletsWall } from './places/plans/lammasPool'
import { lisaCourtWalls } from './places/plans/lisaCourt'
import { marmaladePassage } from './places/plans/marmaladeLane'
import { mertonNorthWalls } from './places/plans/mertonNorth'
import { daisyWalls } from './places/plans/mertonSouth'
import { coopWalls } from './places/plans/newnhamCoop'
import { nuttersWalls } from './places/plans/nuttersCourt'
import { novoDentalWalls } from './places/plans/novoDental'
import { oakWalls } from './places/plans/oakCottage'
import { orchardAsterMewsPassages } from './places/plans/orchardAsterMews'
import { orchardAsterPassages } from './places/plans/orchardAsterWay'
import { orchardButtercupPassages } from './places/plans/orchardButtercupCourt'
import { chambersRecesses } from './places/plans/orchardChambers'
import { orchardCornellPassage } from './places/plans/orchardCornell'
import { orchardCranesbillBendWalls } from './places/plans/orchardCranesbillBend'
import { orchardCranesbillEastWalls } from './places/plans/orchardCranesbillEast'
import { orchardCranesbillMewsDrives } from './places/plans/orchardCranesbillMews'
import { orchardCranesbillNorthWalls } from './places/plans/orchardCranesbillNorth'
import { orchardCranesbillPairDrives } from './places/plans/orchardCranesbillPairs'
import { orchardCranesbillWalls } from './places/plans/orchardCranesbillGreen'
import { orchardCranesbillSouthWalls } from './places/plans/orchardCranesbillSouth'
import { orchardCranesbillWestWalls } from './places/plans/orchardCranesbillWest'
import { grahamRecesses } from './places/plans/orchardEast'
import { orchardPassage } from './places/plans/orchardGate'
import { orchardIceniRecesses } from './places/plans/orchardIceniRow'
import { orchardIceniDrives } from './places/plans/orchardIceniCourt'
import { orchardIceniWestRecesses } from './places/plans/orchardIceniWest'
import { meadowWalls } from './places/plans/meadowCottage'
import { orchardRingDrives } from './places/plans/orchardRingPairs'
import { orchardStanleyPassages } from './places/plans/orchardStanley'
import { orchardSweetpeaArchPassages } from './places/plans/orchardSweetpeaArch'
import { orchardSweetpeaPassages } from './places/plans/orchardSweetpeaBridge'
import { orchardRoom } from './places/plans/orchardTeaGarden'
import { pearlPassage } from './places/plans/pearlClose'
import { orchardChariotCornerWalls } from './places/plans/orchardChariotCorner'
import { orchardChariotGreenWalls } from './places/plans/orchardChariotGreen'
import { orchardChariotWayWalls } from './places/plans/orchardChariotWay'
import { orchardFoxgloveCornerWalls } from './places/plans/orchardFoxgloveCorner'
import { orchardFoxgloveEastWalls } from './places/plans/orchardFoxgloveEast'
import { orchardFoxgloveNorthWalls } from './places/plans/orchardFoxgloveNorth'
import { orchardFoxgloveRingWalls } from './places/plans/orchardFoxgloveRing'
import { orchardFoxgloveWayWalls } from './places/plans/orchardFoxgloveWay'
import { kinsmanPassage } from './places/plans/railwayGreen'
import { rosehipPassage } from './places/plans/rosehipRoad'
import { scalesWalls } from './places/plans/scalesBarn'
import { avenueEnd, ospreyCorner } from './places/plans/shepherdGreen'
import { silverGroveWalls } from './places/plans/silverGrove'
import { sladwellWalls } from './places/plans/sladwellClose'
import { symondsWalls } from './places/plans/symondsLane'
import { tabrumWalls } from './places/plans/tabrumClose'
import { valesPassage } from './places/plans/valesPlace'
import { waitroseWalls } from './places/plans/waitrose'
import { bankCornerWalls, bankGableWalls } from './places/plans/waterStreetBank'
import { redLionWalls } from './redLionPlan'
import { rupertBrookeWalls } from './rupertBrookePlan'
import { wolfsonHallWalls } from './wolfsonHallPlan'
import { plots as jupiterPlots } from './jupiterPlots'
import { studios } from './maythorpePlots'

/** Lists of numbers are X and Z in metres, by turns. */
type Walls = {
  /** Corners on the map. With another number of corners after a new survey, the map is right. */
  corners: number
  /** Two corners on the map, each by its place in the ring, then the corners that stand between them. */
  cuts?: number[][]
  /** The whole ring, where hardly a corner of the map is left. */
  ring?: number[]
  /** Other solid parts, each as a ring. */
  parts?: number[][]
  /** Width of the columns, then the middle of each. */
  columns?: number[]
  /**
   * Underside and top of the floors over open ground, in metres above it. Use a cut index
   * or an explicit ring for a projecting bay. Otherwise the floor covers the whole outline.
   */
  above?: [low: number, high: number, outline?: number | number[]][]
}
// St Mary's, Fen Ditton. End the soffit on the two jambs. Extending
// the ring to the adjacent map corners folds it back over the sill.
const southPorch = [
  3527.936, -1948.831, 3527.813, -1949.392, 3526.858, -1949.187, 3525.986, -1953.152, 3529.923, -1954.018,
  3530.795, -1950.053, 3529.845, -1949.839, 3529.97, -1949.269,
]
const walls: Record<string, Walls> = {
  ...orchardCranesbillEastWalls,
  ...orchardCranesbillNorthWalls,
  ...orchardCranesbillSouthWalls,
  ...orchardCranesbillWestWalls,
  ...anchorWalls,
  ...burntWalls,
  ...burntCottageWalls,
  ...doveWalls,
  ...fallowfieldCourtWalls,
  ...orchardChariotCornerWalls,
  ...orchardChariotGreenWalls,
  ...orchardChariotWayWalls,
  ...orchardFoxgloveCornerWalls,
  ...orchardFoxgloveEastWalls,
  ...orchardFoxgloveNorthWalls,
  ...orchardFoxgloveRingWalls,
  ...orchardFoxgloveWayWalls,
  ...ospreySchoolWalls,
  ...scalesWalls,
  ...lisaCourtWalls,
  ...oakWalls,
  ...orchardCranesbillBendWalls,
  ...orchardCranesbillMewsDrives,
  ...orchardCranesbillPairDrives,
  ...orchardCranesbillWalls,
  ...orchardRingDrives,
  ...greenEndSouthWalls,
  ...jubileeWalls,
  ...meadowWalls,
  ...symondsWalls,
  ...Object.fromEntries(
    Object.entries(jupiterPlots).map(([id, p]) => [id, { corners: 4, ring: p.ring.flat() }])
  ),
  w1201814949: { corners: 4, parts: ospreyCorner.map((ring) => ring.flat()) },
  w1087794828: { corners: 6, ring: avenueEnd.flat() },
  w995663242: { corners: 4, ring: studios.flat() },
  w620818160: kinsmanPassage,
  ...hardwickWalls,
  ...broadwayWalls,
  ...chambersRecesses,
  ...chedworthWallRings,
  ...cromeWalls,
  ...ferryWalls,
  ...grantchesterBaysWalls,
  ...grantchesterWestWalls,
  ...gardenWalls,
  ...grahamRecesses,
  ...groomWalls,
  ...hardwickWestWalls,
  ...kendalCornerWalls,
  ...nuttersWalls,
  ...novoDentalWalls,
  ...orchardAsterMewsPassages,
  ...orchardAsterPassages,
  ...orchardButtercupPassages,
  ...orchardIceniRecesses,
  ...orchardIceniDrives,
  ...orchardIceniWestRecesses,
  ...orchardStanleyPassages,
  ...orchardSweetpeaArchPassages,
  ...orchardSweetpeaPassages,
  ...silverGroveWalls,
  ...sladwellWalls,
  ...tabrumWalls,
  ...wolfsonHallWalls,
  w262729090: orchardPassage,
  w870571523: orchardCornellPassage,
  w209774044: groveWall,
  w210068662: croftersWall,
  w210068676: lammasToiletsWall,
  w174759673: hardwickTerraceWalls,
  w174759668: mertonNorthWalls,
  w175664018: daisyWalls,
  w174752196: coopWalls,
  w174752184: lammasEndWall,
  w172294727: cavendishMoleWalls,
  w135762171: chestertonWmcWalls,
  w135762174: clubCourtPassage,
  w135762183: clubCourtTerrace,
  w135762179: clubCourtShop,
  w135762185: clubCourtRear,
  w135700039: pearlPassage,
  w206134441: rosehipPassage,
  w205900168: centralPassage,
  w869928316: valesPassage,
  w668066608: marmaladePassage,
  w172818203: keelsonWalls,
  w213570710: furnessWalls,
  w135978729: bankCornerWalls,
  w135978718: bankGableWalls,
  // The south porch of St Mary's in Fen Ditton ends at the inner oak door.
  w67191891: {
    corners: 12,
    cuts: [[2, 3, ...southPorch]],
    above: [[2.63, 5.81, southPorch]],
  },
  w160135092: arburyCourtWalls,
  // The Old Master's House porch projects into the private drive.
  w179316424: { corners: 6, cuts: [[0, 2, -1584, 2629.83, -1582.31, 2630.96, -1581.42, 2629.64]] },
  // The angled gable of Fen Ditton village hall spans the corner of the map outline.
  w211713419: { corners: 6, cuts: [[0, 2]] },
  // Splayed end of the pantiled lean-to on Fen Ditton High Street.
  w677150663: { corners: 9, cuts: [[7, 0, 3582.568, -1920.025, 3583.839, -1918.105]] },
  w135978066: greenDragonWalls,
  w184443408: waitroseWalls,
  // Grant Cottages. The mapped west wall cuts through Burnt Close.
  // Align the end gable to the surveyed roof and keep the pavement clear.
  w179316483: { corners: 4, cuts: [[1, 0, -1710.776, 2567.168, -1711.505, 2575.542]] },
  w201115621: blueBallWalls,
  w82623473: { corners: 11, cuts: [orchardRoom], above: [[2.37, 3.75, 0]] },
  w108883430: redLionWalls,
  w179316433: rupertBrookeWalls,
  w94342171: fenRecWalk,
  w211724267: fenPloughWalls,
  w211713393: fenGalleryWalls,
  w211713399: fenShepherdsWalls,
  // Bradmore Court. Keep the intercom approach open between the railings.
  w134555064: {
    corners: 7,
    ring: [
      1085.255, 112.435, 1097.555, 93.535, 1113.596, 103.847, 1118.896, 95.747, 1114.396, 92.547, 1094.855,
      80.235, 1077.355, 107.335,
    ],
  },
  w653651366: dovePassage,
  w620818161: berwickPassage,
  // The Red Bull. The mapped Barton Road elevation reaches the kerb. The
  // recessed pub front leaves a continuous footway between the two gables.
  w174752202: {
    corners: 8,
    cuts: [[4, 7, -592.21, 828.05, -612.11, 826.85]],
    // Wall and closed gates on the private service drive to the west.
    parts: [[-612.11, 826.85, -618.1, 826.49, -618.11, 826.68, -612.12, 827.04]],
  },
  // The Centre for Mathematical Sciences: the map has the eaves, the walls stand 1.1 to 1.4 metres inside
  // them.
  w12861641: {
    corners: 16,
    ring: [
      -1091.45, -722.04, -1094.38, -722.34, -1095.85, -705.85, -1093.04, -705.57, -1093.3, -702.69, -1089.6,
      -702.34, -1090.1, -700.2, -1080.3, -699.2, -1080.36, -701.47, -1076.84, -701.13, -1076.56, -704.01,
      -1073.67, -703.76, -1072.11, -720.21, -1074.98, -720.48, -1074.72, -723.37, -1091.19, -724.94,
    ],
  },
  w12861651: {
    corners: 16,
    ring: [
      -1058.26, -718.21, -1061.13, -718.66, -1063.7, -702.4, -1060.85, -702, -1061.1, -699, -1058.2, -698.5,
      -1058.65, -696.3, -1044.7, -693.9, -1044.3, -696.17, -1045.14, -696.31, -1044.65, -699.17, -1041.8,
      -698.71, -1039.08, -715.01, -1041.96, -715.48, -1041.47, -718.35, -1057.81, -721.05,
    ],
  },
  w12861681: {
    corners: 16,
    ring: [
      -1095.8, -684.12, -1098.7, -685.75, -1100.17, -683.29, -1102.85, -684.8, -1110.85, -670.55, -1108.38,
      -669.05, -1109.82, -666.53, -1095.6, -658.35, -1094.14, -660.85, -1091.63, -659.38, -1083.4, -673.5,
      -1085.95, -675.05, -1084.48, -677.6, -1087.77, -679.47, -1086.6, -681.05, -1086.2, -681.8, -1094.6,
      -686.7,
    ],
  },
  w12861665: {
    corners: 16,
    ring: [
      -1026.02, -711.89, -1028.84, -712.53, -1032.53, -696.45, -1029.72, -695.79, -1030.35, -692.98, -1026.74,
      -692.14, -1027.7, -688.05, -1019.9, -686.25, -1018.98, -690.34, -1014.27, -689.28, -1013.63, -692.11,
      -1010.8, -691.43, -1007.1, -707.52, -1009.91, -708.19, -1009.29, -711.02, -1025.36, -714.71,
    ],
  },
  w12861696: {
    corners: 16,
    ring: [
      -1067.35, -668.9, -1070.59, -670.45, -1071.89, -667.8, -1074.5, -668.75, -1081.53, -654.15, -1078.91,
      -652.94, -1080.13, -650.3, -1065.22, -643.23, -1063.99, -645.87, -1061.36, -644.62, -1054.34, -659.52,
      -1056.92, -660.81, -1055.7, -663.4, -1059.23, -665.06, -1057.8, -667.6, -1066.3, -671.7,
    ],
  },
  w12861717: {
    corners: 16,
    ring: [
      -1038.03, -656.15, -1041.91, -657.77, -1043.01, -654.97, -1045.72, -655.99, -1051.88, -640.46, -1049.17,
      -639.43, -1050.26, -636.71, -1034.72, -630.55, -1033.63, -633.25, -1030.95, -632.2, -1024.8, -647.71,
      -1027.48, -648.78, -1026.6, -651.8, -1030.59, -653.37, -1029.13, -657.05, -1036.51, -659.98,
    ],
  },
  w12861793: {
    corners: 30,
    ring: [
      -977.5, -706.9, -980.1, -706.3, -983.86, -704.52, -987.9, -700.5, -989.2, -698.3, -990.58, -694.38,
      -990.73, -688.88, -988.8, -683.37, -984.81, -678.8, -979.3, -676.2, -978.67, -676.12, -977.8, -676.81,
      -976.52, -675.69, -973, -675.8, -970.2, -676.4, -966.8, -677.92, -963.12, -681.04, -961, -684.3, -959.9,
      -687.2, -959.4, -690.1, -959.5, -693.5, -960.1, -696.3, -961.4, -699.2, -963.1, -701.6, -966.09, -704.38,
      -971.16, -706.79,
    ],
  },
  w12861748: {
    corners: 33,
    cuts: [
      [
        2, 12, -1091.98, -685.07, -1090.97, -685.18, -1088.97, -683.9, -1078.01, -678.58, -1076.17, -677.9,
        -1058.02, -668.63, -1056.07, -669.5, -1053.85, -671.3,
      ],
      [
        12, 18, -1049.74, -671.52, -1049.21, -673.44, -1050.24, -675.28, -1048.37, -679.4, -1047.58, -684.12,
        -1045.58, -685.21, -1045.31, -686.58,
      ],
      [
        18, 32, -1046.52, -689.01, -1048.3, -689.28, -1050.47, -693.96, -1054.07, -694.1, -1093.64, -698.74,
        -1096.1, -697.85, -1097.28, -696.73, -1097.77, -696.9,
      ],
    ],
    parts: [
      [
        -1049.1, -675.4, -1047.1, -677.8, -1046.3, -680.5, -1046.6, -683.45, -1046.9, -683.4, -1046.6, -680.5,
        -1047.4, -677.95, -1049.3, -675.6,
      ],
    ],
    above: [[3, 8.3, 1]],
  },
  w12861611: {
    corners: 23,
    ring: [
      -1117.47, -726.46, -1117.8, -725.63, -1124.67, -726.19, -1124.91, -723.28, -1127.6, -723.52, -1128.09,
      -722.77, -1128.6, -713.3, -1130.3, -705.4, -1133, -698.8, -1138.55, -689.74, -1138.51, -689, -1136.16,
      -687.61, -1137.63, -685.13, -1123, -676.52, -1121.52, -678.98, -1119.55, -677.34, -1119.09, -677.69,
      -1111.8, -690.3, -1109.45, -696.89, -1108.19, -697.14, -1107.41, -699.53, -1107.98, -699.92, -1106.1,
      -709.7, -1105.35, -721.92, -1107.99, -721.85, -1107.76, -724.83, -1114.48, -725.38, -1114.98, -726.27,
    ],
  },
  // The Isaac Newton Institute: its walls stand 1.2 metres inside the eaves on the map.
  w12861842: {
    corners: 4,
    ring: [
      -1013.04, -617.94, -997.6, -612.6, -997.2, -611.1, -987.75, -607.78, -978.59, -633.47, -1004.23, -642.62,
    ],
    above: [[4.2, 4.4]],
  },
  // Hughes Hall stands on columns and four stair cores beside Fenner’s, over cycle stands.
  w39185760: {
    corners: 41,
    cuts: [
      [22, 27, 992.48, 347.58, 984.34, 346.39],
      [27, 30, 974.28, 344.04],
      [31, 16, 968.51, 359.14, 971.76, 358.7, 982.56, 359],
    ],
    parts: [
      [901.1, 389.7, 911.7, 395.7, 915.3, 390.3, 904.87, 383.23],
      [925.19, 378.03, 928.39, 375.71, 922.49, 368.71, 919.15, 371.56],
      [937.1, 369.2, 940.65, 367.12, 936.33, 359.18, 932.55, 361.41],
      [953.07, 349.56, 955.7, 358.5, 957.27, 358.09, 954.99, 349.16],
      [948.8, 350.8, 949.41, 352.69, 952.75, 351.75, 952.19, 350.01],
      [904.2, 393.1, 906.4, 394.5, 907.5, 393.2, 904.9, 391.7],
      [901.8, 393.5, 903.6, 394.6, 903.8, 394.2, 902, 393.1],
      [906.9, 396.5, 908.8, 397.5, 909, 397.1, 907.1, 396.1],
      [907, 380.7, 908.1, 381.4, 908.3, 381.1, 907.2, 380.4],
      [910.2, 376.7, 911.2, 377.5, 911.4, 377.2, 910.4, 376.4],
      [913.6, 372.9, 914.6, 373.7, 914.8, 373.4, 913.8, 372.6],
      [923.3, 364.3, 924.1, 365.3, 924.4, 365, 923.6, 364],
      [927.5, 361, 928.2, 362, 928.5, 361.8, 927.8, 360.8],
      [938.1, 354.9, 938.6, 356, 938.9, 355.8, 938.4, 354.7],
      [943, 352.5, 943.5, 353.7, 943.9, 353.6, 943.4, 352.4],
      [947.7, 350.8, 948.1, 352, 948.5, 351.8, 948.1, 350.7],
      [936.9, 357.8, 937.4, 358.5, 937.5, 358.4, 937, 357.7],
      [938, 357.3, 938.4, 358, 938.5, 357.9, 938.1, 357.2],
      [940.3, 356.2, 940.7, 356.9, 940.8, 356.8, 940.4, 356.1],
      [941.7, 355.6, 942.1, 356.3, 942.2, 356.2, 941.8, 355.5],
      [942.7, 355.1, 943.1, 355.8, 943.2, 355.7, 942.8, 355],
      [945.3, 354.1, 945.7, 354.8, 945.8, 354.7, 945.4, 354],
      [946.3, 353.7, 946.7, 354.4, 946.8, 354.3, 946.4, 353.6],
    ],
    columns: [
      0.45, 915.9, 387.6, 918.95, 384, 922, 380.9, 930.6, 373.5, 934.35, 370.6, 943.35, 365.3, 947.6, 363.3,
      952, 361.9, 960.4, 359.35, 963.41, 347.85, 958.41, 348.75, 964.31, 358.75, 959.24, 353.7,
    ],
    above: [[2.7, 14.3]],
  },
  // The upper floors of the Baker Building stand on a row of columns in the arcade along its east side.
  w136211502: {
    corners: 32,
    cuts: [[18, 19, 240.22, 687.38, 237.95, 687.85, 226.62, 643.07, 226.8, 642.75, 228.79, 642.25]],
    columns: [
      0.6, 229.87, 647.28, 231.12, 652.29, 232.4, 657.31, 233.68, 662.3, 234.92, 667.34, 236.21, 672.39, 237.49,
      677.4, 238.76, 682.41,
    ],
    above: [[3.2, 21.5, 0]],
  },
  // 50 and 60 Station Road stand back behind seven columns on Station Road.
  w731796259: {
    corners: 14,
    cuts: [
      [
        6, 13, 1250.95, 1077.65, 1246.7, 1076.6, 1246.5, 1075, 1244.5, 1074.8, 1243.8, 1075.9, 1234.15, 1073.63,
        1233.5, 1076.5, 1225.08, 1074.46, 1225.76, 1071.55, 1214.5, 1068.8, 1214.1, 1067, 1212, 1067, 1211.4,
        1068.1, 1201, 1065.6,
      ],
    ],
    columns: [
      0.8, 1203.82, 1063.51, 1210.9, 1065.2, 1218.01, 1066.9, 1225.11, 1068.6, 1235.95, 1071.22, 1243.05,
      1072.91, 1250.15, 1074.62,
    ],
  },
  // The portico of the Central Mosque is open between its four timber columns and the hall doors.
  w674380818: {
    corners: 17,
    cuts: [
      [15, 16, 2361.9, 748.9, 2361.45, 748.95],
      [
        16, 0, 2356.31, 772.63, 2358.18, 765.16, 2358.66, 764.97, 2372.15, 768.8, 2388.67, 772.61, 2388.9,
        772.9, 2386.72, 780.47,
      ],
    ],
    columns: [1, 2360.76, 769.66, 2368.57, 771.64, 2376.45, 773.66, 2384.27, 775.64],
  },
  // Coleridge Community College: open canopies and eaves lie outside the walls.
  w44023552: {
    corners: 19,
    cuts: [
      [
        10, 7, 2435.75, 1237.8, 2420.1, 1234.5, 2419.8, 1235.1, 2404.6, 1232, 2404.8, 1231.25, 2371.8, 1224.6,
        2371.5, 1225.25, 2356.35, 1222.2, 2356.2, 1221.5, 2339.4, 1218.1, 2337.86, 1227.58, 2322.26, 1224.42,
        2320.09, 1235.02, 2322.41, 1235.79, 2317.2, 1261.46, 2326.92, 1263.44, 2325.8, 1268.7, 2338.7, 1271.5,
        2340.7, 1272.2, 2342.5, 1272.5, 2371.45, 1277.9, 2371.25, 1279, 2376.45, 1280, 2376.6, 1279.6, 2378.35,
        1279.9, 2378.4, 1280.5, 2383.6, 1281.5, 2383.9, 1280.5, 2394.9, 1282.6, 2395.4, 1284, 2408, 1286.5,
        2409.1, 1285.5, 2429.8, 1289.7, 2431.54, 1281.18, 2429.1, 1280.65, 2430.29, 1275.23, 2427.36, 1274.6,
        2428.7, 1267.89, 2431.69, 1268.48,
      ],
    ],
  },
  // The Syndicate Buildings: the ground floor stands back below the upper floors on three sides.
  w119881103: {
    corners: 18,
    cuts: [
      [5, 8, 781.7, 577.3, 776.65, 568.25, 761, 576.9],
      [9, 14, 748.75, 536.5, 748.15, 536.4, 733.2, 509.9, 725.5, 514.2, 733.6, 528.8, 729.7, 530.8],
      [14, 2, 703.05, 522.1, 709.15, 533.45, 700.05, 538.5],
    ],
  },
  // The Lee Seng Tee Hall stands behind a colonnade on its west and south sides.
  w24620646: {
    corners: 8,
    ring: [
      -1058.86, 576.67, -1056.66, 577.22, -1057.85, 583.77, -1051.86, 584.96, -1050.9, 578.1, -1032.26, 581.1,
      -1030.46, 570.1, -1057.2, 565.85,
    ],
    parts: [
      [-1058.6, 567.5, -1057.6, 567.5, -1057.6, 566.5, -1058.6, 566.5],
      [-1059.8, 575.55, -1058.8, 575.55, -1058.8, 574.55, -1059.8, 574.55],
    ],
    columns: [
      0.45, -1028.69, 568.83, -1060.56, 578.05, -1058.24, 564.08, -1041.45, 566.76, -1037.28, 567.35, -1033.1,
      568.2, -1045.64, 566.09, -1043.6, 580.66, -1031.03, 582.66, -1047.84, 579.98, -1039.54, 581.48, -1054.05,
      564.85, -1058.97, 567.97, -1029.45, 572.65, -1049.88, 565.44, -1035.36, 582.15,
    ],
    above: [[2.7, 3.3]],
  },
  // The portico of the University Arms is open on Regent Street, between its piers and two pairs of
  // columns.
  w970372393: {
    corners: 40,
    cuts: [[0, 3, 515.6, 210.95, 525.25, 225.6]],
    parts: [
      [519.44, 227.16, 520.5, 228.8, 521.86, 228.03, 520.42, 226.56],
      [511.4, 213.5, 512.36, 215.21, 513.41, 214.58, 512.33, 212.82],
      [514.65, 211.35, 515.3, 212.15, 515.5, 212, 514.85, 211.2],
      [523.85, 225.45, 524.6, 226.25, 524.8, 226.1, 524.05, 225.3],
    ],
    columns: [1.3, 515.15, 218.69, 517.74, 222.99],
  },
  // The leisure park car park: the decks reach past the columns and walls below them.
  w4196870: {
    corners: 15,
    cuts: [
      [
        5, 1, 1273, 1436.1, 1277.94, 1436.78, 1279.6, 1436.1, 1281.5, 1434.7, 1283.5, 1430.9, 1293, 1435.5,
        1298.8, 1425.5, 1303.6, 1415.6, 1309.8, 1404.9, 1314.6, 1395, 1320.7, 1384.5, 1325.6, 1374.6, 1325.86,
        1373.46, 1296.45, 1357.82, 1295.95, 1358.08, 1290.1, 1368.2, 1285.4, 1377.9, 1279.4, 1388.2, 1274.6,
        1398.1, 1268.5, 1408.6, 1263.5, 1419.5, 1273.1, 1424.55,
      ],
    ],
  },
  // The youth hostel stands back below its upper floors at the corner of Tenison Road.
  w134666183: {
    corners: 6,
    cuts: [
      [
        4, 0, 1225.51, 802.42, 1226.5, 802.95, 1225.17, 803.45, 1224.47, 805.52, 1225.16, 806.3, 1224.59,
        807.95, 1223.54, 808.33, 1222.88, 810.33, 1223.54, 811.12, 1223.33, 811.77,
      ],
    ],
  },
  // Freemasons’ Hall: its low wings end before the mapped line on Bateman Street.
  w172026858: {
    corners: 26,
    cuts: [
      [10, 12, 467.3, 967.5, 467.1, 965.8, 468.8, 965.55, 468.17, 961.04, 466.21, 961.4],
      [14, 17, 463.2, 942, 462.9, 940.08, 464.7, 939.73, 464.03, 935.31, 462.15, 935.55, 461.79, 933.18],
      [
        18, 5, 458.57, 923.1, 458.75, 924.81, 452.2, 925.96, 452.29, 926.65, 406.13, 934, 410.14, 959.06,
        424.01, 956.75, 421.31, 940.39, 453.65, 935.3, 459.61, 972.5,
      ],
    ],
  },
  // The Junction: a covered way behind six posts runs along its south side.
  w28629451: {
    corners: 20,
    cuts: [
      [2, 5, 1257.2, 1492.1, 1264.1, 1492.35],
      [
        9, 14, 1284.4, 1489.2, 1284.8, 1487.2, 1318.05, 1487.8, 1318.35, 1456.95, 1284.75, 1456.45, 1284.4,
        1487.2,
      ],
    ],
    columns: [
      0.35, 1288.8, 1489, 1301.2, 1489.2, 1317.8, 1489.5, 1292.9, 1489.1, 1309.5, 1489.4, 1305.35, 1489.3,
    ],
  },
  // The Porters’ Lodge of Churchill College: the bays start above head height, and the loggia at the front
  // is open.
  w148247738: {
    corners: 50,
    cuts: [
      [8, 19, -982.59, -969.14, -958.71, -959.76],
      [24, 25, -939.65, -955.9, -948.5, -959.65, -947.4, -962.75, -938.3, -959.65],
      [31, 35],
      [35, 40],
      [42, 45, -1000.6, -989.65],
      [49, 7, -1005.33, -978.13, -1004.85, -978.75, -1001.2, -977.1, -988.34, -972.18],
    ],
    columns: [0.65, -996.26, -971.75, -1002.05, -973.92, -990.45, -969.5],
    above: [
      [2.9, 8.5, 0],
      [2.6, 8.2, 2],
      [2.5, 8.1, 3],
      [2.6, 6.1, 1],
      [2.7, 6.1, 5],
    ],
  },
  // The Dumpling Tree: verandahs and eaves lie outside its walls.
  w172791781: {
    corners: 17,
    ring: [
      2431.5, 1630.3, 2430.46, 1633.46, 2420.3, 1631, 2418.26, 1639.92, 2421.54, 1640.68, 2420.96, 1642.68,
      2416.39, 1641.63, 2413.75, 1652.93, 2421.9, 1654.6, 2423, 1651.7, 2425, 1652.21, 2424.84, 1653.22, 2427.5,
      1653.86, 2427.75, 1654.72, 2430.4, 1655.3, 2432.64, 1654.63, 2433.15, 1652.29, 2432.72, 1651.85, 2436.42,
      1635.6, 2437.43, 1630.33, 2431.59, 1628.95,
    ],
  },
  // The cloister of the Needham Institute is open at its east end, behind a rail on the garden.
  w120124325: {
    corners: 17,
    cuts: [[1, 4, -1080.2, -109.1, -1065.3, -117.8, -1047.5, -111.3]],
    parts: [
      [-1078.9, -106.6, -1065.6, -115, -1048.7, -109.2, -1048.65, -109.4, -1065.6, -115.2, -1079, -106.8],
    ],
    above: [[3.3, 3.7, 0]],
  },
  // The loggia of the Pepys Library is open to the court.
  w23694476: {
    corners: 12,
    cuts: [
      [
        11, 0, -51.38, -751.42, -49.08, -753.9, -47.2, -753, -47, -751.3, -45.73, -750.92, -36.93, -742.83,
        -39.3, -740.2,
      ],
    ],
    columns: [
      0.9, -48.8, -749.14, -46.85, -747.4, -44.1, -744.75, -41.72, -742.65, -39.9, -741.1, -50.95, -751, -40.65,
      -745.8,
    ],
    above: [[3.2, 9.6, 0]],
  },
  // The Pfeiffer Arch is open up to the closed gates at its garden end.
  w160958904: {
    corners: 14,
    cuts: [
      [
        11, 6, -615.8, 479.05, -616.85, 482.2, -618.2, 482, -616.2, 484.3, -614.47, 483.6, -602.97, 484.2,
        -603.2, 488.55, -614.57, 488.1, -618.2, 488.5, -618.24, 490.8, -616.9, 492.75, -615.48, 493.25, -603.83,
        493.9, -601.7, 493.4, -600.45, 492.3, -600.36, 490.19, -603.03, 488.5, -602.8, 484.4,
      ],
    ],
    above: [[3, 16, 0]],
  },
  // The forecourt of Browns is open, with seats between low walls and planters along the street.
  w134022602: {
    corners: 8,
    cuts: [[7, 0, 256.9, 491.7, 263.2, 488.6, 264.9, 491.9, 266, 494.7, 267.8, 498, 261.1, 501.2]],
    parts: [
      [259.7, 494.6, 262, 493.3, 260.6, 490.6, 258.3, 491.7],
      [262.4, 500.2, 264.8, 499, 263.4, 496, 261.1, 497.1],
    ],
    columns: [
      0.6, 257.1, 493.7, 258.4, 494.7, 258.7, 495.2, 258.3, 496, 259.85, 497.6, 260.1, 498.1, 260, 499.7,
    ],
  },
  // Gatehouse Court stands on columns along its fronts.
  w112374510: {
    corners: 8,
    cuts: [
      [1, 2, -839.45, -1144.18, -840.6, -1142.5, -861.16, -1153.44, -860.14, -1155.19],
      [2, 3, -862.21, -1158.12, -863.98, -1159.11, -855.5, -1174.3, -853.73, -1173.38],
      [
        7, 0, -874.08, -1147.94, -873.66, -1148.59, -868.44, -1145.97, -867.69, -1147.2, -865.62, -1146.18,
        -866.72, -1144.07,
      ],
    ],
    columns: [
      0.45, -855.28, -1152.38, -852.56, -1150.95, -849.98, -1149.58, -856.65, -1168.47, -858.06, -1153.88,
      -847.26, -1148.13, -841.94, -1145.31, -859.6, -1163.23, -855.17, -1170.85, -860.95, -1160.49, -844.74,
      -1146.78, -858.15, -1165.85,
    ],
    above: [
      [2.2, 8.1, 0],
      [2.2, 7.7, 1],
    ],
  },
  // The Wolfson Hall: the bay on the map starts above head height.
  w351652667: { corners: 21, cuts: [[13, 18, -1011.1, -963.95]] },
  // The canopy of Sainsbury’s in Eddington is open below, along its south front.
  w501347165: {
    corners: 14,
    cuts: [
      [6, 7, -2031.54, -1576.43, -2031.44, -1575.05, -2044.32, -1574.4, -2063.85, -1573.52, -2063.77, -1574.87],
    ],
    columns: [0.35, -2035.45, -1576.07, -2059.95, -1574.87],
  },
  // The Eddington sports pavilion: the roof on the map covers a verandah round it.
  w501347152: {
    corners: 8,
    ring: [
      -1832.61, -1976.45, -1844.81, -1960.25, -1850.24, -1952.95, -1845.67, -1949.69, -1844.41, -1951.29,
      -1842.54, -1949.88, -1837.11, -1956.95, -1835.6, -1959.5, -1834.6, -1961, -1832.11, -1963.55, -1827.11,
      -1970.46, -1828.95, -1971.86, -1827.71, -1973.54, -1832.05, -1976.9,
    ],
    above: [[2.6, 3.3]],
  },
  // The plant growth facility stands turned from its place on the map.
  w34699974: {
    corners: 4,
    ring: [774, 1034.65, 780.75, 1083.55, 799.5, 1080.8, 792.3, 1031.95],
    parts: [[782.1, 1083.3, 782.2, 1084.1, 795, 1082.25, 794.9, 1081.45]],
  },
  // The music room of the Stephen Perse Foundation stands inside a ring of posts.
  w172029680: {
    corners: 8,
    ring: [
      562.3, 804.72, 560.38, 808.19, 561.88, 813.37, 565.01, 815.01, 569.89, 813.7, 571.82, 810.66, 570.42,
      805.22, 567.17, 803.26,
    ],
    columns: [
      0.35, 561.07, 814.1, 564.66, 815.85, 559.55, 807.91, 567.25, 802.36, 571.2, 804.43, 570.81, 814.44,
      572.72, 810.69, 561.58, 804.08,
    ],
    above: [[2.5, 7.8]],
  },
  // The colonnade beside the chapel of Peterhouse is open between its columns.
  w100408076: {
    corners: 4,
    parts: [[75.4, 349.9, 79, 348.2, 78.8, 347.8, 75.2, 349.5]],
    columns: [
      0.9, 75.42, 340.8, 71.95, 342.38, 76.6, 343.2, 73.23, 344.76, 77.8, 345.8, 74.5, 347.4, 78.75, 348.2,
      75.55, 349.75,
    ],
    above: [[2.6, 6.1]],
  },
  // The Principal’s Lodge of Newnham has a verandah on posts on its garden side.
  w119609782: {
    corners: 8,
    cuts: [[2, 4, -548.7, 495.8, -568, 494.9, -568, 493.02]],
    columns: [
      0.4, -557.18, 493.78, -562.74, 493.55, -565.48, 493.33, -559.98, 493.63, -554.38, 493.93, -548.88, 494.23,
    ],
    above: [[3.1, 6.8, 0]],
  },
  // The entrance of the railway station stands back behind three piers.
  w5639400: {
    corners: 32,
    cuts: [[14, 15, 1356, 1082.2, 1357.7, 1082.95, 1352.2, 1095.3, 1350.4, 1094.5]],
    parts: [
      [1354.7, 1085.6, 1355.1, 1085.8, 1355.85, 1084.3, 1355.45, 1084.1],
      [1353.05, 1089.2, 1353.45, 1089.4, 1354.2, 1087.9, 1353.8, 1087.7],
      [1351.45, 1092.7, 1351.85, 1092.9, 1352.6, 1091.4, 1352.2, 1091.2],
    ],
    above: [[3, 8.3, 0]],
  },
  // Round Court of Trinity Hall is recessed below its upper floors.
  w1046969660: {
    corners: 15,
    cuts: [
      [5, 7],
      [7, 11, -989.11, -1212.83],
      [
        12, 2, -988.5, -1211.46, -995.41, -1198.19, -985.11, -1192.82, -982.96, -1196.93, -980.32, -1195.8,
        -979.74, -1197.04, -980.94, -1197.74, -980.12, -1199.36, -981.2, -1199.9, -981.2, -1200.33, -978.16,
        -1206.15,
      ],
    ],
    columns: [
      0.45, -990.9, -1215.16, -988.87, -1219.09, -991.05, -1208.41, -993.25, -1204.16, -995.45, -1199.86,
    ],
    above: [[2.9, 6.2, 1]],
  },
  // The cricket pavilion of Corpus Christi has a verandah on posts.
  w148617103: {
    corners: 8,
    cuts: [[6, 1, -1246.99, 256.14, -1234.58, 258.95]],
    columns: [
      0.3, -1247.23, 257.93, -1244.81, 258.48, -1242.38, 259.03, -1239.94, 259.58, -1237.5, 260.13, -1235.17,
      260.66,
    ],
    above: [[2.9, 4, 0]],
  },
  // The Brian Heap Building ends before the mapped line at its south-west corner.
  w147318816: { corners: 34, cuts: [[31, 0, -650.3, -959.6, -651.03, -957.51, -643.43, -954.91]] },
  // A porch on two posts at the Leys School.
  w138144357: {
    corners: 6,
    cuts: [[2, 3, 102.3, 950.27, 100.7, 949.65, 104.62, 940.09, 106.31, 940.82]],
    columns: [0.35, 104.7, 943.8, 103.3, 947.1],
    above: [[2.5, 3.2, 0]],
  },
  // The Girton telephone exchange has its loading bay on the other side.
  w171764951: {
    corners: 14,
    cuts: [
      [1, 3, -1866.66, -2210.27, -1869.1, -2207.35, -1876.4, -2212.7, -1874.3, -2215.5, -1867.67, -2210.86],
      [11, 0, -1880.8, -2215.7, -1885.2, -2209.3, -1895.4, -2195.5],
    ],
    above: [[3.2, 3.5, 0]],
  },
  // Bays, porches and recesses elsewhere.
  w151554007: {
    corners: 6,
    cuts: [[0, 2, 173.36, 394.69, 171, 391.86, 177.1, 386.9, 178.36, 388.95, 183.6, 386, 184.1, 386.19]],
  },
  w136293817: {
    corners: 4,
    ring: [
      635.94, 672.14, 635.57, 672.59, 635.21, 672.43, 635.24, 672.74, 632.68, 673.88, 643.8, 698.1, 654.76,
      693.14, 655.03, 692.57, 656.04, 692.09, 656.45, 692.38, 658.4, 691.5, 653.74, 681.46, 653.87, 681.19,
      652.7, 679.55, 652.55, 677.89, 651.57, 677.05, 651.19, 674.79, 650.12, 674.13, 650.15, 672.92, 647.53,
      667.26,
    ],
  },
  w136211509: {
    corners: 19,
    cuts: [
      [4, 9, 276.35, 679.95, 277.8, 686.4],
      [10, 13, 290.05, 693.05, 292.9, 705.1],
      [
        15, 17, 304.78, 701.9, 305.65, 701.21, 305.28, 699.69, 304.23, 699.63, 302, 690.39, 302.24, 689.87,
        302.85, 689.6, 302.47, 688.03, 301.4, 687.9, 297.7, 672.57, 298.6, 672.04, 298.19, 670.53, 297.1,
        670.37, 295.37, 663.68, 296.84, 663.34, 296.4, 661.64, 295.05, 661.65, 293.4, 654.6, 294.8, 654.3,
        294.4, 652.7, 293, 653, 292.25, 649.45,
      ],
    ],
  },
  w136293790: {
    corners: 7,
    cuts: [
      [0, 1, 557, 732.95, 557.5, 732.37, 559.14, 731.85, 559.55, 732.18],
      [1, 4, 559.86, 725.34, 555.04, 726.78],
      [5, 0, 522.5, 719.03],
    ],
  },
  w172026917: {
    corners: 16,
    cuts: [
      [7, 11, 503.11, 1011.4],
      [14, 15, 479.71, 1002.19, 479.58, 1001.6, 477.71, 1001.83, 477.78, 1002.51],
      [15, 5, 477.48, 1026.47, 487.5, 1024.92, 487.31, 1023],
    ],
  },
  w110256317: {
    corners: 10,
    cuts: [[7, 9, 422.88, -1088.45, 409.39, -1082.96, 409.4, -1082.6, 407.59, -1082.13, 406.88, -1081.53]],
  },
  w509456759: {
    corners: 4,
    cuts: [
      [0, 1, 927.21, 940.74, 926.69, 939.64, 928.93, 938.56, 929.52, 939.59],
      [1, 3, 926.55, 932, 926.38, 931.02, 925.88, 930.92, 924.9, 928, 921.81, 922.08],
    ],
  },
  w127718948: { corners: 8, cuts: [[3, 0, 627.89, 698.98, 627.81, 699.37, 605.66, 708.71]] },
  w138142314: {
    corners: 13,
    cuts: [
      [7, 10, 391.6, 1017.78, 392.54, 1017.87, 394.01, 1014.9],
      [11, 2, 374.93, 1006.26, 375.21, 1008.64, 373.74, 1009.91, 374.03, 1013.05],
    ],
  },
  w172026859: { corners: 29, cuts: [[12, 20, 551.2, 992.85, 564.28, 991.22, 564.11, 989.38, 572.95, 988.15]] },
  // Henry Giles House. The east brick return is clear of the service lane.
  w96443894: {
    corners: 19,
    cuts: [[6, 10, 247.27, -1066.95, 231.51, -1083.57, 231.8, -1083.84, 201.9, -1116.3]],
  },
  r2201037: {
    corners: 61,
    cuts: [[31, 32, 1270.61, 1737.4, 1271.48, 1736.81, 1270.32, 1733.8, 1269.25, 1733.8]],
  },
  w107708970: { corners: 24, cuts: [[18, 21, 245.5, 590.9, 249.57, 599.34, 257.7, 595.1]] },
  // Bays, porches and recesses of college buildings differ from the map.
  w100328277: {
    corners: 6,
    cuts: [
      [
        2, 3, 341.42, -473.17, 341.9, -473.48, 342, -474.3, 341.37, -476.59, 342.28, -477.89, 342.45, -481.91,
        341.7, -482.76,
      ],
    ],
  },
  w138144321: {
    corners: 18,
    cuts: [
      [1, 2, 295.43, 902.33, 293.62, 903.14, 293.01, 905.07, 294.14, 906.6, 295.76, 906.94],
      [
        3, 11, 306.9, 900.9, 307.08, 899.3, 308.76, 899.22, 308.3, 898.1, 308.01, 891.3, 306.39, 891.3, 305.82,
        883.73, 302.95, 883.76,
      ],
    ],
  },
  w137260101: {
    corners: 23,
    cuts: [
      [15, 19, -1077.7, 602.1, -1077.42, 600.27, -1078.86, 599.82, -1078.29, 597.29],
      [
        21, 0, -1093.29, 621.48, -1093.27, 622.31, -1093.98, 624.75, -1093.62, 625.17, -1094.08, 625.44,
        -1095.75, 634.28, -1085.79, 636.17,
      ],
    ],
  },
  w25775191: {
    corners: 5,
    cuts: [
      [4, 0, -961.33, -1181.62, -961.47, -1181.29, -958.6, -1179.85, -958.46, -1179.41, -957.75, -1179.87],
    ],
  },
  w1225898926: {
    corners: 10,
    cuts: [
      [2, 3, 188.5, 751.7, 190.2, 751.79, 190.7, 751.4, 189.07, 751.54, 188.53, 751.07, 186.86, 752],
      [4, 8, 179.4, 752.4, 175, 752.85, 173.3, 752.6],
    ],
  },
  w37915855: {
    corners: 26,
    cuts: [
      [4, 8, -771.79, -1194.66, -772.43, -1195.79, -771.17, -1197.64],
      [14, 15, -768.7, -1214.48, -768.97, -1212.99, -771.22, -1215.62, -769.96, -1215.67],
      [15, 16, -775.2, -1219.24, -775.8, -1219.49, -776.29, -1218.54, -777.75, -1217.28, -777.47, -1216.88],
      [24, 25, -782.99, -1211.1, -783.37, -1211.27, -785.55, -1209.09, -785.34, -1208.77],
      [25, 2, -780.23, -1202.09, -780.16, -1200.34, -780.64, -1200.08],
    ],
    above: [
      [3.5, 7.8, 0],
      [3.3, 3.5, 4],
    ],
  },
  w138144326: {
    corners: 20,
    cuts: [
      [
        7, 14, 296.73, 868.72, 302.93, 868.26, 302.79, 866.78, 303.79, 866.67, 303.7, 863, 303.35, 862.13,
        302.58, 862.02, 302.37, 860.56, 296.61, 860.86, 296.03, 860.12, 295.93, 852.76, 287.98, 853.28, 287.8,
        855.1,
      ],
      [
        14, 6, 288.22, 861.59, 271.9, 862.7, 268.99, 862.57, 268.22, 863.05, 268.86, 872.48, 288.83, 871.27,
        289.43, 872.99, 289.1, 874.1,
      ],
    ],
  },
  w148247762: {
    corners: 18,
    cuts: [
      [3, 6, -1037.4, -964.5, -1036.8, -963.6, -1042.1, -965.9],
      [9, 12, -1050.5, -950.1, -1051.9, -946],
    ],
    parts: [[-1050.1, -950.4, -1049.7, -951.1, -1050.15, -951.3, -1050.55, -950.55]],
  },
  w112682562: { corners: 8, cuts: [[7, 0, -717.79, 197.8, -714.6, 197.5, -713.85, 203.9, -717.05, 204.25]] },
  w1204142218: {
    corners: 8,
    cuts: [[0, 1, -70.62, -781.22, -72.17, -782.92, -69.12, -785.42, -67.67, -783.79]],
    above: [[3.1, 11.1, 0]],
  },
  w39640956: { corners: 36, cuts: [[26, 27, 300.6, 418.2, 293.6, 421.4]] },
  w26987097: {
    corners: 38,
    cuts: [
      [19, 21, -635.69, 262.04, -637.94, 258.91],
      [
        25, 33, -640.77, 235.28, -641.47, 232.28, -641.97, 232.19, -641.62, 231.07, -642.34, 230.96, -642.38,
        231.81, -643, 231.58, -645.77, 233.02, -646.04, 233.47, -647.5, 234.05, -647.9, 232.12, -649.18, 231.51,
        -650.49, 231.99, -650.89, 231.73, -650.22, 224.78, -655.79, 225.1,
      ],
      [35, 4, -664, 234.09, -664.2, 237.49, -663.72, 240.5, -661.53, 243.51, -661.62, 243.86, -659.25, 246.13],
    ],
  },
  // Bays of the Burrell’s Field staircases are smaller than on the map, or turned.
  w780388997: {
    corners: 38,
    cuts: [
      [3, 6, -663.71, -322.65, -663.5, -322.48],
      [7, 15, -662.88, -327.05, -658.18, -330.99],
      [15, 19],
      [19, 22, -653.06, -339.7],
      [23, 27],
      [33, 37],
      [37, 3],
    ],
  },
  w133762427: {
    corners: 31,
    cuts: [
      [5, 8, -739.84, -240.51, -737.94, -240.34, -737.62, -244.07],
      [9, 12, -724.89, -252.3, -723.59, -252.67],
      [
        12, 30, -720.61, -256.25, -720.33, -256.75, -720.59, -260.1, -720.19, -262.08, -724.91, -262.59,
        -724.91, -263.1, -724.29, -263.23, -724.46, -263.43, -725.88, -263.39, -726.28, -262.59, -730.02,
        -263.14, -730.32, -259.7, -732.26, -259.76, -732.52, -257.62, -743.79, -248.31, -745.04, -248.35,
        -745.38, -247.68, -749.17, -247.98, -749.52, -244.29,
      ],
      [30, 5, -750.43, -243.32, -750.51, -242.23, -749.73, -241.84, -750.05, -238.18],
    ],
  },
  w133762415: {
    corners: 28,
    cuts: [
      [0, 5, -707.64, -274.47],
      [8, 12],
      [12, 16],
      [21, 26, -700.42, -285.58, -703.26, -285.79, -703.41, -284.38, -706.69, -284.67],
    ],
  },
  w133762406: {
    corners: 10,
    cuts: [
      [
        0, 2, -694.19, -316.24, -692.88, -316.12, -691.12, -317.65, -691.1, -318.92, -684.55, -324.61, -683.45,
        -324.36, -681.77, -325.9, -681.85, -326.93, -680.7, -327.97, -680.95, -328.55, -678.55, -329.67,
        -678.55, -330.38, -675.99, -332.64,
      ],
      [7, 8, -694.54, -326.99, -694.16, -327.04],
      [
        8, 9, -694.85, -326.17, -695.95, -325.16, -695.95, -324.45, -696.98, -324.29, -698.05, -323.35, -698.05,
        -322.67, -699.67, -322.19,
      ],
    ],
  },
  w133762426: {
    corners: 27,
    cuts: [
      [
        12, 24, -713.56, -285.62, -712.55, -296.87, -724.41, -297.93, -725.1, -290.26, -733.3, -290.63, -734,
        -282.57, -742.99, -283.29,
      ],
    ],
  },
  // Fronts, bays and planters of shops and houses in Mill Road, Mawson Road and Tenison Road that stand
  // outside the map.
  w135037223: {
    corners: 4,
    ring: [
      1168.73, 334.7, 1161.2, 348, 1167.2, 350.9, 1172.01, 342.55, 1172.56, 342.65, 1175.32, 338.03, 1175.1,
      337.14, 1169.38, 334.07,
    ],
  },
  w134912771: {
    corners: 4,
    cuts: [
      [
        3, 0, 1209.14, 341.16, 1209.54, 342.45, 1209.05, 342.86, 1215.7, 347.23, 1217.63, 346.75, 1217.6,
        347.12, 1218.23, 346.98, 1217.93, 348.48, 1220.6, 350.1, 1220.11, 349.27, 1221.23, 348.75, 1221.47,
        350.32, 1222.72, 351.1, 1224.11, 350.94, 1225.17, 351.65, 1225.07, 352.02, 1225.58, 351.91,
      ],
    ],
  },
  w134557069: {
    corners: 4,
    ring: [
      1047.3, 238.1, 1048.27, 237.07, 1050.32, 238.38, 1050.35, 239.58, 1049.38, 239.1, 1049.26, 239.39,
      1056.63, 244.09, 1056.87, 243.99, 1056.27, 243.25, 1057.14, 242.74, 1059.22, 244.07, 1058.7, 245.5,
      1059.87, 244.49, 1061.82, 245.73, 1061.83, 246.86, 1060.68, 246.42, 1060.84, 246.8, 1068.17, 251.47,
      1068.37, 251.28, 1067.71, 250.62, 1068.6, 250.06, 1070.62, 251.37, 1070.06, 253.05, 1075.7, 244.4, 1052.7,
      229.6,
    ],
  },
  w134912769: {
    corners: 4,
    ring: [
      1084.4, 253.4, 1079.48, 260.94, 1082.7, 263.12, 1083.31, 262.51, 1084.86, 263.54, 1084.52, 264.28,
      1084.83, 264.59, 1085.5, 263.92, 1087.22, 265.04, 1086.71, 265.76, 1093.16, 269.98, 1093.79, 269.31,
      1095.34, 270.31, 1094.88, 271.77, 1096.07, 270.78, 1097.61, 271.8, 1097.17, 272.6, 1103.64, 276.82,
      1104.46, 276.22, 1105.81, 277.09, 1105.58, 278.04, 1105.78, 278.24, 1106.63, 277.63, 1108.18, 278.64,
      1107.73, 279.51, 1114.19, 283.72, 1114.93, 283.01, 1116.3, 283.91, 1116.06, 284.92, 1116.33, 285.18,
      1117.02, 284.48, 1118.96, 285.63, 1118.16, 286.33, 1121.45, 288.45, 1126.5, 280.6,
    ],
  },
  w134912763: {
    corners: 8,
    cuts: [
      [
        6, 1, 1149.84, 305.82, 1152.52, 307.62, 1153.43, 307.02, 1157.25, 309.57, 1157.16, 310.74, 1159.72,
        312.44,
      ],
    ],
  },
  w134912764: {
    corners: 8,
    cuts: [
      [
        6, 1, 1137.75, 298.51, 1140.25, 300.26, 1141.29, 299.7, 1144.94, 302.21, 1144.84, 303.33, 1147.33,
        305.04,
      ],
    ],
  },
  w135037205: {
    corners: 7,
    cuts: [[2, 4, 1145.29, 318.46, 1145.35, 318.22, 1144.77, 317.69, 1141.75, 316.95, 1141.5, 316.17]],
  },
  w135033202: { corners: 4, cuts: [[1, 3, 1235.74, 372.97, 1235.31, 371.81, 1232.66, 370.04, 1231.5, 371.4]] },
  w135037214: {
    corners: 6,
    cuts: [
      [
        3, 4, 1112.04, 297.35, 1112.08, 296.37, 1111.74, 295.73, 1110.83, 295.49, 1110.02, 294.61, 1108.4,
        295.05,
      ],
    ],
  },
  w135037190: {
    corners: 4,
    ring: [
      1156.1, 345.6, 1161.2, 348, 1169.21, 333.86, 1167.95, 333.22, 1167.11, 333.73, 1166.78, 332.65, 1165.49,
      332.76, 1165.37, 331.72, 1164.07, 331.01,
    ],
  },
  w135037218: {
    corners: 5,
    cuts: [
      [
        1, 2, 1085.54, 280.04, 1085.34, 279.43, 1083.84, 278.42, 1083.09, 278.89, 1082.84, 277.84, 1081.25,
        276.79,
      ],
      [2, 4, 1074.5, 287.74],
    ],
  },
  w134951135: { corners: 7, cuts: [[2, 4, 1208.37, 355.24, 1205.54, 353.17]] },
  w135037192: { corners: 6, cuts: [[3, 5, 1107.08, 293.77, 1103.4, 291.31, 1102.37, 291.19, 1102.3, 290.42]] },
  w134746674: {
    corners: 4,
    cuts: [
      [
        1, 3, 1301.44, 509.04, 1301.84, 510.69, 1299.72, 511.47, 1299.04, 513.08, 1299.61, 514.12, 1299.27,
        514.91, 1299.64, 515.84, 1298.75, 516.01, 1298.7, 516.21, 1297.54, 516.43, 1296.75, 518.17, 1297.36,
        519.2, 1296.46, 521.23, 1295.23, 521.59, 1294.49, 523.28,
      ],
    ],
  },
  w134746670: {
    corners: 4,
    cuts: [
      [
        2, 3, 1294.07, 525.77, 1293.11, 525.88, 1292.19, 527.76, 1292.83, 528.64, 1290.51, 533.97, 1289.34,
        534.25, 1288.58, 535.96, 1289.19, 537, 1288.77, 537.87, 1287.81, 537.98, 1286.89, 539.86, 1287.54,
        540.74, 1285.21, 546.07, 1284.03, 546.35, 1283.29, 548.03, 1283.87, 549.12,
      ],
    ],
  },
  w134834424: {
    corners: 4,
    cuts: [
      [
        0, 1, 1215.68, 499.12, 1216.21, 499.27, 1217.42, 496.71, 1217.03, 496.32, 1221.44, 487.27, 1222.02,
        487.24, 1222.79, 485.73,
      ],
    ],
  },
  w134834433: { corners: 5, cuts: [[2, 4, 1251.2, 414.8, 1242.7, 431.35]] },
  w1005422081: { corners: 4, cuts: [[2, 0, 1550.77, 508.21, 1565.14, 512.39, 1564.84, 513.45]] },
  // Buttresses, turrets and porches.
  w33167535: {
    corners: 26,
    cuts: [
      [8, 13, 682.99, 605.38, 683.62, 606.69, 684.74, 605.98],
      [
        13, 15, 685.93, 608.69, 686.73, 608.96, 687.19, 607.9, 689.41, 608, 689.77, 609.26, 690.55, 609.15,
        690.36, 607.74,
      ],
      [
        15, 17, 693.25, 607.56, 693.75, 606.88, 692.92, 606.11, 693.7, 604.74, 693.58, 604.19, 694.99, 604,
        695.05, 603.23, 693.93, 603.19,
      ],
      [
        17, 19, 694.39, 600.28, 694.07, 599.59, 692.75, 600.01, 690.77, 596.68, 694.07, 594.66, 694.78, 595.42,
        695.41, 595.08, 695.03, 594.15, 697.27, 592.84, 697.85, 593.57, 698.48, 593.29,
      ],
      [
        19, 24, 698.89, 591.97, 698.43, 591.35, 697.74, 591.53, 695.34, 587.48, 694.53, 587.96, 691.03, 582.25,
        691.82, 581.57, 691.32, 580.69, 688.08, 582.63, 687.12, 581.84, 687.2, 581.47, 686.48, 580.29, 686.28,
        580.46, 686.16, 579.55, 685.47, 578.99, 685.96, 577.92, 685.76, 577.54, 684.66, 577.49, 683.48, 575.19,
        683.17, 575.45, 683.34, 574.7, 682.67, 574.98, 683.43, 573.65, 683.09, 573, 682.51, 573.39, 681.84,
        572.52, 681.59, 572.73, 681.71, 571.88, 681.32, 572.21, 681.35, 571.64, 680.58, 570.29, 679.99, 570.78,
        680.84, 569.28, 680.58, 568.78, 679.43, 568.94, 679.46, 568.2, 680.21, 567.75, 680.52, 568.15, 682.34,
        566.7, 682.71, 565.01, 681.78, 563.4, 682.55, 562.82, 682.13, 561.87, 682.78, 561.4, 682.19, 560.41,
        679.88, 559.86, 679.02, 558.35, 679.43, 555.69,
      ],
      [
        24, 4, 678.14, 555.23, 677.59, 554.49, 676.65, 555.06, 677.08, 555.88, 672.85, 558.38, 672.11, 557.73,
        671.24, 558.28, 671.65, 559.11, 670.32, 559.85, 669.25, 559.35, 668.45, 559.85, 668.07, 561.2, 666.78,
        561.98, 666.54, 563.05, 664.17, 564.41, 663.39, 563.97, 662.01, 564.81, 660.72, 564.48, 659.87, 564.92,
        659.71, 566.18, 657.87, 567.23, 657.34, 566.7, 656.67, 567.15, 656.99, 567.76, 654.94, 568.98, 654.61,
        568.4, 653.83, 568.93, 654.17, 569.44, 653.47, 570.36, 653.84, 571.07, 654.5, 570.62, 657.66, 575.95,
        657, 576.29, 657.34, 577.03, 658.61, 576.53, 660.77, 580.12, 663.32, 578.6, 663.88, 579.46, 664.66,
        579.26, 666.63, 582.63, 666.09, 583.19, 666.41, 583.79, 667.25, 583.63, 669.21, 586.99, 668.64, 587.5,
        668.99, 588.16, 669.77, 587.91, 672.1, 591.87, 671.95, 592.19, 667.7, 594.69, 668.13, 595.64, 669.13,
        595.13,
      ],
    ],
  },
  w134923858: {
    corners: 18,
    cuts: [
      [
        4, 8, 1402.82, 496.9, 1401.26, 495.39, 1402.96, 493.13, 1401.31, 492.08, 1400.28, 492.87, 1400.2,
        491.28, 1398.95, 491.52, 1398.28, 491.08, 1398.74, 490.33, 1398.08, 489.89, 1397.45, 490.51, 1396.77,
        490.09, 1396.56, 489.01, 1395.59, 489.27, 1394.82, 488.79, 1395.18, 488.15, 1394.73, 487.64, 1393.93,
        488.21,
      ],
      [8, 9, 1392.4, 483.25, 1393.68, 482.96],
      [
        9, 11, 1386.9, 478.1, 1385.48, 477.83, 1384.41, 476.48, 1383.11, 476.35, 1382.16, 475.14, 1380.56,
        474.71, 1379.55, 473.22, 1379.12, 473.61, 1377.22, 472.41,
      ],
      [
        14, 16, 1369.53, 472.39, 1368.65, 472.1, 1368.2, 472.74, 1368.88, 473.41, 1364.56, 480.19, 1363.73,
        479.72, 1363.29, 480.51,
      ],
      [
        17, 0, 1366.82, 487.25, 1366.7, 488.23, 1367.84, 487.91, 1370.59, 489.65, 1370.68, 490.84, 1371.55,
        490.27, 1374.45, 492.11, 1374.31, 493.22, 1375.27, 492.65, 1378.22, 494.52, 1378.16, 495.7, 1379.17,
        495.13, 1382, 496.96, 1382.07, 497.97, 1383.03, 497.61,
      ],
    ],
  },
  w131313409: {
    corners: 4,
    ring: [
      1540.11, -1456.74, 1539.39, -1456.06, 1539.4, -1455.45, 1533.73, -1450.95, 1532.97, -1451.01, 1532.15,
      -1450.35, 1532.16, -1448.85, 1533.58, -1448.45, 1536.28, -1445.14, 1535.93, -1444.68, 1537.15, -1443.13,
      1538.59, -1444.3, 1538.47, -1445.02, 1545.3, -1450.5, 1541.73, -1454.97, 1541.89, -1455.83, 1541.2,
      -1456.69,
    ],
  },
  w114457677: { corners: 16, cuts: [[9, 11, 1565.09, -1239.93, 1565.33, -1240.83]] },
  // St John’s College School: two classroom blocks stand in the yard that the map shows as one building.
  w166259621: {
    corners: 16,
    parts: [
      [
        -868.71, -595.96, -842.57, -594.39, -842.15, -600.89, -858.62, -601.96, -858.37, -604.57, -844.48,
        -603.65, -844.11, -609.02, -867.75, -610.58,
      ],
      [
        -860.59, -628.04, -858.61, -627.73, -859.13, -619.67, -843.01, -618.58, -842.43, -626.96, -854.01,
        -627.79, -853.04, -642.71, -859.6, -643.13,
      ],
    ],
  },
  // The Department of Chemistry: ground outside its walls on the map is open.
  w127718988: {
    corners: 28,
    cuts: [
      [
        12, 26, 625.4, 700.2, 624.6, 699.5, 615.54, 679.6, 634.74, 670.8, 631.94, 664.9, 628.3, 666.5, 628.12,
        665.13, 634.02, 662.41, 627.67, 648.65, 605.27, 659.03, 605.83, 660.5, 589.78, 667.91, 579.9, 645.9,
        580.3, 645.7, 573.7, 630.1,
      ],
      [
        27, 11, 507.92, 683.49, 506.68, 684.11, 510.1, 692, 511.67, 691.32, 521.61, 712.89, 537.29, 705.66,
        538.25, 707.75, 588.9, 690.54, 590.25, 690.05, 588.23, 685.08, 599.01, 680.1, 611.24, 706.37, 609.04,
        707.27,
      ],
    ],
    columns: [
      0.5, 588.5, 692.7, 584.84, 693.94, 581.18, 695.18, 577.52, 696.42, 573.86, 697.66, 570.2, 698.9, 566.54,
      700.14, 562.88, 701.38, 559.22, 702.62, 555.56, 703.86, 551.9, 705.1, 548.24, 706.34, 544.58, 707.58,
      540.92, 708.82,
    ],
  },
  // The Chemistry of Health Building stands back below its upper floors at the east end.
  w134388283: {
    corners: 10,
    cuts: [
      [
        2, 6, 583.99, 724.79, 583.6, 723.32, 583.9, 723.08, 580.86, 712.9, 588.01, 710.71, 588.84, 710.08,
        589.34, 710.3, 600.44, 706.91,
      ],
      [9, 2, 557.74, 718.98, 561, 718.3],
    ],
    parts: [[589.5, 716.2, 594.2, 714.8, 594, 714, 589.2, 715.4]],
  },
  // St Alban’s Primary School: canopies and eaves lie outside its walls.
  w136299683: {
    corners: 22,
    cuts: [
      [
        9, 7, 680.55, 654.52, 684.96, 652.11, 684.82, 651.05, 684.52, 651.17, 684.77, 651.88, 680.49, 654.27,
        676.73, 647.4, 672.5, 649.73, 672.18, 649.59, 656.19, 620.4, 642.89, 627.68, 653.81, 647.84, 648.6,
        650.5, 651.05, 655.1, 645.55, 657.95, 648.15, 663, 653.53, 672.01, 654.71, 673, 656.84, 671.86, 656.52,
        670.75,
      ],
    ],
    parts: [
      // The low block in the corner has walls all round.
      [
        675.75, 646.8, 680.65, 644.05, 684.95, 651.05, 684.96, 652.11, 680.49, 654.27, 676.73, 647.4, 675.9,
        647.85,
      ],
    ],
    above: [[3.9, 4.1, 0]],
  },
  // Sancton Wood School stands back behind six columns on Bateman Street.
  w172026933: {
    corners: 7,
    cuts: [
      [4, 0, 810.59, 950.79, 810.05, 951.16, 784.28, 954.57, 784.66, 957.52, 778.64, 958.31, 778.12, 958.01],
    ],
    parts: [[778.05, 958, 778.25, 958, 777.65, 953.3, 777.45, 953.3]],
    columns: [0.7, 810.16, 949.69, 777.83, 954.06, 784.14, 952.86, 803.83, 950.25, 797.21, 951.15, 790.73, 952],
    above: [[3.7, 12.1, 0]],
  },
  // The canopy between the blocks of St John’s College School stands on six posts.
  w166259620: {
    corners: 31,
    cuts: [[17, 24]],
    columns: [
      0.25, -775.47, -653.9, -771.66, -653.7, -767.95, -653.5, -775.8, -648, -772, -647.8, -768.3, -647.6,
    ],
    above: [[2.4, 2.6]],
  },
  // Botanic House stands back behind eight columns on Hills Road.
  w141329836: {
    corners: 18,
    cuts: [
      [2, 4, 931.4, 1045.1],
      [
        6, 0, 951.6, 1038.2, 954.59, 1034.61, 949.6, 1030.4, 945.77, 1028.21, 946.42, 1027.65, 944.73, 1028.05,
        944.6, 1026.45, 943.71, 1026.15, 943.63, 1027.3, 943.09, 1027.41, 937.5, 1025.8, 931.1, 1025.2, 925.8,
        1025.3, 920, 1026.7, 915.9, 1028.3, 908.1, 1033.34,
      ],
    ],
    columns: [
      0.7, 920.17, 1025.61, 909.56, 1031.04, 926.08, 1024.25, 932.12, 1024.25, 954.04, 1032.77, 938.06, 1024.81,
      914.82, 1027.74, 949.19, 1028.89,
    ],
    above: [[3.9, 27.1, 1]],
  },
  // Porches, bays, screens and projecting piers of college and school buildings that the map leaves out.
  w13221068: {
    corners: 6,
    ring: [
      353.25, 390.1, 353.35, 391.33, 352.26, 391.98, 351.31, 391.37, 350.1, 392.7, 341.65, 397.55, 347.35,
      407.85, 348.63, 406.66, 366, 396.7, 369.93, 395.16, 363.45, 384.84,
    ],
  },
  w12390499: {
    corners: 47,
    cuts: [
      [3, 5],
      [13, 16],
      [17, 19, -816.8, -90, -816.45, -97, -816.45, -99.5],
      [19, 21, -813, -154.4, -812.9, -161.8, -812.45, -162],
      [
        26, 33, -845.79, -181.34, -844.6, -179.5, -842.72, -180.61, -840.88, -178.26, -845.5, -174.6, -838.6,
        -164.6, -838.9, -158.7, -840.95, -131.7,
      ],
      [43, 46, -926.05, -90.9, -929.15, -91.5, -929.95, -87],
    ],
  },
  w138144337: {
    corners: 30,
    cuts: [
      [17, 21, 283.1, 734.8, 283, 739.3, 280.45, 739.4, 280.35, 737.5],
      [25, 28, 245.47, 741.83, 238.36, 742.3],
    ],
  },
  w4937984: { corners: 4, ring: [-932.35, -1269.4, -917.7, -1269.4, -917.7, -1285.2, -932.35, -1285.2] },
  w139485554: {
    corners: 8,
    cuts: [
      [
        1, 5, -557.05, -1168.41, -555.48, -1170.57, -561.61, -1175.06, -564.01, -1171.79, -563.26, -1171.31,
        -563.26, -1170.94,
      ],
    ],
  },
  w8115699: {
    corners: 26,
    cuts: [
      [5, 7, 622.67, 625.29, 615.7, 628.5],
      [18, 24, 612.18, 620.35, 611.47, 622.15, 610.95, 622.28, 609.66, 619.4, 610.89, 618.73, 610.68, 617.64],
      [24, 25, 597.25, 611.7, 596.93, 611.37, 596.69, 611.93, 594.88, 612.77, 594.27, 612.48, 594.46, 612.95],
      [25, 1, 590.44, 628.02],
    ],
  },
  w972898533: {
    corners: 24,
    cuts: [
      [2, 4, 197.45, 841.45, 209, 841.5],
      [13, 17, 224.65, 808.1, 225.65, 808, 225.4, 806.6],
    ],
  },
  w135774081: {
    corners: 17,
    cuts: [[14, 0, -870.45, -688.73, -871.38, -688.37, -871.6, -687.4, -877.69, -654.09, -877.06, -653.53]],
  },
  w135774105: {
    corners: 16,
    cuts: [[1, 4, -921.3, -662.35, -920.6, -666.5, -918, -681, -915.3, -695.9, -915.7, -696.6]],
  },
  w130067994: {
    corners: 4,
    ring: [
      -1205.96, -1492.84, -1206.3, -1491.8, -1207.85, -1489.22, -1207.67, -1488.83, -1208.57, -1487.2, -1209.43,
      -1487.08, -1209.19, -1486.22, -1209.97, -1484.8, -1210.81, -1484.68, -1210.61, -1483.73, -1211.45,
      -1482.34, -1212.17, -1482.08, -1212.02, -1480.3, -1211.29, -1480.73, -1207.15, -1478.34, -1207.18,
      -1477.68, -1206.4, -1477.9, -1205.93, -1478.7, -1205.08, -1478.82, -1205.32, -1479.68, -1204.61, -1480.96,
      -1203.69, -1481.18, -1203.9, -1482.14, -1203.12, -1483.39, -1202.21, -1483.64, -1202.57, -1484.39,
      -1201.66, -1485.85, -1200.67, -1486.02, -1201.01, -1487.02, -1200.06, -1488.54, -1199.27, -1488.71,
      -1199.47, -1490.73, -1200.2, -1490.16, -1204.26, -1492.46, -1204.45, -1493.36,
    ],
  },
  w136336453: {
    corners: 33,
    cuts: [
      [5, 11, 190.05, 530.19, 191.88, 530.57, 194.79, 529.88, 196.64, 527.93],
      [
        13, 24, 194.41, 515.67, 194.72, 515.31, 194.2, 513.99, 191.82, 514.6, 191.22, 513.06, 189.94, 511.45,
        188.87, 511.15, 187.59, 511.6, 187.12, 511.21, 184.36, 513.25, 184.23, 514.72,
      ],
    ],
  },
  w93407153: {
    corners: 18,
    cuts: [
      [
        7, 15, -747.77, -1234.49, -747.4, -1236.07, -748.05, -1235.3, -748.84, -1236.19, -749.63, -1236.4,
        -750.74, -1236.31, -751.72, -1235.75, -752.92, -1233.04, -752.28, -1231.49, -751.66, -1231.45, -752.13,
        -1232.22,
      ],
      [15, 16, -750.84, -1230.69, -750.27, -1230.21],
      [
        16, 17, -752.58, -1225.11, -753.1, -1221.15, -754.22, -1219.1, -754.29, -1218.5, -753.81, -1217.75,
        -754.48, -1217.18, -754.67, -1215.98, -754.17, -1215.55, -755.29, -1213.89, -754.62, -1213.26, -755.55,
        -1211.28, -754.84, -1210.8, -755.54, -1209.84,
      ],
    ],
    above: [[3, 10.4, 2]],
  },
  w157556173: {
    corners: 12,
    cuts: [
      [
        2, 3, 22.82, 397.13, 22.8, 397.51, 24.37, 396.9, 23.89, 396.55, 26.3, 396.2, 27.12, 395.79, 26.91,
        395.54,
      ],
      [4, 5, 27.32, 386.66, 26.45, 386.25, 26.29, 387.08, 18.25, 390.4, 17.53, 390.05, 17.16, 390.85],
      [10, 0, 6.66, 395.22, 5.38, 394.65],
    ],
  },
  w148617078: {
    corners: 14,
    cuts: [
      [10, 12, -969.83, 225.43, -970.57, 225.78],
      [12, 13, -978.28, 225.9, -979, 226.1, -979.42, 228.44, -978.79, 229.14, -979.27, 231.94, -979.48, 232.07],
    ],
  },
  w169855821: {
    corners: 24,
    cuts: [
      [6, 9, 659.49, 847.89, 661.41, 854.77],
      [
        14, 23, 638.4, 820.3, 637.28, 820.25, 636.71, 820.73, 635.73, 820.67, 631.48, 821.95, 630.89, 821.21,
        618.31, 824.55, 621.82, 837.79, 620.7, 838.4,
      ],
    ],
  },
  // A passage behind the MRC Toxicology Unit is open from the street to its end.
  w134022572: {
    corners: 14,
    cuts: [[3, 7, 339.14, 541.53, 338.67, 542.31, 336.82, 543.07, 327.65, 522.89, 328.4, 522.14]],
    columns: [0.75, 337, 536.75, 338.17, 539.39],
    above: [[2.8, 10.2, 0]],
  },
  // Wychfield House has a porch on its west side and a verandah on its south side.
  w4938392: {
    corners: 26,
    cuts: [
      [0, 4, -886.96, -1332.97, -879.71, -1332.68, -879.39, -1338.96, -871.75, -1338.6, -871.86, -1336.68],
    ],
    parts: [[-884.6, -1331.5, -882.8, -1331.5, -882.8, -1332.1, -884.6, -1332.1]],
    columns: [
      0.4, -886.85, -1332.3, -886.2, -1330.1, -884.7, -1329.5, -883.2, -1329, -882.3, -1329.4, -880, -1329.3,
      -877.35, -1336.9, -875.65, -1336.9, -873.65, -1336.8,
    ],
    above: [[2.7, 5, 0]],
  },
  // The loggia of Leckhampton House is open to the garden.
  w148617052: {
    corners: 8,
    cuts: [
      [
        1, 2, -1114.28, 283.44, -1114.87, 283.06, -1114.56, 281.26, -1114.33, 281.07, -1105.77, 282.7, -1105.62,
        283.09, -1105.95, 285.06,
      ],
      [3, 4, -1099.4, 288.25, -1099.73, 288.42],
    ],
    columns: [0.6, -1111.49, 283.75, -1108.6, 284.3],
    above: [[3, 3.8, 0]],
  },
  // Fawcett Court: the walls stand inside the eaves on the map.
  w164348260: {
    corners: 12,
    ring: [
      -1887.06, -665.48, -1886.79, -664.43, -1887.19, -661.59, -1897, -663, -1899.57, -662.95, -1901.8, -640.86,
      -1900.39, -640.49, -1900.51, -639.06, -1890.85, -638.11, -1888.93, -656.28, -1888.6, -656.68, -1884.7,
      -655.9, -1874.59, -654.89, -1876.71, -637.91, -1877.84, -637.94, -1877.96, -636.84, -1874.02, -636.49,
      -1873.52, -637.81, -1873.09, -636.46, -1866.29, -635.74, -1866.11, -637.08, -1864.53, -637.1, -1862.3,
      -654.7, -1861.97, -655.45, -1862.1, -656.3, -1861.6, -657.5, -1861.8, -658.97, -1875.28, -660.5, -1874.3,
      -664.4, -1883.3, -665.2, -1886.9, -666,
    ],
    above: [[2.7, 11.5]],
  },
  // Porches, bays and shop fronts elsewhere.
  w135032824: { corners: 4, cuts: [[1, 3, 1252.53, 384.32, 1252.2, 383.62, 1248.83, 381.47]] },
  w135032827: { corners: 8, cuts: [[2, 3, 1257.22, 386.81, 1254.6, 385.1]] },
  w225399270: {
    corners: 10,
    cuts: [
      [0, 1, 1139.88, 1324.57, 1140.53, 1325.38, 1145.47, 1323.38],
      [
        2, 3, 1145.79, 1319.44, 1146.47, 1321.1, 1148.13, 1320.51, 1147.55, 1318.77, 1148.88, 1318.26, 1149.68,
        1319.87, 1151.33, 1319.27, 1150.71, 1317.55,
      ],
    ],
  },
  w171572753: {
    corners: 8,
    cuts: [
      [
        6, 7, -1628.79, -2577.35, -1629.4, -2577.35, -1632.5, -2574.12, -1632.41, -2573.74, -1633.42, -2572.73,
        -1633.85, -2572.9, -1633.73, -2572.45, -1636.5, -2570.2, -1638.3, -2568.22, -1638.18, -2567.75, -1639.2,
        -2567.4, -1645, -2561.6,
      ],
    ],
  },
  w28103209: {
    corners: 28,
    cuts: [[11, 16, -1960.4, -838.65, -1957.9, -838.5, -1957.37, -845.3, -1959.6, -845.45]],
  },
  w45829745: {
    corners: 13,
    cuts: [[2, 4, 871.99, 924.08, 873.01, 925.13, 874.13, 924.59, 874.34, 923.98, 876.8, 922.7]],
  },
  w42232567: {
    corners: 16,
    cuts: [
      [
        1, 2, 2128.55, -805.35, 2129, -804.55, 2130.9, -803.1, 2131.75, -802.95, 2142.35, -794.65, 2142.6, -794,
        2144.5, -792.5, 2145.35, -792.45,
      ],
    ],
  },
  // Geography: the porch at the west end of the building is open to the south behind its front wall.
  w28364981: {
    corners: 19,
    cuts: [[17, 1, 405.92, 249.07, 408.31, 248.23]],
    parts: [
      [400.8, 241.1, 404.9, 251.2, 405.2, 251.07, 401.1, 240.97],
      [402.5, 240.5, 400.8, 241.1, 400.9, 241.35, 402.55, 240.75],
      [404.9, 251.2, 406.45, 250.55, 406.35, 250.3, 404.8, 250.95],
    ],
  },
  // The cycle store of Magdalene College is open at its south-west end, between two rows of stands.
  w137983104: {
    corners: 5,
    ring: [-118.57, -648.3, -100.37, -665.8, -102.1, -667.6, -120.3, -650.1],
    parts: [[-114.7, -644.5, -106.3, -652.5, -96.7, -662.1, -98.43, -663.9, -116.43, -646.3]],
  },
  // The Maxwell Centre: the sunshades on its north side start near the ground.
  w390253291: { corners: 8, cuts: [[5, 6, -1757.35, -711.45, -1804.95, -723.85]] },
  // Churchill College Chapel. The mapped projection is an open bell canopy.
  // Keep the recessed doors shut, with a passage between the posts and pots.
  w148247831: {
    corners: 20,
    cuts: [[14, 17, -1402.33, -1143.13, -1403.74, -1143.72]],
    parts: [
      [-1401.2, -1142.1, -1400.97, -1142.73, -1402.27, -1143.27, -1402.53, -1142.64],
      [-1403.95, -1143.23, -1403.68, -1143.86, -1404.8, -1144.33, -1405.06, -1143.69],
    ],
    columns: [0.32, -1401.13, -1145.57, -1402.84, -1146.29, -1400.6, -1145.7, -1403.13, -1146.75],
    above: [[4.1, 4.56, 0]],
  },
  // Norfolk Street, Nos 4–24. The common route turns between the
  // recessed shopfronts and the brick pier at each outer corner. Keep
  // the glazed doors closed, including the entrances to the flats.
  w134385096: {
    corners: 6,
    cuts: [
      [
        1, 4, 1323.98, -81.83, 1326.14, -82.31, 1326.1, -82.46, 1326.96, -82.65, 1326.99, -82.5, 1330.28,
        -83.23,
      ],
    ],
    parts: [[1324.7, -78.6, 1325.5, -78.78, 1325.4, -79.25, 1324.59, -79.07]],
    above: [[2.667, 3.077]],
  },
  w134385097: {
    corners: 6,
    cuts: [
      [
        5, 4, 1330.28, -83.23, 1331.59, -83.54, 1332.46, -79.9, 1332.84, -79.99, 1332.8, -80.13, 1334.58,
        -80.55, 1334.54, -80.71, 1335.38, -80.91, 1335.41, -80.75, 1337.3, -81.2, 1337.33, -81.06, 1338.76,
        -81.4,
      ],
    ],
    parts: [[1333.1, -77.2, 1333.9, -77.39, 1333.79, -77.86, 1332.99, -77.67]],
    above: [[2.679, 3.089]],
  },
  w134385098: {
    corners: 6,
    cuts: [
      [
        5, 4, 1338.76, -81.4, 1340.1, -81.72, 1340.87, -78.41, 1341.25, -78.5, 1341.22, -78.63, 1342.11, -78.84,
        1342.08, -79, 1342.91, -79.19, 1342.95, -79.04, 1345.72, -79.68, 1345.75, -79.55, 1346.87, -79.81,
      ],
    ],
    parts: [[1341.5, -75.7, 1342.3, -75.89, 1342.19, -76.36, 1341.39, -76.17]],
    above: [[2.685, 3.095]],
  },
  w134385099: {
    corners: 6,
    cuts: [
      [
        5, 4, 1346.87, -79.81, 1348.44, -80.16, 1349.1, -77.21, 1349.48, -77.3, 1349.45, -77.43, 1350.85,
        -77.75, 1350.82, -77.91, 1351.66, -78.09, 1351.69, -77.93, 1353.96, -78.44, 1353.99, -78.3, 1355.4,
        -78.61,
      ],
    ],
    parts: [[1349.7, -74.5, 1350.5, -74.68, 1350.4, -75.15, 1349.59, -74.97]],
    above: [[2.713, 3.123]],
  },
  w134385100: {
    corners: 6,
    cuts: [
      [
        5, 4, 1355.4, -78.61, 1356.86, -78.93, 1357.61, -75.52, 1357.99, -75.6, 1357.96, -75.73, 1359.67,
        -76.11, 1359.63, -76.27, 1360.47, -76.45, 1360.51, -76.29, 1362.47, -76.72, 1362.5, -76.59, 1364.01,
        -76.92,
      ],
    ],
    parts: [
      [1358.2, -72.8, 1359, -72.98, 1358.9, -73.45, 1358.1, -73.27],
      [1360.86, -76.23, 1360.98, -75.65, 1362.71, -76.03, 1362.59, -76.61],
    ],
    above: [[2.709, 3.119]],
  },
  w134385101: {
    corners: 6,
    cuts: [
      [
        5, 4, 1364.01, -76.92, 1365.29, -77.19, 1365.91, -74.32, 1366.29, -74.4, 1366.26, -74.54, 1367.77,
        -74.86, 1367.73, -75.02, 1368.57, -75.2, 1368.61, -75.04, 1370.78, -75.51, 1370.81, -75.38, 1371.91,
        -75.62,
      ],
    ],
    parts: [
      [1366.5, -71.6, 1367.3, -71.77, 1367.2, -72.25, 1366.4, -72.07],
      [1372.36, -72.87, 1372.5, -72.9, 1371.91, -75.62, 1371.77, -75.59],
    ],
    above: [[2.686, 3.096]],
  },
}
const pairs = (list: number[]) =>
  Array.from({ length: list.length / 2 }, (_, i): Vec2 => [list[2 * i], list[2 * i + 1]])
/** The ring on the map with other corners in place of some of its own. */
function redrawn(ring: Vec2[], cuts: number[][]) {
  const next = new Map(cuts.map(([from, ...rest]) => [from, rest]))
  const out: Vec2[] = []
  const first = cuts[0][0]
  let i = first
  do {
    out.push(ring[i])
    const [to, ...between] = next.get(i) ?? [(i + 1) % ring.length]
    out.push(...pairs(between))
    i = to
  } while (i !== first)
  return out
}
/** The ground on the map outside such a cut. */
function outside(ring: Vec2[], [from, to, ...between]: number[]) {
  const out = [ring[from]]
  for (let i = from; i !== to; ) out.push(ring[(i = (i + 1) % ring.length)])
  return [...out, ...pairs(between).reverse()]
}
const column = ([x, z]: Vec2, half: number): Vec2[] => [
  [x - half, z - half],
  [x - half, z + half],
  [x + half, z + half],
  [x + half, z - half],
]
/** Outlines at the ground for `openRings`. */
export const drawnRings = new Map<string, Vec2[]>()
/** Ground floors of several parts or with columns, for `openGround`. */
export const drawnFloors = new Map<Feature, OpenFloor>()
/** Floors over the ground that is open now, for `overhead`. */
export const drawnCeilings: { roof: Vec2[]; low: number; high: number }[] = []
for (const site of region.buildings) {
  const plan = walls[site.id]
  if (site.points.length !== plan?.corners) continue
  const { cuts, ring, parts = [], columns: [width, ...columns] = [], above = [] } = plan
  const main = ring ? [pairs(ring)] : cuts ? [redrawn(site.points, cuts)] : []
  const rest = [...parts.map(pairs), ...pairs(columns).map((at) => column(at, width / 2))]
  if (rest.length) drawnFloors.set(site, { solid: [...main, ...rest], ceilings: [], walks: [] })
  else drawnRings.set(site.id, main[0])
  for (const [low, high, outline] of above) {
    const roof = Array.isArray(outline)
      ? pairs(outline)
      : outline !== undefined && cuts
        ? outside(site.points, cuts[outline])
        : site.points
    const floor = terrainHeight(...roof[0])
    drawnCeilings.push({ roof, low: floor + low, high: floor + high })
  }
}
