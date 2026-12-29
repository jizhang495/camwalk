import type { Kit } from './kit'

// Moulded litter and recycling bins. The cabinet beside the three on
// Peas Hill is separate. Looking at the panel from local +Z.
// https://www.geograph.org.uk/photo/7939435 (30 Nov 2024)
// https://commons.wikimedia.org/wiki/File:Fisher_house_Cambridge_Catholic_chaplaincy_02.jpg (17 Apr 2026)
type Point = [number, number, number]

export function cambridgeBin(k: Kit, recycling: boolean, w: number, d: number, h: number) {
  const black = '#353536',
    accent = recycling ? '#91bf39' : '#ebe7da',
    front = d / 2 - 0.045,
    shoulder = h - 0.192
  const join = (a: Point[], b: Point[], tint: string, closed = true) => {
    for (let i = 0; i < a.length - (closed ? 0 : 1); i++) {
      const j = (i + 1) % a.length
      k.tri(a[i], a[j], b[j], tint)
      k.tri(a[i], b[j], b[i], tint)
    }
  }
  // One continuous curved lid. The front and back corners turn in,
  // keeping the case within the circular guard at Fisher Square.
  const section = (z: number, half: number): Point[] => {
    const points: Point[] = [[half, -0.015, z]]
    for (let i = 0; i <= 10; i++) {
      const a = (i * Math.PI) / 10
      points.push([half * Math.cos(a), shoulder + 0.192 * Math.sin(a), z])
    }
    points.push([-half, -0.015, z])
    return points
  }
  const back = section(-d / 2, w / 2 - 0.083),
    rear = section(-d / 2 + 0.11, w / 2),
    side = section(front - 0.066, w / 2),
    face = section(front, w / 2 - 0.049)
  join(back, rear, black)
  join(rear, side, black)
  join(side, face, '#414140')
  for (let i = 0; i < face.length; i++) {
    const j = (i + 1) % face.length
    k.tri([0, shoulder, front], face[i], face[j], black)
    k.tri([0, shoulder, -d / 2], back[j], back[i], black)
  }

  // The wide mouth narrows below the label and recesses into the shell.
  const half = [
    [0.18, 0.074],
    [0.228, 0.062],
    [0.213, -0.01],
    [0.17, -0.051],
    [0.11, -0.064],
  ]
  const edge = [[0, 0.074], ...half, [0, -0.065], ...half.map(([x, y]) => [-x, y]).reverse()]
  const ring = (width: number, height: number, z: number) =>
    edge.map(([x, y]): Point => [width * x, 1.16 + height * y, front + z])
  const rim = ring(1.16, 1.55, 0.03),
    lip = ring(1, 1, 0.03),
    inside = ring(0.95, 0.93, 0.005)
  join(ring(1.25, 1.72, -0.001), rim, '#545450')
  join(rim, lip, recycling ? accent : '#484844')
  join(lip, inside, '#1b1a19')
  for (let i = 0; i < inside.length; i++)
    k.tri(inside[i], [0, 1.16, front + 0.003], inside[(i + 1) % inside.length], '#101111')
  k.box(0, 1.26, front + 0.032, 0.421, 0.052, 0.015, accent)
  k.sign(
    0,
    1.26,
    front + 0.042,
    0.38,
    0.049,
    recycling ? 'recycling' : 'general waste',
    'transparent',
    recycling ? '#fcfcf3' : '#1c1d1d',
    0,
    { border: false, pixelsPerMetre: 640 }
  )

  // Three shallow pressed arches, each a strip from foot to foot.
  const arch = (r: number): Point[] => {
    const p: Point[] = [[r, 0.085, front + 0.004]]
    for (let i = 0; i <= 12; i++) {
      const a = (i * Math.PI) / 12
      p.push([r * Math.cos(a), 0.73 + r * Math.sin(a), front + 0.004])
    }
    p.push([-r, 0.085, front + 0.004])
    return p
  }
  for (const r of [0.166, 0.214, 0.262]) join(arch(r - 0.011), arch(r + 0.011), '#51514e', false)
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++)
      k.box(s * 0.259, 0.935 + j * 0.069, front, 0.064, 0.011, 0.014, '#494947', 0, 0, s * 0.29)

  k.box(0, 0.405, front + 0.004, 0.222, 0.35, 0.013, accent)
  if (recycling) {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3
      const x = 0.047 * Math.cos(a),
        y = 0.4 + 0.047 * Math.sin(a)
      k.box(x, y, front + 0.014, 0.014, 0.121, 0.008, '#ebece3', 0, 0, a)
    }
  } else {
    const z = front + 0.014
    k.box(0, 0.504, z, 0.128, 0.016, 0.008, black)
    for (const x of [-0.044, 0, 0.044]) k.box(x, 0.426, z, 0.009, 0.136, 0.008, black)
    k.box(0, 0.357, z, 0.096, 0.012, 0.008, black)
    k.box(0, 0.524, z, 0.048, 0.014, 0.008, black)
  }
}
