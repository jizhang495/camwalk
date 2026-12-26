import { paintSalisbury } from '../regional/salisburyClub'
import type { BuildingDetail } from './types'

// The Salisbury Club at 272 Mill Road: the Dutch gable of 1891, a second hall of 1909 and a bay of
// the 1920s. The dates of the last two are those of the text on the Mill Road conservation area.
//
// Seen: the front on 19 February 2016 and 3 October 2020,
// https://www.geograph.org.uk/photo/4956302 https://www.geograph.org.uk/photo/4956304
// https://www.geograph.org.uk/photo/6927574
// Measured: both ridges, the bay, the lean-to and the flat roof behind, in the survey of the
// Environment Agency of December 2019.
// Estimates: everything behind the street front, with its windows and doors.
export default {
  id: 'w225925620',
  name: 'Salisbury Club, 272 Mill Road',
  aliases: ['Salisbury House Club', 'Salisbury Conservative Club'],
  view: [2036.2, 750.6, 2039.6, 766.2, 3.8],
  eaves: 4,
  mass: paintSalisbury,
} satisfies BuildingDetail
