import type { BuildingDetail } from './types'
import { along } from '../regional/wallFrame'
import {
  archHead,
  dress,
  gableCoping,
  red,
  stack,
  stoneWindow,
  string,
  weathered,
} from '../regional/selwynRange'
import { glazed } from '../regional/placeParts'

// The street study supplies the roof and the arched opening under the
// tower. Use the north range's stonework and diagonal flues here too.
// Dimensions in metres from the EA composite and the mapped gate passage.
export default {
  id: 'w112682573',
  name: 'Selwyn College Entrance Block',
  partOf: 'w112682557',
  view: [-842.3, 335.6, -816.4, 329.81, 8.4],
  extra(k, { points: p }) {
    // The axis of the passage is very slightly south of the central axis.
    along(k, p[14], p[15], (w) =>
      k.at(w / 2, 0, 0, 0, () => {
        const width = w + 0.31
        k.box(0, 13.53, -4.29, width, 4.8, 8.74, red)
        for (const s of [-1, 1]) {
          k.at(0, 0, s === 1 ? 0.12 : -8.71, s === 1 ? 0 : Math.PI, () => {
            string(k, width, 15.83, 0, true)
            for (let i = -2; i <= 2; i++) {
              k.box(i * 1.27, 16.21, 0, 0.74, 0.69, 0.39, red)
              k.box(i * 1.27, 16.59, 0, 0.83, 0.1, 0.47, dress)
            }
            k.at(0, 0, 0.19, 0, () =>
              stoneWindow(k, { x: 0, sill: 12.74, head: 14.84, kind: '4', label: true })
            )
          })
          for (let i = 0; i < 6; i++) {
            const z = -0.99 - i * 1.31
            k.box((s * width) / 2, 16.19, z, 0.39, 0.67, 0.74, red)
            k.box((s * width) / 2, 16.56, z, 0.47, 0.1, 0.83, dress)
          }
          k.box((s * width) / 2, 15.87, -4.29, 0.43, 0.16, 8.64, dress)
          k.box(s * 2.05, 1.96, 0.057, 0.31, 4.02, 0.22, dress)
        }
        archHead(k, 0, 3.03, 3.82, 0.79, 4.01, 0.15, 0.23)
        // Five lights on each floor, with a stone transom and shallow returns.
        k.box(0, 4.22, 0.29, 3.66, 0.41, 0.7, weathered)
        k.box(0, 8.03, 0.31, 3.81, 7.3, 0.69, dress)
        for (const y of [4.84, 8.25]) {
          k.at(0, 0, 0.67, 0, () =>
            glazed(k, 0, y, 3.53, 2.72, { lights: 5, transom: 0.64, frame: '#e7dfce', sill: dress })
          )
          for (const s of [-1, 1])
            k.at(1.93 * s, 0, 0.32, (s * Math.PI) / 2, () =>
              glazed(k, 0, y, 0.45, 2.72, { lights: 1, transom: 0.64, frame: '#e7dfce', sill: dress })
            )
          for (const j of [0, 1, 2, 3, 4, 5]) k.box((j - 2.5) * 0.7, y + 1.36, 0.736, 0.091, 2.77, 0.099, dress)
        }
        for (const y of [4.47, 7.91, 11.38, 11.66]) k.box(0, y, 0.36, 4.09, 0.165, 0.89, dress)
        // The mapped octagon stands to the north of the passage.
        k.at(-4.14, 0, -0.03, 0, () => {
          k.cyl(0, 13.52, 0, 1.42, 1.42, 7.79, red, 8)
          for (const y of [12.37, 16.84, 17.42]) k.cyl(0, y, 0, 1.56, 1.56, 0.19, dress, 8)
          for (let j = 0; j < 8; j++)
            k.at(0, 0, 0, ((j + 0.5) * Math.PI) / 4, () => {
              k.box(0, 17.79, 1.28, 0.62, 0.68, 0.34, red)
              k.box(0, 18.15, 1.28, 0.71, 0.09, 0.45, dress)
              if (j % 2 === 0) k.box(0, 14.59, 1.34, 0.28, 1.34, 0.076, 'glass:#303a40')
            })
        })
      })
    )
    for (const edge of [6, 16, 0, 4])
      along(k, p[edge], p[edge + 1], (w) => {
        const street = edge === 6 || edge === 16
        if (street) for (const t of [0.156, 0.52, 0.844]) stack(k, w * t, -4.67, 11.45, 16.35, 2, 2)
        for (const t of [0.18, 0.82])
          k.at(w * t, 0, 0.27, 0, () => {
            gableCoping(k, 5.47, 11.11, 14.09, { finial: true })
            stoneWindow(k, { x: 0, sill: 11.46, head: 12.66, kind: '2' })
          })
      })
  },
} satisfies BuildingDetail
