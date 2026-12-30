const $ = (id) => document.getElementById(id),
  cv = $('map'),
  c = cv.getContext('2d'),
  ds = data.districts
const num = (n) => n.toLocaleString('en-GB'),
  esc = (s) =>
    String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
function shape(rings, closed = true) {
  let p = new Path2D(),
    l = Infinity,
    r = -l,
    t = l,
    b = r
  for (const ring of rings) {
    for (const [j, [x, y]] of ring.entries()) {
      if (j === 0) p.moveTo(x, y)
      else p.lineTo(x, y)
      l = Math.min(x, l)
      r = Math.max(x, r)
      t = Math.min(t, y)
      b = Math.max(b, y)
    }
    if (closed) p.closePath()
  }
  return { p, l, r, t, b }
}
for (const d of ds) Object.assign(d, shape(d.rings))
const byId = Object.fromEntries(ds.map((d) => [d.id, d]))
// A survey footprint remains discoverable by ID even without an imported outline.
const houses = data.records.map(([id, block, name, uses, source, evidence, rings, progress]) => ({
  id,
  block,
  name,
  labels: uses.length ? uses : ['unknown'],
  source,
  evidence,
  progress,
  ...(rings ? shape(rings) : {}),
}))
const footprints = new Map(houses.map((g) => [g.id, g]))
const roads = data.roads.map(([type, name, pts]) => ({ type, name, pts, ...shape([pts], false) }))
const water = data.water.map((g) => shape(g)),
  outer = shape(ds.flatMap((d) => d.rings))
const palette = [
  '#becbe5',
  '#edc096',
  '#a7d7cd',
  '#d1bfdf',
  '#e5a6a3',
  '#a4c9df',
  '#c0d8a7',
  '#edcf7b',
  '#b2bbdd',
]
const blocks = data.blocks.map((g, i) => ({ ...g, ...shape(g.rings), col: palette[i % palette.length] }))
const useOf = (g) => data.uses[g.use]
const useName = (label) => data.uses[label]?.[0] || 'Unconfirmed'
const entities = [...blocks, ...ds],
  ids = new Map(entities.map((g) => [g.id, g]))
for (const g of blocks) g.members = []
for (const house of houses) ids.get(house.block).members.push(house)
const count = (n) => num(Number(n)) + (Number(n) === 1 ? ' footprint' : ' footprints')
const swatch = (colour) => '<span class="chip" style="background:' + esc(colour) + '"></span>'
$('totals').textContent = ds.length + ' districts · ' + num(blocks.length) + ' blocks · ' + count(houses.length)
let x = 0,
  y = 0,
  k = 0,
  w,
  h,
  selected = null,
  house = null,
  pending = false,
  home = true,
  mode = 'use'
const dpr = Math.min(devicePixelRatio || 1, 2),
  pos = (a, b) => [w / 2 + (a - x) * k, h / 2 + (b - y) * k],
  world = (a, b) => [(a - w / 2) / k + x, (b - h / 2) / k + y]
function redraw() {
  if (!pending) {
    pending = true
    requestAnimationFrame(draw)
  }
}
function fit(g) {
  x = (g.l + g.r) / 2
  y = (g.t + g.b) / 2
  const extra = g === outer ? 1.04 : 1.18
  k = Math.min(14, Math.min((w - 26) / (g.r - g.l), (h - 35) / (g.b - g.t)) / extra)
  home = g === outer
  redraw()
}
function resize() {
  w = cv.clientWidth
  h = cv.clientHeight
  cv.width = w * dpr
  cv.height = h * dpr
  if (home || !k) fit(outer)
  redraw()
}
function zoom(f, u = w / 2, v = h / 2) {
  const [a, b] = world(u, v)
  k = Math.min(14, Math.max(0.013, k * f))
  home = false
  x = a - (u - w / 2) / k
  y = b - (v - h / 2) / k
  redraw()
}
function draw() {
  pending = false
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.clearRect(0, 0, w, h)
  c.save()
  c.translate(w / 2, h / 2)
  c.scale(k, k)
  c.translate(-x, -y)
  c.lineJoin = c.lineCap = 'round'
  const [l, t] = world(0, 0),
    [r, b] = world(w, h)
  const vis = (g) => g.r >= l && g.l <= r && g.b >= t && g.t <= b
  function fill(g, col) {
    c.fillStyle = col
    c.fill(g.p, 'evenodd')
  }
  function line(p, col, width) {
    c.strokeStyle = col
    c.lineWidth = width / k
    c.stroke(p)
  }
  fill(outer, '#f9f7ee')
  if (mode === 'district') for (const d of ds) fill(d, d.col)
  for (const g of blocks)
    if (vis(g)) {
      if (mode !== 'district') fill(g, mode === 'use' ? useOf(g)[1] : g.col)
      if ($('outlines').checked) line(g.p, '#ffffffcb', k < 0.18 ? 0.72 : 1.3)
    }
  for (const g of water) if (vis(g)) fill(g, '#75b9da')
  for (const g of roads)
    if (vis(g)) {
      if (g.type === 'water' || g.type === 'stream')
        line(g.p, '#519dca', Math.max(1.1, (g.type === 'stream' ? 2 : 7) * k))
      else if (g.type === 'rail') line(g.p, '#5c696caa', Math.max(0.72, k * 1.4))
      else if (g.type === 'road' || k > (g.type === 'service' ? 0.32 : 0.105))
        line(g.p, '#ffffffcb', Math.max(0.85, (g.type === 'road' ? 6 : g.type === 'service' ? 2.8 : 4.8) * k))
    }
  if (k > 0.14) for (const g of houses) if (g.p && vis(g)) fill(g, k > 0.32 ? '#394d4e65' : '#38525246')
  if (selected && !selected.district) for (const d of ds) if (d !== selected) fill(d, '#f3f6f1ab')
  if ($('outlines').checked) {
    for (const d of ds) line(d.p, '#fffff8', 4.2)
    for (const d of ds) line(d.p, '#284944', 1.65)
  }
  if (selected) {
    if (selected.district) fill(selected, '#ffe2a250')
    line(selected.p, '#ffffffdc', 5)
    line(selected.p, selected.district ? '#8a390b' : '#075d50', 3)
  }
  if (house?.p) {
    fill(house, '#12473990')
    line(house.p, 'white', 4)
    line(house.p, '#074138', 2)
  }
  c.restore()
  const occupied = [
    [0, 0, 56, 139],
    [w - 115, h - 47, w, h],
  ]
  const free = (a, b, u, v) =>
    a > 3 &&
    b > 4 &&
    u < w - 3 &&
    v < h - 3 &&
    !occupied.some(([i, j, m, n]) => i < u && m > a && j < v && n > b)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.lineJoin = 'round'
  function label(lines, a, b, font, dy, color = '#143533', pad = 3) {
    c.font = font
    const rx = Math.max(...lines.map((s) => c.measureText(s).width)) / 2 + pad,
      ry = (dy * lines.length) / 2 + pad
    if (!free(a - rx, b - ry, a + rx, b + ry)) return false
    occupied.push([a - rx, b - ry, a + rx, b + ry])
    c.lineWidth = 3.7
    c.strokeStyle = '#fffffff0'
    c.fillStyle = color
    lines.forEach((s, i) => {
      const z = b + (i - (lines.length - 1) / 2) * dy
      c.strokeText(s, a, z)
      c.fillText(s, a, z)
    })
    return true
  }
  if ($('labels').checked) {
    for (const d of ds) {
      const [u, v] = pos(...d.pt),
        big = k > 0.103
      if (k > 0.65) continue
      const sz = big ? 15 : k > 0.07 ? 13 : 11
      const col = selected && !selected.district && selected !== d ? '#586967' : '#143533'
      const lines = [d.id + ' · ' + d.label[0], ...d.label.slice(1)]
      if (k >= 0.054 && label(lines, u, v, '650 ' + sz + 'px system-ui', sz + 2, col)) continue
      label([d.id], u, v, 'bold 12px system-ui', 13, col, 1)
    }
    const seen = new Set()
    // Prefer a visible segment near the middle of the viewport, even on long straight roads.
    if (k > 0.28) {
      const best = new Map()
      for (const g of roads)
        if (g.name && vis(g) && g.name.length < 35 && !/^\d+$/.test(g.name)) {
          for (let j = 1; j < g.pts.length; j++) {
            const [x0, y0] = g.pts[j - 1],
              dx = g.pts[j][0] - x0,
              dy = g.pts[j][1] - y0
            const t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1)))
            const [u, v] = pos(x0 + t * dx, y0 + t * dy)
            const score = Math.hypot(u - w / 2, v - h / 2) + (g.type === 'service' ? 100 : 0)
            if (!best.has(g.name) || best.get(g.name).score > score) best.set(g.name, { u, v, score })
          }
        }
      for (const [n, { u, v }] of [...best].sort((a, b) => a[1].score - b[1].score))
        if (label([n], u, v - 12, '12px system-ui', 14, '#354b4b')) seen.add(n)
    }
    if (k > 0.19)
      for (const [n, a, b] of data.places) {
        if (a < l || a > r || b < t || b > y + h / 2 / k || seen.has(n)) continue
        if (label([n], ...pos(a, b), '600 12px system-ui', 15)) seen.add(n)
      }
  }
  const m = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].filter((a) => a * k <= 88).at(-1) || 1,
    len = m * k
  c.fillStyle = '#fffffff2'
  c.fillRect(w - 26 - len, h - 42, len + 20, 34)
  c.fillStyle = '#153b38'
  c.fillRect(w - 16 - len, h - 17, len, 2)
  c.font = '11px system-ui'
  c.fillText(m >= 1000 ? m / 1000 + ' km' : m + ' m', w - 16 - len / 2, h - 29)
}
// Break ties at shared edges by block ID, independently of colour or draw order.
const hitOrder = blocks.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
function hit(u, v, detail = false) {
  const [a, b] = world(u, v)
  c.save()
  c.resetTransform()
  const covers = (g) =>
    g.p && a >= g.l && a <= g.r && b >= g.t && b <= g.b && c.isPointInPath(g.p, a, b, 'evenodd')
  const block = hitOrder.find(covers)
  const target = detail && block && k > 0.14 ? block.members.find(covers) || block : block || ds.find(covers)
  c.restore()
  return target
}
function legend(district) {
  const totals = new Map()
  if (!district)
    for (const [key, [name, col]] of Object.entries(data.uses)) totals.set(key, { name, col, n: 0, feet: 0 })
  for (const g of blocks) {
    if (district && g.district !== district) continue
    const [name, col] = useOf(g)
    if (!totals.has(g.use)) totals.set(g.use, { name, col, n: 0, feet: 0 })
    const t = totals.get(g.use)
    t.n++
    t.feet += Number(g.footprints)
  }
  $('list').innerHTML = [...totals]
    .sort((a, b) => b[1].n - a[1].n)
    .map(
      ([key, t]) => `<div class="line" aria-current="${key === selected?.use}">
      <span>${swatch(t.col)}${esc(t.name)}</span><span>${num(t.n)}</span><span>${num(t.feet)}</span></div>`
    )
    .join('')
}
function coverage(g) {
  const t = data.coverage[g?.id ?? 'all']
  if (!t.game) return t.survey ? '<small>All footprints here are survey only.</small>' : ''
  const scope = !g ? 'Citywide' : g.district ? 'Block' : 'District'
  const ratio = (n) => num(n) + ' / ' + num(t.game)
  return `<div class="summary">
    <div class="tag">${scope} · game footprints</div>
    <dl class="uses">
      <dt>Dedicated modules</dt><dd>${ratio(t.modules)}</dd>
      <dt>Matched photos</dt><dd>${ratio(t.matched)}</dd>
      <dt>Assessed</dt><dd>${ratio(t.assessed)}</dd>
      <dt>Verified exteriors</dt><dd>${ratio(t.verified)}</dd>
    </dl>
    ${t.survey ? '<small>Excluded from coverage · ' + count(t.survey) + ' (survey only)</small>' : ''}
  </div>`
}
function breakdown(g) {
  if (!g.members.length) return ''
  const totals = new Map()
  let multiple = 0
  for (const member of g.members) {
    if (member.labels.length > 1) multiple++
    for (const key of member.labels) totals.set(key, (totals.get(key) || 0) + 1)
  }
  const lines = [...totals]
    .sort((a, b) => b[1] - a[1])
    .map(([key, n]) => '<dt>' + esc(useName(key)) + '</dt><dd>' + num(n) + '</dd>')
    .join('')
  return (
    '<div class="summary"><div class="tag">Mapped and inferred footprint uses</div><dl class="uses">' +
    lines +
    '</dl>' +
    (multiple
      ? '<small>' +
        count(multiple) +
        (multiple === 1 ? ' has' : ' have') +
        ' multiple uses. Each use counts once per footprint.</small>'
      : '') +
    '</div>'
  )
}
function link(href, text) {
  return `<a target="_blank" rel="noopener" href="${esc(href)}">${esc(text)}</a>`
}
function reservation(block, feature) {
  const id = feature?.id || block.id
  const repo = 'https://github.com/jizhang495/camwalk/'
  const search = encodeURIComponent(`is:open "${id}"`)
  const links = [link(repo + 'issues?q=' + search, 'Issues'), link(repo + 'pulls?q=' + search, 'Pull requests')]
  if (feature) {
    const title = [block.id, feature.name || block.name, id].join(' · ')
    const body =
      [block.district, block.name, block.id].join(' · ') +
      `\nEditing ${id}\n\nPlanned work\n\nNeighbours to check\n`
    links.push(link(repo + 'issues/new?' + new URLSearchParams({ title, body }), 'Draft reservation'))
  }
  return `<small>${links.join(' · ')}</small>`
}
function buildingProgress([dedicated, measured, siteRecord, evidence, assessment]) {
  const source = {
    'camera-matched': 'Camera-matched photo',
    sourced: 'Source linked',
    missing: 'No linked evidence',
  }
  const rating = (key) => {
    const value = assessment?.[key]
    return value ? esc(value[0].toUpperCase() + value.slice(1)) : 'Unassessed'
  }
  return `<dl class="uses">
    <dt>Model</dt><dd>${dedicated ? 'Dedicated module' : 'No dedicated module'}</dd>
    <dt>LiDAR height</dt><dd>${measured ? 'Available' : 'Unavailable'}</dd>
    <dt>Site record</dt><dd>${siteRecord ? 'Present' : 'None'}</dd>
    <dt>Evidence</dt><dd>${source[evidence]}</dd>
    <dt>Exterior</dt><dd>${rating('exterior')}</dd>
    <dt>Interior</dt><dd>${rating('interior')}</dd>
    <dt>Materials</dt><dd>${rating('materials')}</dd>
    <dt>Priority</dt><dd>${rating('priority')}</dd>
  </dl>`
}
function building(g) {
  const type = g.id.startsWith('w') ? 'way' : 'relation'
  const osm = 'https://www.openstreetmap.org/' + type + '/' + g.id.slice(1).split('.')[0]
  return `<div class="focus">
    <div class="tag">${esc(g.id)}</div>
    ${g.name ? '<strong>' + esc(g.name) + '</strong><br>' : ''}
    ${g.labels.map((key) => esc(useName(key))).join(' · ')}
    ${g.evidence ? '<small>' + esc(g.evidence) + '</small>' : ''}
    <small>${g.source === 'survey' ? 'Survey only' : 'Game footprint'} · ${link(osm, 'OpenStreetMap')}</small>
    ${g.progress ? buildingProgress(g.progress) : ''}
    ${g.p ? '' : '<small>Showing the parent block. No outline loaded for this footprint.</small>'}
  </div>`
}
function description(g) {
  const d = byId[g.district]
  const [use, col] = useOf(g)
  return `<div class="tag">${swatch(col)}${esc(g.id)} · ${esc(use)}</div><h2>${esc(g.name || use)}</h2>
    <small>${count(g.footprints)} · ${g.hectares.toFixed(2)} ha</small>
    <small><a href="#${esc(d.id)}">${esc(d.id)} · ${esc(d.name)}</a></small>
    ${house ? building(house) : ''}
    ${reservation(g, house)}
    ${g.description ? '<p>' + esc(g.description) + '</p>' : ''}
    ${g.review ? '<p class="review"><strong>Needs review</strong> · ' + esc(g.review) + '</p>' : ''}`
}
function select(g, fly = false, hash = g?.id || '') {
  house = g?.block ? g : null
  if (house) g = ids.get(house.block)
  selected = g
  $('tip').hidden = true
  const b = g?.district
  const intro =
    '<div class="tag">Contributor map</div><h2>Explore the blocks</h2><p>Click a block for its primary use and district. Zoom in and click a building to see its own uses. Try <a href="#barton">Barton Road</a> or <a href="#D01">City Centre</a>.</p>'
  let details = intro
  if (b) details = description(g)
  else if (g)
    details = `<div class="tag">${esc(g.id)} · ${(g.hectares / 100).toFixed(2)} km²</div>
         <h2>${esc(g.name)}</h2>
         <small>${blocks.filter((u) => u.district === g.id).length} blocks · ${count(g.footprints)}</small>
         <p>${esc(g.note)}</p>`
  details += coverage(g)
  if (b) details += breakdown(g)
  if (g) {
    details += `<div class="row"><button id="fit">Fit ${b ? 'block' : 'district'}</button>
      <button id="back">Full map</button></div>`
  }
  $('panel').innerHTML = details
  if (b && g.members.length) {
    const selectMember = document.createElement('select')
    selectMember.setAttribute('aria-label', 'Find a footprint in this block')
    selectMember.add(new Option('Select a footprint…', ''))
    for (const m of g.members)
      selectMember.add(
        new Option([m.id, m.name, m.source === 'survey' ? 'Survey only' : ''].filter(Boolean).join(' · '), m.id)
      )
    selectMember.value = house?.id || ''
    selectMember.onchange = () => select(footprints.get(selectMember.value) || g, true)
    $('panel').insertBefore(selectMember, $('panel').querySelector('.summary,.row'))
  }
  if (g) {
    $('fit').onclick = () => fit(g)
    $('back').onclick = reset
  }
  legend(g && !b ? g.id : null)
  $('q').value = ''
  $('matches').replaceChildren()
  if (fly) fit(house?.p ? house : g || outer)
  document.querySelector('aside').scrollTop = 0
  try {
    history.replaceState(null, '', location.href.split('#')[0] + (hash ? '#' + hash : ''))
  } catch {}
  redraw()
}
function reset() {
  select(null, true)
}
const normal = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '')
const index = [...entities, ...houses].map((g) => ({ g, id: normal(g.id), name: normal(g.name) }))
function search() {
  const raw = $('q').value.trim(),
    q = normal(raw)
  const key = raw.toUpperCase()
  const exact = footprints.get(raw.toLowerCase()) || ids.get(data.aliases[key] || key)
  const output = $('matches')
  output.replaceChildren()
  if (!q) return
  const priority = (r) =>
    r.id === q ? 0 : r.name === q ? 1 : r.id.startsWith(q) ? 2 : r.name.startsWith(q) ? 3 : 4
  // A missing part such as w13660466.2 must never select w136604662.
  const rows = exact
    ? [{ g: exact }]
    : /^[wr]\d[\d.]*$/i.test(raw)
      ? []
      : index.filter((r) => r.id.startsWith(q) || r.name.includes(q)).sort((a, b) => priority(a) - priority(b))
  for (const { g } of rows.slice(0, 20)) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.innerHTML =
      '<strong>' +
      esc(g.id) +
      '</strong><span>' +
      esc(g.name || (g.block ? ids.get(g.block).name : '')) +
      '</span>'
    btn.onclick = () => {
      select(g, true)
      cv.focus({ preventScroll: true })
      cv.scrollIntoView({ block: 'nearest' })
    }
    output.append(btn)
  }
  if (!rows.length) output.innerHTML = '<small>No matching block, district or building.</small>'
}
$('q').oninput = search
$('search').onsubmit = (e) => {
  e.preventDefault()
  search()
  $('matches').querySelector('button')?.click()
}
const colours = document.querySelectorAll('[data-colour]')
for (const btn of colours)
  btn.onclick = () => {
    mode = btn.dataset.colour
    for (const option of colours) option.setAttribute('aria-pressed', String(option === btn))
    redraw()
  }
for (const s of ['outlines', 'labels']) $(s).onchange = redraw
$('all').onclick = reset
$('plus').onclick = () => zoom(1.65)
$('minus').onclick = () => zoom(1 / 1.65)
cv.onwheel = (e) => {
  e.preventDefault()
  $('tip').hidden = true
  zoom(Math.exp(-Math.max(-300, Math.min(300, e.deltaY)) * 0.0026), e.offsetX, e.offsetY)
}
const ptr = new Map()
let moved = false
cv.onpointerdown = (e) => {
  cv.setPointerCapture(e.pointerId)
  ptr.set(e.pointerId, [e.offsetX, e.offsetY])
  $('tip').hidden = true
  moved = ptr.size > 1
}
cv.onpointermove = (e) => {
  const u = e.offsetX,
    v = e.offsetY,
    prev = ptr.get(e.pointerId)
  if (!prev) {
    if (e.pointerType !== 'mouse') return
    const d = hit(u, v),
      tt = $('tip')
    tt.hidden = !d
    if (d) {
      tt.textContent =
        d.id + ' · ' + d.name + '\n' + (d.district ? useOf(d)[0] + ' · ' : '') + count(d.footprints)
      tt.style.left = Math.max(1, Math.min(u + 12, w - tt.offsetWidth - 5)) + 'px'
      tt.style.top = Math.max(1, Math.min(v + 12, h - tt.offsetHeight - 5)) + 'px'
    }
    return
  }
  const [a, b] = prev
  if (!moved && Math.hypot(u - a, v - b) < 4) return
  moved = true
  home = false
  if (ptr.size === 1) {
    x -= (u - a) / k
    y -= (v - b) / k
    redraw()
  } else {
    const [i, j] = Array.from(ptr.entries()).find((r) => r[0] !== e.pointerId)[1]
    zoom(Math.hypot(u - i, v - j) / Math.max(1, Math.hypot(a - i, b - j)), (u + i) / 2, (v + j) / 2)
  }
  ptr.set(e.pointerId, [u, v])
}
cv.onpointerup = (e) => {
  ptr.delete(e.pointerId)
  if (!moved && !ptr.size) {
    select(hit(e.offsetX, e.offsetY, true) || null)
  }
}
cv.onpointercancel = (e) => ptr.delete(e.pointerId)
cv.onpointerleave = () => {
  $('tip').hidden = true
}
cv.ondblclick = (e) => zoom(1.8, e.offsetX, e.offsetY)
cv.onkeydown = (e) => {
  if (e.key === 'Home' || e.key === 'Escape') reset()
  else if (e.key === '+' || e.key === '=') zoom(1.6)
  else if (e.key === '-') zoom(1 / 1.6)
  else return
  e.preventDefault()
}
function init() {
  const requested = location.hash.slice(1),
    id = data.aliases[requested] || requested
  if (id === 'barton') {
    x = -535
    y = 837
    k = Math.min(w, h * 1.6) / 430
    home = false
    select(null, false, id)
  } else if (footprints.has(id)) select(footprints.get(id), true)
  else if (ids.has(id)) select(ids.get(id), true)
  else reset()
}
resize()
new ResizeObserver(resize).observe(cv)
init()
window.addEventListener('hashchange', init)
