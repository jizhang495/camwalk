import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// Along each front from the left corner, then OUT toward the road. Keep
// the two greens clear of solid features where their footpaths meet the
// through pavement. Positions and tree sizes are estimates from the views
// of Whitehill Road cited in the four street files.
function frame(x: number, z: number, dx: number, dz: number) {
  const yaw = Math.atan2(-dz, dx),
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  return Object.assign((u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v], { yaw })
}
export const junction = frame(2810.6, -933.8, -9, -2.5)
export const four = frame(2770.1, -897.2, 2.7, -10.7)
export const eight = frame(2763.9, -882.8, 2.5, -11.1)
export const five = frame(2789.8, -884.1, -2.4, 10.8)
const ten = frame(2756.4, -868.6, 2.7, -11.3)
const twentyOne = frame(2746.2, -798.1, -1.8, 6.6)
export const row = frame(2717.3, -752.7, -3.3, 5.7)
export const infill = frame(2712.8, -744.2, -3.1, 5.3)
export const gable = frame(2680.6, -735.3, 3.1, -5.6)
const north = frame(2654.7, -693.5, 7.2, -24.8)
export const porch = frame(2683.4, -619.8, 1.5, 8.7)
export const wide = frame(2650.4, -671.5, 1.8, -8.4)
export const south = frame(2668.6, -532.1, -3.1, -6)
export const steps = frame(2743.6, -458.3, -4.7, -4.2)
export const flats = frame(2812.9, -417, -7.2, -2.3)
const cornerRow = frame(2681.3, -648.7, 0.1, 6.5)
const stanesfield = frame(2707.6, -724.9, 3.3, 8.1)
const end = frame(2714.3, -708.8, 6.3, 5.9)
const drive = frame(2900.8, -411.8, -7.6, 0.5)

// The two gates to the 20 mph zone stand in the grass nearest the kerb.
// The blue address plate at 588 is set in a separate brick pier.
export const signs = [junction(12.93, 1.15), junction(21.53, 6.48)]
export const pier = junction(9.26, 7.32)
export const cabinets: [Vec2, number, number, number, number, string][] = [
  [junction(23.46, -4.65), junction.yaw - Math.PI / 2, 1.37, 1.12, 0.6, '#d3d5d0'],
  [junction(23.53, -5.83), junction.yaw - Math.PI / 2, 0.68, 0.93, 0.58, '#354835'],
  [junction(23.58, -2.91), junction.yaw - Math.PI / 2, 0.71, 0.95, 0.52, '#2c3c29'],
  [gable(-3.45, 3.66), gable.yaw, 0.65, 1.03, 0.47, '#a8b3ac'],
  [gable(-3.43, 5.53), gable.yaw + Math.PI / 2, 0.93, 0.93, 0.39, '#465d4d'],
]
export const screens = [
  { line: [twentyOne(-1.94, 6.57), twentyOne(4.29, 8.11)], panels: 3, concrete: true },
  { line: [south(1.78, 2.31), south(7.21, 2.31)], panels: 2, concrete: false },
]
// The same leaning tree is prominent in both photographs of the green.
export const tree = south(-1.14, 11.8)
const path = 'asphalt:#9b948b',
  brick = 'brick:#a06147:#72462e:0.32'
const privet = '#859a54'
export const yard: Yard = {
  paving: [
    {
      ring: [four(-2.21, -0.68), four(0.02, -0.69), four(0.12, 6.12), four(-2.2, 6.18)],
      finish: 'herringbone:#928b85',
      y: -0.011,
    },
    {
      ring: [four(-4.28, -0.8), four(-2.21, -0.8), four(-2.19, 6.11), four(-4.17, 6.06)],
      finish: 'aggregate:#be9b76',
      y: -0.011,
    },
    {
      ring: [eight(-1.56, 4.95), eight(-0.14, 5.24), eight(-0.08, 7.63), eight(-1.59, 7.01)],
      finish: 'aggregate:#bd9f74',
      y: -0.013,
    },
    // The first drive changes from warm blocks to loose stone opposite the gate.
    {
      ring: [ten(13.92, 0.02), ten(15.41, 0.01), ten(15.43, 9.27), ten(13.97, 9.02)],
      finish: 'aggregate:#c9b697',
      y: -0.01,
    },
    {
      ring: [ten(9.81, 0.02), ten(14.02, 0.02), ten(14.06, 9.02), ten(9.54, 8.73)],
      finish: 'herringbone:#bb9674',
      y: -0.009,
    },
    {
      ring: [ten(5.16, 0.01), ten(9.84, 0.02), ten(9.54, 8.46), ten(5.12, 7.94)],
      finish: 'grass:#796047',
      y: -0.014,
    },
    {
      ring: [five(-3.87, -0.41), five(0.05, -0.4), five(0.09, 3.6), five(-3.9, 3.28)],
      finish: 'herringbone:#a98f77',
      y: -0.012,
    },
    {
      ring: [row(2.42, 0.09), row(6.52, 0.09), row(6.56, 4.29), row(2.27, 4.31)],
      finish: 'grass:#ad9a54',
      y: -0.012,
    },
    {
      ring: [gable(-2.82, 0.07), gable(0.18, 0.02), gable(0.15, 6.38), gable(-2.81, 6.51)],
      finish: 'herringbone:#a38f7b',
      y: -0.01,
    },
    {
      ring: [porch(-0.7, 0.03), porch(9.43, 0.03), porch(9.61, 5.93), porch(-0.66, 5.86)],
      finish: 'herringbone:#b3907a',
      y: -0.011,
    },
    {
      ring: [porch(9.54, -0.04), porch(12.51, -0.04), porch(12.67, 5.83), porch(9.48, 5.91)],
      finish: 'herringbone:#b3907a',
      y: -0.012,
    },
    {
      ring: [south(9.14, 0.09), south(10.28, 0.09), south(10.37, 1.97), south(9.13, 1.87)],
      finish: 'flags:#aaa18d',
      y: -0.009,
    },
    {
      ring: [flats(6.36, 0.12), flats(9.75, 0.07), flats(9.74, 0.96), flats(6.21, 1.05)],
      finish: 'flags:#ab9b83',
      y: -0.01,
    },
    {
      ring: [end(8.78, 0.1), end(9.54, 0.1), end(9.53, 8.09), end(8.74, 8.12)],
      finish: 'flags:#bcb3a1',
      y: -0.012,
    },
    {
      ring: [end(3.02, 0.78), end(3.18, 0.18), end(8.88, 0.27), end(8.93, 0.99)],
      finish: 'flags:#bcb3a1',
      y: -0.012,
    },
    {
      ring: [end(0, 0.05), end(8.66, 0.02), end(8.7, 8.31), end(0.02, 8.19)],
      finish: 'grass:#839749',
      y: -0.024,
    },
    {
      ring: [cornerRow(-1.19, 0.09), cornerRow(3.68, 0.09), cornerRow(3.86, 4.15), cornerRow(-1.2, 4.3)],
      finish: 'aggregate:#a79783',
      y: -0.014,
    },
    // The paths turn with each pair. Three links cross the grass to
    // the north kerb. The left drive and two shorter front paths are
    // particularly clear looking at 52 and 54.
    {
      ring: [
        north(-22.22, 5.95),
        north(-5.32, 4.78),
        north(0, 4.26),
        north(25.83, 4.26),
        north(31.29, 5.42),
        north(44.8, 6.99),
        north(44.55, 8.64),
        north(31.03, 7.09),
        north(25.6, 5.94),
        north(0.11, 5.94),
        north(-5.23, 6.45),
        north(-22.14, 7.62),
      ],
      finish: path,
      y: -0.012,
    },
    {
      ring: [north(-21.86, 6.6), north(-19.19, 6.5), north(-19.35, 19.51), north(-21.95, 19.97)],
      finish: path,
      y: -0.014,
    },
    {
      ring: [north(11.88, 5), north(13.65, 5), north(13.72, 18.61), north(11.93, 18.56)],
      finish: path,
      y: -0.014,
    },
    {
      ring: [north(43.04, 7.07), north(44.82, 7.24), north(43.87, 20.4), north(42.21, 20.15)],
      finish: path,
      y: -0.014,
    },
    {
      ring: [wide(-1.37, 0.04), wide(5.15, 0.02), wide(5.17, 4.16), wide(-1.18, 4.17)],
      finish: 'aggregate:#aa9d8c',
      y: -0.009,
    },
    {
      ring: [wide(6.44, 0.04), wide(10.23, 0.03), wide(10.24, 4.16), wide(6.51, 4.14)],
      finish: 'herringbone:#b19483',
      y: -0.008,
    },
    // Path along the second green. The two vehicle crossings come
    // to the left end of the long row and to the garages beside 84.
    {
      ring: [
        south(-40.82, 4.92),
        south(-24.44, 3.03),
        south(-20.08, 2.27),
        south(6.76, 2.39),
        south(11.92, 2.51),
        south(24.68, 3.97),
        south(24.51, 5.56),
        south(11.8, 4.14),
        south(6.75, 4.01),
        south(-20.03, 3.92),
        south(-24.26, 4.65),
        south(-40.64, 6.5),
      ],
      finish: path,
      y: -0.011,
    },
    {
      ring: [south(-19.6, 3.31), south(-16.43, 3.28), south(-16.54, 21.54), south(-19.64, 21.7)],
      finish: path,
      y: -0.016,
    },
    {
      ring: [south(7.24, 0), south(11.82, 0.03), south(11.55, 21.23), south(8.25, 21.06)],
      finish: path,
      y: -0.015,
    },
    {
      ring: [south(-38.41, 5.22), south(-36.87, 5.1), south(-34.67, 23.18), south(-36.26, 23.33)],
      finish: path,
      y: -0.016,
    },
    {
      ring: [south(-6.47, 0.03), south(-0.16, 0.03), south(-0.15, 2.42), south(-6.55, 2.43)],
      finish: 'aggregate:#bcab98',
      y: -0.008,
    },
    {
      ring: [steps(-1.22, 0.1), steps(2.68, 0.1), steps(2.8, 9.69), steps(-1.24, 9.7)],
      finish: 'herringbone:#a98b79',
      y: -0.009,
    },
    {
      ring: [steps(2.78, 0.45), steps(6.1, 0.45), steps(6.08, 6.57), steps(2.84, 6.79)],
      finish: 'grass:#79604a',
      y: -0.011,
    },
    {
      ring: [drive(-0.43, 0.05), drive(10.9, 0.04), drive(10.65, 8.9), drive(0.17, 9.56)],
      finish: 'flags:#ada89c',
      y: -0.009,
    },
  ],
  edges: [
    { kind: 'board', line: [four(-2.26, -0.52), four(0.01, -0.52)], height: 1.93, tint: '#8d7762' },
    { kind: 'palings', line: [four(-4.14, -0.54), four(-2.29, -0.54)], height: 1.93, tint: '#713c2b' },
    { kind: 'palings', line: [eight(-1.52, -0.32), eight(0.01, -0.32)], height: 1.79, tint: '#684435' },
    { kind: 'wall', line: [eight(5.84, 7.87), eight(9.03, 8.24)], height: 0.73, tint: 'brick:#ad6a47' },
    { kind: 'wall', line: [five(3.39, 3.99), five(7.49, 4.46)], height: 0.82, tint: brick, depth: 0.22 },
    { kind: 'wall', line: [five(5.5, 0.11), five(5.52, 4.19)], height: 0.78, tint: brick, depth: 0.21 },
    { kind: 'palings', line: [ten(5.18, 7.83), ten(9.54, 8.39)], height: 0.89, tint: '#ad9e78' },
    {
      kind: 'wall',
      line: [porch(-1.85, 5.88), porch(3.31, 5.91)],
      height: 0.43,
      depth: 0.2,
      tint: 'brick:#aa735c',
    },
    {
      kind: 'wall',
      line: [porch(4.79, 5.92), porch(7.89, 5.93)],
      height: 0.43,
      depth: 0.2,
      tint: 'brick:#aa735c',
    },
    {
      kind: 'wall',
      line: [porch(12.46, 5.87), porch(14.93, 5.89)],
      height: 0.66,
      depth: 0.22,
      tint: 'brick:#b47d5c',
    },
    { kind: 'board', line: [south(-7.22, 0.07), south(-6.08, 0.08)], height: 2.16, tint: '#553d30' },
    { kind: 'palings', line: [south(9.16, -0.14), south(10.07, -0.14)], height: 2.04, tint: '#523e2f' },
    { kind: 'palings', line: [drive(9.51, -0.61), drive(10.79, -0.63)], height: 1.61, tint: '#655939' },
    {
      kind: 'privet',
      line: [drive(10.81, -4.69), drive(14.27, -4.61)],
      height: 2.28,
      depth: 0.76,
      tint: '#98af5b',
    },
    { kind: 'palings', line: [steps(2.87, 6.62), steps(6.13, 6.57)], height: 0.75, tint: '#956d4b' },
    {
      kind: 'privet',
      line: [cornerRow(3.23, 3.24), cornerRow(10.14, 3.35)],
      height: 1.64,
      depth: 1.07,
      tint: '#a4be51',
    },
    { kind: 'palings', line: [cornerRow(-1.41, -0.39), cornerRow(0.02, -0.39)], height: 1.89, tint: '#834b35' },
    { kind: 'palings', line: [end(10.17, 1.34), end(10.23, 6.84)], height: 0.89, tint: '#afa47e' },
    { kind: 'palings', line: [end(8.63, -0.18), end(9.79, -0.17)], height: 1.71, tint: '#766349' },
    { kind: 'board', line: [end(9.79, -0.17), end(9.87, -3.93)], height: 1.71, tint: '#856e4d' },
    {
      kind: 'privet',
      line: [stanesfield(3.76, 2.14), stanesfield(3.48, 6.63)],
      height: 1.93,
      depth: 1.31,
      tint: '#a9bf4b',
    },
    {
      kind: 'wall',
      line: [junction(23.22, -0.99), junction(23.24, -3.47), junction(23.23, -4.26)],
      height: 1.02,
      depth: 0.26,
      tint: 'brick:#7b5340',
    },
    {
      kind: 'wall',
      line: [junction(23.21, -0.99), junction(32.39, -0.86)],
      height: 1.02,
      depth: 0.26,
      tint: 'brick:#79503a',
    },
    {
      kind: 'wall',
      line: [junction(23.41, -15.12), junction(23.27, -22.73)],
      height: 2.01,
      depth: 0.28,
      tint: 'render:#d8d3c5',
    },
    {
      kind: 'wall',
      line: [junction(23.27, -22.73), junction(23.42, -27.09)],
      height: 1.91,
      depth: 0.26,
      tint: brick,
    },
    { kind: 'palings', line: [five(-3.92, -0.46), five(0, -0.46)], height: 1.78, tint: '#663527' },
    { kind: 'palings', line: [ten(13.95, -0.09), ten(15.43, -0.11)], height: 1.67, tint: '#9ba5ae' },
    {
      kind: 'privet',
      line: [twentyOne(7.98, 8.74), twentyOne(9.21, 9.09)],
      height: 1.63,
      depth: 0.85,
      tint: '#aeba66',
    },
    { kind: 'palings', line: [twentyOne(9.18, 9.01), twentyOne(12.28, 9.8)], height: 1.74, tint: '#716a4c' },
    {
      kind: 'privet',
      line: [twentyOne(12.25, 9.8), twentyOne(14.13, 10.22), twentyOne(14.23, 6.31)],
      height: 1.69,
      depth: 0.69,
      tint: '#adc16a',
    },
    { kind: 'palings', line: [row(6.58, -0.33), infill(-2.32, -0.14)], height: 1.97, tint: '#705240' },
    { kind: 'palings', line: [infill(-1.23, -0.14), infill(-0.32, -0.13)], height: 2.07, tint: '#856547' },
    { kind: 'privet', line: [gable(-7.27, 0.05), gable(-3.3, 0.14)], depth: 1.02, height: 1.45, tint: privet },
    {
      kind: 'privet',
      line: [gable(-3.22, -0.21), gable(-3.08, -4.26)],
      depth: 0.62,
      height: 1.53,
      tint: '#667346',
    },
    {
      kind: 'privet',
      line: [wide(-0.86, 0.26), wide(-0.94, 4.11)],
      depth: 0.86,
      height: 1.73,
      tint: '#779655',
    },
    {
      kind: 'privet',
      line: [wide(10.18, 3.26), wide(12.62, 3.17)],
      depth: 1.59,
      height: 2.29,
      tint: '#83a74e',
    },
    { kind: 'palings', line: [steps(-1.24, -0.06), steps(-0.01, -0.05)], height: 2.13, tint: '#e6e3da' },
    {
      kind: 'wall',
      line: [steps(6.22, -0.11), steps(6.22, 6.37)],
      depth: 0.19,
      height: 0.77,
      tint: 'brick:#b7603e',
    },
  ],
  sheds: [
    {
      at: ten(7.26, 6.14),
      yaw: ten.yaw + Math.PI,
      size: [1.97, 1.43, 1.62, 1.84],
      walls: 'matte:#8d825f',
      roof: '#6e674d',
    },
  ],
  shrubs: [
    [...cornerRow(-3.74, 1.17), 1.69, '#778a3e'],
    [...cornerRow(3.41, 3.39), 1.62, '#87a242'],
    [...cornerRow(10.13, 3.38), 1.66, '#91ad49'],
    [...stanesfield(12.54, 5.02), 1.61, '#8b9d47'],
    [...stanesfield(4.79, 4.91), 1.33, '#a8b44f'],
    [...eight(6.71, 5.23), 1.82, '#92a657'],
    [...eight(7.67, 4.36), 2.19, '#7a923f'],
    [...eight(6.32, 3.94), 1.73, '#9fb45a'],
    [...eight(6.52, 6.69), 1.44, '#9bb058'],
    [...eight(8.44, 5.72), 1.93, '#83924d'],
    [...ten(8.96, 4.09), 1.26, '#72924e'],
    [...ten(9.41, 7.45), 0.66, '#a34d40'],
    [...row(-8.28, 1.91), 1.96, '#7a8e33'],
    [...row(6.07, 3.47), 0.86, '#9a8a58'],
    [...gable(-1.77, -4.24), 1.79, '#849856'],
    [...gable(-2.43, -4.4), 1.54, '#72924a'],
    [...porch(-3.13, 4.97), 1.91, '#61853d'],
    [...porch(5.37, 4.27), 1.02, '#81a14e'],
    [...porch(6.91, 5.02), 1.1, '#88a749'],
    [...porch(12.51, 3.51), 1.23, '#9ea45e'],
    [...wide(-0.48, 2.31), 1.84, '#688a45'],
    [...wide(3.1, 3.72), 0.89, '#84a642'],
    [...wide(7.33, 1.67), 1.21, '#7f984e'],
    [...wide(10.54, 3.15), 2.42, '#89a94c'],
    [...wide(12.06, 3.13), 2.57, '#759849'],
    [...steps(-3.56, 1.73), 1.35, '#77994c'],
    [...flats(7.76, 3.96), 1.48, '#669147'],
    [...drive(12.98, 0.92), 1.4, '#709044'],
    [...drive(13.89, 1.97), 2.35, '#809a49'],
    [...end(4.36, 0.86), 0.83, '#746f39'],
    [...end(1.16, 1), 0.78, '#67662f'],
    [...stanesfield(5.24, 5.96), 1.23, '#7c925a'],
    [...stanesfield(11.86, 3.17), 1.07, '#92a858'],
    [...stanesfield(15.64, 4.24), 1.31, '#718443'],
    [...stanesfield(14.2, 5.21), 1.2, '#7c845a'],
    [...five(0.34, 0.57), 0.52, '#828046'],
    [...five(9.31, 0.61), 0.45, '#a76045'],
    [...ten(6.07, 5.58), 1.11, '#697546'],
    [...ten(5.49, 4.75), 1.37, '#566b39'],
    [...ten(9.18, 6.66), 0.53, '#855248'],
    [...ten(9.4, 5.75), 0.53, '#737648'],
    [...ten(9.48, 4.62), 0.59, '#728147'],
    [...ten(9.54, 3.45), 0.57, '#7d8a5c'],
    [...ten(9.65, 2.63), 0.48, '#8d805d'],
    [...ten(9.94, 1.66), 0.41, '#91a067'],
    [...row(4.88, 3.73), 0.51, '#7f7343'],
    [...row(5.69, 3.19), 0.56, '#a09564'],
    [...infill(5.99, 0.56), 0.74, '#899159'],
    [...infill(7.18, 0.61), 0.86, '#a66465'],
    [...infill(8.33, 0.62), 0.93, '#944d55'],
    [...infill(9.34, 0.77), 0.78, '#6b8e39'],
    [...infill(10.47, 1), 1.22, '#779745'],
    [...infill(11.54, 1.09), 1.43, '#769d41'],
    [...porch(-2.19, 4.91), 1.59, '#526c32'],
    [...porch(-0.73, 5.07), 1.41, '#68823a'],
    [...porch(0.84, 5.21), 1.17, '#929c56'],
    [...porch(2.63, 5.15), 1.54, '#974d45'],
    [...porch(5.53, 4.98), 1.17, '#774037'],
    [...porch(6.34, 5.19), 0.83, '#5c6934'],
    [...porch(7.15, 5.13), 1.24, '#71943c'],
    [...porch(12.83, 4.91), 1.4, '#779956'],
    [...wide(2.93, 0.69), 0.78, '#946363'],
    [...wide(4.47, 1.06), 1.27, '#688342'],
    [...wide(4.47, 2.71), 1.13, '#667b37'],
    [...wide(7.46, 0.91), 1.16, '#53683a'],
    [...wide(8.64, 0.74), 1.31, '#778858'],
    [...wide(9.57, 1.15), 0.86, '#5f783c'],
    [...south(-2.44, 0.66), 0.53, '#7b9d4b'],
    [...south(2.78, 1.63), 0.69, '#92564e'],
    [...steps(-3.36, 1.17), 1.09, '#73803b'],
    [...flats(4.89, 0.58), 0.62, '#416634'],
    [...flats(6.74, 0.52), 0.61, '#44633a'],
    [...flats(7.84, 0.64), 0.72, '#67744b'],
    [...flats(7.24, 3.12), 1.39, '#648047'],
    [...flats(8.07, 2.97), 1.81, '#577541'],
    [...flats(8.32, 4.3), 1.38, '#577242'],
    [...flats(9.13, 3.26), 1.73, '#6c873b'],
  ],
  cars: [
    parked(junction(7.73, 4.47), junction(7.74, 0.28), 2, 0.941),
    parked(five(18.62, 5.73), five(18.61, 9.22), 6, 0.936),
    parked(twentyOne(6.76, 5.07), twentyOne(6.71, 8.71), 4, 0.918),
    parked(porch(10.86, -2.67), porch(10.82, -6.28), 2, 0.899),
    parked(south(9.58, 6.84), south(9.14, 2.46), 2, 0.961),
    parked(south(-17.38, 1.51), south(-15.61, -2.01), 3, 0.885),
    parked(drive(1.95, 3.69), drive(2.96, 0.71), 3, 0.939),
  ],
  bins: [
    [...drive(4.07, 0.63), drive.yaw, '#353938'],
    [...drive(4.89, 0.65), drive.yaw, '#254782'],
    [...drive(10.71, 1.46), drive.yaw, '#46443e'],
    [...drive(10.72, 2.19), drive.yaw, '#27528c'],
    [...drive(10.69, 3.01), drive.yaw, '#376747'],
  ],
}
const fixed = guards(yard)
export default {
  bounds: [2649, -950, 2902, -405],
  trees: [
    [...stanesfield(1.14, 5.82), 7.93, 5.74],
    [...stanesfield(6.89, 12.28), 9.08, 6.63],
    [...junction(7.58, -22.23), 6.42, 4.01],
    [...ten(5.25, 6.7), 5.26, 2.75],
    [...ten(8.94, 4.02), 3.17, 2.25],
    [...row(-8.23, 1.92), 4.41, 2.63],
    [...gable(-5.31, -2.39), 5.11, 3.26],
    [...porch(-6.58, 3.8), 6.69, 4.73],
    [...wide(-0.39, 2.24), 6.49, 3.46],
    [...flats(2.87, 2.44), 1.8, 1.3],
    [...drive(13.18, -5.64), 7.13, 4.49],
    [...drive(10.21, -8.81), 9.84, 6.38],
    [...south(8.57, -6.82), 7.28, 5.12],
    [...flats(10.34, -4.49), 7.06, 5.12],
  ],
  walls: [
    ...fixed.walls,
    ...screens.map(({ line }, i): [string, Vec2[], number, number] => ['panel-' + i, line, 0.261, 1.03]),
    ['leaning-trunk', [tree, south(-2.89, 11.68)], 0.244, 2.06],
  ],
  solids: [
    ...fixed.solids,
    ...bushes(yard),
    ['inn-pier', plot(pier, junction.yaw, 1.14, 0.41), 1.33],
    ...cabinets.map(([p, yaw, w, h, d], i): [string, ReturnType<typeof plot>, number] => [
      'cabinet-' + i,
      plot(p, yaw, w, d),
      h,
    ]),
    ...signs.map((p, i): [string, ReturnType<typeof post>, number] => ['zone-' + i, post(p), 3.32]),
  ],
} satisfies PlacePlan
