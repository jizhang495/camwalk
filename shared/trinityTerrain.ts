// South of Trinity Bridge w166155996, the west bank falls away from the
// landing towards the bend in w218221812. See the three openings from
// Garret Hostel Lane, https://www.geograph.org.uk/photo/5982944 (2017).
//
// Environment Agency 2022 1 m DTM, TL4055. Along easting 544528.5 the
// ground drops from 6.81 to 6.61 to 6.53 m ODN at northings 258588.5,
// 258584.5 and 258580.5. Subtract the 5.38 m Cam datum. Round up on the
// footway to spread the descent over both bends. Extend the dry lip into
// the clipped cells at x = -256 to interpolate to the actual water edge.
// Each row gives the first x, z and upper levels eastwards every 4 m.
const bank = [
  [-268, -292, 1.85, 1.975],
  [-268, -288, 1.55, 1.625, 1.45, 1.35],
  [-268, -284, 1.375, 1.325, 1.25, 1.125],
  [-264, -280, 1.225, 1.175, 1.125],
]

// Remove once approaches() in tools/terrain/generate.py narrows the
// landing blend here. Keep the vertices supporting the deck unchanged.
export function settleTrinityBank(
  grid: { x: number; z: number; step: number; width: number },
  levels: Float32Array
) {
  const { x, z, step, width } = grid
  if (x !== -512 || z !== -512 || step !== 4) return
  for (const [west, north, ...row] of bank) {
    const start = ((north - z) / step) * width + (west - x) / step
    for (let i = 0; i < row.length; i++) levels[start + i] = Math.min(levels[start + i], row[i])
  }
}
