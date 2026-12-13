/* BiteBridge — real, zoomable map (Leaflet + OpenStreetMap light-styled tiles)
- Zoomed out: small dots. Zoomed in (>= NEAR_ZOOM): fork icon + shop name.
- To fix a coordinate: Google Maps → right-click the shop → click the numbers at the top.
- If Leaflet can't load (no internet), the app falls back to the old drawn map.
 */
const COORDS = {
  nccu:       [24.9868, 121.5763],                      // NCCU campus
  bafang:     [24.98815115712196, 121.57440758465444],  // 八方雲集 指南路二段47號
  woodink:    [24.98784675582366, 121.57531051534555],  // 木硯 指南路二段48號
  gengdawang: [24.98764180532854, 121.57733354232724],  // 焿大王 指南路二段151號
  hotpot:     [24.987705852935107, 121.57739772883637]  // 火鍋店 指南路二段153號
};
/* 焿大王和火鍋店只差約 7 公尺：放大時把兩個圖示往左右推開 (px) */
const NUDGE = { gengdawang: -55, hotpot: 55 };
/* 放大到這個層級才顯示叉子圖示和店名 */
const NEAR_ZOOM = 17;

const FORK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#3D5E3A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 4-3 7h3v11"/></svg>';

/* Marker & Map styles */
document.head.insertAdjacentHTML("beforeend", `<style>
#leafmap{z-index:1;height:300px;width:100%;background:#f4f4f2}
#leafmap .leaflet-tile-pane{filter:grayscale(100%) opacity(0.55) contrast(0.95)}
.leaflet-control-attribution svg{display:none}
.bb-pin{position:relative;width:0;height:0}
.bb-hit{position:absolute;left:-16px;top:-16px;width:32px;height:32px;cursor:pointer}
.bb-dot{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:#3D5E3A;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}
.bb-ic,.bb-name{display:none;position:absolute;left:0;transform:translateX(calc(-50% + var(--dx,0px)));cursor:pointer}
.bb-ic{top:-19px;width:38px;height:38px;border-radius:50%;background:#fff;border:2.5px solid #3D5E3A;box-shadow:0 2px 6px rgba(0,0,0,.3);align-items:center;justify-content:center}
.bb-name{top:24px;white-space:nowrap;background:#F5EFE3;border:1.5px solid #3A2E28;border-radius:999px;padding:3px 10px;font:600 11px Inter,sans-serif;color:#1E2A1E}
.bb-near .bb-dot{display:none}
.bb-near .bb-ic{display:flex}
.bb-near .bb-name{display:block}
.bb-school{transform:translate(-50%,-50%);white-space:nowrap;background:#3D5E3A !important;color:#fff !important;border-radius:999px;padding:3px 10px;font:600 11px Inter,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.25)}
</style>`);

let bbMap = null;
function initMap() {
  const el = document.getElementById("leafmap");
  if (!el || !window.L || !window.L.map) return;
  if (bbMap) { bbMap.remove(); bbMap = null; }

  // Same list and order as the restaurant cards
  const list = R.map(r => ({ r, m: matches(r) })).filter(x => x.m.length).sort((a, b) => b.m.length - a.m.length);

  bbMap = window.L.map(el, { maxZoom: 19 }).setView(COORDS.nccu, 16);
  bbMap.attributionControl.setPrefix(false);
  window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap"
  }).addTo(bbMap);

  const icon = html => window.L.divIcon({ className: "", html, iconSize: [0, 0] });
  window.L.marker(COORDS.nccu, { icon: icon('<div class="bb-school">🎓 NCCU</div>'), keyboard: false, interactive: false }).addTo(bbMap);

  const pts = [COORDS.nccu];
  list.forEach(({ r }) => {
    const c = COORDS[r.id];
    if (!c) return;
    pts.push(c);
    const html = `<div class="bb-pin" style="--dx:${NUDGE[r.id] || 0}px"><div class="bb-hit"></div><div class="bb-dot"></div><div class="bb-ic">${FORK}</div><div class="bb-name">${r.en}</div></div>`;
    window.L.marker(c, { icon: icon(html) })
      .addTo(bbMap)
      .on("click", () => {           // tap a pin → jump to its restaurant card
        const card = document.getElementById("rc-" + r.id);
        if (!card) return;
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        card.classList.add("hl");
        setTimeout(() => card.classList.remove("hl"), 1400);
      });
  });

  if (pts.length > 1) bbMap.fitBounds(pts, { padding: [40, 40], maxZoom: 16 });
  const upd = () => el.classList.toggle("bb-near", bbMap.getZoom() >= NEAR_ZOOM);
  bbMap.on("zoomend", upd);
  upd();
  setTimeout(() => bbMap && bbMap.invalidateSize(), 60);
}
