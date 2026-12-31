// EA 1 m DTM, TL4055 and TL4050. The meadows reach is about 6.86 m ODN,
// 1.48 m above the central Cam. Ease into it above the existing w169783540
// seam so the older quays, punts and downstream crossings stay at datum.
export function camLevel(z: number, x = 0) {
  // The last returns either side of the Byron's Pool weir w235466987
  // are 7.89 m and 6.83 m ODN. Confine the change to the spillway and
  // the adjoining side sluice, keeping both reaches level.
  if (z > 3620 && x < -1320.2) {
    if (x <= -1322.5) return 2.51
    return 1.48 + 1.03 * ((-1320.2 - x) / 2.3)
  }
  return 1.48 * Math.max(0, Math.min(1, (z - 1325) / 285))
}
