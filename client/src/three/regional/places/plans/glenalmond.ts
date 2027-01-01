import type { PlacePlan } from '../../places'

// Railway-side parking decks, EA TL4555 (2022 composite) and Geograph 7171006.
// Keep the open ends short of the garden walk w871858891 and both flights
// of steps w871858896 and w331111626.
type Deck = NonNullable<PlacePlan['solids']>[number]
export const cyanDeck: Deck = [
  'cyan-deck',
  [
    [1099.47, 1653.51],
    [1126.61, 1592.25],
    [1118.63, 1590.03],
    [1091.98, 1650.19],
  ],
  2.85,
]
export const indigoDeck: Deck = [
  'indigo-deck',
  [
    [1133.56, 1576.87],
    [1142.05, 1554.76],
    [1124.83, 1555.63],
    [1120.36, 1573.58],
  ],
  3.3,
]
export const indigoStep: Deck = [
  'indigo-step',
  [[1127.36, 1585.63], indigoDeck[1][0], indigoDeck[1][3], [1117.95, 1583.28]],
  2,
]

export default {
  bounds: [968, 1444, 1128, 1663],
  solids: [cyanDeck, indigoDeck, indigoStep],
  homes: [
    'w126121783',
    'w126121780',
    'w126121771',
    'r2274300',
    'w171045218',
    'w326976677',
    'w326976678',
    'w326976679',
    'w326976680',
    'w326978969',
    'w326978970',
    'w331111613',
    'w266126415',
    'w266128151',
  ],
} satisfies PlacePlan
