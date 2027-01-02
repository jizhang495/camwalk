import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { masonry, paintYard, stand } from '../yardParts'
import { board, boardYaw, garden, pierBrick, piers, warning } from './plans/maldenCloseVerge'

// Painted, arched sign beside the drive in 2020. The operator still lists
// this entrance at https://peasgoodandskeates.co.uk/offices-cambridge-newmarket-road/
function entrance(k: Kit) {
  const rim = '#823b36'
  const face = '#efe6d0'
  stand(k, board, boardYaw, () => {
    for (const x of [-0.53, 0.53]) k.box(x, 0.72, 0, 0.083, 1.56, 0.083, '#e3ded1')
    k.box(0, 1.38, 0, 1.52, 0.67, 0.083, rim)
    k.cyl(0, 1.56, 0, 0.41, 0.41, 0.078, rim, 20, Math.PI / 2)
    k.cyl(0, 1.56, 0, 0.375, 0.375, 0.087, face, 20, Math.PI / 2)
    k.box(0, 1.38, 0, 1.443, 0.603, 0.09, face)
    k.sign(0, 1.439, 0.047, 1.34, 0.15, 'Peasgood & Skeates', face, rim, 0, {
      font: 'Georgia,serif',
      border: false,
    })
    k.sign(0, 1.23, 0.047, 0.98, 0.105, 'Funeral Directors', face, '#645747', 0, {
      font: 'Georgia,serif',
      border: false,
    })
  })
}

// The permanent roundabout warning faces eastbound traffic. The temporary
// red roadworks board in 2020 is absent from the September 2025 view.
function roundabout(k: Kit) {
  stand(k, warning, -Math.PI / 2 - 0.024, () => {
    k.cyl(0, 1.34, 0, 0.035, 0.035, 2.73, 'metal:#8f9391', 8)
    const triangle = (h: number, z: number, paint: string) =>
      k.tri([-0.866 * h, 2.56 - 0.5 * h, z], [0.866 * h, 2.56 - 0.5 * h, z], [0, 2.56 + h, z], paint)
    triangle(0.5, 0.037, 'metal:#a2a3a0')
    triangle(0.498, 0.04, '#b22020')
    triangle(0.367, 0.043, '#f6f2e5')
    const ink = '#252726'
    for (let i = 0; i < 3; i++) {
      const turn = (i * Math.PI * 2) / 3
      const c = Math.cos(turn),
        s = Math.sin(turn)
      const point = (x: number, y: number): [number, number, number] => [
        x * c - y * s,
        2.56 + y * c + x * s,
        0.061,
      ]
      const mid = point(-0.023, 0.114)
      k.rod(...point(-0.086, 0.071), ...mid, 0.016, ink, 5)
      k.rod(...mid, ...point(0.053, 0.1), 0.016, ink, 5)
      k.tri(point(0.021, 0.062), point(0.105, 0.065), point(0.063, 0.139), ink)
    }
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, garden)
    for (const at of piers)
      stand(k, at, -0.024, () => {
        k.box(0, 0.525, 0, 0.341, 1.15, 0.341, masonry(pierBrick))
        k.box(0, 1.13, 0, 0.403, 0.086, 0.403, 'stone:#cec5ac')
      })
    entrance(k)
    roundabout(k)
  },
} satisfies Place
