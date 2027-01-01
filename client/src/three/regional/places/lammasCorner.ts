import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { board } from '../gwydirParts'
import { bikes, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cycleStand, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { stripe } from '../yardParts'
import { angle, cycles, driftway, field, fingers, heads, rack } from './plans/lammasCorner'

// w1125664162 crosses Newnham Road at n20962817. The existing aerial
// at bottom left on p.46 shows the red strip and white studs. Exclude
// the proposed reconstruction illustrated on the facing page.
// https://www.greatercambridge.org.uk/asset-library/Sustainable-Transport/Active-Travel-Projects/Greater-Cambridge-Greenways/Barton-and-Haslingfield-Greenway-Pre-Consultation-Overview-May-2018.pdf#page=24
function crossing(k: Kit) {
  const axis: Vec2[] = [
    [-492, 828.3],
    [-467, 827.9],
  ]
  // The two arms of the asphalt fork share their western end.
  stripe(k, axis, [0, 24.96], 0, { wide: 2.676, finish: 'asphalt:#858486', y: -0.012 })
  stripe(k, [axis[0], [-480.4, 831.3]], [1.05, 10.761], 0, {
    wide: 2.389,
    finish: 'asphalt:#88888a',
    y: -0.013,
  })
  // Lay the red wearing course over the standard centre dash on w3997872.
  stripe(k, axis, [5.012, 22.409], 0, { wide: 2.328, finish: 'asphalt:#ad7267', y: 0.002 })
  for (const side of [-1, 1]) {
    stripe(k, axis, [4.961, 22.521], side * 1.232, { wide: 0.112, dash: 0.118, gap: 0.4, y: 0.004 })
  }
  signal(k, heads[0], [1.862], false)
  signal(k, heads[1], [-1.325], false)
}

// The blue direction plates in the 2013 Newnham Croft appraisal,
// p.15. The symbols are estimates. Leave off unverified names.
function fingerpost(k: Kit) {
  const blue = '#1d5790',
    steel = 'metal:#4e5755'
  stand(k, fingers, -0.315, () => {
    k.cyl(0, 1.221, 0, 0.044, 0.054, 2.589, steel, 8)
    for (const side of [-1, 1]) {
      const x = side * 0.358,
        y = 2.266 - side * 0.126
      k.box(x, y, 0, 0.64, 0.221, 0.036, blue)
      for (const face of [-1, 1]) {
        board(
          k,
          x,
          y,
          face * 0.02,
          0.621,
          0.201,
          (c, w, h) => {
            c.fillStyle = blue
            c.fillRect(0, 0, w, h)
            c.strokeStyle = '#ecefe9'
            c.lineWidth = 2
            c.strokeRect(1, 1, w - 2, h - 2)
            c.translate(w / 2, h / 2)
            c.scale(side * face * h, h)
            c.lineWidth = 0.054
            for (const u of [-1, -0.285]) {
              c.beginPath()
              c.arc(u, 0.146, 0.191, 0, 2 * Math.PI)
              c.stroke()
            }
            c.beginPath()
            c.moveTo(-1, 0.146)
            c.lineTo(-0.782, -0.174)
            c.lineTo(-0.626, 0.146)
            c.lineTo(-1, 0.146)
            c.moveTo(-0.626, 0.146)
            c.lineTo(-0.369, -0.185)
            c.lineTo(-0.782, -0.174)
            c.moveTo(-0.285, 0.146)
            c.lineTo(-0.451, -0.302)
            c.lineTo(-0.259, -0.302)
            c.stroke()
            c.beginPath()
            c.moveTo(0.317, 0)
            c.lineTo(1.202, 0)
            c.lineTo(0.91, -0.251)
            c.moveTo(1.202, 0)
            c.lineTo(0.91, 0.251)
            c.lineWidth = 0.108
            c.stroke()
          },
          { yaw: face === 1 ? 0 : Math.PI }
        )
      }
    }
  })
}

export default {
  *paint(k) {
    crossing(k)
    yield
    // The path flares out where the crossing and the diagonal route
    // w48714564 meet the spur w342788311. Both bikes are off the path.
    pave(
      k,
      [
        [-470.071, 834.494],
        [-468.409, 831.62],
        [-469.113, 829.394],
        [-469.105, 826.597],
        [-465.51, 825.991],
        [-463.289, 824.16],
        [-461.723, 825.959],
        [-462.885, 828.493],
        [-462.119, 833.538],
        [-463.498, 834.277],
        [-464.268, 836.532],
        [-466.611, 837.241],
      ],
      -0.014,
      'asphalt:#777779'
    )
    stand(k, rack, angle, () => cycleStand(k, 0, 0))
    bikes(k, cycles)
    fingerpost(k)
    yield
    thicket(k, driftway, 1.086, 1.026, { core: ['#42582c', '#596738'], size: 0.236, sprays: 23 })
    yield
    thicket(k, field, 1.04, 1.59, { core: ['#567138', '#516934'], size: 0.268, sprays: 15 })
  },
} satisfies Place
