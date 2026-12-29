import type { Vec2 } from '../geo'
import { portal } from './blocks/corpusCourts'
import type { Kit } from './kit'
import { length, yawOf } from './roadPlan'

// Bursar's Garden, Corpus Christi, between the old lodge and chapel.
// Mr Ignavy, 18 Nov 2023, https://www.geograph.org.uk/photo/7725427
// Kate Jewell, 17 May 2014, https://www.geograph.org.uk/photo/3987098
// Mincebert, 12 Nov 2006, https://commons.wikimedia.org/wiki/File:Free_School_Lane.JPG
// Roughly 53 courses including coping, 14 to the plinth. Pier spacing and
// gate dimensions estimated from the lane. No change of access at CORPUS-E.
export const corpusCoping = { id: 'w148880459', top: 4.15 } as const

const gault = 'mixedStock:#78869a:#9a917e:0.89',
  dark = 'stock:#596574:#716b57:0.84',
  pier = 'mixedStock:#687387:#8e856e:0.85',
  pointed = 'mixedStock:#8192a6:#f6ecd3:0.96',
  plinth = 'stock:#819176:#d4c799:0.91',
  stone = 'honedStone:#817867'

// The panels meet behind the projecting piers. Each run follows its own
// terrain chord, with a buried skirt below the lane and the garden.
function panel(k: Kit, l: number, r: number, finish: string) {
  const x = (l + r) / 2,
    w = r - l,
    top = corpusCoping.top
  k.box(x, (top - 0.32) / 2, -0.05, w, top + 0.12, 0.29, finish)
  k.box(x, top - 0.146, -0.044, w, 0.076, 0.323, dark)
  k.box(x, top - 0.055, -0.04, w, 0.11, 0.396, stone)
  // The sloping weathering stops at the jambs of the gate.
  const a = l === 0 ? 0.81 : l,
    b = r === 0 ? -0.81 : r
  const mid = (a + b) / 2
  k.box(mid, 0.365, 0.126, b - a, 1.17, 0.168, plinth)
  k.box(mid, 0.975, 0.141, b - a, 0.112, 0.188, 'stone:#b8b190', 0.47)
}

function buttress(k: Kit, x: number, w: number, finish = pier) {
  k.box(x, 1.69, 0.151, w, 3.82, 0.197, finish)
  k.box(x, 3.624, 0.163, w + 0.024, 0.09, 0.205, stone, 0.39)
}

export function corpusGardenWall(k: Kit, points: Vec2[]) {
  const [lodge, gate, chapel] = points
  const north = length(lodge, gate),
    south = length(gate, chapel)
  // Facing the street, positive X runs north. The slight turn is at the
  // private gate n1620674936, 1.24 m from the projecting lodge gable.
  k.at(gate[0], 0, gate[1], yawOf(gate, lodge), () => panel(k, 0, north, gault))
  k.at(gate[0], 0, gate[1], yawOf(chapel, gate), () => {
    // Pale joints stand out against the dark fired faces on the two
    // northern panels and their shared pier. The chapel end is sootier.
    panel(k, -south, -14.72, pier)
    panel(k, -14.72, -9.92, 'mixedStock:#a3aca7:#c3b69a:0.83')
    panel(k, -9.92, -4.42, 'mixedStock:#90a1ad:#fff1d8:0.98')
    panel(k, -4.42, 0, pointed)
    buttress(k, -14.72, 0.88)
    buttress(k, -9.92, 0.88, gault)
    buttress(k, -4.42, 0.88, pointed)
    buttress(k, 0.225 - south, 0.45)

    // The closed boarded door sits behind pale pointed dressings. Keep
    // the timberwork level across the little change in street grade.
    k.place(k.ground(0, 0), () => {
      for (const s of [-1, 1]) k.box(s * 0.91, 1.67, 0.146, 0.26, 3.77, 0.152, pier)
      k.box(0, 3.362, 0.136, 2.08, 0.39, 0.131, pier)
      k.box(0, 3.59, 0.143, 2.12, 0.093, 0.176, stone)
      k.at(0, 0, 0.043, 0, () => portal(k, 0, 1.064, 2.89, 'board', 'honedStone:#b2a489'))
    })
  })
}
