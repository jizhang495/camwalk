import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { bistro, counter, lining } from '../../blocks/displayJoinery'
import { brassPendant } from '../../blocks/stAndrewBar'
import { paintWall } from '../homeFronts'
import { homePlans } from '../homePlan'
import { terraceOpening } from '../homeTerrace'
import type { Place } from '../placePainters'
import { menu, noodles } from '../regentGableFittings'
import { paintHome, type HomeWallPainter } from '../suburbanHome'

// April 2022, westwards from No 8. Keep the short cottage sashes.
// All room layouts and colours estimated.
// https://commons.wikimedia.org/wiki/File:10-16_Lensfield_Road,_Cambridge.jpg
const ivory = '#f7efda',
  green = '#254538',
  oxblood = '#923331'

// Takeaway cartons and stacks of bowls at the collection hatch.
function collection(k: Kit, w: number, paint: string) {
  counter(k, w, paint, '#edddbe')
  for (let i = 0; i < 4; i++) k.cyl(-w * 0.35, 0.976 + i * 0.035, 0.09, 0.116, 0.071, 0.072, ivory, 8)
  for (let i = 0; i < 3; i++) {
    const x = i ? -0.416 : -0.071,
      y = i === 2 ? 1.067 : 0.982
    k.box(x, y, 0, 0.272, 0.078, 0.177, '#c9cbc5')
    k.box(x, y + 0.042, 0, 0.282, 0.011, 0.187, ivory)
    k.box(x, y + 0.049, 0, 0.101, 0.006, 0.061, paint)
  }
}

function lanHong(k: Kit, w: number) {
  lining(k, w, 2.536, 3.528, '#e8c995', '#996951')
  k.at(0, 0, -2.633, 0, () => collection(k, 2.682, oxblood))
  k.at(0, 0, -3.488, 0, () => menu(k, 2.553, oxblood, 3))
  k.box(0, 2.342, -3.408, 2.56, 0.292, 0.086, oxblood)
  k.sign(0, 2.343, -3.352, 2.112, 0.239, 'LAN HONG HOUSE', 'transparent', ivory)
  // Waiting bench against the angled return and a pair of lanterns.
  const x = 0.326 - w / 2
  k.box(x, 0.203, -1.122, 0.477, 0.406, 1.656, '#673728')
  k.box(x, 0.451, -1.122, 0.508, 0.09, 1.691, oxblood)
  k.box(x - 0.217, 0.748, -1.122, 0.086, 0.535, 1.676, oxblood)
  for (const u of [-0.865, 0.857]) {
    k.box(u, 2.431, -0.575, 0.017, 0.211, 0.017, '#482e29')
    k.cyl(u, 2.158, -0.575, 0.129, 0.129, 0.338, 'light:#ff8a51', 10)
    for (const y of [1.989, 2.327]) k.cyl(u, y, -0.575, 0.119, 0.119, 0.039, oxblood, 10)
  }
}

function goldenHouse(k: Kit, w: number) {
  lining(k, w, 2.606, 4.046, '#eddcbc', '#a08a76')
  k.at(0.396, 0, -3.052, 0, () => collection(k, 4.462, green))
  k.at(0.231, 0, -4.006, 0, () => menu(k, 4.512, green, 4))
  k.box(0.231, 2.364, -3.924, 4.521, 0.352, 0.094, green)
  k.sign(0.231, 2.364, -3.863, 2.72, 0.318, 'GOLDEN HOUSE', 'transparent', '#efc769')
  k.at(-1.506, 0, -1.17, 0, () => {
    bistro(k, '#955634', green)
    k.at(-0.084, 0.75, -0.076, 0, () => noodles(k))
    brassPendant(k, 2.606, '#b77937')
  })
  for (const x of [0.655, 1.01]) {
    k.cyl(x, 1.13, -3.092, 0.159, 0.146, 0.38, '#cc8c36', 10)
    k.cyl(x, 1.337, -3.092, 0.167, 0.167, 0.034, green, 10)
    k.box(x, 1.147, -2.94, 0.136, 0.134, 0.012, '#f6dd98')
  }
}

const shopWall: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face !== 'front' || plan.far) return false
  const entry = wall.holes.find((o) => o.kind === 'door')
  if (!entry) return false
  paintWall(k, wall)
  for (const o of wall.holes) terraceOpening(k, plan, o, wall.paint, true, o.low < 1.5)
  if (plan.id === 'w972902644') {
    k.at(wall.w / 2 + 0.106, entry.low, -entry.deep, 0, () => lanHong(k, wall.w - 0.421))
  } else k.at(wall.w / 2, entry.low, -entry.deep, 0, () => goldenHouse(k, wall.w - 0.389))
  return true
}

function cottage(k: Kit, site: Feature) {
  for (const plan of homePlans.get(site.id)!) paintHome(k, plan, false, shopWall)
}

export default {
  homes: { w972902644: cottage, w972902640: cottage },
} satisfies Place
