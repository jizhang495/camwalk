import { paintRange } from '../regional/youngRange'
import { rangeId } from '../regional/youngCampusPlan'
import type { BuildingDetail } from './types'

// Anglia Ruskin University on New Street, by Richard Murphy Architects. The west half opened in
// 2014 and the east half in September 2015: mottled brick, a rank of paired chimneys with black
// cowls, grey window boxes under jutting eaves, a round west end and two drums at Sturton Street.
// https://www.geograph.org.uk/photo/5708583 (John Sutton, 16 March 2018)
// https://www.geograph.org.uk/photo/5708910 and https://www.geograph.org.uk/photo/4982279
// (N Chadwick, 12 November 2017 and 12 March 2016, the passage)
// https://www.geograph.org.uk/photo/5884913 (N Chadwick, 21 April 2018, the east end)
// https://www.geograph.org.uk/photo/7826244 (N Chadwick, 16 July 2023, the west end)
// The court side follows the architects' pictures shown in April 2016,
// https://e-architect.com/cambridge/anglia-ruskin-university-building-cambridge
//
// Roof heights and the places of the chimneys are measured in the height survey of 2019. The
// windows behind the school, the court side of the plant room and the bays at the bends of New
// Street are estimates.
export default {
  id: rangeId,
  name: 'Anglia Ruskin University, New Street',
  aliases: ['Young Street campus', 'ARU Young Street'],
  view: [1462.5, -361.5, 1452.3, -356.9, 5],
  mass: paintRange,
} satisfies BuildingDetail
