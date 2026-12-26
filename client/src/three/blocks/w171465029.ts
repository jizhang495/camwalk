import { elmTerrace } from '../regional/elmHomes'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465029',
  name: '1 to 8 Elm Street',
  view: [789.6, -154.2, 791.5, -164.1, 3.2],
  mass: (k, site) => elmTerrace(k, site),
}
export default model
