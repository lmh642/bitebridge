/* BiteBridge — Clean, zoomable vector map (MapLibre GL + OpenFreeMap Positron)
- Removes cluttered house numbers & built-in POI icons so your restaurant pins stand out.
- Zoomed out: small dots. Zoomed in (>= NEAR_ZOOM): fork icon + shop name.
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
const NEAR_ZOOM = 16.5;

const FORK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#3D5E3A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 4-3 7h3v11"/></svg>';

/* Marker & Map styles */
document.head.insertAdjacentHTML("beforeend", `<style>
#leafmap{z-index:1;height:300px;width:100%;background:#F7F5F0;position:relative;overflow:hidden}
#leafmap .maplibregl-ctrl-attrib{font-size:10px;background:rgba(255,255,255,0.65);padding:0 5px;border-radius:4px}
#leafmap .maplibregl-ctrl-top-left{top:8px;left:8px}
#leafmap .maplibregl-ctrl-group{border-radius:8px;box-shadow:0 1px 4px rgba(0,0,0,.15);border:1px solid rgba(58,46,40,.15)}
.bb-pin{position:relative;width:0;height:0;cursor:pointer}
.bb-hit{position:absolute;left:-18px;top:-18px;width:36px;height:36px}
.bb-dot{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:#3D5E3A;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)}
.bb-ic,.bb-name{display:none;position:absolute;left:0;transform:translateX(calc(-50% + var(--dx,0px)))}
.bb-ic{top:-19px;width:38px;height:38px;border-radius:50%;background:#fff;border:2px solid #3D5E3A;box-shadow:0 2px 6px rgba(0,0,0,.22);align-items:center;justify-content:center}
.bb-name{top:23px;white-space:nowrap;background:#F5EFE3;border:1.5px solid #3A2E28;border-radius:999px;padding:2px 10px;font:600 11px Inter,sans-serif;color:#1E2A1E;box-shadow:0 1px 3px rgba(0,0,0,.1)}
.bb-near .bb-dot{display:none}
.bb-near .bb-ic{display:flex}
.bb-near .bb-name{display:block}
.bb-school{display:inline-block;width:max-content;white-space:nowrap;background:#3D5E3A;color:#fff;border:1.5px solid #fff;border-radius:999px;padding:4px 12px;font:600 11px Inter,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.25)}
</style>`);

let bbMap = null;
let mlLoading = null;

function loadMapLibre() {
  if (window.maplibregl) return Promise.resolve();
  if (mlLoading) return mlLoading;
  mlLoading = new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css";
    document.head.appendChild(css);

    const js = document.createElement("script");
    js.src = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";
    js.onload = resolve;
    js.onerror = reject;
    document.head.appendChild(js);
  });
  return mlLoading;
}

function initMap() {
  const el = document.getElementById("leafmap");
  if (!el) return;

  loadMapLibre().then(() => {
    if (bbMap) { bbMap.remove(); bbMap = null; }
    el.innerHTML = "";

    const list = R.map(r => ({ r, m: matches(r) }))
                  .filter(x => x.m.length)
                  .sort((a, b) => b.m.length - a.m.length);

    // 使用免費免 Key 的 OpenFreeMap Positron 極簡白灰向量樣式
    bbMap = new window.maplibregl.Map({
      container: el,
      style: "https://tiles.openfreemap.org/styles/positron",
      center: [COORDS.nccu[1], COORDS.nccu[0]], // MapLibre 為 [經度, 緯度]
      zoom: 15.5,
      maxZoom: 19,
      attributionControl: false
    });

    bbMap.addControl(new window.maplibregl.NavigationControl({ showCompass: false }), "top-left");
    bbMap.addControl(new window.maplibregl.AttributionControl({ compact: true }), "bottom-right");

    bbMap.on("load", () => {
      // 隱藏底圖上所有雜亂的門牌號碼、內建餐廳/商店圖示，只保留路名與乾淨建築
      const style = bbMap.getStyle();
      if (style && style.layers) {
        style.layers.forEach(layer => {
          const id = layer.id.toLowerCase();
          if (id.includes("poi") || id.includes("housenumber") || id.includes("building-number")) {
            bbMap.setLayoutProperty(layer.id, "visibility", "none");
          }
          // 微調建築物顏色為淡暖米色，貼近參考圖質感
          if (layer.type === "fill" && id.includes("building")) {
            bbMap.setPaintProperty(layer.id, "fill-color", "#EBE7DF");
            bbMap.setPaintProperty(layer.id, "fill-opacity", 0.85);
          }
        });
      }
    });

    // 政大校園標籤
    const schoolEl = document.createElement("div");
    schoolEl.className = "bb-school";
    schoolEl.textContent = "🎓 NCCU";
    new window.maplibregl.Marker({ element: schoolEl, anchor: "center" })
      .setLngLat([COORDS.nccu[1], COORDS.nccu[0]])
      .addTo(bbMap);

    const bounds = new window.maplibregl.LngLatBounds();
    bounds.extend([COORDS.nccu[1], COORDS.nccu[0]]);

    list.forEach(({ r }) => {
      const c = COORDS[r.id];
      if (!c) return;
      const lngLat = [c[1], c[0]];
      bounds.extend(lngLat);

      const pinEl = document.createElement("div");
      pinEl.className = "bb-pin";
      pinEl.style.setProperty("--dx", (NUDGE[r.id] || 0) + "px");
      pinEl.innerHTML = `<div class="bb-hit"></div><div class="bb-dot"></div><div class="bb-ic">${FORK}</div><div class="bb-name">${r.en}</div>`;

      pinEl.addEventListener("click", () => {
        const card = document.getElementById("rc-" + r.id);
        if (!card) return;
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        card.classList.add("hl");
        setTimeout(() => card.classList.remove("hl"), 1400);
      });

      new window.maplibregl.Marker({ element: pinEl, anchor: "center" })
        .setLngLat(lngLat)
        .addTo(bbMap);
    });

    if (list.length > 0) {
      bbMap.fitBounds(bounds, { padding: 45, maxZoom: 16, duration: 0 });
    }

    const upd = () => el.classList.toggle("bb-near", bbMap.getZoom() >= NEAR_ZOOM);
    bbMap.on("zoom", upd);
    upd();
  }).catch(() => {
    // 若離線無法載入時維持原本預設行為
  });
}
