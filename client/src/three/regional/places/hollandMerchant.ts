import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { stand } from '../yardParts'
import { centre, width, yaw } from './plans/hollandMerchant'

// The red board backs onto the neighbouring fence, beside the window.
// https://winegod.co.uk/cdn/shop/files/Shop_2025.jpg?v=1764696989
export default {
  paint(k) {
    stand(k, centre, yaw, () => {
      k.box(0, 0.743, 0, width, 1.778, 0.064, '#514440')
      const red = '#b52c3c'
      const white = '#f1e8de'
      panel(k, 0, 1.193, 0.033, width, 0.824, red)
      const style = { font: 'Georgia, serif', weight: 400, height: 0.74, border: false }
      k.sign(0, 1.28, 0.037, 1.311, 0.252, 'Bacchanalia', red, white, 0, style)
      k.sign(0, 1.018, 0.037, 1.127, 0.157, 'Wine Merchants', red, white, 0, style)
      for (let i = -3; i <= 3; i++) panel(k, i * 0.184, 0.226, 0.034, 0.163, 0.167, '#c8c0b2')
    })
  },
} satisfies Place
