// EA 1 m DTM, TL4055 and TL4050. The meadows reach is about 6.86 m ODN,
// 1.48 m above the central Cam. Ease into it above the existing w169783540
// seam so the older quays, punts and downstream crossings stay at datum.
export function camLevel(z: number) {
  return 1.48 * Math.max(0, Math.min(1, (z - 1325) / 285))
}
