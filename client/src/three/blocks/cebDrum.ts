import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel, sheet, type Point } from '../regional/westCambridgeLabs'

// Leave the surveyed chords for the glazing and the door. Only the folded
// sheet and the projecting decks soften around the corners of the drum.
function round(points: Vec2[]) {
  const result = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1]
    const [x, z] = points[i]
    for (const t of [0.25, 0.75]) result.push([a + (x - a) * t, b + (z - b) * t])
  }
  result.push(points[points.length - 1])
  return result
}

function at([x, z]: Vec2, y: number): Point {
  return [x, y, z]
}

// Curt1us, 10 May 2017, from Philippa Fawcett Drive. The upper balcony
// overhangs the bright glazing below. Two narrow bronze rails catch the light.
export function drumBands(k: Kit, points: Vec2[]) {
  const wall = [...points.slice(18), ...points.slice(0, 6)]
  const normals = wall.map((p, i) => yawOf(wall[i - 1] ?? p, wall[i + 1] ?? p))
  const rim = (depth: number, porch = false) => {
    const path = wall.map(([x, z], i): Vec2 => {
      const d = porch && i <= 3 ? 2.87 : depth
      return [x + d * Math.sin(normals[i]), z + d * Math.cos(normals[i])]
    })
    return round(round(path))
  }
  const inside = rim(-0.14)
  const fascia = 'ribbedMetal:#999998'
  const soffit = 'metal:#c5c1b6'
  const coping = 'metal:#666669'
  for (const [bottom, sill, depth, rail] of [
    [2.47, 3.86, 1.08, 4.95],
    [5.34, 7.06, 0.68, 0],
    [8.84, 10.03, 1.49, 10.98],
    [12.53, 13.94, 0.63, 0],
  ]) {
    const entrance = bottom === 5.34
    const edge = rim(depth, entrance)
    let u = 0
    for (let j = 1; j < edge.length; j++) {
      const a = edge[j - 1],
        b = edge[j],
        l = inside[j - 1],
        r = inside[j]
      // At the north door the entrance level rises over the lower
      // floor. One folded band overhangs the column and doors here.
      // AccessAble, 28 August 2024. Keep the other balconies intact.
      const low = bottom < 3,
        porch = entrance && j <= 18
      if (low && j <= 18) {
        u += length(a, b) * (0.2 / 0.225)
        continue
      }
      const base = porch ? 4.313 : bottom
      const top = porch ? 6.077 : low && j >= 40 && j <= 46 ? 4.66 : sill
      const lb = at(a, base),
        rb = at(b, base),
        lt = at(a, top),
        rt = at(b, top)
      // Follow the arc in metres. The shared 200 mm folds need 225 mm
      // here. Keep the phase across chords and leave vertical UVs in metres.
      const next = u + length(a, b) * (0.2 / 0.225)
      k.tri(lb, rb, rt, fascia, [
        [u, base],
        [next, base],
        [next, top],
      ])
      k.tri(lb, rt, lt, fascia, [
        [u, base],
        [next, top],
        [u, top],
      ])
      u = next
      sheet(k, lb, at(l, base), at(r, base), rb, soffit)
      sheet(k, lt, rt, at(r, top), at(l, top), coping)
      if (j === 1) sheet(k, lb, lt, at(l, top), at(l, base), coping)
      if (low && j === 19) sheet(k, lb, lt, at(l, top), at(l, base), coping)
      if (porch && j === 18) {
        sheet(k, rb, at(b, bottom), at(r, bottom), at(r, base), coping)
        sheet(k, rt, at(b, sill), at(r, sill), at(r, top), coping)
      }
      if (low && j === 40) sheet(k, at(a, sill), lt, at(l, top), at(l, sill), coping)
      if (low && j === 46) sheet(k, at(b, sill), at(r, sill), at(r, top), rt, coping)
      if (j === edge.length - 1) sheet(k, rb, at(r, base), at(r, top), rt, coping)
      if (rail) {
        sheet(k, at(a, rail - 0.068), at(b, rail - 0.068), at(b, rail), at(a, rail), 'metal:#c58b55')
        if (j % 2 === 0) k.box(a[0], (rail + top) / 2, a[1], 0.054, rail - top, 0.054, 'metal:#292830')
        if (j === edge.length - 1) {
          k.box(b[0], (rail + top) / 2, b[1], 0.054, rail - top, 0.054, 'metal:#292830')
          sheet(k, at(b, rail - 0.068), at(r, rail - 0.068), at(r, rail), at(b, rail), 'metal:#c58b55')
        }
      }
    }
  }
}

const panes = ['glass:#56758e', 'glass:#7799b0', 'glass:#485e73', 'glass:#859fad']
const skyPanes = ['glass:#a7d7ef', 'glass:#aadcf9', 'glass:#7da7d6', 'glass:#a9c8df']
const frame = 'metal:#1f232a'

export function drumWindows(k: Kit, i: number, w: number) {
  const north = i >= 18 && i <= 21
  const door = i === 19 || i === 20
  const base = door ? 4.285 : 0.07
  panel(k, 0, (13.87 + base) / 2, 0.018, w, 13.87 - base, frame)
  if (!door) {
    const n = Math.round(w / 1.65)
    for (let j = 0; j < n; j++) {
      const u = w * ((j + 0.5) / n - 0.5)
      const clear = w / n - 0.087
      panel(k, u, 1.51, 0.049, clear, 2.86, j % 2 ? 'glass:#23272a' : 'glass:#181c22')
      if (i === 3 || i === 4) panel(k, u, 1.48, 0.083, clear, 0.068, 'metal:#535759')
    }
    panel(k, 0, -0.151, 0.081, w, 0.617, 'metal:#242429')
    k.box(-w / 2 + 0.092, 1.19, 0.153, 0.175, 3.2, 0.31, frame)
    if (i <= 4 || i >= 23) {
      k.box(0, 2.314, 0.198, w, 0.14, 0.388, 'metal:#15191e')
      k.box(0, 1.08, 0.137, 0.109, 2.83, 0.24, 'metal:#313336')
    }
    if (i === 3)
      for (const s of [-1, 1])
        k.rod(s * 1.5 - 1.01, 0.05, 0.171, -s * 1.5 - 1.01, 2.47, 0.171, 0.022, 'metal:#9da3a3', 5)
  }
  const n = Math.round(w / 1.32)
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5)
    const width = w / n - (j === 0 ? 0.22 : 0.073)
    if (!north) panel(k, x, 4.78, 0.041, width, 1.72, 'glass:#3e505f')
    else if (!door) panel(k, x, 3.565, 0.044, width, 1.41, 'glass:#323940')
    // The high middle lights turn blue around the southwest corner,
    // with a darker pair of returns beside the lab and on the west side.
    const glass = i === 2 || (i === 3 && j < 2) ? skyPanes : panes
    panel(k, x, north ? 7.475 : 8.02, 0.041, width, north ? 2.812 : 2.03, glass[(i + j * 3) % glass.length])
    panel(k, x, 11.3, 0.041, width, 2.75, 'glass:#3a4e60')
  }
  k.box(0, 11.27, 0.119, 0.155, 2.6, 0.193, frame)
}
