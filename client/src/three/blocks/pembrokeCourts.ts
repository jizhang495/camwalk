import type { Kit } from '../kit'

// Thin bars, blind lights and flush panes don't need six sides. Wall-space
// geometry keeps the masonry textures on the same metre grid at the edges.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], tint)
  k.tri([l, b, z], [r, t, z], [l, t, z], tint)
}

// A low segmental fan above the spring line. The outer and inner fans can
// have different rises for a flattened stone arch above a window or door.
export function arch(k: Kit, x: number, y: number, z: number, w: number, rise: number, tint: string, n = 8) {
  for (let i = 0; i < n; i++) {
    const a = (i * Math.PI) / n,
      b = ((i + 1) * Math.PI) / n
    k.tri(
      [x, y, z],
      [x + (w / 2) * Math.cos(a), y + rise * Math.sin(a), z],
      [x + (w / 2) * Math.cos(b), y + rise * Math.sin(b), z],
      tint
    )
  }
}

// Flush roundels in the high pediments have no visible rear or sides.
export function roundel(k: Kit, x: number, y: number, z: number, radius: number, finish: string) {
  for (const r of [radius, -radius]) arch(k, x, y, z, 2 * r, r, finish, 5)
}

export function rakes(
  k: Kit,
  x: number,
  base: number,
  w: number,
  rise: number,
  depth: number,
  z: number,
  thickness: number,
  finish: string
) {
  const pitch = Math.atan2(rise, w / 2)
  for (const s of [-1, 1]) {
    k.box(
      x + (s * w) / 4,
      base + rise / 2,
      z,
      Math.hypot(w / 2, rise) + thickness * 0.6,
      thickness,
      depth,
      finish,
      0,
      0,
      -s * pitch
    )
  }
}

// A pitched roof parallel to the wall. Run is measured from the ridge;
// use the local wall frame for each end gable.
export function saddle(
  k: Kit,
  x: number,
  z: number,
  eave: number,
  span: number,
  run: number,
  rise: number,
  finish: string
) {
  for (const s of [-1, 1]) {
    k.box(
      x,
      eave + rise / 2,
      z + (s * run) / 2,
      span,
      0.155,
      Math.hypot(run, rise) + 0.11,
      finish,
      s * Math.atan2(rise, run)
    )
  }
}

// Low hipped pitches with an uninterrupted ridge. Both the return triangles
// and the main slopes have metre UVs measured up the slope from the gutter.
export function hip(k: Kit, w: number, d: number, y: number, rise: number, finish: string, hipRun = d / 2) {
  const a = w / 2,
    b = d / 2,
    c = a - hipRun
  const length = Math.hypot(b, rise)
  for (const side of [0, Math.PI]) {
    k.at(0, 0, 0, side, () => {
      k.tri([-a, y, b], [a, y, b], [c, y + rise, 0], finish, [
        [-a, 0],
        [a, 0],
        [c, length],
      ])
      k.tri([-a, y, b], [c, y + rise, 0], [-c, y + rise, 0], finish, [
        [-a, 0],
        [c, length],
        [-c, length],
      ])
    })
    k.at(0, 0, 0, side + Math.PI / 2, () => {
      k.tri([-b, y, a], [b, y, a], [0, y + rise, c], finish, [
        [-b, 0],
        [b, 0],
        [0, Math.hypot(hipRun, rise)],
      ])
    })
  }
  k.box(0, y + rise, 0, 2 * c + 0.097, 0.116, 0.174, finish)
}
