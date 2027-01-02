import { city, type Marker, type Vec2 } from './index'
import { streetTree } from './streetTrees'
import canopy from '../three/vegetation/canopy.json'

// Add canopy along the sparsely mapped banks near Mill Pond, Queens’ and King’s.
const riverbank: Marker[] = [
  [-181, 192],
  [-186, 184],
  [-188, 178],
  [-194, 169],
  [-202, 156],
  [-203, 148],
  [-208, 142],
  [-186, 138],
  [-196, 119],
  [-219, 116],
  [-243, 73],
  [-248, 54],
  [-248.5, 33], // t1836, keep the flared willow foot clear of the Cam
  [-244, 6],
  [-249, -4],
  [-247, -25],
  [-218, 1],
  [-222, -21],
  [-158, 230],
  [-170, 226],
  [-181, 251],
  [-188, 262],
  [-197, 275],
  [-204, 287], // t1847, Fisher Building garden
  [-167, 278],
  [-179, 295],
  [-191, 312],
  [-191, 319], // t1851, western bank of Mill Pond
  [-204, 322],
  [-231.3, 316.05], // t1853, estimated under the 16 m crown north of the Silver Street bus gate
  [-145.95, 301.88], // t1854, smaller willow on the Mill Pond side of the pollard
  [-137, 305],
  [-126, 299],
  [-143, 320],
  [-132, 333],
  [-144, 346],
  [-169, 337],
  [-195, 353], // t1861, First Island
  [-210, 344],
  [-232, 334],
  [-245, 326],
  [-259, 319],
].map(([x, z], i) => ({
  id: 't' + (1824 + i),
  point: [x, z],
  tags: {
    height: String(11 + ((i * 7) % 9)),
    genus: [0, 3, 8, 12, 16, 18, 24, 25, 30, 32].includes(i) ? 'Salix' : 'Acer',
  },
}))
// Crown centres can overhang the Cam. Keep the stems on the nearest
// surveyed land, without changing the source markers or their stable IDs.
export function regionalTreePoint(point: Vec2): Vec2 {
  const [x, z] = point
  if (x === -186.8 && z === 361.6) return [-189, 362] // First Island, w143469304
  if (x === -199.2 && z === 637.5) return [-198, 638] // east bank, w431162575
  return streetTree(x, z) ?? point
}

// Sheep's Green, facing the Granta. Keep the three mapped stems where they
// stand. The crowns lean out over the water. The smaller silhouette
// in June 2026 supersedes the 2022 canopy height for the first tree.
// https://www.geograph.org.uk/photo/8337682
function pondWillow(height: string, width: string, lean: string, radius: string): Marker['tags'] {
  return {
    genus: 'Salix',
    crown: 'pendulous',
    height,
    diameter_crown: width,
    crown_lean_x: lean,
    trunk_radius: radius,
  }
}

export function regionalTree(point: Vec2, index: number): Marker {
  const [x, z] = point
  let tags: Marker['tags'] = {}
  if (x === -205.6 && z === 496.8) tags = pondWillow('7.6', '11.7', '-2.1', '0.36')
  if (x === -201.5 && z === 507.4) tags = pondWillow('11.6', '15.8', '-2.63', '0.37')
  if (x === -196 && z === 512.9) tags = pondWillow('12.4', '17.3', '-2.67', '0.42')
  // Broad tree behind the glade, 2022 first returns and the right bank
  // of the same June view. The crown extends about 19 m across.
  if (x === -183.4 && z === 534.7) tags = { height: '15.15', diameter_crown: '19.4' }
  // Milton Road, n12285718318. The 2024 sapling behind the zebra in
  // https://www.geograph.org.uk/photo/7980071 (February 2025).
  // Estimate the summer crown, keeping the mapped stem.
  if (x === 1910.8 && z === -2632.5) tags = { height: '5.8', diameter_crown: '2.1', trunk_radius: '0.07' }
  return { id: 'r' + (index + 1), point: regionalTreePoint(point), tags }
}

// Limit individual branches where a crown reaches a bridge or façade.
// Keep the full height and trunk lean.
export function regionalBranchRadius(x: number, z: number, angle: number, radius: number) {
  // Fitzroy Street. Leave the pavement side of the crown intact and
  // keep the north branches outside the first-floor windows of No. 9.
  if (x === 852.2 && z === -303.4 && Math.cos(angle) < -0.5) return Math.min(radius, 3.4)
  if (x === 1332.8 && z === -771.5 && Math.sin(angle) <= 0.1) return Math.min(radius, 1.45) // Elizabeth Way
  if (x === 1335.8 && z === -776.4) return Math.min(radius, 3.6)
  if (x === 1311.4 && z === -737.9) return Math.min(radius, 3.5)
  if (x === 726.1 && z === -926.9) return Math.min(radius, 4.4) // Fort St George
  if (x === -110.4 && z === 959.4) return Math.min(radius, 3.5) // Sheep's Green
  return radius
}

// Two distinct canopy maxima either side of Trinity's Great Gate in the 2019 survey.
export const trinityTrees: Marker[] = [
  { id: 't59127', point: [17, -356], tags: { height: '15.8', diameter_crown: '8.4' } },
  { id: 't59128', point: [18, -342], tags: { height: '13.2', diameter_crown: '7.2' } },
]
const inferred = canopy.missing.map<Marker>(({ id, point: [x, z], tags }) => ({
  id,
  // The crown overhangs Queen's Road. The trunk belongs behind the
  // boards, not between the kerb and the dashed coach bay (w12).
  point: [id === 'l1664093' ? -355.84 : x, z],
  tags,
}))
// Little St Mary's east churchyard, w136333079. EA 1 m canopy peaks
// [70.83,300.01] and [65.04,292.84]. Stems and spreads estimated from
// N Chadwick, 16 July 2023, https://www.geograph.org.uk/photo/7780818
export const littleMaryTree: Marker = {
  id: 't77808181',
  point: [69.52, 297.3],
  tags: { height: '17.65', diameter_crown: '9.4' },
}
// New trunks participate in the existing route and capsule queries.
// The churchyard is enclosed. The yew, trees along Free School Lane and
// the crown west of the tower are positioned from the street photos.
const churchyard: Marker[] = [
  { id: 't59129', point: [59.8, 18.14], tags: { genus: 'Taxus', height: '11.6', diameter_crown: '3.65' } },
  { id: 't59130', point: [54.76, 11.92], tags: { height: '7.4', diameter_crown: '5.15' } },
  // St Bene’t’s, w134521042. The 2017 west and 2026 tower views both
  // place the tree beyond the north aisle, in the bed east of w148880453.
  { id: 't59131', point: [41.56, 30], tags: { height: '15.6', diameter_crown: '3.4' } },
  { id: 't59132', point: [67.3, 25.8], tags: { height: '8.65', diameter_crown: '4.7' } },
  // Estimated positions along the churchyard side of Little St Mary’s Lane.
  // https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf
  { id: 't59136', point: [57, 295.9], tags: { height: '10.4', diameter_crown: '6.1' } },
  { id: 't59137', point: [44, 301], tags: { height: '12.4', diameter_crown: '7.5' } },
  { id: 't59138', point: [30, 307.7], tags: { height: '11.7', diameter_crown: '7.9' } },
  littleMaryTree,
  { id: 't77808182', point: [65.55, 292.11], tags: { height: '13.23', diameter_crown: '5.7' } },
]
const sidney: Marker[] = [
  { id: 't59133', point: [144.5, -403], tags: { height: '14.3', diameter_crown: '8.4' } },
  { id: 't59134', point: [212.8, -207.6], tags: { height: '12.1', diameter_crown: '7.8' } },
  { id: 't59135', point: [205.7, -199.9], tags: { height: '9', diameter_crown: '6.4' } },
]
// Local height and spread estimates in metres. Keep the source points and IDs.
const bankCrowns: Record<string, Marker['tags'] | undefined> = {
  // Downing Site sundial lawn, https://www.geograph.org.uk/photo/6885212
  // EA first returns reach 11.46 m. Spread and eastward lean are estimates.
  n1448453403: { height: '11.46', diameter_crown: '13', crown_lean_x: '2.25' },
  // Christ's New Court magnolia. EA first returns reach 8.74 m west of
  // the mapped stem beside the stair, https://www.geograph.org.uk/photo/7018193
  n14157627933: { height: '8.7', diameter_crown: '6.8', crown_lean_x: '-1.15' },
  // Trinity's South Paddock from Garret Hostel Lane, Christopher Hilton,
  // 30 April 2017, https://www.geograph.org.uk/photo/5982944. The small
  // riverside crown at the gravel bend reaches just above the corner
  // turrets in this view. EA first returns rise 6.4 m towards the water.
  n7276089780: { height: '7.15', diameter_crown: '4.25', crown_lean_x: '0.48' },
  n7276100093: { height: '5.6', diameter_crown: '5.2', crown_lean_x: '-0.87' },
  n7276100098: { height: '8.65', diameter_crown: '6.6' },
  n7277073735: { height: '4.45', diameter_crown: '4.7' },
  // Estimate the short hanging branches at the foot of the east ramp.
  // Keep the larger willow by the punts separate.
  n7277073751: { genus: 'Salix', height: '6.45', diameter_crown: '8.4', crown_lean_x: '-1.62' },
  // Use the individual measured heights and spreads at the end of
  // The Avenue in place of the uniform 24 m by 5 m map estimates.
  n7276100114: { height: '19', diameter_crown: '6.8' },
  n7280732318: { height: '19.1', diameter_crown: '6.8' },
  n7280732319: { height: '17.7', diameter_crown: '6.4' },
  n7280732320: { height: '19', diameter_crown: '6.8' },
  n7280732321: { height: '19.9', diameter_crown: '7.2' },
  n289809100: { height: '20.2', diameter_crown: '7.2' },
  // John Sutton, 30 March 2026, https://www.geograph.org.uk/photo/8282533
  // From Garret Hostel the small open crown is nearest the landing.
  // The next tree trails over the water in front of Trinity Bridge.
  n7277073749: { height: '7.3', diameter_crown: '6.4' },
  n7277073748: {
    genus: 'Salix',
    height: '9.4',
    diameter_crown: '13.2',
    // Lean west over the water, leaving the mapped foot on the bank.
    crown_lean_x: '-2.45',
    crown: 'pendulous',
    leaf_tint: '#fff18a',
  },
  // Alan Hughes, 14 June 2026, https://www.geograph.org.uk/photo/8347368
  t1847: { height: '8.35', diameter_crown: '4.15' },
  // Laundress Green, https://www.geograph.org.uk/photo/7084412
  // EA TL4055 first returns give separate crowns 14, 15.6 and 18.45 m high.
  // Only the smaller willow to the west trails down towards the water.
  t1854: { height: '10.8', diameter_crown: '7.6', crown_lean_x: '-1.24', crown: 'pendulous' },
  n13351669262: { height: '14.07', diameter_crown: '10.8' },
  n13351669263: { height: '15.63', diameter_crown: '12.1', crown_lean_x: '-0.86' },
  n13351669264: { height: '18.45', diameter_crown: '16.1', crown_lean_x: '-0.79' },
  // Queen's Road meadow. Both tall crowns register in the first returns,
  // even where the winter last returns pass through to the lawn.
  l1394065: { height: '18.44', diameter_crown: '8.6' },
  l1406060: { height: '15.66', diameter_crown: '8.2' },
}

// The inferred crowns at the Porters' Lodge and Silver Street obscure the
// entrance and sit in the rebuilt wall. Retain the IDs of the remaining trees.
const mapped = [
  ...city.trees,
  ...riverbank.filter((t) => t.id !== 't1844' && t.id !== 't1845'),
  ...trinityTrees,
  ...inferred,
  ...churchyard,
  ...sidney,
].map((tree) => {
  const crown = bankCrowns[tree.id]
  return crown ? { ...tree, tags: { ...tree.tags, ...crown } } : tree
})
// Additional groups seen in the street photos. These are estimates of crown
// spacing, not individual surveyed tree coordinates. Keep measured trunks.
const shade: Marker[] = []
function plant(x: number, z: number, height: number, d: number, shrubs = (x < -330 && d >= 12) || z > 324) {
  if (mapped.some(({ point: [a, b] }) => Math.hypot(a - x, b - z) < 3.1)) return
  shade.push({
    id: 't' + (59140 + shade.length),
    point: [x, z],
    tags: {
      height: String(height),
      diameter_crown: String(d),
      understorey: shrubs ? 'yes' : 'no',
    },
  })
}
// All Saints' Garden, estimated against the railings and the Great Gate in
// https://www.geograph.org.uk/photo/7949571 (30 December 2024) and
// https://www.geograph.org.uk/photo/8206976 (5 December 2025).
plant(40.65, -382, 14, 9)
plant(39, -388, 15, 10.1)
plant(39, -394, 16, 11.2)
plant(40, -401, 17, 12.3)
plant(47, -385, 14, 9)
plant(56.16, -394.98, 13.2, 8)
plant(43.97, -394.96, 15.5, 10.2) // One root and crown. The fork is drawn in allSaintsGarden.ts.
plant(58.05, -391.02, 7.8, 5.8)
plant(16.29, -398.38, 5.4, 3.42)
plant(20.53, -407.11, 4.7, 3.11)
plant(-73.8, -211, 13.96, 10.37)
plant(-74.9, -200, 16.7, 11.74)
plant(-72, -194, 13.12, 9.94)
plant(142, -410, 16, 14.03)
plant(146, -409, 15.3, 12.84)
// Granta Place and Hobson Street, behind the railings.
for (const [i, [x, z]] of [
  [-118.8, 325.1],
  [-114.9, 334],
  [-119.7, 338.74],
  [-126.45, 337],
  [-135.4, 339.02],
  [-115.5, 348.2],
  [-124.1, 350.6],
  [-118.3, 357],
  [-131.2, 349],
  [-153.3, 344.1],
  [-160.4, 341.1],
  [-149.2, 326.5],
  [-161.8, 327.4],
].entries()) {
  // The two low margins of the green have clear grass below the canopy.
  if (i === 0) plant(x, z, 14.05, 8.7, false)
  else if (i === 4) plant(x, z, 7.47, 9.25, false)
  else plant(x, z, 13 + ((i * 5) % 7), 10 + ((i * 7) % 5))
}
// The estimated trunks stand between the fence and the hire path.
// Keep a metre from the axes of w1364617547 and w1364617546.
const yardStart = shade.length
plant(-103.56, 287.19, 13.7, 9.39)
plant(-100.99, 294.2, 15.4, 10.02)
plant(-98.34, 303.07, 11.5, 8.12)
plant(-95.28, 313.32, 16.1, 10.2)
plant(-96.696, 320, 13.7, 9.11)
export const grantaTrees = shade.slice(yardStart)

plant(298.79, -198, 14.3, 9.7)
plant(294.35, -215.4, 14.5, 10.4)
plant(294.07, -170.92, 15.1, 11.6)
// The western limit of the map cuts through the tree belt beside the Backs.
// Include the trees outside the play boundary that frame the street view.
for (let i = 0; i < 52; i++) {
  const z = -300 + 11.6 * i,
    x =
      z < -194
        ? -425.57 + (z + 194.92) * 0.105
        : z < -90
          ? -425.57 + (z + 194.92) * 0.063
          : -397.9 + (z - 1.8) * 0.23
  if (Math.abs(z + 195) < 6 || Math.abs(z - 111) < 10) continue
  const gap = z > 117 ? 9 : 12
  plant(x - gap + Math.sin(i * 4) * 1.34, z, 13 + (i % 7), 13 + (i % 4))
  plant(x - gap - 5, z + 3.3, 6 + (i % 5), 9 + (i % 3))
  // No verge tree on the King's gate apron in Geograph 7527492, 28 June
  // 2023. Use this slot for the EA 20.9 m crown beyond the south pier.
  // The trunk and summer spread are estimates. Keep the later IDs stable.
  if (i === 31) plant(-355.6, 67.45, 20.9, 10.35, false)
  // East of Queen’s Road, https://www.geograph.org.uk/photo/7561306,
  // 29 July 2023. Open grass at the low rail. The former i12 nearly
  // doubled l1280028. Keep that crown and use the slot for the second
  // visible trunk across the flags. EA returns near these three stems
  // reach 15, 16.2 and 13.1 m. Positions and spreads are estimates.
  else if (i === 11) plant(-418, -168.3, 15, 10.9, false)
  else if (i === 12) plant(-409.1, -161.5, 16.2, 10.8, false)
  else if (i === 13) plant(-414.93, -152.4, 13.1, 9.8, false)
  // The view opens over the lawn opposite West Road.
  else if (z > -190 && z < 98 && Math.abs(z + 99) > 7)
    plant(x + 6.65, z + 1, 13 + (i % 6), 11 + (i % 6), i <= 15 || Math.abs(z) <= 83 ? false : undefined)
}
// On the other side three trees rise through the rail-side grass strip.
plant(-389.17, 61.9, 17.4, 12.9, false)
plant(-387.19, 71.45, 14.2, 9.7, false)
plant(-385.32, 80.33, 16.4, 11.9, false)
// West Road. Four evenly spaced estimates fell inside K Block w206376728.
// Keep the slots for the EA TL4055 crowns behind the house and across
// the road in Fellows' Garden. Stems and spreads are estimates.
plant(-380, 133, 12, 12)
plant(-390, 134.2, 10.1, 5.6, false)
plant(-401.9, 125.7, 10.7, 4.1, false)
plant(-409.1, 127.8, 12.8, 6.6, false)
plant(-416.9, 110.9, 10.1, 5.3, false)
plant(-428.8, 107.34, 19.6, 11.2, false)
for (let i = 6; i < 10; i++) plant(-380 - 10 * i, 133 + 1.2 * i, 12 + (i % 6), 12 + (i % 3))
// Tall evergreen screen on the Clare side, deciduous trees standing
// farther back from the channel on the Trinity meadow side.
for (let i = 0; i < 25; i++) {
  const x = -381 + i * 4.98
  shade.push({
    id: 't' + (59140 + shade.length),
    point: [x, -186.61 - 0.009 * i],
    tags: {
      height: String(6.1 + 1.36 * Math.cos(3 * i)),
      diameter_crown: '6.6',
      genus: 'Taxus',
      understorey: 'clare',
    },
  })
  // The EA crown peaks at [−283.68, −202.61]. Estimate its root from
  // Geograph 5982944 on the drain side of footway w218221812.
  if (i === 20) plant(-284.25, -202.02, 14.97, 8.2)
  else if (i % 2 === 0) plant(x, -204.31 + 0.048 * i, 12.4 + (i % 5), 8.7)
}
// Smaller crowns beside the rail in All Saints’ Garden. The June 2018
// passage panorama shows the white birches in front of the larger canopy.
plant(66.42, -390.24, 10.8, 7.3)
plant(65.31, -391.16, 9.2, 6.7)
plant(61.43, -385.11, 14.3, 9.1)
// Three groups of canopy returns in the 2022 EA TL4555 composite,
// beyond the cycle court at the end of Hobson's Passage.
plant(286.1, -291.4, 10.2, 7.6)
plant(285.8, -285, 11.1, 6.8)
plant(288.35, -278.4, 10.3, 7.5)
// Approximate the crowns over the Hopkins railings in the April 2026 view.
plant(254.35, 229.9, 11.8, 7.3)
plant(256.78, 238.2, 13.4, 8.6)
// Low, overhanging trees along the south side of St Botolph's churchyard.
plant(69.35, 177.78, 4.94, 5.36)
plant(57.51, 181.05, 5.61, 6.49)
plant(45.45, 184.32, 6.36, 6.11)
// St Edward's Passage, within the north-west turn of the railings.
plant(55.38, -79.09, 7.23, 5.49)
// Shading the footway and the park edge at the Queens' Green coach stop.
for (let i = 0; i < 14; i++) {
  const z = 126 + i * 11.3
  const x = -373.28 + (z - 109.5) * 0.245
  plant(x - 9.47, z, 8 + (i % 4), 8.76, true)
  if (Math.abs(z - 237) > 6) plant(x + 10.51, z, 14.2 + (i % 5), 14.8, false)
}
// The high evergreen hedge behind the Queen's Road shared path in the
// October 2024 northbound views. End the foliage before the Clare drive
// and the open southern verge. Reuse the existing instanced yew sprays.
for (let i = 0; i < 31; i++) {
  const z = -74.21 + 3.54 * i + 0.29 * Math.sin(i * 2.4)
  const path = -397.87 + (z - 29.33) * 0.225
  shade.push({
    id: 't' + (59140 + shade.length),
    point: [path - 5.92 + 0.21 * Math.cos(i * 3.7), z],
    tags: {
      height: String(4.58 + 0.32 * Math.cos(i * 1.44)),
      diameter_crown: String(4.87 + 0.36 * Math.sin(i * 2.18)),
      genus: 'Taxus',
      understorey: i % 2 ? 'no' : 'yes',
    },
  })
}
// The Grove encloses the Xu Zhimo garden on three sides. Estimated infill
// behind the planting beds, clear of the walking loop and both approaches.
// https://howardguest.co.uk/xu-zhimo-garden/
plant(-253.8, 42.2, 12.3, 8.6, false)
plant(-259.3, 44.8, 14.8, 10.1, false)
plant(-264.1, 46.2, 11.2, 8.7, false)
plant(-268.9, 42.5, 13.6, 10.4, false)
plant(-271.6, 38.1, 10.7, 8.5, true)
plant(-258.9, 34.2, 8.6, 5.9, false)
// Christ’s First Court, estimated between the chapel and Lodge from https://www.geograph.org.uk/photo/3522943
plant(322.46, -177.1, 12.45, 5.85, false)
// Beyond the south pier of King's gate, Geograph 7527492. First returns
// 3.7–4.4 m above the east side of the drain, clear of the crossing.
plant(-361.7, 70.85, 4.1, 4.45, true)
// West of the crossing at Queen's Road, https://www.geograph.org.uk/photo/7102775.
// The first sapling has a 3.92 m return. The next two are estimates from
// the photograph. Across the path the crown hangs over the 2 m deep drain.
plant(-389.21, -45.48, 3.92, 2.15)
plant(-386.55, -45.6, 2.58, 1.47)
plant(-384.23, -45.4, 2.17, 1.39)
shade.push({
  id: 't' + (59140 + shade.length),
  point: [-366.8, -50.3],
  tags: { height: '6.85', diameter_crown: '6.8', crown_lean_x: '2.61' },
})
// The inner row below Garret Hostel Lane and a small tree out on the
// lawn. Estimated roots in Geograph 7561306. The EA first returns within
// 1.5 m support these heights, including the separate 5.7 m lawn crown.
plant(-409.9, -172.3, 17.3, 12.1, false)
plant(-408.16, -152.6, 15.1, 10.3, false)
plant(-407.7, -143.7, 11.8, 8.4, false)
plant(-399.55, -163.92, 5.7, 3.9, false)
// Filter after planting to keep the other seeds. Five estimated trees
// cross the open King's meadow in https://www.geograph.org.uk/photo/7527492.
// The EA first returns stay within 10 cm of ground around all five.
// Two more estimated willows stand inside Darwin Study Centre w33181398.
const omittedRiverbank = new Set([
  't1837',
  't1838',
  't1839',
  't1840',
  't1841',
  't1848',
  't1849',
  // At Laundress Green t1855 is the tail of n13351669263. First returns
  // at the three other estimated stems stay below 0.16 m within 1.5 m.
  't1855',
  't1856',
  't1857',
  't1858',
])
const omittedShade = new Set([
  // Open lawn beside w3993083 between the 14 m and 7.5 m crowns.
  't59156',
  't59157',
  't59158',
  // The Queen’s Road crossing w910639178 has no verge crown in the TL4055 first-return survey.
  't59261',
])
export const centreTrees = [
  ...mapped.filter((tree) => !omittedRiverbank.has(tree.id)),
  ...shade.filter((tree) => !omittedShade.has(tree.id)),
]
export const canopySizes: Record<string, number[] | undefined> = canopy.measured
