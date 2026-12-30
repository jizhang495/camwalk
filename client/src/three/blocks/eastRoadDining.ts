import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter, lining } from './displayJoinery'

const pine = '#bd8b5b',
  dark = '#272325',
  red = '#b71f27',
  ivory = '#f6ead8',
  steel = 'metal:#a3a5a3',
  amber = '#cf742b'

function shade(k: Kit, top: number, tint: string) {
  k.rod(0, 2.08, 0, 0, top, 0, 0.012, dark, 6)
  k.cyl(0, 2.02, 0, 0.075, 0.184, 0.163, tint, 10)
  k.cyl(0, 1.934, 0, 0.166, 0.166, 0.018, 'light:#ffd88f', 10)
}

// Upholstered seats facing each other across the table.
function booth(k: Kit, seat: string, top: string) {
  k.box(0, 0.37, 0, 0.231, 0.74, 0.51, dark)
  k.box(0, 0.764, 0, 0.792, 0.061, 1.149, top)
  for (const s of [-1, 1]) {
    k.box(s * 0.724, 0.202, 0, 0.428, 0.404, 1.275, dark)
    k.box(s * 0.719, 0.439, 0, 0.496, 0.104, 1.315, seat)
    k.box(s * 0.937, 0.75, 0, 0.126, 0.653, 1.327, seat, 0, 0, -s * 0.074)
  }
}

function drinks(k: Kit) {
  for (const s of [-1, 1]) {
    k.cyl(s * 0.129, 0.082, 0, 0.063, 0.046, 0.164, red, 8)
    k.cyl(s * 0.129, 0.17, 0, 0.067, 0.066, 0.016, ivory, 8)
    k.rod(s * 0.129, 0.176, 0, s * 0.15, 0.267, 0, 0.007, ivory, 5)
  }
}

// Illuminated boards over the kitchen pass, each with an offer and prices.
function pass(k: Kit, colour: string, items: string[]) {
  const width = 1.184 * items.length
  k.box(0, 1.314, 0, width, 0.929, 0.064, dark)
  k.box(0, 0.853, 0.19, width, 0.062, 0.402, steel)
  for (let i = 0; i < items.length; i++) {
    const x = (i + 0.5 - items.length / 2) * 1.184
    k.box(x, 2.155, 0.169, 1.168, 0.769, 0.17, dark)
    k.box(x, 2.155, 0.256, 1.115, 0.724, 0.011, 'light:#fff2d4')
    k.sign(x, 2.388, 0.273, 1.11, 0.251, items[i], colour, ivory, 0, { border: false, height: 0.65 })
    for (let j = 0; j < 4; j++) {
      const y = 2.165 - j * 0.094
      k.box(x - 0.132, y, 0.267, j % 2 ? 0.577 : 0.672, 0.022, 0.006, dark)
      k.box(x + 0.358, y, 0.267, 0.151, 0.032, 0.006, colour)
    }
    k.box(x, 1.48, 0.144, 0.954, 0.042, 0.327, steel)
    k.box(x, 1.447, 0.193, 0.777, 0.018, 0.073, 'light:#ffbf63')
    for (let j = -1; j <= 1; j++) k.box(x + 0.29 * j, 0.957, 0.189, 0.261, 0.146, 0.239, j ? ivory : colour)
  }
}

// Small printed cards hung against the glass. The food illustrations
// are estimates. Both East Road takeaways had posters in the older views.
function offer(k: Kit, x: number, y: number, burger: boolean) {
  const colour = burger ? '#88202a' : '#efad41'
  k.at(x, y, -0.047, 0, () => {
    k.box(0, 0, 0, 0.49, 0.699, 0.019, ivory)
    for (const s of [-1, 1]) k.box(s * 0.204, 0.32, 0.015, 0.03, 0.044, 0.051, steel)
    panel(k, 0, 0, 0.011, 0.465, 0.675, colour)
    k.sign(
      0,
      0.221,
      0.014,
      0.412,
      0.108,
      burger ? 'BURGERS' : 'PIRI PIRI',
      'transparent',
      burger ? ivory : dark,
      0,
      { border: false, font: 'Arial,sans-serif', weight: 900 }
    )
    if (burger) {
      for (const [y, w, h, paint] of [
        [-0.119, 0.309, 0.062, amber],
        [-0.054, 0.344, 0.069, '#663621'],
        [0, 0.36, 0.035, '#98b54b'],
        [0.054, 0.316, 0.072, '#edaa5b'],
        [0.101, 0.26, 0.031, '#edaa5b'],
      ] as const)
        panel(k, 0, y, 0.014, w, h, paint)
    } else {
      k.cyl(0, -0.024, 0.016, 0.177, 0.177, 0.006, ivory, 10, Math.PI / 2)
      for (const s of [-1, 1]) {
        k.box(s * 0.056, -0.035, 0.021, 0.085, 0.212, 0.007, '#a14321', 0, 0, -0.396)
        k.box(s * 0.053, -0.034, 0.026, 0.08, 0.016, 0.004, dark, 0, 0, 0.475)
      }
    }
    panel(k, 0, -0.257, 0.014, 0.271, 0.022, burger ? ivory : red)
  })
}

// 174. Two ordering kiosks along the party wall of the service gap,
// with the red and white striped paper buckets at the window tables.
export function kfc(k: Kit) {
  lining(k, 6.292, 3.02, 9.59, '#d0c4b6', '#a6998a')
  // Window cards either side of the entrance in the April 2014 view.
  // https://www.geograph.org.uk/photo/3998291
  offer(k, -2.446, 1.537, true)
  offer(k, 2.467, 1.265, true)
  for (const s of [-1, 1]) {
    // Pale horizontal boards on the walls behind the red booths.
    k.box(s * 3.073, 0.621, -4.725, 0.061, 1.242, 9.423, '#825135')
    k.box(s * 3.019, 1.254, -4.725, 0.117, 0.064, 9.423, dark)
    for (let i = 0; i < 5; i++)
      k.box(s * 3.071, 1.422 + 0.231 * i, -4.725, 0.061, 0.216, 9.423, i % 2 ? '#b69571' : '#c4a884')
    k.at(s * 1.87, 0, -1.257, 0, () => {
      booth(k, red, pine)
      shade(k, 3.02, dark)
      k.at(0, 0.795, -0.279, 0, () => drinks(k))
      k.cyl(0, 0.914, 0.173, 0.151, 0.106, 0.238, ivory, 12)
      for (const x of [-0.076, 0.076]) {
        k.box(x, 0.913, 0.278, 0.057, 0.239, 0.02, red, 0.218)
        k.ball(x, 1.035, 0.174, 0.07, 0.064, 0.079, '#bc6a2f')
      }
    })
  }
  for (const d of [3.387, 5.533]) k.at(-2.049, 0, -d, Math.PI / 2, () => booth(k, '#5a3531', pine))
  for (const z of [-3.448, -4.722]) {
    k.at(2.434, 0, z, -1.061, () => {
      k.box(0, 0.043, 0, 0.522, 0.086, 0.472, dark)
      k.box(0, 0.491, 0, 0.334, 0.896, 0.168, steel)
      k.box(0, 1.367, 0, 0.604, 1.073, 0.136, dark)
      k.box(0, 1.421, 0.076, 0.538, 0.879, 0.016, 'light:#fff4e6')
      k.sign(0, 1.734, 0.089, 0.525, 0.214, 'ORDER', red, ivory, 0, { border: false, height: 0.66 })
      for (const x of [-0.126, 0.126])
        for (const y of [1.179, 1.433])
          k.cyl(x, y, 0.093, 0.081, 0.081, 0.01, y < 1.3 ? amber : red, 8, Math.PI / 2)
      k.box(0.22, 0.926, 0.126, 0.097, 0.17, 0.122, dark, -0.298)
    })
  }
  k.at(0, 0, -9.49, 0, () => pass(k, red, ['CHICKEN', 'BURGERS', 'BUCKETS', 'SIDES']))
  k.at(-0.031, 0, -7.682, 0, () => counter(k, 4.173, ivory, dark))
  for (let i = -3; i <= 3; i++) k.box(i * 0.57, 0.488, -7.357, 0.284, 0.735, 0.018, red)
}

// 182. The pale door on the right serves a separate passage. Keep a
// partition behind its jamb and run the takeaway queue along the left.
export function pepes(k: Kit) {
  lining(k, 6.19, 2.834, 7.368, '#d3b897', '#877463')
  // The 2017 photo shows several posters. Keep the view to the
  // takeaway counter clear between the illustrated cards.
  offer(k, -1.206, 1.218, false)
  offer(k, 1.386, 1.382, true)
  for (const x of [-3.022, 1.986]) {
    k.box(x, 0.561, -3.623, 0.052, 1.122, 7.212, '#763f28')
    k.box(x, 1.129, -3.623, 0.085, 0.041, 7.212, amber)
  }
  k.box(2.057, 1.417, -3.664, 0.089, 2.834, 7.328, '#c3ad91')
  k.box(2.575, 1.084, -7.306, 0.866, 2.168, 0.041, '#655249')
  k.box(0.026, 0.232, -0.528, 2.83, 0.464, 0.581, '#633831')
  k.box(0.026, 0.718, -0.304, 2.83, 0.544, 0.133, '#a93221')
  for (let i = 0; i < 8; i++) k.box((i - 3.5) * 0.349, 0.728, -0.232, 0.334, 0.478, 0.051, '#a33222')
  for (const x of [-0.665, 0.714]) {
    k.box(x, 0.362, -1.167, 0.118, 0.724, 0.378, dark)
    k.box(x, 0.746, -1.167, 1.072, 0.05, 0.696, pine)
    k.at(x, 0, -1.167, 0, () => shade(k, 2.834, amber))
    // Graduated chilli sauces and a tabletop menu.
    k.box(x + 0.199, 0.93, -1.228, 0.219, 0.32, 0.026, '#af3025')
    k.box(x + 0.199, 1.017, -1.211, 0.168, 0.041, 0.012, ivory)
    for (let i = 0; i < 3; i++) {
      const u = x - 0.32 + i * 0.101
      k.cyl(u, 0.88, -1.184, 0.03, 0.045, 0.218, [red, amber, '#a5a335'][i], 8)
      k.cyl(u, 1.012, -1.184, 0.013, 0.031, 0.06, ivory, 8)
    }
  }
  // A steel drinks chiller faces the queue beside the counter.
  k.at(1.565, 0, -4.674, -0.47, () => {
    k.box(0, 1.014, 0, 0.586, 2.028, 0.428, dark)
    k.box(0, 1.901, 0.22, 0.54, 0.173, 0.034, 'light:#ffd39a')
    for (let j = 0; j < 5; j++) {
      const y = 0.345 + j * 0.29
      k.box(0, y, 0.265, 0.548, 0.024, 0.124, steel)
      for (let i = -2; i <= 2; i++) {
        const x = 0.099 * i
        k.cyl(x, y + 0.105, 0.267, 0.036, 0.041, 0.185, [red, '#406568', amber, ivory, red][j], 6)
      }
    }
    k.box(0, 1.054, 0.333, 0.572, 1.494, 0.008, 'plateGlass:#b4cbd1')
  })
  k.at(1.049, 0, -3.231, Math.PI / 2, () => booth(k, amber, pine))
  k.at(-0.574, 0, -7.251, 0, () => pass(k, '#a32624', ['PIRI PIRI', 'WRAPS', 'RICE', 'WINGS']))
  k.at(-0.335, 0, -5.439, 0, () => counter(k, 4.026, '#ac3824', ivory))
  k.box(-0.335, 0.534, -5.124, 3.935, 0.203, 0.016, amber)
}

// Akdeniz. The July 2025 Cambridge Foodies visit locates an open charcoal
// grill at the entrance and a blue roof light over the tables beyond.
// https://cambridgefoodies.me.uk/2025/07/20/akdeniz-mediterranean-bbq-east-road/
export function akdeniz(k: Kit) {
  // The party wall with Batim House runs inwards behind the right post.
  lining(k, 5.83, 3.033, 6.216, '#d4b490', '#8b6954')
  k.at(-1.932, 0, -1.968, Math.PI / 2, () => {
    k.box(0, 0.44, 0, 2.46, 0.88, 0.934, '#6e3a2a')
    k.box(0, 0.939, 0, 2.58, 0.127, 1.023, steel)
    k.box(0, 1.018, 0, 2.295, 0.041, 0.744, dark)
    for (const s of [-1, 1]) {
      k.box(0, 1.113, s * 0.386, 2.39, 0.22, 0.04, steel)
      k.box(s * 1.169, 1.66, -0.413, 0.038, 1.28, 0.036, steel)
    }
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 0.216
      k.box(x, 1.044, 0, 0.149, 0.015, 0.58, i % 2 ? 'light:#d84213' : '#8b2f20')
      k.rod(x, 1.231, -0.446, x, 1.231, 0.67, 0.012, steel, 6)
      k.box(x, 1.231, 0.581, 0.047, 0.045, 0.238, '#714132')
      for (let j = -1; j <= 1; j++)
        k.box(x, 1.231, j * 0.164, 0.119, 0.122, 0.146, j ? '#953e24' : '#c57b39', 0, 0, i * 0.72)
    }
    k.box(0, 2.198, 0, 2.646, 0.216, 1.274, steel)
    k.box(0, 2.657, -0.243, 2.306, 0.74, 0.728, '#616365')
    k.box(0, 2.082, 0.44, 2.231, 0.02, 0.08, 'light:#ffd591')
  })
  k.at(-1.802, 0, -4.682, Math.PI / 2, () => counter(k, 1.733, '#553121', pine))
  k.box(0.488, 3.017, -4.414, 2.44, 0.036, 2.131, 'light:#6c97bc')
  for (const z of [-1.292, -3.156, -4.883]) {
    k.at(1.527, 0, z, 0, () => {
      bistro(k, '#875338', '#274469')
      shade(k, 3.033, 'metal:#a46c40')
      k.cyl(-0.132, 0.763, 0, 0.118, 0.085, 0.026, ivory, 10)
      k.cyl(0, 0.875, -0.21, 0.047, 0.061, 0.25, '#475d35', 7)
      k.cyl(0, 1.041, -0.21, 0.024, 0.028, 0.093, '#475d35', 7)
    })
  }
  // A timber dado behind the tables, with copper and blue ceramic plates.
  for (const s of [-1, 1]) {
    k.box(s * 2.857, 0.512, -3.087, 0.036, 1.024, 6.128, '#75432d')
    k.box(s * 2.827, 1.039, -3.087, 0.081, 0.062, 6.128, '#482f22')
    for (const z of [-1.258, -3.114, -4.883]) k.at(s * 2.871, 1.776, z, (-s * Math.PI) / 2, () => plate(k))
  }
  // A fitted bench under the roof light and a group of glazed plates
  // framed together above the backrest. These finishes are estimates.
  k.box(0, 0.225, -5.841, 4.673, 0.45, 0.556, '#56291f')
  k.box(0, 0.745, -6.042, 4.673, 0.625, 0.151, '#224955')
  k.box(0, 1.894, -6.127, 2.893, 1.358, 0.043, '#593920')
  panel(k, 0, 1.894, -6.103, 2.754, 1.236, '#154854')
  for (const x of [-0.865, 0, 0.865]) k.at(x, 1.894, -6.092, 0, () => plate(k))
  for (const z of [-3.352, -4.414, -5.476]) k.box(0.488, 2.975, z, 2.514, 0.058, 0.067, '#64402c')
}

function plate(k: Kit) {
  k.cyl(0, 0, 0.029, 0.286, 0.242, 0.052, 'metal:#bf723c', 12, Math.PI / 2)
  k.cyl(0, 0, 0.058, 0.228, 0.232, 0.008, ivory, 12, Math.PI / 2)
  for (const tilt of [0, Math.PI / 4])
    k.box(0, 0, 0.066 + tilt * 0.005, 0.263, 0.263, 0.009, '#244a72', 0, 0, tilt)
  k.cyl(0, 0, 0.079, 0.101, 0.101, 0.01, '#60b0af', 8, Math.PI / 2)
}
