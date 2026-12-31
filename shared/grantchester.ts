// Approximate west and east edges of the meadow walk at successive southings.
// Follow w4159699 and the riverside paths w103994031, w103994027 and w25159819
// in D04/G006. The bend opposite Trumpington rules out a single bounding box.
const meadows = [
  [1300, -850, -812],
  [1430, -1030, -900],
  [1550, -1010, -855],
  [1650, -1045, -875],
  [1725, -1080, -970],
  [1820, -1140, -1040],
  [1920, -1175, -1060],
  [2030, -1225, -1140],
  [2140, -1290, -1200],
  [2240, -1340, -1180],
  [2385, -1380, -1165],
  [2415, -1460, -1225],
  [2500, -1500, -1300],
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
