import type { Kit } from '../kit'
import { between, lights, pitch, section, wall } from './kingsSchool'
import type { BuildingDetail } from './types'

// The L-shaped house north of the drive is the green local-interest
// building on the Townscape Analysis map in the 2011 appraisal, PDF p.62.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
const brick = 'brick:#bb735b',
  dress = 'brick:#ce8664',
  tile = 'plain:#875644'
const cream = '#efe7d7',
  coping = 'stone:#d6b897',
  eaves = 7.38

function sash(k: Kit, x: number, y: number, width = 0.87, height = 1.84) {
  lights(k, x, y, width, height, 1, 2, cream, y > 4 ? 'glass:#40505b' : 'glass:#35434f')
  k.box(x, y, 0.096, 0.031, height, 0.042, cream)
  k.box(x, y + height / 2 + 0.144, 0.038, width + 0.26, 0.174, 0.14, dress)
}

// The two broad curvilinear gables alternate with much smaller pointed
// dormers. Back their raised cheeks into the sloping roof.
function gable(k: Kit, x: number, width: number, top: number, curved: boolean, run = 1) {
  const levels = curved
    ? [
        [0, 1],
        [0.49, 1],
        [0.5, 0.91],
        [0.59, 0.85],
        [0.65, 0.74],
        [0.66, 0.61],
        [0.73, 0.46],
        [0.91, 0.3],
        [0.96, 0.3],
        [1, 0.16],
      ]
    : [
        [0, 1],
        [0.74, 1],
        [1, 0],
      ]
  const ht = top - eaves
  k.at(x, eaves, 0.067, 0, () => {
    for (let i = 1; i < levels.length; i++) {
      const [y, u] = levels[i - 1],
        [v, r] = levels[i]
      const h = ht * y,
        l = ht * v,
        a = (width * u) / 2,
        b = (width * r) / 2
      k.tri([-a, h, 0], [a, h, 0], [-b, l, 0], brick)
      if (b > 0) k.tri([-b, l, 0], [a, h, 0], [b, l, 0], brick)
      for (const s of [-1, 1]) {
        const p = s * a,
          q = s * b
        const d = -l * run - 0.16
        k.tri([p, h, 0], [q, l, 0], [q, l, d], tile, [
          [0, h],
          [0, l],
          [d, l],
        ])
        k.tri([p, h, 0], [q, l, d], [p, h, d], tile, [
          [0, h],
          [d, l],
          [d, h],
        ])
        if (i > 1) k.rod(p, h, 0.024, q, l, 0.024, curved ? 0.059 : 0.072, curved ? coping : tile, 5)
      }
    }
    if (curved) {
      const half = width * 0.08
      k.box(0, ht - 0.013, -ht / 2, half * 2, 0.084, ht + 0.32, coping)
    }
    sash(k, 0, 1.09, 0.8, 1.47)
  })
}

function garden(k: Kit) {
  for (const x of [1.35, 3.26, 10.73, 12.61]) {
    sash(k, x, 5.53)
    gable(k, x, 1.49, 10.21, false)
  }
  for (const x of [1.35, 3.26]) sash(k, x, 1.96)
  for (const x of [5.9, 7.62]) sash(k, x, 5.6)
  gable(k, 6.76, 4.36, 12.01, true)
  gable(k, 16.97, 3.01, 11.57, true)
  for (const [x, w] of [
    [6.76, 3.48],
    [11.62, 4.35],
  ]) {
    k.box(x, 1.94, 0.047, w, 3.97, 0.154, dress)
    k.box(x, 3.87, 0.063, w + 0.17, 0.152, 0.256, coping)
    k.at(x, 0, 0.093, 0, () => lights(k, 0, 1.98, 2.25, 1.99, 4, 2, cream))
  }
  // Green door at the end of the bay.
  k.box(14.55, 1.36, 0.046, 1.18, 2.61, 0.13, 'enamel:#446044')
  k.box(14.55, 1.91, 0.121, 0.92, 1.17, 0.064, 'glass:#354854')
  k.box(14.55, 0.66, 0.12, 0.84, 0.71, 0.06, 'enamel:#527358')
  k.box(14.89, 1.15, 0.176, 0.054, 0.224, 0.058, 'metal:#c5934f')
  k.box(14.55, 0.081, 0.08, 1.45, 0.116, 0.26, coping)
  for (const y of [2.04, 5.65]) {
    lights(k, 16.97, y, 2.13, 2.03, 4, 2, cream)
    k.tri([15.75, y + 1.12, 0.05], [18.19, y + 1.12, 0.05], [16.97, y + 1.59, 0.05], coping)
  }
}

function porch(k: Kit, x: number) {
  k.box(x, 1.35, 0.028, 1.79, 2.5, 0.09, 'enamel:#35483f')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.41, 1.26, 0.088, 0.679, 2.06, 0.07, 'enamel:#42594f')
    k.box(x + s * 0.41, 1.84, 0.13, 0.447, 0.746, 0.035, 'glass:#263440')
    k.box(x + s * 0.117, 1.12, 0.152, 0.031, 0.43, 0.05, 'metal:#c6ab70')
    k.box(x + s * 1.075, 1.29, 0.079, 0.33, 2.63, 0.282, coping)
    k.rod(x + s * 1.065, 2.56, 0.107, x, 3.72, 0.107, 0.195, coping, 5)
  }
  k.tri([x - 1.02, 2.54, 0.045], [x + 1.02, 2.54, 0.045], [x, 3.68, 0.045], dress)
  k.box(x, 0.059, 0.073, 2.37, 0.142, 0.303, coping)
}

export default {
  id: 'w133762461',
  name: 'St Martin’s at King’s College School',
  partOf: 'w1190200322',
  view: [-802, -14, -786.69, -12.865, 4.9],
  eaves,
  roofRise: 5.15,
  wall: brick,
  roof: tile,
  mass(k, site) {
    const [a, b, c, d, e, f] = site.points
    const rear = between(b, c, 0.557)
    pitch(k, [a, b, rear, f], eaves, 5.15, brick, tile, tile, 0.37)
    pitch(k, [between(b, c, 0.275), c, d, between(e, d, -0.635)], eaves, 4.3, brick, tile, tile, 0.42)
    site.points.forEach((p, i) =>
      section(k, p, site.points[(i + 1) % 6], (w) => {
        wall(k, w, eaves, brick)
        k.box(w / 2, 0.29, 0.011, w, 0.43, 0.083, dress)
        k.box(w / 2, eaves - 0.154, 0.034, w, 0.204, 0.117, dress)
        if (i === 0) {
          garden(k)
          for (const [x, num, h] of [
            [3.67, 2, 13.33],
            [7.62, 2, 13.55],
            [12.29, 2, 13.06],
            [16.89, 4, 13.31],
          ]) {
            const width = 0.33 * num + 0.24
            k.box(x, h - 1.88, -5.33, width, 3.77, 0.67, brick)
            k.box(x, h, -5.33, width + 0.15, 0.169, 0.81, dress)
            for (let j = 0; j < num; j++)
              k.cyl(x + 0.312 * (j - (num - 1) / 2), h + 0.39, -5.33, 0.114, 0.14, 0.63, tile, 7)
          }
        }
        if (i === 1) {
          for (const x of [1.51, 5.35, 7.84, 12.73, 15.52, 21.26]) sash(k, x, 5.37, 0.8)
          for (const x of [1.51, 5.35, 12.73, 15.52, 21.26]) sash(k, x, 1.84, 0.84)
          sash(k, 5.18, 8.97, 1.27, 1.69)
          gable(k, 15.52, 1.83, 10.18, false)
        }
        if (i === 2) {
          lights(k, w * 0.55, 6.85, 1.48, 5.96, 2, 3, cream)
          for (const x of [1.36, 5.89]) sash(k, x, 1.92)
        }
        if (i === 3 || i === 4) {
          for (const x of [1.79, 4.84, w - 2.1]) {
            sash(k, x, 1.88)
            sash(k, x, 5.5)
          }
          if (i === 4) gable(k, 4.84, 1.83, 10.21, false, 1.68)
        }
        if (i === 5) {
          porch(k, 6.57)
          for (const x of [6.57, 9.85, 11.84]) {
            sash(k, x, 5.48, 1.05)
            if (x !== 6.57) sash(k, x, 1.99, 1.05)
          }
          sash(k, 8.48, 8.99, 1, 1.48)
          // The tower stays close to the mapped solid at ground level.
          k.cyl(2.64, 4.32, -1.57, 1.79, 1.79, 9.06, brick, 8, 0, Math.PI / 8)
          k.cyl(2.64, 8.91, -1.57, 1.91, 1.91, 0.18, coping, 8, 0, Math.PI / 8)
          k.cyl(2.64, 10.57, -1.57, 0.13, 2.01, 3.22, tile, 8, 0, Math.PI / 8)
          k.at(2.64, 0, 0.102, 0, () => {
            for (const y of [1.94, 5.49, 7.63]) sash(k, 0, y, 0.89, 1.56)
          })
        }
      })
    )
    return true
  },
} satisfies BuildingDetail
