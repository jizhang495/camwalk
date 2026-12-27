import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Existing river elevation, Cambridge Planning Committee 6 Dec 2017, p7.
// https://democracy.cambridge.gov.uk/documents/b11464/Drawing%20Pack%2006th-Dec-2017%2010.00%20Planning.pdf?T=9#page=7
// Four roughly equal divisions (the 20 Apr 2022 location plan, p21).
// The drawing cuts off the eastern end, continued here in mirror image.
const buff = 'stock:#d5b78c'
const pale = '#eeeade'
const coping = 'stone:#dfd2be'
const dark = 'metal:#494640'

function light(k: Kit, x: number, sill: number, head: number, w: number, glass: string, gap = 0) {
  const h = head - sill
  const y = (head + sill) / 2
  k.box(x, y, 0.022, w + 0.11, h + 0.1, 0.065, '#514d45')
  k.box(x, y, 0.058, w, h, 0.058, pale)
  k.box(x, y, 0.086, w - 0.12, h - 0.13, 0.031, glass)
  if (gap) {
    const side = (w + 0.19 - gap) / 2
    for (const s of [-1, 1]) k.box(x + (s * (gap + side)) / 2, sill - 0.059, 0.066, side, 0.088, 0.239, coping)
  } else k.box(x, sill - 0.059, 0.066, w + 0.19, 0.088, 0.239, coping)
}

// The little opening lights have a transom on each side of a single
// broad pane. On the ground floor that pane can be a pair of French doors.
function picture(k: Kit, x: number, upper: boolean, doors: boolean, bay: boolean, glass: string) {
  const top = upper ? 5.095 : 1.972
  const bottom = upper ? 3.27 : 0.192
  const w = bay ? 3.32 : 2.54
  const mid = bay ? 1.57 : 1.34
  light(k, x, bottom, top, w, glass, doors ? mid : 0)
  for (const s of [-1, 1]) {
    k.box(x + (s * mid) / 2, (top + bottom) / 2, 0.118, 0.084, top - bottom, 0.069, pale)
    k.box(x + (s * (w + mid)) / 4, top - 0.51, 0.116, (w - mid) / 2, 0.065, 0.047, pale)
    if (bay) k.box(x + (s * (w + mid)) / 4, (top + bottom) / 2, 0.112, 0.052, top - bottom - 0.1, 0.059, pale)
  }
  if (doors) {
    k.box(x, 0.847, 0.123, mid, 2.242, 0.051, pale)
    for (const side of [-1, 1]) {
      k.box(x + (side * mid) / 4, 0.866, 0.151, mid / 2 - 0.093, 2.047, 0.022, glass)
      k.box(x + side * 0.039, 0.77, 0.176, 0.021, 0.185, 0.032, dark)
    }
    k.box(x, -0.371, 0.046, mid + 0.2, 0.222, 0.325, coping)
    k.box(x, -0.492, 0.326, mid + 0.31, 0.18, 0.275, 'stone:#c5b8a4')
  } else if (bay) {
    k.box(x, top - 0.432, 0.119, mid, 0.068, 0.048, pale)
  }
}

function river(k: Kit, w: number) {
  const span = w / 4
  // The stacks carry the party lines above the flat parapet. Two inner
  // pairs of openings share a continuous horizontal course.
  for (const [i, top] of [7.36, 7.36, 5.82, 6.72, 6.72].entries()) {
    const x = (i - 2) * (span - 0.063)
    if (i !== 2) {
      k.box(x, (top - 0.48) / 2, -0.335, 0.483, top + 0.48, 0.917, buff)
      k.box(x, top, -0.335, 0.536, 0.085, 0.973, 'stone:#b6a285')
    }
    if (i < 4) k.box((i - 1.5) * span, 2.32, 0.045, span - 0.24, 0.128, 0.11, coping)
  }
  for (const s of [-1, 1]) {
    const bay = s * 5.31
    k.box(bay, 2.754, 0.04, 3.412, 6.02, 0.124, '#cbc3b3')
    for (const upper of [false, true]) {
      const tint = upper ? 'glass:#596b76' : 'glass:#394950'
      picture(k, s * 14.41, upper, !upper, false, tint)
      picture(k, s * 10.19, upper, false, false, upper ? 'glass:#65737b' : 'glass:#434b4f')
      picture(k, s * 1.93, upper, false, false, tint)
      k.at(bay, 0, upper ? 0.147 : 0.063, 0, () => picture(k, 0, upper, !upper, true, tint))
    }
    k.box(bay, 2.62, 0.148, 3.47, 1.166, 0.208, '#796051')
    for (let i = 0; i < 7; i++) k.box(bay, 2.136 + i * 0.16, 0.249, 3.52, 0.131, 0.039, '#aa8870')
    k.box(bay, 2.028, 0.192, 3.61, 0.114, 0.31, coping)
    k.box(bay, 5.434, 0.152, 3.477, 0.58, 0.211, '#d4cabc')
    for (const side of [-1, 1]) k.box(bay + side * 0.812, 3.898, 0.258, 0.072, 3.72, 0.075, pale)
  }
}

// The 2020 report on the neighbouring scheme identifies the stacked
// kitchen lights facing the parking court. The entrance details are inferred.
function court(k: Kit, x: number, w: number, high = false) {
  for (const y of [0, 2.848]) {
    const bottom = y + (high ? 1.418 : 0.959)
    const head = y + 2.293
    light(k, x, bottom, head, w, high ? 'glass:#738183' : 'glass:#485861')
    k.box(x + (high ? 0 : w * 0.153), (head + bottom) / 2, 0.112, 0.059, head - bottom - 0.1, 0.036, pale)
    if (!high) k.box(x - w * 0.166, head - 0.373, 0.117, w * 0.61, 0.057, 0.034, pale)
  }
}

function pair(k: Kit, x: number, step: number, width = 2.536) {
  k.box(x, step - 0.08, 0.093, Math.min(width, 2.38), 0.228, 0.34, 'stone:#afa493')
  k.box(x, step + 1.146, 0.033, Math.min(width, 2.265), 2.3, 0.085, '#46403c')
  k.box(x, step + 2.351, 0.234, width, 0.149, 0.588, coping)
  for (const side of [-1, 1]) {
    const c = x + side * 0.534
    k.box(c, step + 1.135, 0.086, 1.013, 2.255, 0.075, pale)
    k.box(c, step + 1.035, 0.133, 0.901, 2.018, 0.04, side === 1 ? '#314543' : '#5e4338')
    k.box(c, step + 2.159, 0.128, 0.884, 0.144, 0.031, 'glass:#495359')
    k.box(c, step + 1.51, 0.154, 0.693, 0.794, 0.034, 'glass:#75807c')
    k.box(c, step + 0.88, 0.17, 0.274, 0.062, 0.045, 'metal:#bb9c6d')
    k.box(c - side * 0.361, step + 1.022, 0.174, 0.036, 0.177, 0.05, dark)
  }
}

export default {
  id: 'w100419294',
  name: 'Riverside Court from Jesus Green',
  view: [481, -1025.8, 479.35, -1064.96, 2.61],
  eaves: 5.8,
  roofRise: 0,
  roof: '#736f68',
  wall: buff,
  facade(k, { w, h, x, z }) {
    k.box(0, h - 0.034, 0.024, w + 0.07, 0.125, 0.193, coping)
    k.box(0, h - 0.138, 0.022, w, 0.06, 0.135, dark)
    if (w > 30) river(k, w)
    else if (w > 18) {
      for (const side of [-1, 1]) {
        pair(k, side * 5.9, 0.078)
        court(k, side * 8.243, 1.136, true)
        court(k, side * 3.413, 1.317, true)
        court(k, side * 1.278, 1.93)
        light(k, side * 5.9, 3.155, 5.11, 1.016, 'glass:#5c6b70')
        k.box(side * 5.9, 4.033, 0.114, 0.997, 0.061, 0.039, pale)
        k.box(side * 9.76, 2.802, 0.068, 0.092, 5.74, 0.116, dark)
      }
    } else if (w > 11) {
      const s = x < 480 ? 1 : -1
      court(k, -s * 3.617, 1.835)
      court(k, -s * 0.88, 0.825, true)
      court(k, s * 3.175, 2.12)
      k.box(-s * (w / 2 - 0.36), 2.77, 0.064, 0.1, 5.746, 0.111, dark)
    } else if (w > 4) {
      court(k, 0, 2.4)
    } else if (w > 1.8 && z < -1075.75) {
      if (x > 493 || x < 464) {
        pair(k, 0, x > 493 ? 0.096 : 0.147, w - 0.035)
        light(k, 0, 3.143, 5.149, 1.03, 'glass:#596470')
      } else court(k, 0, 0.888, true)
    }
    return true
  },
} satisfies BuildingDetail
