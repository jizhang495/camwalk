import { terrainHeight } from '@camwalk/shared'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { sheet } from './newMuseumsSouth'

// Two periods of chemical laboratories on Pembroke Street. Continue the
// ashlar colours of the existing carriage arch, with a darker 1907 range.
const light = 'portland:#decaaf'
const freestone = 'portland:#cfb89d'
const worn = 'portland:#af957c'
const soot = 'portland:#806e5f'
const lead = 'metal:#575963'
const iron = 'metal:#29282a'
const reveal = '#584a3e'

function roundHead(k: Kit, x: number, y: number, z: number, r: number, rise: number, finish: string) {
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10
    k.tri(
      [x, y, z],
      [x + r * Math.cos(a), y + rise * Math.sin(a), z],
      [x + r * Math.cos(b), y + rise * Math.sin(b), z],
      finish
    )
  }
}

// The curved lead cap is visible in both directions along the street.
function sweep(k: Kit, x: number, y: number, z: number, r: number, rise: number, d: number) {
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10
    const u = r * Math.cos(a),
      v = rise * Math.sin(a)
    const dx = r * Math.cos(b) - u,
      dy = rise * Math.sin(b) - v
    k.box(
      x + u + dx / 2,
      y + v + dy / 2,
      z,
      Math.hypot(dx, dy) + 0.043,
      0.134,
      d,
      lead,
      0,
      0,
      Math.atan2(dy, dx)
    )
  }
}

function pediment(k: Kit, x: number, h: number, r: number, stone: string) {
  const rise = r * 0.654
  for (const z of [0.168, -1.33]) roundHead(k, x, h - 0.14, z, r, rise, stone)
  sweep(k, x, h - 0.102, -0.51, r, rise, 1.76)
  roundHead(k, x, h - 0.14, 0.19, r * 0.8, rise * 0.74, worn)
  roundHead(k, x, h - 0.14, 0.206, r * 0.74, rise * 0.67, stone)
  k.box(x, h + rise * 0.29, 0.23, 0.55, rise * 0.8, 0.234, light)
  k.box(x, h + rise - 0.06, 0.11, 0.72, 0.16, 0.58, stone)
  k.cyl(x, h + rise + 0.18, 0.08, 0.104, 0.179, 0.32, worn, 7)
  k.cyl(x, h + rise + 0.46, 0.08, 0.056, 0.162, 0.24, lead, 7)
}

function gate(k: Kit, x: number) {
  // Panelled leaves beneath a lead hood and a raised central cartouche.
  k.box(x, 1.47, 0.102, 1.72, 2.68, 0.078, '#382c28')
  roundHead(k, x, 2.81, 0.14, 0.86, 0.93, '#312624')
  for (const dx of [-0.403, 0.403]) {
    for (const y of [0.83, 1.94]) {
      sheet(k, x + dx, y, 0.148, 0.633, 0.91, '#211c1c')
      sheet(k, x + dx, y, 0.155, 0.534, 0.802, '#493932')
    }
    k.box(x + Math.sign(dx) * 0.083, 1.25, 0.178, 0.039, 0.31, 0.072, 'metal:#b09462')
    const u = x + Math.sign(dx) * 1.116
    k.box(u, 1.43, 0.11, 0.552, 2.87, 0.141, soot)
    for (let j = 0; j < 7; j++)
      k.box(u, 0.204 + j * 0.399, 0.17, 0.503, 0.376, 0.154, j % 2 ? light : freestone)
    k.box(u, 2.91, 0.235, 0.707, 0.202, 0.51, light)
    k.box(u, 3.061, 0.249, 0.804, 0.097, 0.56, worn)
  }
  k.box(x, 1.46, 0.165, 0.047, 2.56, 0.057, iron)
  k.box(x, 2.61, 0.169, 0.55, 0.153, 0.04, 'metal:#ab8953')
  k.box(x, 0.094, 0.13, 1.89, 0.186, 0.25, worn)
  roundHead(k, x, 3.056, 0.395, 1.462, 1.18, freestone)
  roundHead(k, x, 3.04, 0.419, 1.134, 0.911, soot)
  roundHead(k, x, 3.04, 0.442, 0.837, 0.716, '#332827')
  sweep(k, x, 3.06, 0.262, 1.475, 1.23, 0.676)
  k.box(x, 4.032, 0.558, 0.42, 0.49, 0.193, soot)
  k.box(x, 4.07, 0.68, 0.311, 0.311, 0.083, freestone, 0, 0, Math.PI / 4)
  k.cyl(x, 4.506, 0.536, 0.12, 0.212, 0.35, lead, 7)
  k.cyl(x, 4.801, 0.536, 0.035, 0.143, 0.24, lead, 7)
}

// Basement windows have segmental heads and dark grilles. Rectangular
// openings alternate with the arches of the more deeply rusticated range.
function grille(k: Kit, x: number, rectangular: boolean) {
  const spring = rectangular ? 2.65 : 1.94
  const r = rectangular ? 0.74 : 0.913
  const b = rectangular ? 0.71 : 0.242
  const mid = (spring + b) / 2
  sheet(k, x, mid, 0.121, 2 * r, spring - b, 'glass:#32353b')
  if (!rectangular) {
    roundHead(k, x, spring, 0.121, r, 0.723, 'glass:#3e4147')
    k.box(x, 2.797, 0.144, 0.281, 0.293, 0.156, worn)
  }
  for (let i = -3; i <= 3; i++) {
    const rise = rectangular ? 0 : 0.703 * Math.sqrt(1 - (i / 4) ** 2)
    sheet(k, x + (i * r) / 4, mid + rise / 2, 0.141, 0.038, spring + rise - b, iron)
  }
  for (const y of [0.93, 1.85]) k.box(x, y, 0.149, r * 2, 0.061, 0.057, iron)
  k.box(x, b - 0.059, 0.134, 2 * r + 0.193, 0.118, 0.205, worn)
}

function laboratoryLight(k: Kit, x: number, y: number, w: number, stone: string, blinds: boolean) {
  const h = 4.154,
    count = w > 2.24 ? 3 : 2
  k.box(x, y, 0.074, w + 0.149, h + 0.14, 0.109, reveal)
  sheet(k, x, y, 0.136, w, h, blinds ? 'glass:#58575a' : 'glass:#383b40')
  if (blinds) {
    for (let i = 0; i < count; i++) {
      const u = x + w * ((i + 0.5) / count - 0.5)
      sheet(k, u, y + 1.661, 0.144, w / count, 0.826, '#8f887b')
      sheet(k, u, y - 0.764, 0.144, w / count, 0.196, '#746e65')
    }
  }
  for (let i = 0; i <= count; i++) k.box(x + w * (i / count - 0.5), y, 0.156, 0.124, h + 0.162, 0.167, stone)
  for (const dy of [-0.644, 0.94]) k.box(x, y + dy, 0.164, w, 0.119, 0.17, stone)
  k.box(x, y + 2.18, 0.139, w + 0.46, 0.129, 0.261, stone)
  k.box(x, y - 2.155, 0.143, w + 0.34, 0.14, 0.266, stone)
}

function pilaster(k: Kit, x: number, y: number, stone: string) {
  k.box(x, y - 0.612, 0.109, 0.73, 1.223, 0.15, stone)
  k.box(x, y + 1.623, 0.128, 0.521, 3.18, 0.179, stone)
  sheet(k, x, y + 1.624, 0.229, 0.048, 3.02, worn)
  for (const dy of [0, 3.272]) {
    k.box(x, y + dy, 0.161, 0.694, 0.153, 0.273, stone)
    k.box(x, y + dy + 0.107, 0.174, 0.751, 0.063, 0.288, light)
  }
}

type Range = 'old' | 'shell' | 'arch'

export function laboratoryFront(k: Kit, w: number, h: number, range: Range) {
  // Both court floors are below Pembroke Street by different amounts.
  // Align the lower courses across the join on the M036-B threshold.
  const id = range === 'old' ? 'w131662309' : 'w131662314'
  const lift = k.scope === 'district' ? terrainHeight(160.56, 143.48) - buildingLevel(id) : 0
  if (lift > 0) k.box(0, lift / 2 - 0.13, 0.033, w - 0.044, lift + 0.31, 0.104, worn)
  k.at(0, lift, 0, 0, () => stoneFront(k, w, h - lift, range))
}

function stoneFront(k: Kit, w: number, h: number, range: Range) {
  const old = range === 'old'
  const stone = old ? light : freestone
  // Keep the existing western jamb of Pembroke Arch clear up to its cap.
  const blank = range === 'arch' ? 2.59 : 0
  const span = w - blank
  k.box(0, h / 2, 0.006, w, h, 0.073, old ? freestone : worn)
  for (let i = 0; i < 8; i++)
    k.box(
      -blank / 2,
      0.212 + i * 0.42,
      0.054,
      span,
      0.394,
      0.106,
      old ? (i % 2 ? freestone : light) : i % 2 ? worn : 'portland:#bea68a'
    )
  k.box(-blank / 2, 0.117, 0.09, span, 0.225, 0.207, soot)
  for (const y of [3.391, 9.275, h - 0.268]) {
    const trim = y < 7.32 ? blank : 0
    k.box(-trim / 2, y - 0.152, 0.111, w - trim, 0.109, 0.256, worn)
    k.box(-trim / 2, y, 0.138, w - trim, 0.205, 0.373, stone)
    k.box(-trim / 2, y + 0.127, 0.157, w - trim, 0.058, 0.406, old ? freestone : soot)
  }
  if (blank) {
    k.box(w / 2 - 1.288, 11.05, 0.126, 2.52, 8.814, 0.237, worn)
    k.at(w / 2 - 1.288, 0, 0.139, 0, () => {
      for (const dx of [-0.53, 0.53]) pilaster(k, dx, 11.325, stone)
    })
  }

  // Distances from the west edge of each surveyed wall, including the
  // slight bend through the second group of windows at Pembroke Arch.
  const centres = old
    ? [1.49, 4.34, 7.005, 10.62, 14.32, 18.02, 21.72]
    : blank
      ? [2.487, 7.253]
      : [2.1, 6.44, 10.74, 14.82]
  for (const [i, u] of centres.entries()) {
    const x = u - w / 2
    const middle = blank ? i === 0 : i === 1
    if (old && i === 2) gate(k, x)
    else grille(k, x, !old && !middle)
    const aperture = old ? (i < 3 ? 1.739 : 1.99) : middle ? 1.947 : 2.532
    laboratoryLight(k, x, 5.895, aperture, stone, i % 3 === 0)
    laboratoryLight(k, x, 12.311, aperture, stone, i % 4 === 2)
  }
  const piers = centres.map((u, i) => (i ? (u + centres[i - 1]) / 2 : 0.354))
  if (old || blank) piers.push(span - 0.352)
  for (const u of piers) {
    const x = u - w / 2
    pilaster(k, x, 5.036, stone)
    pilaster(k, x, 11.43, stone)
    if (!old) {
      k.box(x, 1.663, 0.112, 0.694, 3.218, 0.124, worn)
      for (let i = 1; i < 8; i++) sheet(k, x, i * 0.42, 0.183, 0.695, 0.046, soot)
    }
  }
  if (old) for (const u of [4.34, 10.62, 18.02]) pediment(k, u - w / 2, h, 2.395, stone)
  else pediment(k, centres[blank ? 0 : 1] - w / 2, h, 3.276, stone)
}
