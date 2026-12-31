import type { Kit } from '../kit'

const brass = 'metal:#b28e5b'
const oak = 'weatheredOak:#987251'

// Some Green Street party walls turn sharply inwards. Carry the floor right
// up to both window jambs without crossing the adjoining lease at the rear.
export function taperedRoom(
  k: Kit,
  front: [number, number],
  rear: [number, number],
  d: number,
  h: number,
  wall: string,
  floor: string
) {
  const [l, r] = front
  const [a, b] = rear
  k.tri([l, 0, 0], [r, 0, 0], [b, 0, -d], floor)
  k.tri([l, 0, 0], [b, 0, -d], [a, 0, -d], floor)
  k.tri([l, h, 0], [b, h, -d], [r, h, 0], '#efe8dd')
  k.tri([l, h, 0], [a, h, -d], [b, h, -d], '#efe8dd')
  k.box((a + b) / 2, h / 2, -d, b - a, h, 0.048, wall)
  for (const [x, u] of [
    [l, a],
    [r, b],
  ]) {
    k.at((x + u) / 2, 0, -d / 2, Math.atan2(x - u, d), () => {
      const length = Math.hypot(x - u, d)
      k.box(0, h / 2, 0, 0.048, h, length, wall)
      k.box(0, 0.074, 0, 0.068, 0.148, length, oak)
    })
  }
}

export function pendant(k: Kit, x: number, z: number, ceiling: number, bottom: number, shade: string) {
  k.cyl(x, (ceiling + bottom + 0.17) / 2, z, 0.009, 0.009, ceiling - bottom - 0.17, '#393330', 6)
  k.cyl(x, bottom + 0.111, z, 0.057, 0.164, 0.181, shade, 12)
  k.cyl(x, bottom + 0.021, z, 0.164, 0.162, 0.019, brass, 12)
  k.ball(x, bottom + 0.026, z, 0.075, 0.062, 0.075, 'light:#ffe9ba')
}

// Narrow side-on hangers between two brass standards. The first and last
// garment face the ends of the run, so the aisle stays open.
export function garments(k: Kit, colours: string[]) {
  for (const side of [-1, 1]) {
    k.box(side * 1.015, 0.031, 0, 0.063, 0.062, 0.633, brass)
    k.cyl(side * 1.015, 0.958, 0, 0.019, 0.019, 1.82, brass, 6)
  }
  k.rod(-1.042, 1.861, 0, 1.042, 1.861, 0, 0.021, brass)
  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 0.15
    const cloth = colours[Math.floor(i / 2) % colours.length]
    const h = 0.77 + (i % 4) * 0.096
    k.box(x, 1.783, 0, 0.016, 0.157, 0.016, brass)
    k.box(x, 1.694, 0, 0.032, 0.046, 0.44, oak)
    k.box(x, 1.681 - h / 2, 0, 0.117, h, 0.43, cloth)
    k.box(x, 1.348, 0.229, 0.111, 0.666, 0.121, cloth, -0.09)
  }
}

export function foldedTable(k: Kit, colours: string[]) {
  for (const x of [-0.613, 0.613]) for (const z of [-0.276, 0.276]) k.box(x, 0.38, z, 0.058, 0.76, 0.058, oak)
  k.box(0, 0.769, 0, 1.443, 0.061, 0.748, oak)
  for (let i = -1; i <= 1; i++) {
    const x = 0.431 * i
    for (let j = 0; j < 4 - i; j++) {
      const u = x + (j % 3) * 0.008
      k.box(
        u,
        0.835 + j * 0.071,
        0,
        0.378,
        0.069,
        0.493,
        colours[(j + i + 1) % colours.length],
        0,
        0.045 * (i - 1)
      )
    }
    k.box(x, 0.799 + (4 - i) * 0.071, -0.134, 0.153, 0.045, 0.094, '#cbbda1')
  }
}
