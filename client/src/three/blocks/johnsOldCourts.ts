import type { Kit } from '../kit'

// The Hall range forms one side of both courts. The same three-light
// dormers continue round the other three sides of Second Court.
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
export const red = 'brick:#c6b8b0',
  russet = 'brick:#beae9b',
  ochre = 'portland:#d6bc8e',
  pale = 'portland:#eadcbf',
  worn = 'portland:#bda47f',
  iron = 'metal:#4c5056',
  slate = 'slate:#989e99',
  clay = 'slate:#aa8879'
export const sides = [-1, 1]
type Point = [number, number, number]

// Flat slips for small inlaid details. The jambs, label and sill in front
// of them stand proud, so the window reads in profile along the walls.
export function slip(k: Kit, x: number, y: number, z: number, w: number, h: number, finish: string) {
  const a: Point = [x - w / 2, y - h / 2, z],
    b: Point = [x + w / 2, y - h / 2, z],
    c: Point = [x + w / 2, y + h / 2, z]
  k.tri(a, b, c, finish)
  k.tri(a, c, [a[0], c[1], z], finish)
}

export function lights(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  count = 3,
  tint = 'glass:#44454b'
) {
  const y = sill + h / 2,
    top = sill + h
  k.box(x, y, 0.027, w + 0.19, h + 0.18, 0.111, ochre)
  slip(k, x, y, 0.096, w, h, tint)
  const step = w / count
  for (let j = 0; j < count; j++) {
    const a = x - w / 2 + j * step
    for (const s of sides) {
      const u = a + ((1 + s) * step) / 2
      k.tri([u, top, 0.107], [u - s * step * 0.49, top, 0.107], [u, top - 0.13, 0.107], ochre)
    }
    // The upper rows have thin stone bars seen from below. Save the
    // deeper mullions for the oriels, doors and the windows at eye level.
    if (j && sill > 5 && h < 2.05) slip(k, a, y, 0.128, 0.087, h, ochre)
    else if (j) k.box(a, y, 0.124, 0.079, h, 0.092, ochre)
  }
  if (h > 1.38) for (const i of [1, 2]) slip(k, x, sill + (h * i) / 3, 0.113, w, 0.023, iron)
  k.box(x, sill - 0.069, 0.105, w + 0.27, 0.118, 0.223, pale, 0.088)
  k.box(x, top + 0.113, 0.083, w + 0.36, 0.091, 0.247, ochre)
  for (const s of sides) slip(k, x + s * (w / 2 + 0.135), top - 0.032, 0.126, 0.074, 0.26, worn)
}

/** Four-centred heads on a common springing. The outer arris rises slightly
 * in front of the inner one, leaving a sloping stone reveal into the light. */
export function head(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  rise: number,
  trim: number,
  colour: string,
  fill: string
) {
  const steps = 6
  for (const s of sides) {
    let a: Point = [x + s * r, y, z],
      b: Point = [x + s * (r + trim), y, z + 0.055]
    for (let i = 1; i <= steps; i++) {
      const angle = (i * Math.PI) / (steps * 2),
        u = s * Math.cos(angle),
        v = 0.67 * Math.sin(angle) + 0.33 * (1 - Math.cos(angle))
      const c: Point = [x + u * r, y + v * rise, z],
        d: Point = [x + u * (r + trim), y + v * (rise + trim), z + 0.055]
      k.tri([x, y, z - 0.013], a, c, fill)
      k.tri(a, b, d, colour)
      k.tri(a, d, c, colour)
      a = c
      b = d
    }
  }
}

// Both through gates are still solid in the walking plan. Show their
// closed leaves, with ribs, straps and a smaller wicket at Shrewsbury.
export function gate(k: Kit, x: number, floor: number, w: number, top: number) {
  const r = w / 2,
    rise = w * 0.298,
    spring = top - rise,
    h = spring - floor,
    y = floor + h / 2
  const oak = 'enamel:#382820',
    jamb = w > 2 ? 0.255 : 0.169
  k.box(x, y - 0.054, 0.045, w, h + 0.108, 0.081, oak)
  head(k, x, spring, 0.1, r, rise, jamb, ochre, oak)
  for (const s of sides) {
    k.box(x + s * (r + jamb / 2), y - 0.056, 0.075, jamb, h + 0.112, 0.176, ochre)
    k.box(x + s * (r + jamb / 2), floor + 0.313, 0.091, jamb + 0.126, 0.756, 0.252, pale)
    k.box(x + s * (r + 0.031), y, 0.145, 0.052, h, 0.062, worn)
    for (const row of [0.19, 0.69]) k.box(x + s * r * 0.54, floor + h * row, 0.121, r * 0.76, 0.061, 0.03, iron)
  }
  const n = w > 2 ? 10 : 6
  for (let i = 1; i < n; i++) k.box(x - r + (i * w) / n, y, 0.095, 0.043, h, 0.036, '#61473a')
  k.box(x, spring - 0.024, 0.114, w, 0.081, 0.05, '#554134')
  if (w > 2) {
    for (const s of sides) k.box(x + 0.573 + s * 0.46, floor + 1.043, 0.143, 0.059, 2.08, 0.045, '#654d3e')
    k.box(x + 0.573, floor + 2.083, 0.143, 0.975, 0.075, 0.045, '#654d3e')
  }
  k.box(x + 0.162, floor + 1.08, 0.153, 0.087, 0.263, 0.069, 'metal:#a79062')
}

/** Gabled three-light attic with the slate of the projecting cheeks
 * meeting the long pitch behind the brick face. */
export function attic(k: Kit, x: number, wall = red, n = 3) {
  const w = n === 3 ? 2.06 : 1.28,
    r = w / 2 + 0.345,
    foot = 10.6,
    top = foot + r * 1.1
  lights(k, x, 8.88, w, 1.46, n)
  k.box(x, 10.375, -0.14, r * 2 + 0.21, 0.545, 0.33, wall)
  k.tri([x - r, foot, 0.154], [x + r, foot, 0.154], [x, top, 0.154], wall)
  for (const s of sides) {
    const e = x + s * r
    k.tri([x, top, 0.16], [x, top, -2.85], [e, foot, 0.16], slate, [
      [0, 0],
      [0, 3.01],
      [s * r * 1.49, 0],
    ])
    k.box(
      x + (s * r) / 2,
      (top + foot) / 2,
      0.152,
      r * 1.49 + 0.071,
      0.07,
      0.158,
      slate,
      0,
      0,
      -s * Math.atan(1.1)
    )
  }
  k.tri([x - 0.082, top, 0.114], [x + 0.082, top, 0.114], [x, top + 0.247, 0.114], worn)
  k.tri([x, top, 0.029], [x, top, 0.191], [x, top + 0.247, 0.114], worn, [
    [0, 0],
    [0.162, 0],
    [0.081, 0.247],
  ])
}

export function drain(k: Kit, x: number, top = 9.48, base = -0.35) {
  k.box(x, (top + base) / 2, 0.103, 0.079, top - base, 0.095, iron)
  k.box(x, top, 0.116, 0.246, 0.241, 0.19, iron)
  k.box(x, top + 0.128, 0.116, 0.306, 0.046, 0.202, iron)
}

export function merlons(k: Kit, w: number, top: number, n: number, wall = red) {
  const unit = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * unit - w / 2
    k.box(x, top + 0.213, -0.098, unit * 0.56, 0.464, 0.28, wall)
    k.box(x, top + 0.47, -0.097, unit * 0.56 + 0.071, 0.07, 0.349, pale)
  }
}

// Octagonal brick stairs. The mapped gate turrets are semi-octagons at
// ground level. Their hidden halves emerge above the roof as full drums.
export function turret(k: Kit, apothem: number, h: number, corner = false) {
  const radius = apothem / Math.cos(Math.PI / 8),
    face = apothem * 2 * Math.tan(Math.PI / 8)
  const wall = corner ? russet : red
  const drum = (base: number, depth: number, r: number, mat: string) =>
    k.cyl(0, base + depth / 2, 0, r, r, depth, mat, 8, 0, Math.PI / 8)
  drum(-0.84, h + 0.84, radius, wall)
  drum(-0.85, 1.66, radius + 0.056, worn)
  const band = corner ? 9.52 : 9.33
  for (const y of [band, h - 3.62, h - 0.56]) drum(y, 0.113, radius + 0.092, worn)
  for (let i = -3; i <= 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      k.box(0, h + 0.229, apothem - 0.136, face * 0.59, 0.5, 0.313, wall)
      k.box(0, h + 0.505, apothem - 0.136, face * 0.6 + 0.027, 0.06, 0.344, pale)
      const low = Math.abs(i) <= 1 ? 0.82 : Math.min(14, h - 1.4)
      for (const s of sides) {
        slip(k, s * (face / 2 - 0.083), (h + low) / 2, apothem + 0.014, 0.174, h - low, ochre)
        for (let y = low + 0.21; y < h - 0.35; y += 0.83)
          slip(k, s * (face / 2 - 0.236), y, apothem + 0.014, 0.133, 0.391, ochre)
      }
      if (i === 0 || Math.abs(i) === 2)
        k.at(0, 0, apothem, 0, () => {
          for (const y of corner ? [5.17, 9.96, h - 2.79] : [2.04, 6.26, 10.3, h - 2.79]) {
            if (i === 0 || y > 14) lights(k, 0, y, 0.418, 1.056, 1)
          }
        })
    })
}

export function shrine(k: Kit, x: number, low: number) {
  const y = low + 1.09
  k.box(x, y, 0.047, 1.68, 2.36, 0.158, ochre)
  slip(k, x, y, 0.141, 1.12, 1.93, worn)
  for (const s of sides) k.box(x + s * 0.678, y, 0.167, 0.18, 2.24, 0.163, pale)
  for (const dy of [-1.18, 1.18]) k.box(x, y + dy, 0.157, 1.91, 0.13, 0.39, pale)
  k.cyl(x, low + 0.79, 0.314, 0.153, 0.342, 1.172, pale, 8)
  k.ball(x, low + 1.504, 0.327, 0.149, 0.185, 0.154, pale)
  for (const s of sides) k.box(x + s * 0.195, low + 1.092, 0.414, 0.113, 0.635, 0.12, pale, 0, 0, -s * 0.45)
}

// Common line of the Hall and former butteries. Local X runs northwards
// from their party wall. The east parapet continues around the oriels.
export const hallAxis = [-20.6, -444.19, 1.09] as const
export const hallEave = 9.8
export function hallRoof(k: Kit, from: number, to: number) {
  const x = (from + to) / 2,
    w = to - from
  for (const s of sides) k.box(x, 11.798, -4.877 + s * 2.422, w, 0.133, 6.323, clay, s * 0.697)
  k.box(x, 13.875, -4.877, w, 0.122, 0.214, iron)
}

// The two separate timber lanterns, one above the hall and the smaller
// bell cupola on the west slope, are visible together from Second Court.
export function lantern(k: Kit, x: number, z: number, y: number, bell = false) {
  const n = bell ? 4 : 6,
    r = bell ? 0.554 : 0.807,
    width = 2 * r * Math.sin(Math.PI / n),
    d = r * Math.cos(Math.PI / n)
  const tint = 'metal:#99978b'
  k.cyl(x, y - 0.75, z, r, r, 1.74, iron, n, 0, Math.PI / n)
  for (let i = 0; i < n; i++)
    k.at(x, y, z, (i * 2 * Math.PI) / n, () => {
      k.box(0, 0.683, d - 0.057, width, 1.29, 0.122, bell ? '#302923' : 'leaded:#435161')
      k.box(-width / 2 + 0.045, 0.68, d, 0.093, 1.36, 0.091, pale)
      k.box(0, 1.282, d, width, 0.212, 0.105, pale)
      if (bell) k.box(0, 0.68, d, 0.068, 1.274, 0.091, pale)
    })
  k.cyl(x, y + 1.464, z, r * 0.65, r * 1.25, 0.306, tint, n, 0, Math.PI / n)
  k.cyl(x, y + 1.738, z, 0.103, r * 0.65, 0.272, tint, n, 0, Math.PI / n)
  k.cyl(x, y + 2.449, z, 0.025, 0.074, 1.22, iron, 6)
  k.box(x, y + 2.925, z, 0.428, 0.092, 0.044, 'metal:#c8a258')
}

// The arch around each full-height three-light window carries a second,
// finer set of three trefoil heads and the short lights in the tracery.
export function hallLight(k: Kit, x: number, sill = 2.54, w = 2.914) {
  const r = w / 2,
    spring = 6.72,
    y = (sill + spring) / 2,
    h = spring - sill
  const glass = 'leaded:#403c47'
  k.box(x, y, 0.049, w, h, 0.079, glass)
  head(k, x, spring, 0.101, r, 1.179, 0.191, ochre, glass)
  k.box(x, sill - 0.119, 0.091, w + 0.47, 0.224, 0.294, pale, 0.102)
  k.box(x, sill - 0.276, 0.042, w + 0.275, 0.087, 0.179, worn)
  for (const s of sides) {
    k.box(x + s * (r + 0.097), y, 0.076, 0.19, h, 0.169, ochre)
    k.box(x + s * (r + 0.157), y, 0.143, 0.068, h, 0.099, pale)
    k.box(x + (s * r) / 3, y + 0.319, 0.131, 0.123, h + 0.705, 0.111, ochre)
    k.box(x + (s * r) / 3, spring + 0.484, 0.152, 0.086, 0.947, 0.076, ochre)
  }
  for (const i of [-1, 0, 1]) {
    const p = x + (i * w) / 3
    head(k, p, 6.214, 0.125, r / 3 - 0.055, 0.502, 0.061, ochre, glass)
    for (const s of sides) {
      const u = p + s * (r / 3 - 0.058)
      k.tri([u, 6.238, 0.17], [u - s * 0.128, 6.146, 0.17], [u, 6.103, 0.17], ochre)
    }
    // A small cusped opening in each spandrel. The centre light rises
    // higher than the two against the spring of the outer arch.
    const cy = i === 0 ? 7.197 : 7.021,
      size = r * (i === 0 ? 0.257 : 0.192)
    const lobe = (j: number, inset: number): Point => {
      const a = (j * Math.PI) / 8
      const d = size * (0.858 + 0.142 * Math.cos(4 * a)) - inset
      return [p + d * Math.cos(a), cy + d * Math.sin(a), 0.158]
    }
    for (let j = 0; j < 16; j++) {
      const a = lobe(j, 0),
        b = lobe(j + 1, 0),
        c = lobe(j + 1, 0.061),
        d = lobe(j, 0.061)
      k.tri(a, b, c, ochre)
      k.tri(a, c, d, ochre)
    }
  }
  for (let v = sill + 0.438; v < 6; v += 0.596) slip(k, x, v, 0.108, w, 0.024, iron)
}
