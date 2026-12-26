import type { PlacePlan } from '../../places'

// The garden of Newnham College west of its library, and the trees round
// Ridley Hall. The paths are pale gravel in the views of 18 June 2000 and
// 9 April 2011 on Cambridge 2000. Those farther south are taken to match.
// OpenStreetMap records the trees without a size, and each row takes the place
// of the plain one at the same spot. Heights and crowns are from the
// Environment Agency 1 m first return survey of December 2019, when most trees
// were bare, so crowns are read a little wider than the survey shows them.
// Trees that it shows without a mapped one stand at the end of each group.
// https://cambridge2000.com/cambridge2000/html/0006/P6171347.html
// https://cambridge2000.com/cambridge2000/html/2011/P40949477e.html
// https://www.geograph.org.uk/photo/4055276 (28 May 2014, Newnham Walk)
// https://www.geograph.org.uk/photo/5525361 (20 May 2017, Sidgwick Avenue)
export default {
  ways: [
    'w160958936',
    'w160958945',
    'w160958976',
    'w160958978',
    'w160958980',
    'w160958986',
    'w160958991',
    'w160958993',
    'w160958997',
    'w160959000',
    'w160959467',
    'w160959468',
  ],
  trees: [
    // Planes on the south side of Sidgwick Avenue, before the college and Ridley Hall. The stems
    // from -539.1 on stand where geo/streetTrees.ts puts them, off the traffic lane. Four more
    // between -737 and -677 keep their plain form, because the map leaves them no pavement.
    [-817.4, 399.8, 15.8, 9, 'Platanus'],
    [-774.7, 401, 20, 13, 'Platanus'],
    [-539.1, 405.8, 11, 8, 'Platanus'],
    [-521.6, 405.41, 13, 9, 'Platanus'],
    [-506.2, 405.07, 13, 9, 'Platanus'],
    [-485.8, 404.61, 13, 8.5, 'Platanus'],
    [-468.8, 404.23, 12.5, 9, 'Platanus'],
    [-452.5, 403.69, 19, 10.5, 'Platanus'],
    [-433.3, 402.95, 12, 9, 'Platanus'],
    [-415.8, 402.28, 10, 7.5, 'Platanus'],
    [-400, 401.67, 17.7, 11, 'Platanus'],
    // Lawns below Clough Hall and the Kennedy Building
    [-775.7, 423.8, 4.6, 3],
    [-801.3, 457.4, 5.2, 4.4],
    [-767.3, 474.7, 3.2, 2.4],
    [-750.5, 462.4, 6.4, 3.8],
    [-726.5, 446, 8.4, 4.8],
    [-724.2, 462.8, 8, 4],
    [-700.9, 446.6, 12.4, 6],
    [-693.5, 468.7, 10.4, 4.6],
    [-782.6, 493.1, 3.4, 2.4],
    // Round the winding walk
    [-728.7, 485, 13.2, 11.5],
    [-713.5, 483.5, 12.1, 10.5],
    [-696.4, 486.6, 13, 9.5],
    [-681.7, 490.3, 3.4, 3],
    [-715, 501.6, 18.6, 9.5],
    [-692.2, 501.4, 16.6, 9],
    [-689, 510.4, 15.6, 9],
    // South end
    [-751.3, 509.8, 23.5, 13, 'Quercus ilex'],
    [-770.4, 520.8, 4, 3],
    [-792.1, 523.4, 5.5, 3.6],
    [-816.8, 530, 5, 3.4],
    [-824.9, 522.1, 3.6, 2.6],
    [-828.7, 530.1, 3.6, 2.6],
    [-800.3, 537.2, 4.4, 3.4],
    [-682, 534.8, 6, 5],
    [-666.5, 528.5, 3.4, 2.8],
    [-690.5, 531.4, 16.6, 7.5],
    // Behind the wall on Newnham Walk
    [-461.2, 476.6, 9, 5.5],
    [-446.6, 484.7, 12.2, 7, 'Quercus ilex'],
  ],
} satisfies PlacePlan
