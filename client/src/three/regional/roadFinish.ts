import type { Feature } from '../../geo'
import { streets } from './roadSection'
import { stationTracks } from './stationRails'
import { studies } from './streetStudies'

/** Retain the unsurveyed pavement on the other side and beyond the junction. */
export function walkFinish(id: string, segment: number, side: number, corner = false) {
  // The asphalt approach on Grantchester Road continues across Brasley
  // Bridge behind a narrow concrete kerb. Geograph 6939300, August 2021.
  if (id === 'w4079962' || id === 'w4079963') return 'asphalt:#b9b5ae'
  // Chesterton Road by the Cam. The rear path meets this same asphalt.
  if (id === 'w49062879' && side === -1 && (segment === 1 || segment === 2)) return 'asphalt:#948e84'
  const study = studies.get(id)
  const local = study?.walks?.find(([i, s]) => i === segment && s === side)
  return local?.[2] ?? (study?.tarmac || corner ? 'asphalt:#aaa6a0' : 'pavement:#cbc5b9')
}

// Use the same finish on the street and its distant ribbon. A local painter
// may still supply a surveyed cross section, forecourt or bridge surface.
export function roadFinish({ id, tags }: Pick<Feature, 'id' | 'tags'>, rail = false, index = 0): string {
  if (rail) return stationTracks.has(id) ? 'aggregate:#816854' : 'asphalt:#a79584'
  const surveyed = studies.get(id)?.surface
  if (surveyed) return surveyed
  // Cool grey tarmac in front of the Red Bull, Geograph 7846398.
  if (id === 'w44960951' && (index === 3 || index === 4)) return 'asphalt:#a6acb1'
  // Behind the grass strips at Sladwell Close. https://www.onthemarket.com/details/16832257/
  if ((id === 'w1143906119' && index === 1) || (id === 'w1143906126' && (index === 2 || index === 3)))
    return 'asphalt:#77726a'
  if (id === 'w1416242908' && (index === 3 || index === 4)) return walkFinish('w49062879', 1, -1)
  // Brooklands Avenue. One asphalt path along the meadow past the fork.
  if (id === 'w87281292' && index <= 3) return walkFinish('w3997799', 2, -1)
  // The dark carriageways on either side of the island at Mitcham’s Corner.
  if (id === 'w3994613' || id === 'w3994614') return 'asphalt:#8e9093'
  // Coniston Road. Estimate the dry grey of the carriageway from the damp
  // surface at the turning head, geograph.org.uk/photo/6745102 (February 2021).
  if (id === 'w4235904') return 'asphalt:#a6a6a4'
  // Warm exposed aggregate past Whittle, fading to the default beyond the bend.
  // https://www.geograph.org.uk/photo/8146355 and /photo/8384474, 2025–26.
  if (id === 'w143724083' && index <= 4)
    return index < 3 ? 'asphalt:#d6a57f' : index === 3 ? 'asphalt:#d0ae91' : 'asphalt:#cbb8a4'
  // Red cycle strip beside the lower Carter Bridge walk, up to the splitter.
  if (id === 'w416387004' && index >= 2 && index <= 5) return 'asphalt:#a57d75'
  // Mapped paths coincide with the widened walk beside Donkey’s Common before branching away.
  if ((index === 0 && (id === 'w1548317014' || id === 'w484357364')) || (index === 5 && id === 'w1069011492'))
    return walkFinish('w52614856', 4, 1)
  // Staff path on ballast between Mill Road and Coldham's Lane.
  if (id === 'w1183464763') return 'aggregate:#a89f92'
  // Gravel outside the cottages. Retain the mapped finish at the junction.
  if (id === 'w4159762' && index === 1) return 'aggregate:#b59977'
  // Block paving continues around the Hereward Road corner and stops
  // short of the long southern leg in the Cooke Curtis view of No. 2.
  // https://media.onthemarket.com/properties/18559895/1613293651/image-31-1024x1024.jpg
  if (id === 'w389554555' && index <= 2) return 'herringbone:#a59e92'
  // The grey blocks at the doors of Carmine Road continue across the lane.
  // https://www.onthemarket.com/details/20357971/
  if (id === 'w389556889' && index === 0) return 'herringbone:#979188'
  // Limit these finishes to the photographed sections by Nos. 1–3
  // Dove Drive and the planted squares on Osprey Drive.
  // See streets/w500806080 and streets/w833358848.
  if (id === 'w500806080' && index === 2) return 'herringbone:#bfb4aa'
  if (id === 'w833358848' && index === 4) return 'flags:#bfb4aa'
  // Foxglove Way at Nos. 2, 6 and 14 has buff pavers. The curved
  // pedestrian link beside Nos. 8 and 14 Chariot Way is cooler grey.
  if (id === 'w26116015') return 'herringbone:#bba382'
  if (id === 'w26115693') return 'herringbone:#a49f97'
  // Cranesbill Close. The road changes from asphalt beside the playing
  // field to red block paving opposite Nos. 40 and 44. The timber corner
  // at No. 20 has paler blocks. Keep the mixed sections as mapped.
  if (id === 'w364131020') {
    if (index === 2 || index === 4) return 'asphalt:#aaa7a3'
    if (index === 5) return 'herringbone:#b47861'
    if (index === 7) return 'herringbone:#aa7862'
  }
  // Keep the distant surface continuous with the gravel lane at Clare Road.
  if (id === 'w3997876') return 'aggregate:#969288'
  // Horse Chestnut Avenue. Estimate the same trodden grass on the short
  // link from the Ridgeway as on the field path. Geograph 7395660, May 2022.
  if (id === 'w1234933084' || id === 'w1234933086') return 'grass:#96ad67'
  if (id === 'w43407810' || id === 'w947874751') return 'asphalt:#94928e'
  if (id === 'w53580498' || id === 'w3992990' || id === 'w3992971') return 'asphalt:#9c9e9f'
  const { highway, surface } = tags
  if (highway === 'bus_guideway' && !surface) return 'aggregate:#abaaa0'
  // Julian Paren, May 2019, geograph.org.uk/photo/6151534. Estimate
  // the same earth trail beyond the bend to the Second Island glade.
  if (!surface && id === 'w740998416') return 'aggregate:#987654'
  // The lane surface takes precedence over a generic road or path class.
  // Piggy Lane has a continuous concrete apron, unlike jointed slabs.
  if (surface === 'concrete:plates') return 'pavement:#ecebe7'
  if (surface === 'concrete' || surface === 'concrete:lanes') return 'aggregate:#e1e1df'
  if (surface === 'grass') return 'grass:#99aa6a'
  if (surface === 'ground') return 'aggregate:#ad9679'
  // Saxon Street (w4040788). Estimate the grey-brown granite in the
  // overcast views cited in streets/w4040788. The base setts are warm.
  if (surface === 'unhewn_cobblestone') return 'setts:#b3b6bf'
  if (surface === 'cobblestone' || surface === 'sett') return 'setts:#beb5a8'
  if (surface === 'paving_stones') return 'flags:#e3dacc'
  if (/^(fine_gravel|gravel|pebblestone|dirt|earth|unpaved|compacted)$/.test(surface) || highway === 'track')
    return 'aggregate:#baa382'
  if (highway === 'pedestrian') return 'flags:#e3dacc'
  // Exposed ochre aggregate on Elsworth Place, as distinct from its
  // tarmac walks. The Angus Close chip seal reads warmer than the asphalt
  // on Devonshire Road. Sources in the two street studies.
  if (surface === 'asphalt' && id === 'w4196839') return 'asphalt:#cca986'
  if (surface === 'asphalt' && id === 'w4235444') return 'asphalt:#e0c8b0'
  return streets.has(highway) ||
    highway === 'busway' ||
    highway === 'cycleway' ||
    highway === 'service' ||
    /^(asphalt|paved|tarmac)$/.test(surface)
    ? 'asphalt:#c6c1b7'
    : 'pavement:#dbd6cb'
}
