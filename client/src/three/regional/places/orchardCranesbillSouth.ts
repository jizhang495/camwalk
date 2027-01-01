import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { pairedHouse, cornerWindow } from '../orchardCranesbillBays'
import { cottage } from '../orchardCranesbillParts'
import { light } from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { corner, cottage as endHouse, garden, homes, lamp, yaw } from './plans/orchardCranesbillSouth'

function elbow(k: Kit, site: Feature) {
  cottage(
    k,
    site,
    { ring: endHouse, hand: 1, colour: 'enamel:#244836', edge: 'left', timber: 'matte:#aaa8aa' },
    true
  )
  walls(
    k,
    site,
    5.713,
    (_, _base, i) => {
      if (i === 3) light(k, 0.986, 4.049, 0.533, 0.917, 1)
    },
    endHouse
  )
  cornerWindow(k, site, corner, 'left')
}
function paint(style: Parameters<typeof pairedHouse>[3]) {
  return (k: Kit, site: Feature) => pairedHouse(k, site, homes[site.id], style)
}
const blue = 'enamel:#254a6d',
  red = 'enamel:#912d29',
  white = 'enamel:#ede7db'
export default {
  homes: {
    w868696712: elbow,
    w868696713: paint({ colour: white, array: 'front' }),
    w868696714: paint({ colour: red, array: 'front', shutter: 'panels' }),
    w868696715: paint({ colour: white, array: 'front', wood: true, end: 'right' }),
    // The two middle roofs lift above the neighbours. The opposite
    // hand at Nos. 34 and 36 is approximate. Both garages stay closed.
    w868696716: paint({ colour: white, end: 'left' }),
    w868696717: paint({ colour: white, end: 'left', dormers: true }),
    w868696718: paint({ colour: 'enamel:#263528', end: 'right', dormers: true }),
    w868696719: paint({ colour: 'enamel:#27382e', array: 'front', wood: true, end: 'right', shutter: 'slats' }),
    w868696720: paint({ colour: 'enamel:#163959', array: 'front', end: 'left', shutter: 'panels' }),
    w868696721: paint({ colour: blue, array: 'front' }),
    w868696722: paint({ colour: blue, array: 'front', shutter: 'vertical' }),
    w552133308: paint({ colour: red, array: 'front', end: 'right' }),
  },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, yaw, 5.412, 'metal:#858d90')
  },
} satisfies Place
