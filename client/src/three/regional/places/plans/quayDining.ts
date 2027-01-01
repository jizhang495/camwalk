import { boxAt, ruler } from '../../laidStreet'
import { square, squareYaw } from '../../quaysidePlazaPlan'
import type { PlacePlan } from '../../places'

// 31–32 Bridge Street. Street faces measured along both buildings. The
// Quayside plaza furniture and cycle stands remain in their own plans.
// Keep the approach between the two buildings and w3992972 open.
// https://www.prezzo.co.uk/restaurants/cambridge/
// https://www.cambridgewine.com/our-stores/
const street = ruler([
  [-44.8, -647.8],
  [-37, -639.5],
])
const river = ruler([
  [-23.2, -668.6],
  [-44.8, -647.8],
])
const shop = ruler([
  [-38.5, -629.6],
  [-34, -624.6],
])
const side = ruler([
  [-32.3, -634.3],
  [-38.5, -629.6],
])

function seat(line: typeof street, x: number, d: number) {
  return { at: line.at(x, d), yaw: line.yaw(x) }
}

// Set the first table toward the corner. The bike hoops and bollard
// opposite its window narrow the footway at street station 17.
export const wineTables = [seat(shop, 0.376, 0.569), seat(shop, 5.388, 0.561), seat(side, 3.816, 0.648)]
export const restaurantTables = [
  seat(street, 1.513, 0.732),
  seat(street, 3.447, 0.731),
  seat(river, 17.349, 0.747),
  seat(river, 23.174, 0.748),
  seat(river, 25.457, 0.734),
  seat(river, 27.859, 0.749),
]

function dividers(line: typeof street, l: number, r: number, n: number) {
  const spacing = (r - l) / n
  return {
    ...seat(line, (l + r) / 2, 1.447),
    span: r - l,
    panels: Array.from({ length: n }, (_, i) => ({
      ...seat(line, l + (i + 0.5) * spacing, 1.447),
      width: spacing,
    })),
    posts: Array.from({ length: n + 1 }, (_, i) => line.at(l + i * spacing, 1.447)),
  }
}
const runs = [
  dividers(street, 0.109, 4.616, 3),
  dividers(river, 15.687, 19.129, 2),
  dividers(river, 22.307, 29.965, 5),
]
export const screens = runs.flatMap((run) => run.panels)
export const supports = runs.map((run) => run.posts)
export const menu = seat(street, 8.288, 1.018)

// The pair flank the service hatch to the right of Richmond Terrace,
// leaving the entire mapped path clear.
export const troughs = [10.213, 11.496].map((x) => square(x, 0.386))

// Las Iguanas, 25 May 2022. Weathered red board tubs ring the terrace.
// Keep the existing Quayside tables, a break by the door and the paths
// along the water and through Richmond Terrace.
// https://commons.wikimedia.org/wiki/File:A_view_of_Cambridge,_UK_23.jpg
const north = ruler([
  [-21, -686.5],
  [-3.6, -680.4],
])
function tub(x: number, d: number, width: number, end = false) {
  const { at, yaw } = seat(north, x, d)
  return { at, yaw: end ? yaw + Math.PI / 2 : yaw, width }
}
export const tubs = [
  ...[5.732, 7.192, 8.654, 11.808, 13.295].map((x) => tub(x, 3.715, 1.432)),
  ...[4.611, 14.47].flatMap((x) =>
    [0.865, 2.226, 3.352].map((d, i) => tub(x, d, i === 2 ? 0.867 : 1.334, true))
  ),
]

type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-49, -687, -3, -623],
  solids: [
    ...tubs.map(({ at, yaw, width }, i): Solid => ['tub-' + i, boxAt(at, yaw, width, 0.416), 0.681]),
    ...troughs.map((p, i): Solid => ['planter-' + i, boxAt(p, squareYaw, 1.167, 0.413), 0.423]),
    ...wineTables.map(({ at, yaw }, i): Solid => ['wine-' + i, boxAt(at, yaw, 1.689, 0.704), 0.861]),
    ...restaurantTables.map(
      ({ at, yaw }, i): Solid => ['restaurant-' + i, boxAt(at, yaw, 1.689, 0.704), 0.912]
    ),
    ...runs.map(({ at, yaw, span }, i): Solid => ['screen-' + i, boxAt(at, yaw, span + 0.211, 0.223), 0.893]),
    ['menu', boxAt(menu.at, menu.yaw, 0.546, 0.381), 1.012],
  ],
} satisfies PlacePlan
