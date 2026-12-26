import { rigid } from '../../kit'
import { longCover, longShelter } from '../aucklandPlan'
import { parkingShelter } from '../baileyMews'
import { laid, mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard, stand, yellow } from '../yardParts'
import { fittings, globes, yard } from './plans/baileyCourt'

// Road, parking places and gardens of Bailey Mews. The plan names the pictures.
export default {
  ribbon: laid('herringbone:#cfa28c', -0.014),
  *paint(k) {
    yield* paintYard(k, yard)
    rigid(k, k.ground(1052, -514), () => parkingShelter(k, longShelter, longCover))
    yield
    for (const at of globes)
      stand(k, at, 0, () => {
        k.cyl(0, 1.5, 0, 0.045, 0.06, 3.2, 'enamel:#1f2223', 10)
        k.cyl(0, 3.08, 0, 0.1, 0.06, 0.1, 'enamel:#1f2223', 10)
        k.ball(0, 3.32, 0, 0.21, 0.21, 0.21, 'glass:#e6e6dc')
      })
    yield* paintFittings(k, fittings)
    mark(k, [[1037.1, -511.6], [1034, -521.4]], { wide: 0.07, finish: yellow, y: -0.01 }) // prettier-ignore
    mark(k, [[1063.5, -534.1], [1073.3, -539.2], [1082, -543.4]], { wide: 0.07, finish: yellow, y: -0.01 }) // prettier-ignore
  },
} satisfies Place
