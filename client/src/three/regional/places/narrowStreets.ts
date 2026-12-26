import { narrowRibbon } from '../narrowRibbon'
import { drives, kerbs, mouths } from './plans/narrowStreets'

export default narrowRibbon(kerbs, mouths, drives)
