import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Lamps, the old sewer vent, a road sign and the planted bed at the north end of
// Catharine Street between Mill Road and St Philip's Road. ../catharineSouth.ts
// draws them and has the photographs. `posts` in a street file stand at the kerb,
// but the lamps of this street touch the walls.

const start: Vec2 = [1903.6, 669.5]
/** Direction of the street towards St Philip's Road. */
export const north: Vec2 = [0.3605, -0.9328]
/** Metres from the start of w582485527 and to the right of its axis, which is east. */
export const on = (s: number, right: number): Vec2 => [
  start[0] + north[0] * s - north[1] * right,
  start[1] + north[1] * s + north[0] * right,
]

/** Station, offset and side of each lamp. */
export const lamps: [s: number, right: number][] = [
  // Beside the end wall of 12
  [17.3, 4.4],
  // Between 26 and 28
  [65.1, 4.75],
  // Between the door and the window of 60
  [133.2, 4.42],
  // In front of 19
  [31.4, -4.42],
  // Near 59, read from its arm alone
  [121, -4.2],
]
export const vent = on(39.5, 3.17)
export const sign = on(141.9, 4.36)
/** Blue plates at the start of the one-way street, facing Mill Road. */
export const plates: [s: number, right: number][] = [
  [2.6, 4.3],
  [2.1, -4.72],
]

/** Tarmac yard between the end wall of 6 and Unity Court. It is a way through to the back. */
export const yard: Vec2[] = [on(0.95, 4.5), on(-18.85, 4.5), on(-19.95, 30), on(0.95, 30)]
/**
 * Tarmac on both sides of the mapped path of Unity Court, between that yard and the long wall of
 * w133637628, on to the side of the church. The finish is an estimate.
 */
export const court: Vec2[] = [
  [1900.95, 688.6],
  [1924.45, 698.8],
  [1936.6, 703.1],
  [1935.5, 705.9],
  [1932.3, 705],
  [1900, 692],
]
/** Pollard, low fence and marker post in front of the end wall of 6. */
export const pollard = on(-1.1, 5.75)
export const fence: Vec2[] = [on(0.8, 4.78), on(-3.3, 4.78)]
export const marker = on(-4.1, 4.85)

/** Bed between St Philip's Road and the lane for cycles beside 69. */
export const bed: [Vec2, Vec2, Vec2, Vec2] = [
  [1945.9, 529.05],
  [1951.9, 530.68],
  [1951.6, 531.79],
  [1945.6, 530.16],
]
export const bollards: Vec2[] = [
  [1945.1, 529.4],
  [1952.5, 531.45],
]
export const kerb = 0.13
/** Metres cut off the corner of 64 below its first floor, as in streets/w582485527.ts. */
export const corner64 = 1.2
export const beside64: Vec2[] = [
  [1959.9, 536.6],
  [1980.1, 544.5],
  [1980.55, 543.35],
  [1960.35, 535.4],
]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1884, 527, 1982, 712],
  trees: [[1949.3, 530.45, 7.6, 4.6]],
  walls: [['yard-fence', fence, 0.08, 0.9]],
  solids: [
    ...lamps.map(([s, right], i): [string, ReturnType<typeof square>, number] => [
      'lamp-' + i,
      square(on(s, right), 0.08),
      3,
    ]),
    ['vent', square(vent, 0.15), 3],
    ['sign', square(sign, 0.05), 3],
    ...plates.map(([s, right], i): [string, ReturnType<typeof square>, number] => [
      'plate-' + i,
      square(on(s, right), 0.05),
      3,
    ]),
    ['bed', bed, 0.7],
    ['pollard', square(pollard, 0.16), 3],
    ['marker', square(marker, 0.07), 1],
    ...bollards.map((p, i): [string, ReturnType<typeof square>, number] => ['bollard-' + i, square(p, 0.1), 1]),
  ],
} satisfies PlacePlan
