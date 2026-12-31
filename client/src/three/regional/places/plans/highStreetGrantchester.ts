import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// John Sutton, 1 January 2019, https://www.geograph.org.uk/photo/6013606
// and 30 October 2023, https://www.geograph.org.uk/photo/7639892.
// Leave both gravel entrances open and keep the eastern verge clear
// of the vehicle track w200837804 and the footway along w48654407.
export const yaw = Math.atan2(-3.3, 4.9)
export const at = frameAt([-1589.5, 2627.4], yaw)
export const school = [at(-22.6, 7.95), at(-15.67, 7.95)]
export const brick = [at(-11.94, 7.95), at(-8.22, 8.56)]
export const rail = [brick[1], at(7.31, 9.91)]
export const privet = [at(-9.6, 7.39), at(-7.55, 7.72), at(-3.91, 7.89)]
export const screen = [at(-2.96, 8.09), at(1.71, 8.44), at(6.77, 8.96)]
export const mail = at(17.23, 10.377)
export const seat = at(22.12, 9.49)
export const seatYaw = yaw - Math.PI / 2

// Join the two ends of the existing Green Man hedge. The lane and
// the island seat are outside the gardens and stay accessible.
export const row = frameAt([-1555.7, 2647], Math.atan2(4, 20.2))
export const west = [row(-0.27, 0.32), row(-0.35, 8.23), row(3.68, 10.21)]
export const wicket = [west[2], row(4.61, 10.61)]
export const low = [wicket[1], row(6.93, 11.08)]
export const gate = [low[1], [-1545.21, 2656.6] as [number, number]]
export const east = [
  [-1539.74, 2654.73] as [number, number],
  row(18.57, 10.23),
  row(20.65, 9.22),
  row(20.72, 0.17),
]
export default {
  bounds: [-1613, 2613, -1533, 2660],
  // The first return is near the crown centre. The trunk grows by
  // the north-west gate pier on the 2014 view, 3 m nearer the street.
  trees: [
    [-1606.8, 2624.77, 20.1, 10],
    // A second broad crown straddles the service gate. Its stem
    // stands between the pale gate and the paired brown doors.
    [-1578.38, 2641.39, 11.83, 9.6],
  ],
  walls: [
    ['school', school, 0.185, 0.876],
    ['brick', brick, 0.33, 1.422],
    ['rail', rail, 0.268, 1.219],
    ['privet', privet, 0.984, 1.986],
    ['screen', screen, 1.032, 1.434],
    ['west', west, 0.775, 1.311],
    ['wicket', wicket, 0.077, 1.016],
    ['low', low, 0.786, 1.385],
    ['gate', gate, 0.117, 1.221],
    ['east', east, 0.812, 1.394],
  ],
  solids: [
    ['mail', plot(mail, yaw, 0.342, 0.417), 1.61],
    ['seat', plot(seat, seatYaw, 1.69, 0.497), 0.882],
  ],
} satisfies PlacePlan
