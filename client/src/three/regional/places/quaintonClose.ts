import type { Place } from '../placePainters'
import { blueGarage, boardRow, lowHouse, redSteps } from '../rawlynCloses'
import { paintYard } from '../yardParts'
import { yard } from './plans/quaintonClose'

export default {
  homes: {
    w169994963: blueGarage,
    w169994965: blueGarage,
    w169994960: blueGarage,
    w169994962: lowHouse,
    w169994961: redSteps,
    w169994964: redSteps,
    w169995053: boardRow,
  },
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
