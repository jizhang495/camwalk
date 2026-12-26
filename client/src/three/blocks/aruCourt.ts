import type { Kit } from '../kit'

// East Road campus before the Creative Quarter alterations. The two school
// entrances have the same circular pulls and blue lettering in the 2013 views.
export const lettering = '#23254b'

export function doubleDoor(k: Kit, x: number, grade: number, width: number, frame: string, roundPulls = false) {
  const height = 2.32
  k.at(x, grade, 0, 0, () => {
    k.box(0, 0.012, 0.1, width + 0.22, 0.09, 0.29, 'stone:#b5aaa1')
    k.box(0, height / 2, 0.04, width, height, 0.09, 'glass:#263339')
    for (const s of [-1, 1]) {
      k.box((s * width) / 2, height / 2, 0.078, 0.096, height, 0.165, frame)
      k.box(s * 0.027, height / 2, 0.112, 0.053, height, 0.065, frame)
      if (!roundPulls) {
        k.box(s * 0.105, 1.17, 0.162, 0.041, 0.496, 0.063, 'metal:#c6c8c4')
        for (const y of [0.95, 1.39]) k.box(s * 0.105, y, 0.111, 0.041, 0.046, 0.094, 'metal:#b8b9b7')
        continue
      }
      // Two facing half circles.
      for (let i = 0; i < 7; i++) {
        const a = (Math.PI * (i + 0.5)) / 7
        k.box(
          s * (0.058 + 0.161 * Math.sin(a)),
          1.103 + 0.161 * Math.cos(a),
          0.195,
          0.021,
          0.078,
          0.025,
          'metal:#d8dad5',
          0,
          0,
          s * (Math.PI / 2 - a)
        )
      }
      for (const y of [0.942, 1.264]) k.box(s * 0.056, y, 0.158, 0.025, 0.025, 0.087, 'metal:#c6c8c4')
    }
    for (const y of [0.118, 0.765, 1.688, height - 0.05])
      k.box(0, y, 0.104, width - 0.1, y < 0.2 ? 0.177 : 0.065, 0.075, frame)
  })
}

// Small planar details share the wall's metre-scale coordinates. Keep the
// surrounding frames and sills in relief.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, paint: string) {
  const a = x - w / 2,
    b = x + w / 2
  k.tri([a, y, z], [b, y, z], [b, y + h, z], paint)
  k.tri([a, y, z], [b, y + h, z], [a, y + h, z], paint)
}
