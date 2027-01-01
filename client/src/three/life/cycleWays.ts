// Paths for cycling beyond the centre, away from cars. OpenStreetMap has every
// one as highway=cycleway, open to the public and two-way (tags read on
// 26 December 2026). The county's cycling map of November 2018 also draws most
// of them as routes separate from traffic:
// https://transport.cambridgeshirepeterborough-ca.gov.uk/wp-content/uploads/2021/02/Cambridge-City-Cycle-Routes.pdf
// Lanes, pace (m/s), rider numbers and turning points are estimates. Riders turn
// back at a junction, by a bridge or near the edge of the map.
export type CycleWay = {
  name: string
  // In riding order. Each can be drawn either way round. A way that leaves
  // part of the way before it takes over from there.
  ways: string[]
  // Metres from the middle of the ride to each lane.
  offset: number
  // Metres from the mapped line to the middle of the ride, to the right when
  // setting out.
  middle?: number
  // Shift the middle on a single marked way, tapering into shared approaches.
  divider?: [way: string, offset: number]
  pace: number
  count: number
  // Metres left off at the two ends of the line.
  ends?: [number, number]
}

// prettier-ignore
export const cycleWays: CycleWay[] = [
  // Midsummer Common and Jesus Green. The riverside is National Route 11. It is
  // left out by the Fort St George, where the mapped path meets the building.
  { name: 'Midsummer Common', ways: ['w586667066', 'w586667061'], offset: 0.75, pace: 4.6, count: 9, ends: [10, 14] },
  { name: 'Riverside', ways: ['w3986897', 'w3986909', 'w586622942'], offset: 0.75, pace: 4.4, count: 12, ends: [8, 8] },
  // The far turn is under Victoria Avenue.
  { name: 'Jesus Green riverside', ways: ['w586622916', 'w45827330'], offset: 0.75, pace: 4.2, count: 8, ends: [14, 8] },
  { name: 'Jesus Green avenue', ways: ['w58535168', 'w586622920'], offset: 0.75, pace: 4.6, count: 10, ends: [14, 24] },
  // The shared path on the west side of the bridge, between the two ramps.
  { name: 'Elizabeth Way', ways: ['w397798566', 'w42282141', 'w4861639'], offset: 0.7, pace: 4.6, count: 8, ends: [47, 23] },
  { name: 'Cheddars Lane', ways: ['w3875403', 'w372591240'], offset: 0.75, pace: 4.2, count: 8, ends: [8, 8] },
  // Over the railway on Coldhams Lane Cycle Bridge, 2 m wide.
  { name: "Coldham's Lane", ways: ['w4276096', 'w4276095', 'w3753023'], offset: 0.55, pace: 4.2, count: 7, ends: [10, 64] },
  // This section of the Chisholm Trail opened on 23 December 2021.
  // https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/chisholm-trail/chisholm-trail-phase-1
  { name: 'Chisholm Trail', ways: ['w52015578'], offset: 0.9, pace: 4.8, count: 5, ends: [4, 8] },
  { name: 'Carter Bridge', ways: ['w5236371', 'w3709356', 'w4276098'], offset: 0.62, pace: 4.4, count: 9, ends: [8, 20] },
  // Beside the guided busway, from the station towards Trumpington.
  { name: 'Busway', ways: ['w507356339', 'w457227627'], offset: 0.65, pace: 5.2, count: 22, ends: [48, 360] },
  // The path stops short of the Fen Causeway, whose mapped cycle path overlaps
  // the road here.
  { name: 'Lammas Land', ways: ['w45578273'], offset: 0.75, pace: 4.4, count: 7, ends: [8, 16] },
  // West Cambridge.
  { name: 'JJ Thomson Avenue', ways: ['w1104719925', 'w1104719926', 'w4195853'], offset: 0.7, pace: 4.4, count: 8, ends: [8, 24] },
  { name: 'Canal Path', ways: ['w454710248', 'w367640312'], offset: 0.7, pace: 4.6, count: 9, ends: [10, 10] },
  // The path on the north side, as far as Storey's Way.
  { name: 'Madingley Road', ways: ['w80993448'], offset: 0.7, pace: 4.8, count: 12, ends: [8, 100] },
  // Walkers have the north side of the Ridgeway.
  { name: 'Ridgeway', ways: ['w503590361', 'w521659047', 'w1002078862', 'w521659048', 'w1233490316'], offset: 0.7, middle: -0.15, pace: 5, count: 18, ends: [12, 10] },
  { name: 'Eddington park', ways: ['w448971157', 'w1002088707', 'w521659052', 'w501347186', 'w520495644'], offset: 0.75, pace: 4.6, count: 11, ends: [8, 16] },
  // Beside Darwin Green, from Whitehouse Lane.
  { name: 'Darwin Green', ways: ['w777140726', 'w1545656967'], offset: 0.72, pace: 4.6, count: 9, ends: [12, 10] },
  // Cycling is permissive on surfaced Grantchester FP 1. Keep both turns
  // in open fields, clear of the gates and walkers. FP 11 is for feet only.
  // https://cambridgeppf.org/grantchester-meadows/
  // https://www.geograph.org.uk/photo/7565107
  { name: 'Grantchester Meadows', ways: ['w4159699'], offset: 0.55, pace: 3.6, count: 9, ends: [226, 730] },
  // Follow the Chisholm Trail south from the Abbey–Chesterton Bridge fork
  // towards Newmarket Road. Leave the grass path between ponds to walkers.
  // https://www.geograph.org.uk/photo/8074346
  { name: 'Ditton Meadows', ways: ['w1190510316', 'w1190510315', 'w508703897'], offset: 0.69, pace: 4.2, count: 17, ends: [7, 12] },
  // The north bank passes under both bridges. Leave the inland edge for
  // walkers and turn before the junctions at either end of the asphalt.
  // https://www.geograph.org.uk/photo/7854023
  { name: 'Cam Towpath', ways: ['w586715859'], offset: 0.48, middle: 0.28, pace: 3.4, count: 3, ends: [7.5, 8.5] },
  // Keep left in the cycle lane on the railway (west) side of the bridge.
  // Both ramps are shared. Turn short of the junctions on the lower paths.
  // https://www.geograph.org.uk/photo/7989823
  { name: 'Abbey–Chesterton Bridge', ways: ['w508703891', 'w508703888', 'w1024638285', 'w508703894'], offset: 0.49, divider: ['w508703888', -0.78], pace: 3.7, count: 5, ends: [9, 19] },
]
