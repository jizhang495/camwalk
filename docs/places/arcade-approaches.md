# Grand Arcade, Lion Yard and St Andrew’s Street

Checked 18 December 2026 on `cb1cdd4`. The [approach list](../../client/src/geo/arcadeApproaches.ts) uses the [local OpenStreetMap data](../../client/src/geo/README.md) committed 16 December in `bb7dbc6`. Positions are estimates in CamWalk metres. The map can accept a click on the original shop node or on its frontage. The original shop nodes keep their geographic pins and street approaches. The [indoor directory](../../client/src/geo/arcadeStops.ts) adds a separate set of walkable stops and records the height of each floor. The interior notes below were updated on 27 December 2026.

## Grand Arcade

Walk through the open 6.65 m recess towards the central pair of glass doors or either side door. In CamWalk the doors stay open on clear days. In rain or at night they swing towards the street as you approach, opening earlier if you sprint. Keep moving forward to cross at your chosen speed. Once your character starts lining up with a doorway, you can let go to finish the step automatically. Steer away or back up to cancel. The same step works on the way out.

Follow the paired floor bands under the first two bridges. Pass Costa and turn right into the long gallery. Just before Lion Yard, the passage on the left by the North lifts leads to Fisher Square. The South lobby beside John Lewis has return stairs and a lift up to both bridges. Go up one floor to cross into Lion Yard or two floors to reach Castle Fine Art. The [Grand Arcade record](../../tools/buildings/sites/w273015950.json) gives the evidence and estimated dimensions.

Search **Costa Grand Arcade** to arrive at the counter beneath the escalator. Walk between the tables through the gaps in the railings on either side or at the counter end. The four-table arrangement leaves room to turn between the chairs. Searching **Costa** alone still leads to Market Hill.

The [August 2023 centre plan](https://www.grandarcade.co.uk/wp-content/uploads/2023/08/Grand-Arcade-Cambridge-Map-August-2023.pdf) shows the public entrance on St Andrew’s Street, the internal lifts, lower-ground cycle park and neighbouring street units. Use the [existing entrance](../../client/src/geo/stAndrews.ts) on `w273015950` for both Photo-Me booths. The St Tibb’s Row service road and the car ramp on Corn Exchange Street have separate destinations.

- The original **Photo-Me** result is `n14028804623` on level 2. The ground-floor machine `n14028804624` appears as **Photo-Me · Grand Arcade ground floor**. The [25 September 2026 machine register](https://photobooth.joelin.cc/en/uk/idphoto/cb/) lists multiple machines at this centre. Floors come from the local nodes. The register does not verify individual locations or operation.
- [Primo Cycles](https://www.primocycles.co.uk/primo-cycles-grand-arcade-store/) gives 10 Corn Exchange Street. [Camcycle’s directions](https://www.camcycle.org.uk/resources/cycleparking/grandarcade/) place the shop in the cycle park beyond the car ramp when approaching from Downing Street. From `n10314003652`, aim at cycle entrance `n12656779316` on `w5236376`, where `w516601011` ends. The matching building name on `w1095394771` at 1–2 Wheeler Street conflicts with this address. Keep that building independent. See the [October 2024 street checks](../../tools/streets/market.json) at m02 and m03.

## Walking into shops

Search the map for **Apple**, **KIKO Milano**, **Lush** or **Everyman**. Pick the result with the shopping centre in its name to arrive facing the shop. Use **UNIQLO mall entrance** for the indoor approach or **Sports Direct ground floor** for the entrance on Church Walk.

You can walk through the opening, browse the displays and leave by the same route. The [shop plans](../../client/src/three/grandArcade/retailPlan.ts) cover 54 ground-floor units, 18 on the first floor and one on the second. These include the Everyman foyer. Kiosks have open counters and hoardings stay in place.

During the day, look for staff behind the tills, shoppers at the shelves and visitors on the benches. At night the shops quieten down and their glass doors close. Approach from either side to open them, even if you changed the time while inside. These are game settings. The layouts and fittings behind the windows are estimates.

## Walking between floors

Open the map with **M**. Search for **Beauty Hall** to start in John Lewis, or **Court bridge** to start on the first floor of Grand Arcade. Zoom in on the shopping centre to see the floor buttons. Use **Page Up** or **Page Down** to change floors. Pick an indoor destination or drop a pin on a clear aisle. The map shows the part of the route on the selected floor. Guided walks take the stairs and escalators, following the arrows at each landing.

To ride an escalator, follow the arrow onto the moving steps and release the walking controls. The same tread carries you to the landing. Walk forward to step off. You can also keep walking while the steps move.

For a lift, find the working car by its illuminated position indicator. Press **E** or tap **Call lift**. Let the doors open and step all the way in. Press **L** for lower ground, **0** for ground, or a number from **1** to **3** for an upper floor. You can also tap the floor buttons. On a controller, the top face button calls the car and then selects the next stop. Step out when the doors open.

| Lift | Stops |
| --- | --- |
| John Lewis, between the street approaches | LG, G, 1, 2, 3 |
| Grand Arcade South, beside the main court | G, 1, 2 |
| Grand Arcade North, towards Fisher Square | G, 1 |
| Church Walk in Lion Yard | G, 1 |
| Cambridge Central Library, to the right of reception | 1, 2, 3 |

## John Lewis

Walk straight through the frontage opposite Costa. The two St Andrew’s bridges on floors 1 and 2 lead into the store as well. All three connections are open in daylight and have automatic sliding doors at night. The hinged glass doors lead outside to [25 St Andrew’s Street](../../tools/buildings/sites/w1212210958.json) and [Downing Street](../../tools/buildings/sites/w40937939.json). The latter entrance is the tall glazed bay beside the stone corner in [this photograph](https://www.geograph.org.uk/photo/4935572).

| Floor | Departments in the walk |
| --- | --- |
| LG | Menswear, sport, luggage, nursery and childrenswear |
| G | Beauty Hall, fragrance, Cookshop and gifts |
| 1 | Womenswear, accessories and Ori Caffè |
| 2 | TV and audio, computers, appliances and lighting |
| 3 | Furniture, beds, fitted kitchens and the Espresso Bar |

The [branch guide](https://www.johnlewis.com/our-shops/cambridge) locates departments by floor. The [architectural plan](https://www.johnpardeyarchitects.com/assets/Downloads/Files/John-Lewis-Cambridge-Architecture-Today.pdf#page=3) and [Cambridge store photographs](https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/) informed the entrances and displays. The public walk uses a compact sales floor fitted to the surveyed footprint. Aisles, lift positions, stock and finishes are estimates. Car parks and service passages remain outside the public walk.

## Street doors

On the west side of St Andrew’s Street, numbers increase southwards from the arcade towards Downing Street. The café door is mapped. For the next three shops, the sight line ends at the middle of the individual street wall. The units at 23 and 25 retain their own frontages.

| Address | Source node and building | Evidence |
| --- | --- | --- |
| 19–20 St Andrew’s Street | `n2052643524`, `w1212210960` | [Caffè Nero, inspected 22 April 2026](https://ratings.food.gov.uk/business/1473087). The café extends across no. 19, `w1212210961`. Door `n12046569944` is on no. 20. The unqualified café name still leads to King’s Parade. |
| 21 St Andrew’s Street | `n9568018493`, `w1212210964` | [Moana Poké](https://www.moanapoke.co.uk/) and [14 May 2026 inspection](https://ratings.food.gov.uk/business/1696773). |
| 22 St Andrew’s Street | `n2052643523`, `w1212210963` | [Bloom Juice Co.](https://bloomjuice.co.uk/stores/) specifies an outside unit. See the [30 October 2024 inspection](https://ratings.food.gov.uk/business/1752810). |
| 24 St Andrew’s Street | `n2779090721`, `w1212210962` | [Cambridge Online](https://www.cambridgeonline.co.uk/listings/60499/) and the centre plan place Clarins here. Current tenancy is unconfirmed. Clarins also lists a [John Lewis counter](https://www.clarins.co.uk/express-skin-services-bookings/). |
| 20 Downing Street | `n11417917790`, `w40939407` | [Bar -OH](https://bar-oh.com/) describes its own entrance beside the Hilton. Use the [hotel’s second arch from the east](../../client/src/three/blocks/w40939407.ts), closest to the bar node, on the north side of Downing Street. The specific bay is an estimate. |

## Lion Yard

Walk through the [open six-metre link](https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grand-arcade) at the end of Grand Arcade. At the branching roof column, bear left of the escalators and continue past H. Samuel for [Petty Cury](https://fmx.co.uk/wp-content/uploads/Cambridge-Petty-Cury.pdf#page=6). Turn right for [Church Walk](https://www.geograph.org.uk/photo/7009260) by St Andrew the Great. A left turn towards the library leads to the [other Fisher Square entrance](https://www.thelionyard.co.uk/centre-information/). All three passages are open to the street. See the [Lion Yard record](../../tools/buildings/sites/w40937938.json) for sources and estimates.

**Premier Inn** (`n498627149`, upper floor) and **Premier Inn - Cambridge City Centre** (`n12542727631`) share one lobby. [Whitbread’s opening announcement](https://www.whitbread.co.uk/premier-inn-opens-at-cambridges-lion-yard/) identifies the dedicated entrance on Guildhall Street. The [council’s June 2026 design statement, p. 52](https://www.cambridge.gov.uk/media/2g3nfadb/appendix-9-market-square-and-public-realm-designs-and-access-statement-addendum.pdf#page=52) places the recessed entrance by the sculpture. The camera looks past the south side of Talos (`n3620410818`) at the [west face of `w137152223`](../../client/src/three/blocks/w137152223.ts).

The [5 December 2018 planning report, §1.1 and §2.2](https://democracy.cambridge.gov.uk/documents/s44546/180829FUL%20-Report.pdf#page=2) distinguishes the hotel entrance beside Fisher House from BPP’s separate access to Lion House. [Section 6.12](https://democracy.cambridge.gov.uk/documents/s44546/180829FUL%20-Report.pdf#page=8) describes replacing brickwork with glazing above the hotel doors. The [July 2024 street check](../../tools/streets/market.json) at m05 predates opening.

Image descriptions for the [Hotels.com listing](https://tw.hotels.com/en/ho3399543488/) and [Tripadvisor gallery](https://www.tripadvisor.co.uk/Hotel_Review-g186225-d28668188-Reviews-Premier_Inn_Cambridge_City_Centre_corn_Exchange_lion_Yard-Cambridge_Cambridgeshire_En.html) indicate purple signage over paired glass doors and tan brick. The former also records a separate brown door on the left. The model uses plain text. The door centre, dimensions, colours and glazing divisions are estimates pending a dated photograph.

[**BPP**](https://www.bpp.com/about-bpp/locations/cambridge) occupies floor 3 of Lion House (`n13149447005`). Its [visitor directions](https://s3-eu-west-1.amazonaws.com/bppassets/public/assets/pdf/brochures/bpp-cambridge-directions.pdf) and [2019–20 student handbook, p. 32](https://www.bppstudents.com/pageassets/university_services/download-centre/Student-Handbook-2019-2020-incorporating-Student-Induction-Guide-Final-Interactive.pdf#page=32) put the entrance beside St Andrew the Great. Door `n13149410972` at the end of `w1430545687` is inside the solid outline of `w40937938`. Stop on footway `w137152218`, west of the church fence, looking towards the door. The first wall at [266.85, −123.64] hides the door itself.

## Cambridge Central Library

Search **Cambridge Central Library** for the first-floor bridge in Lion Yard. Take the five steps down or use the ramp to the left. The glass doors slide apart as you approach from either side and close between visitors, even in daylight. Continue between the book detectors to reception. Turn right into the long aisle to find the lift, upward escalators and stairs. Use the stairs or lift to come down.

| Floor | Places to find on the map |
| --- | --- |
| 1 | Reception, Fiction, Teenage and Children’s Library |
| 2 | Enquiries, Periodicals, Public computers, Reference, Maps and Quiet study |
| 3 | Third floor enquiries, Cambridgeshire Collection and EverySpace |

The [access survey](https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge) records automatic double doors and a 2.28 m opening. The sliding motion follows the [entrance photograph](https://www.access2learn.co.uk/wp-content/uploads/2016/01/Cambridge-Library.jpg). CamWalk keeps the two outer detectors and widens the lift doorway to 1.30 m for camera clearance. The [Lion Yard record](../../tools/buildings/sites/w40937938.json) covers the estimated layout of `w1539794544`, including the shorter third floor under the eaves.

## Post Office Terrace

[Capturing Cambridge](https://capturingcambridge.org/centre/post-office-terrace/post-office-terracest-andrews-street/) identifies the arch beside 4 St Andrew’s Street. The [council’s 2016 consultation response, p. 54](https://democracy.cambridge.gov.uk/documents/s39004/HistoricCore_reps_2016%20Appendix%201.pdf#page=54) describes Post Office Terrace as private access. The [exchange survey](https://telephone-exchanges.org.uk/exchanges/cambridge-exchanges/) and [local check s12](../../tools/streets/south.json) locate Cambridge Central Telephone Exchange (`w273016497`) in the yard beyond. Keep its geographic pin. Stand on the St Andrew’s Street pavement facing the [covered opening](../../client/src/three/coveredWalks.ts) through `w274090660` on `w1039074776`. The camera stops short of the road junction and gives no access to the exchange.

## Navigation checks

The [navigation tests](../../server/test/navigationShops.test.ts) exercise shop aliases, original pins and landing direction. In the [destination audit](../../tools/verification/README.md#destination-checks), check that both Photo-Me results show the Grand Arcade entrance and different pins. The original level 2 landing shifted 42.56 m towards the service road. The revised audit measures arrival at the public entrance. The level 2 machine is outside the modelled public gallery. The [indoor walking tests](../../server/test/navigation.test.ts) check all seven street entrances and distinguish destinations that share the same map position on different floors.
