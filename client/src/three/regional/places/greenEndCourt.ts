import { rigid } from '../../kit'
import { garageDoor, glazed } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { cottages, garage, yaw } from './plans/greenEndCourt'

export default {
  *paint(k) {
    yield* paintYard(k, cottages)
    const {
      at: [x, z],
      width,
      depth,
      top,
    } = garage
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, (top - 0.225) / 2, 0, width, top + 0.225, depth, 'stock:#b09065')
        k.box(0, top + 0.029, 0, width + 0.115, 0.119, depth + 0.131, 'matte:#968469')
        k.at(0, 0, depth / 2, 0, () => garageDoor(k, 0, 0.019, 2.212, 'enamel:#ded8c4'))
        k.at(0, 0, -depth / 2, Math.PI, () =>
          glazed(k, 0, 0.223, 2.173, 1.937, { frame: '#dbd8c9', lights: 3 })
        )
      })
    )
    yield
  },
} satisfies Place
