// Approximate west and east edges of D04/G006 at successive southings.
// Include the public path along the boundary (w4159699 and w497478664),
// the riverside paths w103994031, w103994027 and w25159819, and the field
// towards Broadway. Keep the opposite bank of the Cam in D05.
const meadows = [
  [1300, -850, -812],
  [1430, -1060, -903],
  [1575, -990, -850],
  [1650, -1030, -875],
  [1820, -1140, -1040],
  [1930, -1175, -1060],
  [2140, -1285, -1195],
  [2370, -1370, -1165],
  [2500, -1600, -1300],
  [2575, -1430, -1315],
  [2670, -1450, -1315],
]

/** A local caption for the HUD and Pip. Multiplayer still uses the wider west zone. */
export function grantchesterPlace(x: number, z: number) {
  if (x > -812 || z < 1300) return
  for (let i = 1; i < meadows.length; i++) {
    const [end, left, right] = meadows[i]
    if (z > end) continue
    const [start, west, east] = meadows[i - 1]
    const t = (z - start) / (end - start)
    if (x > east + t * (right - east)) return
    if (x >= west + t * (left - west)) return 'Grantchester Meadows'
    break
  }
  // From Broadway to the mill, centred on the village marker n23721489.
  if (x < -1295 && Math.hypot(x + 1656, z - 2742) < 580) return 'Grantchester'
}
