(function () {
  'use strict';

  const data = window.TRIP_DATA;
  if (!data || !window.L) {
    document.body.innerHTML = '<p style="padding:2rem;font-family:system-ui">No se ha podido cargar el mapa. Comprueba la conexión e inténtalo de nuevo.</p>';
    return;
  }

  const { days, locations } = data;
  const state = { screen: 'overview', overviewDay: 'all', day: 1, plan: 'A', showAlternatives: false };
  const routeCache = new Map();
  const overviewRouteLayers = new Map();
  let overviewMap;
  let overviewMarkers;
  let overviewAltMarkers;
  let planMap;
  let planLayers;
  let planRequestToken = 0;

  const el = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  function markerIcon(label, color, options = {}) {
    const classes = ['trip-marker'];
    if (options.alt) classes.push('alt');
    if (options.home) classes.push('home');
    return L.divIcon({
      className: '',
      html: `<div class="${classes.join(' ')}" style="--marker-color:${escapeHtml(color)}"><span>${escapeHtml(label)}</span></div>`,
      iconSize: [36, 36],
      iconAnchor: [15, 32],
      popupAnchor: [2, -30]
    });
  }

  function popupHtml(location) {
    const mapUrl = `https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lng}#map=16/${location.lat}/${location.lng}`;
    const image = location.image
      ? `<img src="${escapeHtml(location.image)}" alt="${escapeHtml(location.name)}" loading="lazy" onerror="this.remove()">`
      : '';
    const info = location.info
      ? `<a href="${escapeHtml(location.info)}" target="_blank" rel="noopener noreferrer">Información ↗</a>`
      : '';
    return `<div class="popup-card">${image}<div class="popup-body"><h3>${escapeHtml(location.name)}</h3><p>${escapeHtml(location.description)}</p><div class="popup-links"><a href="${mapUrl}" target="_blank" rel="noopener noreferrer">Mapa ↗</a>${info}</div></div></div>`;
  }

  function addLocationMarker(group, id, label, color, options = {}) {
    const location = locations[id];
    if (!location) return null;
    const marker = L.marker([location.lat, location.lng], {
      icon: markerIcon(label, color, { ...options, home: id === 'quinta' }),
      title: location.name,
      alt: location.name
    }).bindPopup(popupHtml(location), { maxWidth: 300 });
    marker.addTo(group);
    const markerElement = marker.getElement();
    if (markerElement) {
      markerElement.setAttribute('aria-label', location.name);
      markerElement.setAttribute('title', location.name);
    }
    return marker;
  }

  function mapTiles(map) {
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
    }).addTo(map);
  }

  function routeKey(ids) { return ids.join('|'); }

  async function fetchRoute(ids) {
    const valid = ids.filter((id) => locations[id]);
    const key = routeKey(valid);
    if (routeCache.has(key)) return routeCache.get(key);
    if (valid.length < 2) throw new Error('Ruta insuficiente');
    const coordinates = valid.map((id) => `${locations[id].lng},${locations[id].lat}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`;
    const promise = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`OSRM ${response.status}`);
        return response.json();
      })
      .then((result) => {
        if (!result.routes || !result.routes[0]) throw new Error('OSRM sin ruta');
        return result.routes[0];
      });
    routeCache.set(key, promise);
    try {
      return await promise;
    } catch (error) {
      routeCache.delete(key);
      throw error;
    }
  }

  function fallbackLine(ids) {
    return ids.filter((id) => locations[id]).map((id) => [locations[id].lat, locations[id].lng]);
  }

  function formatDistance(metres) {
    return metres >= 10000 ? `${Math.round(metres / 1000)} km` : `${(metres / 1000).toFixed(1).replace('.', ',')} km`;
  }

  function formatDuration(seconds) {
    const minutes = Math.round(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return hours ? `${hours} h ${rest ? `${rest} min` : ''}`.trim() : `${minutes} min`;
  }

  function allPlanAStopIds(day) {
    return day.plans[0].stopIds;
  }

  function initOverview() {
    overviewMap = L.map('overview-map', { zoomControl: true, scrollWheelZoom: false }).setView([41.92, -8.46], 9);
    mapTiles(overviewMap);
    overviewMarkers = L.layerGroup().addTo(overviewMap);
    overviewAltMarkers = L.layerGroup().addTo(overviewMap);

    const filter = el('overview-day-filter');
    filter.innerHTML = `<button type="button" class="day-chip is-active" data-day="all" aria-pressed="true">Todo</button>` + days.map((day) =>
      `<button type="button" class="day-chip" data-day="${day.id}" style="--chip-color:${day.color}" aria-pressed="false">${escapeHtml(day.short)}</button>`
    ).join('');
    filter.addEventListener('click', (event) => {
      const button = event.target.closest('[data-day]');
      if (!button) return;
      state.overviewDay = button.dataset.day;
      renderOverview();
    });

    el('overview-alternatives-toggle').addEventListener('change', (event) => {
      state.showAlternatives = event.target.checked;
      renderOverviewMarkers();
    });

    renderOverview();
  }

  function selectedOverviewDays() {
    return state.overviewDay === 'all' ? days : days.filter((day) => String(day.id) === String(state.overviewDay));
  }

  function renderOverview() {
    document.querySelectorAll('#overview-day-filter [data-day]').forEach((button) => {
      const active = button.dataset.day === String(state.overviewDay);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderOverviewMarkers();
    renderOverviewSummary();
    renderOverviewRoutes();
  }

  function renderOverviewMarkers() {
    overviewMarkers.clearLayers();
    overviewAltMarkers.clearLayers();
    const visibleDays = selectedOverviewDays();
    const added = new Set();
    const altAdded = new Set();

    visibleDays.forEach((day) => {
      const main = day.plans[0];
      main.stopIds.forEach((id) => {
        if (added.has(id)) return;
        added.add(id);
        addLocationMarker(overviewMarkers, id, id === 'quinta' ? '⌂' : String(day.id), day.color);
      });
      if (!state.showAlternatives) return;
      day.plans.slice(1).forEach((plan) => {
        plan.stopIds.forEach((id) => {
          if (added.has(id) || altAdded.has(id)) return;
          altAdded.add(id);
          addLocationMarker(overviewAltMarkers, id, plan.id, day.color, { alt: true });
        });
      });
    });

    const bounds = [];
    [...added, ...(state.showAlternatives ? altAdded : [])].forEach((id) => {
      if (locations[id]) bounds.push([locations[id].lat, locations[id].lng]);
    });
    if (bounds.length) overviewMap.fitBounds(bounds, { padding: [34, 34], maxZoom: state.overviewDay === 'all' ? 9 : 11 });
  }

  async function renderOverviewRoutes() {
    overviewRouteLayers.forEach((layer) => overviewMap.removeLayer(layer));
    overviewRouteLayers.clear();
    const visibleDays = selectedOverviewDays();
    await Promise.all(visibleDays.map(async (day) => {
      const ids = day.plans[0].driveRoute;
      try {
        const route = await fetchRoute(ids);
        if (!selectedOverviewDays().some((item) => item.id === day.id)) return;
        const layer = L.geoJSON(route.geometry, { style: { color: day.color, weight: 5, opacity: .78 } }).addTo(overviewMap);
        overviewRouteLayers.set(day.id, layer);
      } catch (_) {
        const layer = L.polyline(fallbackLine(ids), { color: day.color, weight: 4, opacity: .65, dashArray: '8 8' }).addTo(overviewMap);
        overviewRouteLayers.set(day.id, layer);
      }
    }));
    renderOverviewLegend();
  }

  function renderOverviewLegend() {
    const visibleDays = selectedOverviewDays();
    el('overview-legend').innerHTML = visibleDays.map((day) =>
      `<span class="legend-item"><span class="legend-line" style="--legend-color:${day.color}"></span>${escapeHtml(day.short)}</span>`
    ).join('') + (state.showAlternatives ? '<span class="legend-item"><span class="legend-line alt"></span>Alternativa</span>' : '');
  }

  function renderOverviewSummary() {
    const node = el('overview-summary');
    if (state.overviewDay === 'all') {
      node.style.setProperty('--summary-color', '#1f6f54');
      node.innerHTML = `
        <p class="summary-date">18–22 de agosto · 4 noches</p>
        <h2>${escapeHtml(data.overview.title)}</h2>
        <p class="summary-copy">${escapeHtml(data.overview.subtitle)}</p>
        <div class="summary-metrics">${data.overview.metrics.map((metric) => `<span class="metric">${escapeHtml(metric)}</span>`).join('')}</div>
        <ol class="summary-stops">${days.map((day) => `<li><span><strong>${escapeHtml(day.short)}</strong><br>${escapeHtml(day.plans[0].title)}</span></li>`).join('')}</ol>
        <div class="summary-alt"><strong>Las alternativas ya no son “más de lo mismo”</strong><p>Cada día incluye tres planes que responden a problemas distintos: calor, lluvia, cansancio o falta de interés.</p><button type="button" class="primary-action" data-go-planner>Comparar los 20 planes</button></div>`;
    } else {
      const day = days.find((item) => String(item.id) === String(state.overviewDay));
      const plan = day.plans[0];
      node.style.setProperty('--summary-color', day.color);
      node.innerHTML = `
        <p class="summary-date">${escapeHtml(day.date)} · Plan A</p>
        <h2>${escapeHtml(plan.title)}</h2>
        <p class="summary-copy">${escapeHtml(plan.summary)}</p>
        <div class="summary-metrics"><span class="metric">${escapeHtml(plan.facts.drive)}</span><span class="metric">${escapeHtml(plan.facts.walk)}</span><span class="metric">${escapeHtml(plan.facts.pace)}</span></div>
        <ol class="summary-stops">${plan.stopIds.filter((id) => id !== 'quinta').map((id) => `<li><span>${escapeHtml(locations[id].name)}</span></li>`).join('')}</ol>
        <div class="summary-alt"><strong>También hay B, C y D</strong><p>${plan.practical[0] ? escapeHtml(plan.practical[0][1]) : 'Compara las alternativas según el día.'}</p><button type="button" class="primary-action" data-go-planner data-day-target="${day.id}">Ver alternativas del día</button></div>`;
    }
  }

  function initPlanner() {
    const daySelect = el('day-select');
    const planSelect = el('plan-select');
    daySelect.innerHTML = days.map((day) => `<option value="${day.id}">${escapeHtml(day.date)}</option>`).join('');
    daySelect.addEventListener('change', () => {
      state.day = Number(daySelect.value);
      state.plan = 'A';
      populatePlanSelect();
      renderPlan();
    });
    planSelect.addEventListener('change', () => {
      state.plan = planSelect.value;
      renderPlan();
    });

    planMap = L.map('plan-map', { zoomControl: true, scrollWheelZoom: false }).setView([41.9, -8.45], 9);
    mapTiles(planMap);
    planLayers = L.layerGroup().addTo(planMap);
    populatePlanSelect();
    renderPlan();
  }

  function currentDay() { return days.find((day) => day.id === Number(state.day)); }
  function currentPlan() { return currentDay().plans.find((plan) => plan.id === state.plan) || currentDay().plans[0]; }

  function populatePlanSelect() {
    const day = currentDay();
    el('day-select').value = String(day.id);
    el('plan-select').innerHTML = day.plans.map((plan) =>
      `<option value="${plan.id}">Plan ${plan.id} · ${escapeHtml(plan.title)}</option>`
    ).join('');
    el('plan-select').value = state.plan;
  }

  function renderPlan() {
    const day = currentDay();
    const plan = currentPlan();
    state.plan = plan.id;
    el('day-select').value = String(day.id);
    el('plan-select').value = plan.id;
    el('situation-strip').innerHTML = `<span class="situation-label">Elegidlo si hay:</span>${plan.solves.map((item) => `<span class="situation-tag">${escapeHtml(item)}</span>`).join('')}`;
    el('plan-hero').innerHTML = `
      <div><div class="plan-kicker"><span class="plan-letter">${escapeHtml(plan.id)}</span><span class="plan-type">${escapeHtml(plan.type)} · ${escapeHtml(day.date)}</span></div><h2>${escapeHtml(plan.title)}</h2><p class="plan-summary">${escapeHtml(plan.summary)}</p></div>
      <div class="plan-facts"><div class="fact"><span>Coche</span><strong>${escapeHtml(plan.facts.drive)}</strong></div><div class="fact"><span>A pie</span><strong>${escapeHtml(plan.facts.walk)}</strong></div><div class="fact"><span>Ritmo</span><strong>${escapeHtml(plan.facts.pace)}</strong></div><div class="fact"><span>Reserva</span><strong>${escapeHtml(plan.facts.reserve)}</strong></div></div>`;
    el('plan-timeline').innerHTML = plan.schedule.map(([time, title, copy]) => `
      <li class="timeline-item"><time class="timeline-time">${escapeHtml(time)}</time><span class="timeline-dot" aria-hidden="true"></span><div class="timeline-content"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></div></li>`).join('');
    el('practical-grid').innerHTML = plan.practical.map(([title, copy], index) => `
      <div class="practical-item ${/punto débil|riesgo|condición/i.test(title) ? 'warning' : ''}"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(copy)}</p></div>`).join('');
    renderTrail(plan);
    renderPlanLinks(plan);
    renderPlanMap(day, plan);
    if (state.screen === 'planner') {
      history.replaceState(null, '', `#planes-dia-${day.id}-plan-${plan.id.toLowerCase()}`);
    }
  }

  function renderTrail(plan) {
    const section = el('trail-section');
    if (!plan.trail) {
      section.hidden = true;
      el('trail-detail').innerHTML = '';
      return;
    }
    section.hidden = false;
    el('trail-detail').innerHTML = `<div class="trail-card"><strong>${escapeHtml(plan.trail.name)}</strong><div class="trail-stats">${plan.trail.stats.map((stat) => `<span>${escapeHtml(stat)}</span>`).join('')}</div><p>${escapeHtml(plan.trail.note)}</p><a class="link-button" href="${escapeHtml(plan.trail.url)}" target="_blank" rel="noopener noreferrer">Abrir ruta ↗</a></div>`;
  }

  function renderPlanLinks(plan) {
    el('plan-links').innerHTML = `<span>Fuentes y enlaces:</span>${plan.links.map((link) => `<a class="secondary-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`).join('')}`;
  }

  async function renderPlanMap(day, plan) {
    const token = ++planRequestToken;
    planLayers.clearLayers();
    el('route-live').textContent = 'Calculando trayecto…';
    plan.stopIds.forEach((id, index) => addLocationMarker(planLayers, id, id === 'quinta' ? '⌂' : String(index + 1), day.color));

    if (plan.walkLine) {
      L.polyline(plan.walkLine, { color: '#1f6f54', weight: 5, opacity: .9, dashArray: '5 7' })
        .bindTooltip('Paseo sugerido · trazado orientativo')
        .addTo(planLayers);
    }
    if (plan.ferryLine) {
      L.polyline(plan.ferryLine, { color: '#3478c5', weight: 4, opacity: .85, dashArray: '10 8' })
        .bindTooltip('Trayecto en ferry · orientativo')
        .addTo(planLayers);
    }

    const bounds = plan.stopIds.filter((id) => locations[id]).map((id) => [locations[id].lat, locations[id].lng]);
    if (bounds.length) planMap.fitBounds(bounds, { padding: [38, 38], maxZoom: 11 });
    el('map-note').textContent = plan.walkLine
      ? 'La línea verde discontinua representa un paseo orientativo, no sustituye la señalización ni un track oficial.'
      : plan.ferryLine
        ? 'La línea azul discontinua representa el ferry. La ruta de carretera solo incluye los tramos en coche.'
        : 'La ruta por carretera se calcula con OSRM; los horarios del plan incluyen tiempo adicional para aparcar y visitar.';

    try {
      const route = await fetchRoute(plan.driveRoute);
      if (token !== planRequestToken) return;
      L.geoJSON(route.geometry, { style: { color: day.color, weight: 6, opacity: .8 } }).addTo(planLayers);
      el('route-live').textContent = `${formatDistance(route.distance)} · ${formatDuration(route.duration)} de conducción estimada`;
    } catch (_) {
      if (token !== planRequestToken) return;
      L.polyline(fallbackLine(plan.driveRoute), { color: day.color, weight: 5, opacity: .65, dashArray: '9 8' }).addTo(planLayers);
      el('route-live').textContent = `${plan.facts.drive} · estimación del plan`;
      el('map-note').textContent += ' OSRM no respondió; se muestra una unión orientativa entre paradas.';
    }
  }

  function showScreen(screen, options = {}) {
    state.screen = screen;
    document.querySelectorAll('[data-screen-panel]').forEach((panel) => {
      const active = panel.dataset.screenPanel === screen;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    document.querySelectorAll('[data-screen]').forEach((button) => {
      const active = button.dataset.screen === screen;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (options.day) {
      state.day = Number(options.day);
      state.plan = options.plan || 'A';
      populatePlanSelect();
      renderPlan();
    }
    if (screen === 'planner') {
      requestAnimationFrame(() => planMap.invalidateSize());
      if (!options.preserveScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      history.replaceState(null, '', '#mapa');
      requestAnimationFrame(() => overviewMap.invalidateSize());
      if (!options.preserveScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function bindNavigation() {
    document.addEventListener('click', (event) => {
      const screenButton = event.target.closest('[data-screen]');
      if (screenButton) showScreen(screenButton.dataset.screen);
      const overviewLink = event.target.closest('[data-screen-link="overview"]');
      if (overviewLink) {
        event.preventDefault();
        showScreen('overview');
      }
      const plannerButton = event.target.closest('[data-go-planner]');
      if (plannerButton) showScreen('planner', { day: plannerButton.dataset.dayTarget || state.day, plan: 'A' });
    });
  }

  function applyHash() {
    const match = location.hash.match(/^#planes-dia-(\d+)-plan-([a-d])$/i);
    if (!match) return;
    const day = Number(match[1]);
    const plan = match[2].toUpperCase();
    if (days.some((item) => item.id === day)) showScreen('planner', { day, plan, preserveScroll: true });
  }

  initOverview();
  initPlanner();
  bindNavigation();
  applyHash();
})();
