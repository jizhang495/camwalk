import type { Vec2 } from '../../geo'
import { along as at, point } from './graftonPlan'
import { block, brown, buff, felt, fill, front, metalRoof, section, sloped, type Site } from './graftonParts'
import { flat, type Coat } from './homeFinish'

// Flat roofs, plant rooms and glazed malls inside the Grafton Centre. They show
// from the air and from the car park deck only. Levels come from the national
// survey of 2019 to 2022, and the plant is reduced to plain boxes.
export function graftonRoof(s: Site) {
  const { k } = s
  const flatRoof = (ring: Vec2[], y: number, low = 4, side: Coat = brown, top: Coat = felt) => {
    fill(k, ring, y, top)
    const turn = ring.reduce((sum, [x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      return sum + x * v - z * u
    }, 0)
    const r = turn < 0 ? ring : ring.slice().reverse()
    r.forEach((p, i) => front(s, p, r[(i + 1) % r.length], { brick: side, base: low, top: y }))
  }
  // One low roof under all the others closes the gaps between them.
  fill(
    k,
    [
      [1024, -330],
      [1043.4, -330.6],
      [1112, -335],
      [1112, -347],
      [1126.2, -347.6],
      [1127.4, -364],
      [1134, -364.6],
      [1137.2, -334.8],
      [1155.8, -336.8],
      [1234.6, -341.6],
      [1233, -296],
      [1204.5, -289],
      [1188.4, -285],
      [1184.4, -274],
      [1184.6, -249],
      [1159.6, -246.8],
      [1156, -238.8],
      [1155.4, -224],
      [1112.4, -220.6],
      [1101, -230.6],
      [1097.8, -246],
      [1095.6, -262.4],
      [1070, -264.4],
      [1052, -268.6],
      [1050, -284],
      [1039, -284],
      [1036, -292],
      [1024, -296],
    ],
    4.1,
    felt
  )
  // Around the Burleigh Street court.
  flatRoof(
    [
      [1003.9, -306],
      [1036.6, -307.8],
      [1036.6, -294.8],
      [1021, -294],
      [1003.9, -293],
    ],
    8.5
  )
  flatRoof(
    [
      [1020.9, -293.7],
      [1029, -294],
      [1029.1, -290.9],
      [1036.8, -290.9],
      [1036.8, -297.5],
      [1020.7, -297],
    ],
    7.2
  )
  flatRoof(
    [
      [1037, -290.9],
      [1037.3, -283.9],
      [1038.6, -282.4],
      [1050.4, -283.1],
      [1049.6, -301.5],
      [1036.4, -300.8],
    ],
    7.2
  )
  fill(
    k,
    [
      [980, -303],
      [1024, -305],
      [1024, -294],
      [1019.6, -277.6],
      [999.4, -276.6],
      [984, -289.4],
      [980.4, -291],
    ],
    4.2,
    flat('#7f7d77')
  )
  // Behind Burleigh Place.
  flatRoof(
    [
      at(16, 0.1, -0.1),
      at(17, 0, -0.15),
      at(18, 0, -0.15),
      at(19, 0, -0.15),
      at(20, 0, -0.15),
      at(21, 0, -0.15),
      at(21, 17, -0.15),
      [1104.2, -247.6],
      [1102, -304],
      [1049.4, -301.5],
    ],
    8.95
  )
  block(k, 1079, -291.5, 25, 23, 8.9, 11.4, '#a5a29a')
  for (const [x, z, w, d] of [
    [1074, -285, 7, 1.8],
    [1074, -289, 7, 1.8],
    [1082, -296, 4, 5],
  ])
    block(k, x, z, w, d, 11.4, 12.7, '#b3b6b4', '#c0c2bf')
  // Rooflit store behind the hung tiles.
  fill(k, [at(21, 17), point(22), point(23), [1104.6, -225], [1103.6, -245]], 8.98, felt)
  // Malls and shops behind the flats.
  flatRoof(
    [
      [1024.7, -328.6],
      [1043.2, -329.6],
      [1043.3, -329.2],
      [1110.6, -333.4],
      [1111.6, -317.5],
      [1024.6, -316.2],
    ],
    7.5
  )
  flatRoof(
    [
      [1066.5, -303.8],
      [1101.2, -305.6],
      [1102.2, -321.4],
      [1066, -319.3],
    ],
    9.6
  )
  block(k, 1087, -312.5, 8, 7, 9.6, 13, '#a7a9a7')
  flatRoof(
    [
      [1024.5, -316.2],
      [1066, -319.3],
      [1066.4, -301.7],
      [1024, -300.4],
    ],
    6.2,
    4,
    brown,
    metalRoof
  )
  // Glazed lantern over the crossing of the malls.
  const c: Vec2[] = [
    [1039.6, -305.6],
    [1046.6, -306],
    [1047, -312.6],
    [1040, -312.2],
  ]
  section(
    k,
    c,
    [
      [0, 6.2],
      [0, 7.4, flat('#c9cfcf')],
      [-3.2, 8.7, flat('#9fb0b5')],
    ],
    true
  )
  // Behind Napier Street.
  flatRoof(
    [
      [1110.9, -348.7],
      [1117, -349],
      [1116.6, -317.6],
      [1111.2, -317.3],
    ],
    8.2
  )
  flatRoof(
    [
      [1117, -349.4],
      [1125.7, -349.8],
      [1127.2, -334.1],
      [1128.4, -314.6],
      [1111.6, -313.6],
      [1111.6, -318],
      [1117, -318],
    ],
    5.6
  )
  for (const z of [-346, -340, -334, -328]) block(k, 1121.5, z, 2.6, 2.6, 5.6, 6.7, '#c5cbcb', '#93a5aa')
  flatRoof(
    [
      [1125.1, -364.6],
      [1134.7, -365.4],
      [1137, -334.9],
      [1126.8, -334.4],
    ],
    10.3
  )
  k.at(1125.4, 0, -359, 0, () => k.box(0, 10.4, 5, 0.3, 0.3, 10, '#8b7763'))
  // East of the roof parking.
  block(k, 1150.4, -330.4, 9, 13.4, 9, 15.8, brown.tint)
  flatRoof(
    [
      [1155.6, -337],
      [1164.4, -337.4],
      [1163.2, -313.6],
      [1154.4, -313.2],
    ],
    12.5
  )
  block(k, 1152.9, -235.2, 5.4, 5, 9, 15.7, brown.tint)
  block(k, 1107, -282.8, 4.4, 11.3, 9, 15.8, brown.tint)
  fill(
    k,
    [
      [1122.4, -221.8],
      [1140.6, -223],
      [1139.4, -244.6],
      [1122.4, -243.8],
    ],
    9.6,
    felt
  )
  // The tall hall behind the car park has one slope of metal, high on the south.
  const [n0, n1, s1, s0]: Vec2[] = [
    [1164.4, -336.9],
    [1201, -338.6],
    [1200, -317.4],
    [1163.4, -315.4],
  ]
  const [lo, hi] = [8.2, 16]
  sloped(
    k,
    [
      [n1[0], lo, n1[1]],
      [n0[0], lo, n0[1]],
      [s0[0], hi, s0[1]],
      [s1[0], hi, s1[1]],
    ],
    metalRoof
  )
  const d = Math.hypot(s0[0] - n0[0], s0[1] - n0[1])
  front(s, s0, s1, { brick: buff, base: 7, top: hi })
  front(s, n0, s0, {
    brick: buff,
    base: 7,
    top: [
      [0, lo],
      [d, hi],
    ],
  })
  front(s, s1, n1, {
    brick: buff,
    base: 7,
    top: [
      [0, hi],
      [d, lo],
    ],
  })
  front(s, n1, n0, { brick: buff, base: 6, top: lo })
  flatRoof(
    [
      [1152.4, -314.6],
      [1201.4, -317.6],
      [1203, -288.6],
      [1187.6, -288.8],
      [1187, -284],
      [1152, -284],
    ],
    9.4,
    5,
    buff
  )
  block(k, 1162.6, -290.6, 11, 9, 9.4, 13.4, '#a7aaa8')
  for (const [x, z, w, dd] of [
    [1172, -309, 12, 1.4],
    [1190, -305, 9, 3],
    [1182, -298, 2, 8],
    [1159, -304, 2, 14],
  ])
    block(k, x, z, w, dd, 9.4, 10.7, '#b6b9b7', '#c2c5c2')
  // Cinema. Its walls stay well behind the deep windows towards East Road.
  flatRoof(
    [
      [1152.4, -287.6],
      [1181, -288.6],
      [1182.8, -276.8],
      [1184.1, -276.6],
      [1184.3, -273],
      [1152.8, -271.6],
    ],
    11.4,
    5,
    buff
  )
  flatRoof(
    [
      [1153, -272.2],
      [1184.3, -273.2],
      [1185.7, -247.1],
      [1159, -245.7],
      [1155.6, -245.4],
    ],
    14.3,
    5,
    buff
  )
  fill(k, [point(28), point(29), [1159, -246.4], [1155.6, -246.2]], 13.1, felt)
  for (const [x, z] of [
    [1166, -251],
    [1172, -254],
    [1179, -251],
  ])
    block(k, x, z, 3.4, 2.6, 14.3, 15.5, '#b6b9b7', '#c2c5c2')
  // Store behind the square tower.
  flatRoof(
    [
      at(49, 0, -0.12),
      at(50, 0, -0.12),
      [1232.4, -297.2],
      at(53, 0, -0.12),
      at(54, 0, -0.12),
      [1236.6, -341.6],
      [1200.8, -339.2],
    ],
    13.92,
    6,
    buff
  )
  for (const [x, z] of [
    [1212, -308],
    [1213, -318],
    [1222, -326],
  ])
    block(k, x, z, 2.4, 6, 13.9, 14.9, '#b6b9b7', '#c2c5c2')
}
