/* BiteBridge — real, zoomable map (Leaflet + OpenStreetMap)
 * To fix a coordinate: Google Maps → right-click the shop → click the numbers at the top
 * (copies "24.98xx, 121.57xx") → paste them inside the [ ] below.
 * If Leaflet can't load (no internet), the app falls back to the old drawn map.
 */
const COORDS = {
  nccu:       [24.9868, 121.5763],                      // NCCU campus
  bafang:     [24.98815115712196, 121.57440758465444],  // 八方雲集 指南路二段47號
  woodink:    [24.98784675582366, 121.57531051534555],  // 木硯 指南路二段48號
  gengdawang: [24.98764180532854, 121.57733354232724],  // 焿大王 指南路二段151號
  hotpot:     [24.987705852935107, 121.57739772883637]  // 火鍋店 指南路二段153號
};
/* 焿大王和火鍋店幾乎在同一點，把火鍋店標籤往上移避免疊在一起 */
const LABEL_SHIFT = { hotpot: -26 };

/* Marker styles */
document.head.insertAdjacentHTML("beforeend", `<style>
#leafmap{z-index:1;height:260px;width:100%}
.bb-mk{transform:translate(-14px,-100%);display:inline-flex;align-items:center;gap:5px;white-space:nowrap;
  background:#fff;border:1.5px solid #3D5E3A;border-radius:999px;padding:2px 9px 2px 2px;
  font:600 11px Inter,sans-serif;color:#1E2A1E;box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer}
.bb-mk b{width:20px;height:20px;border-radius:50%;background:#3D5E3A;color:#fff;display:grid;place-items:center;font-size:11px}
.bb-mk.school{background:#3D5E3A;color:#fff;padding:3px 10px;cursor:default}
</style>`);

let bbMap = null;
function initMap() {
  const el = document.getElementById("leafmap");
  if (!el || !window.L || !window.L.map) return;
  if (bbMap) { bbMap.remove(); bbMap = null; }

  // Same list and order as the restaurant cards
  const list = R.map(r => ({ r, m: matches(r) })).filter(x => x.m.length).sort((a, b) => b.m.length - a.m.length);

  bbMap = window.L.map(el).setView(COORDS.nccu, 16);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "© OpenStreetMap"
  }).addTo(bbMap);

  const icon = html => window.L.divIcon({ className: "", html, iconSize: [0, 0] });
  window.L.marker(COORDS.nccu, { icon: icon('<div class="bb-mk school">🎓 NCCU</div>'), keyboard: false }).addTo(bbMap);

  const pts = [COORDS.nccu];
  list.forEach(({ r }, i) => {
    const c = COORDS[r.id];
    if (!c) return;
    pts.push(c);
    window.L.marker(c, { icon: icon(`<div class="bb-mk" style="margin-top:${LABEL_SHIFT[r.id] || 0}px"><b>${i + 1}</b>${r.en}</div>`) })
      .addTo(bbMap)
      .on("click", () => {           // tap a pin → jump to its restaurant card
        const card = document.getElementById("rc-" + r.id);
        if (!card) return;
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        card.classList.add("hl");
        setTimeout(() => card.classList.remove("hl"), 1400);
      });
  });

  if (pts.length > 1) bbMap.fitBounds(pts, { padding: [40, 40], maxZoom: 17 });
  setTimeout(() => bbMap && bbMap.invalidateSize(), 60);
}
