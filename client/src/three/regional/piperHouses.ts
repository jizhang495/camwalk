import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge, handrail } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { boards } from './chieftainJoinery'
import { coat } from './homeFinish'
import type { House } from './places/plans/piperGreen'

const silver = 'metal:#c6c9ca'
const pipe = 'metal:#606168'
const iron = 'metal:#45484c'
const shades = ['#89949e', '#74808b', '#84919f', '#697981', '#565c62']
const clays = ['#b96a45', '#b76a48', '#bd6f49', '#ba6743', '#b86a4d', '#b97555', '#bd714d', '#b97352']

// Upper opening lights sit beside a full-height fixed pane. The French
// windows below have full-length curtains and individual Juliet rails.
function windowBay(k: Kit, x: number, sill: number, w: number, seed: number, split: number, curtain?: string) {
  const h = 2.033
  const y = sill + h / 2
  const clear = w - 0.11
  panel(k, x, y, 0.012, w + 0.069, h + 0.067, '#4f4037')
  panel(k, x, y, 0.024, w, h, silver)
  panel(k, x, y, 0.039, clear, h - 0.13, 'glass:' + shades[seed % 5], 0.844, 0.613)
  const dark = curtain ?? (seed % 3 ? '#929da3' : '#c0bbab')
  const spread = seed % 5 === 4 ? 0.423 : 0.155 + 0.069 * (seed % 3)
  for (const s of [-1, 1]) {
    const centre = x + s * clear * (0.5 - spread / 2)
    panel(k, centre, y, 0.042, clear * spread, h - 0.143, 'glass:' + dark, 0.716, 0.922)
    panel(k, centre + s * clear * spread * 0.184, y, 0.044, 0.023, h - 0.151, '#e4dad2', 0.34, 0.51)
    k.box(x + s * (w / 2 + 0.012), y, 0.054, 0.033, h + 0.06, 0.107, 'metal:#837d72')
  }
  if (w > 0.87) panel(k, x, y, 0.056, 0.066, h - 0.061, silver)
  if (split)
    panel(k, w > 0.87 ? x + split * w * 0.249 : x, y, 0.058, w > 0.87 ? w * 0.471 : w - 0.071, 0.064, silver)
  k.box(x, sill - 0.012, 0.073, w + 0.115, 0.052, 0.184, silver)
  k.box(x, sill + h + 0.019, 0.037, w + 0.091, 0.054, 0.102, iron)
}

function juliet(k: Kit, x: number, sill: number, w: number) {
  k.at(x, 0, 0.134, 0, () => handrail(k, w + 0.078, sill))
}

function hopper(k: Kit, x: number, top: number) {
  const h = top - 1.397
  k.cyl(x, h / 2 + 0.161, 0.111, 0.041, 0.045, h, pipe, 7)
  for (const y of [1.55, 4.41, 7.029]) k.cyl(x, y, 0.111, 0.062, 0.062, 0.054, pipe, 7)
  k.box(x, top - 1.226, 0.113, 0.168, 0.217, 0.186, pipe)
  k.box(x, top - 1.058, 0.099, 0.26, 0.129, 0.23, silver)
  k.box(x, top - 0.968, 0.114, 0.313, 0.052, 0.269, pipe)
}

// Timber returns under a projecting metal hood. Sidelights face the
// joint, while the shorter stair light sits just beyond the porch lamp.
function porch(k: Kit, h: House, base: number) {
  const s = h.left ? 1 : -1
  const oak = h.front === 3 ? '#d7ae81' : '#c79e79'
  const c = h.door + s * 0.183
  const span = h.width * 0.445
  boards(k, c, span, base - 0.143, base + 2.213)
  k.box(c, base + 2.229, 0.437, span + 0.354, 0.143, 0.892, pipe)
  k.box(c, base + 2.155, 0.474, span + 0.426, 0.063, 0.927, 'metal:#e1dcc8')
  k.box(c, base + 2.291, 0.902, span + 0.44, 0.078, 0.063, 'metal:#a29a8d')
  k.at(h.door, base, 0, 0, () => {
    k.box(0.142 * s, 1.033, 0.062, 1.251, 2.071, 0.09, 'weatheredOak:#836440')
    panel(k, 0, 1.046, 0.115, 0.844, 1.971, oak)
    for (let i = 1; i <= 8; i++) panel(k, 0, 0.093 + 0.224 * i, 0.119, 0.838, 0.01, '#af8968')
    panel(k, 0.611 * s, 1.033, 0.116, 0.231, 1.976, h.id === 'w453557414' ? 'glass:#b5b2a5' : 'glass:#554e46')
    k.box(0, 0.449, 0.136, 0.307, 0.074, 0.046, silver)
    k.box(0.309 * s, 1.071, 0.169, 0.028, 0.603, 0.036, silver)
    for (const y of [0.824, 1.338]) k.box(0.309 * s, y, 0.139, 0.024, 0.024, 0.066, silver)
    k.box(0.866 * s, 1.539, 0.063, 0.126, 0.174, 0.067, iron)
    k.box(0.952 * s, 1.667, 0.078, 0.249, 0.16, 0.106, iron)
    for (const y of [1.618, 1.716]) panel(k, 0.952 * s, y, 0.133, 0.192, 0.025, 'light:#ffe7bc')
    const slit = c - h.door + s * (span / 2 - 0.151)
    panel(k, slit, 1.489, 0.039, 0.276, 1.09, silver)
    panel(k, slit, 1.489, 0.048, 0.18, 0.988, 'glass:#4a4c52')
    panel(k, c - h.door - s * (span / 2 - 0.221), 1.934, 0.046, 0.226, 0.082, 'metal:#826e4f')
    k.box(0.149 * s, -0.069, 0.189, 1.457, 0.168, 0.39, 'castConcrete:#cec6b6')
  })
}

function front(k: Kit, h: House, i: number) {
  const { width: w, left, lift } = h
  const x = (t: number) => w * (left ? t : 1 - t)
  const step = h.front === 3 ? 0.189 : 0.127
  const first = 2.786 + lift
  const second = 5.424 + lift
  for (let j = 0; j < 3; j++) {
    const u = x(0.218 + j * 0.281)
    const span = Math.min(w * 0.173, 1.099)
    const hue = h.id === 'w453557408' && j !== 1 ? '#b94448' : undefined
    windowBay(k, u, first, span, i * 7 + j, 0, hue)
    juliet(k, u, first, span)
    const upper = j === 1 ? 0.607 : span
    windowBay(k, u, second, upper, i * 5 + j + 1, left ? -1 : 1, h.id === 'w453557408' ? '#e3dbd1' : undefined)
    panel(k, u, second + 2.159, 0.057, upper + 0.069, 0.187, 'enamel:#e7e4d6')
  }
  windowBay(k, x(0.218), step, Math.min(1.087, w * 0.173), i + 3, 0)
  porch(k, h, step)
  hopper(k, x(0.062), 9.46 + lift)
  if (left) hopper(k, w, 9.46 + lift)
  // Small alarm box between the inner two doors on the first floor.
  k.box(x(0.642), first + 1.958, 0.067, 0.118, 0.201, 0.127, '#ece5dc')
  panel(k, x(0.642), first + 1.864, 0.135, 0.118, 0.031, '#98423a')
}

// The rear view of No. 21 has opaque silver lower panels, three
// distinct clear widths and the Juliet pair nearest the flank.
function back(k: Kit, h: House, w: number, i: number) {
  const x = (t: number) => w * (h.left ? 1 - t : t)
  for (const [floor, sill] of [0.087, 2.773 + h.lift, 5.427 + h.lift].entries()) {
    for (let j = 0; j < 3; j++) {
      const u = x(0.197 + j * 0.286)
      const span = j === 1 && floor ? 0.676 : 1.056
      const door = floor ? j === 0 : j === 2
      panel(k, u, sill + 1.026, 0.024, span, 2.052, silver)
      panel(k, u, sill + 1.026, 0.036, span - 0.12, 1.926, 'glass:' + shades[(i + j + floor) % 5], 0.86, 0.59)
      if (span > 1) panel(k, u, sill + 1.024, 0.047, 0.062, 1.971, silver)
      if (!door) panel(k, u, sill + 0.545, 0.054, span - 0.031, j === 1 && floor ? 0.061 : 0.995, silver)
      k.box(u, sill, 0.054, span + 0.046, 0.045, 0.153, pipe)
      if (door && floor) juliet(k, u, sill, span)
    }
  }
  hopper(k, x(0.056), 9.46 + h.lift)
  if (h.left) hopper(k, 0, 9.46 + h.lift)
}

export function townhouse(k: Kit, site: Feature, h: House, i: number) {
  const finish = coat('brick:' + clays[Math.floor(i / 2)] + ':#cfb89e:0.78')
  const top = 9.46 + h.lift
  flatRoof(k, site.points, top - 0.139, 'metal:#777472')
  const vertex = (j: number) => site.points[(h.front + j) % 4]
  for (const j of [0, 1, 2, 3]) {
    if (j === (h.left ? 1 : 3)) continue
    edge(k, vertex(j), vertex(j + 1), (w) => {
      panel(k, w / 2, (top - 0.48) / 2, 0, w, top + 0.48, finish.tint, finish.gain)
      k.box(w / 2, top - 0.021, -0.058, w + 0.035, 0.072, 0.196, 'metal:#878484')
      if (j === 0) front(k, h, i)
      else if (j === 2) back(k, h, w, i)
      else {
        const x = h.left ? w - 3.403 : 3.403
        panel(k, x, 5.323, 0.024, 0.524, 1.892, '#513e33')
        panel(k, x, 5.324, 0.036, 0.422, 1.788, 'glass:#494f53', 0.764, 0.517)
      }
    })
  }
}
