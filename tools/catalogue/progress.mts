import heights from '../../client/src/geo/heights.json'
import { regionalHeight } from '../../client/src/geo/regionalHeights'
import {
  readSiteNotes,
  siteEvidence,
  type Assessment,
  type EvidenceLevel,
  type SiteNotes,
} from '../buildings/siteNotes'
import { models, type Catalogue } from './catalogue.mjs'
import { photoIndex, type Match } from './photos.mjs'

export type BuildingProgress = {
  dedicated: boolean
  siteRecord: boolean
  measured: boolean
  evidence: EvidenceLevel
  assessment?: Assessment
}

function counts() {
  return {
    game: 0,
    survey: 0,
    modules: 0,
    measured: 0,
    sourced: 0,
    matched: 0,
    assessed: 0,
    verified: 0,
    accessible: 0,
    materialsVerified: 0,
  }
}

export type Coverage = ReturnType<typeof counts>
export type ProgressIndex = { byId: Map<string, BuildingProgress>; totals: Map<string, Coverage> }

// Use the camera inventory checked against blocks/<id>.ts. Some other sites have
// custom scenery in shared renderers, so absence of a module says nothing about quality.
export function progressIndex(
  data: Catalogue,
  sites: Map<string, SiteNotes>,
  photos: Map<string, Match>
): ProgressIndex {
  const totals = new Map([['all', counts()]])
  const byId = new Map<string, BuildingProgress>()
  const districts = new Map(data.blocks.map((b) => [b.id, b.district]))
  for (const { id } of [...data.districts, ...data.blocks]) totals.set(id, counts())
  for (const { id, source, block } of data.buildings) {
    const groups = [totals.get(block)!, totals.get(districts.get(block)!)!, totals.get('all')!]
    if (source === 'survey') {
      for (const group of groups) group.survey++
      continue
    }
    const site = sites.get(id)
    const assessment = site?.assessment
    const p: BuildingProgress = {
      dedicated: models.has(id),
      siteRecord: site !== undefined,
      measured: Object.hasOwn(heights, id) || regionalHeight(id) !== undefined,
      evidence: siteEvidence(id, site, photos).level,
      assessment,
    }
    byId.set(id, p)
    for (const group of groups) {
      group.game++
      if (p.dedicated) group.modules++
      if (p.measured) group.measured++
      if (p.evidence !== 'missing') group.sourced++
      if (p.evidence === 'camera-matched') group.matched++
      if (assessment?.exterior || assessment?.interior || assessment?.materials) group.assessed++
      if (assessment?.exterior === 'verified') group.verified++
      if (assessment?.interior === 'accessible') group.accessible++
      if (assessment?.materials === 'verified') group.materialsVerified++
    }
  }
  return { byId, totals }
}

export async function loadProgress(data: Catalogue) {
  return progressIndex(data, await readSiteNotes(), photoIndex())
}
