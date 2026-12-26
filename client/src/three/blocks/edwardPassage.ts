import type { Kit } from '../kit'

const iron = 'enamel:#292832'

// The shallow arch leaves a small crescent above the square timber head.
// Its upper edge is in the shadow of the brickwork.
export function passageHead(k: Kit, x: number, y: number, width: number, fill: string) {
  for (const [rise, depth, tint] of [
    [0.116, 0.026, '#786752'],
    [0.097, 0.034, fill],
  ] as const) {
    for (let i = 0; i < 8; i++) {
      const a = i / 4 - 1
      const b = a + 0.25
      k.tri(
        [x, y, depth],
        [x + (b * width) / 2, y + rise * (1 - b * b), depth],
        [x + (a * width) / 2, y + rise * (1 - a * a), depth],
        tint
      )
    }
  }
}

// Both little shops have painted boards on iron scroll brackets. Keep the
// board legible from either end of the narrow lane.
export function passageBoard(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  paint: string,
  lettering: (side: number, yaw: number) => void
) {
  const arm = y + h / 2 + 0.093
  k.box(x, arm + 0.135, 0.028, 0.052, 0.392, 0.059, iron)
  k.box(x, arm, (w + 0.23) / 2, 0.029, 0.031, w + 0.23, iron)
  k.rod(x, arm + 0.23, 0.042, x, arm, w, 0.009, iron, 5)
  for (const centre of [0.161, w + 0.16]) {
    const r = centre < w ? 0.086 : 0.053
    let z = centre,
      top = arm
    for (let i = 1; i <= 8; i++) {
      const angle = i * 0.66
      const nextZ = centre + r * Math.sin(angle)
      const nextY = arm + r * (1 - Math.cos(angle))
      k.rod(x, top, z, x, nextY, nextZ, 0.009, iron, 5)
      z = nextZ
      top = nextY
    }
  }
  k.at(x, y, w / 2 + 0.14, Math.PI / 2, () => {
    k.box(0, 0, 0, w, h, 0.038, paint)
    for (const side of [-1, 1]) {
      k.box(side * w * 0.37, h / 2 + 0.045, 0, 0.015, 0.098, 0.017, iron)
      lettering(side, side === 1 ? 0 : Math.PI)
    }
  })
}
