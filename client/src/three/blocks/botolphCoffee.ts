import type { Kit } from '../kit'

const steel = 'metal:#c1b7a9'
const iron = 'metal:#353437'
const china = '#fff8eb'

// Two group heads, cups warming on top and the hopper of the burr grinder.
// Origin on the worktop, 1.26 m wide including the grinder.
export function espresso(k: Kit, enamel: string) {
  k.box(-0.18, 0.19, -0.065, 0.88, 0.38, 0.31, enamel)
  k.box(-0.18, 0.034, 0.113, 0.88, 0.068, 0.245, steel)
  k.box(-0.18, 0.301, 0.132, 0.88, 0.15, 0.181, steel)
  for (const x of [-0.36, 0]) {
    k.cyl(x, 0.212, 0.151, 0.061, 0.05, 0.047, iron, 8)
    k.rod(x, 0.216, 0.184, x + 0.123, 0.21, 0.272, 0.016, iron, 6)
    k.cyl(x, 0.11, 0.151, 0.053, 0.037, 0.084, china, 8)
    k.box(x, 0.31, 0.227, 0.176, 0.051, 0.018, iron)
  }
  for (let i = 0; i < 5; i++) k.cyl(-0.49 + i * 0.154, 0.423, 0, 0.039, 0.055, 0.086, china, 8)
  k.box(0.474, 0.174, -0.04, 0.216, 0.348, 0.304, iron)
  k.cyl(0.474, 0.466, -0.041, 0.133, 0.073, 0.236, '#553326', 8)
  k.cyl(0.474, 0.594, -0.041, 0.14, 0.14, 0.025, iron, 8)
}

// Cake stands and individual portions in a glass counter case, 1.46 × 0.52 m.
export function bakes(k: Kit) {
  const glass = 'plateGlass:#b8ccd4'
  k.box(0, 0.267, 0.252, 1.46, 0.534, 0.012, glass)
  k.box(0, 0.534, 0, 1.46, 0.012, 0.516, glass)
  k.box(0, 0.238, 0, 1.45, 0.02, 0.457, china)
  k.box(0, 0.516, 0.233, 1.46, 0.026, 0.034, 'light:#ffdfac')
  for (const s of [-1, 1]) {
    k.box(s * 0.716, 0.267, 0, 0.012, 0.534, 0.49, glass)
    k.box(s * 0.716, 0.267, 0.242, 0.023, 0.534, 0.023, steel)
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.441
    k.box(x, 0.012, 0, 0.397, 0.024, 0.431, china)
    for (const side of [-1, 1])
      k.ball(x + side * 0.092, 0.086, 0.056, 0.086, 0.066, 0.122, i === 0 ? '#994722' : '#de9a53')
    k.cyl(x, 0.267, 0, 0.179, 0.15, 0.038, china, 10)
    k.cyl(x, 0.349, 0, 0.147, 0.147, 0.126, ['#643222', '#dda45c', '#aa6938'][i + 1], 10)
    k.cyl(x, 0.419, 0, 0.148, 0.148, 0.014, i === 1 ? '#683528' : china, 10)
    k.box(x, 0.282, 0.192, 0.127, 0.069, 0.017, iron, -0.1)
  }
}
