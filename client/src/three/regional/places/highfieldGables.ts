import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans, type HomePlan } from '../homePlan'
import { gablet, paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { yard } from './plans/highfieldGables'

// The survey joins the two projections into one. They have separate
// gables above the same party wall and differently painted timbers.
// https://media.onthemarket.com/properties/17149609/1565985278/image-25-1024x1024.jpg
function front(k: Kit, home: HomePlan, mid: number, out: number, timber: string) {
  const trim = 'enamel:' + timber
  k.box(mid, 4.024, out / 2, 3.702, 2.544, out, masonry('dash:#e5dfd2'))
  gablet(k, home, {
    u0: mid - 1.752,
    u1: mid + 1.752,
    front: -out - 0.018,
    eaves: 5.345,
    apex: 7.086,
    wall: 'dash:#e9e3d7',
    from: 5.266,
  })
  casement(k, mid, 3.471, 2.409, 1.605, out + 0.036, 4, 'top', '#ecebe3', 7)
  k.box(mid, 3.421, out + 0.079, 2.518, 0.114, 0.183, masonry('brick:#985845'))
  k.box(mid, 5.254, out + 0.105, 3.635, 0.134, 0.117, trim)
  for (let i = -1; i <= 1; i++) {
    const h = i ? 0.743 : 1.561
    k.box(mid + i * 0.814, 5.284 + h / 2, out + 0.093, 0.12, h, 0.081, trim)
  }
  for (const s of [-1, 1]) {
    k.box(mid + s * 0.932, 6.019, out + 0.197, 2.673, 0.197, 0.087, trim, 0, 0, -s * 0.781)
  }
}

function gardenDormer(k: Kit) {
  const trim = 'enamel:#194e41'
  const cheek = coat('tile:#995245').tint
  k.box(4.208, 6.652, -2.457, 3.487, 1.292, 2.211, cheek)
  k.tri([2.455, 7.255, -1.347], [5.973, 7.255, -1.347], [4.208, 8.244, -1.347], cheek)
  casement(k, 4.213, 6.161, 2.78, 1.124, -1.298, 4, 'plain', '#3d382d', 8)
  for (const s of [-1, 1]) {
    k.box(4.208 + s * 0.925, 7.771, -2.364, 2.217, 0.113, 2.455, coat('plain:#695650').tint, 0, 0, -s * 0.51)
    k.box(4.208 + s * 0.929, 7.694, -1.084, 2.196, 0.174, 0.087, trim, 0, 0, -s * 0.51)
    k.box(4.208 + s * 1.503, 6.746, -1.286, 0.088, 1.172, 0.107, trim)
  }
  k.box(4.208, 7.291, -1.234, 3.09, 0.093, 0.184, trim)
}

// The aerial photograph shows two pairs of roof lights on the
// rear lean-to, directly below the dormer with green bargeboards.
function lights(k: Kit) {
  const pitch = -Math.atan2(1.915, 1.963)
  for (const x of [1.53, 2.48, 5.913, 6.863]) {
    k.box(x, 4.376, -8.58, 0.931, 0.108, 1.494, 'metal:#484541', pitch)
    k.box(x, 4.421, -8.627, 0.789, 0.061, 1.332, 'glass:#84989e', pitch)
  }
}

export default {
  *paint(k) {
    const [blue, green] = homePlans.get('w170739114')!
    const yaw = Math.atan2(-blue.frame.dz, blue.frame.dx)
    k.at(blue.frame.x, blue.datum, blue.frame.z, yaw, () => {
      front(k, blue, 5.779, 2.462, '#365e71')
      paintStack(k, blue, 7.612, 3.196, 8.981, 5)
    })
    yield
    k.at(green.frame.x, green.datum, green.frame.z, yaw, () => {
      front(k, green, 1.914, 2.484, '#19654b')
      casement(k, 1.911, 0.855, 2.401, 1.711, 2.524, 4, 'top', '#e8e5d8', 6)
      k.box(1.91, 0.803, 2.571, 2.537, 0.117, 0.162, masonry('brick:#8d513c'))
      k.box(8.601, 2.675, 6.319, 4.101, 0.191, 0.113, 'enamel:#305543')
      lights(k)
      k.at(8.086, 0, -7.641, Math.PI, () => gardenDormer(k))
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
