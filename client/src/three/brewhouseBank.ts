// The Brewhouse landing occupies part of the straight reach of w148187173
// between the grass at the northern bend and the wall of the range.
export const brewhouseNorth = -239.48
export const brewhouseSouth = -228.81
export function brewhouseBankX(z: number) {
  return -234.64 + ((z - brewhouseNorth) * 2.42) / 22.53
}
