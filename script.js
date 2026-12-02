const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- 81 İl ---------- */
const CITIES = [
  {n:'Adana',reg:'Akdeniz',lat:37.0,lon:35.32}, {n:'Adıyaman',reg:'Güneydoğu Anadolu',lat:37.76,lon:38.28},
  {n:'Afyonkarahisar',reg:'Ege',lat:38.76,lon:30.54}, {n:'Ağrı',reg:'Doğu Anadolu',lat:39.72,lon:43.05},
  {n:'Aksaray',reg:'İç Anadolu',lat:38.37,lon:34.04}, {n:'Amasya',reg:'Karadeniz',lat:40.65,lon:35.84},
  {n:'Ankara',reg:'İç Anadolu',lat:39.93,lon:32.86}, {n:'Antalya',reg:'Akdeniz',lat:36.9,lon:30.71},
  {n:'Ardahan',reg:'Doğu Anadolu',lat:41.11,lon:42.7}, {n:'Artvin',reg:'Karadeniz',lat:41.18,lon:41.82},
  {n:'Aydın',reg:'Ege',lat:37.84,lon:27.85}, {n:'Balıkesir',reg:'Marmara',lat:39.65,lon:27.88},
  {n:'Bartın',reg:'Karadeniz',lat:41.64,lon:32.34}, {n:'Batman',reg:'Güneydoğu Anadolu',lat:37.88,lon:41.14},
  {n:'Bayburt',reg:'Karadeniz',lat:40.26,lon:40.22}, {n:'Bilecik',reg:'Marmara',lat:40.14,lon:29.98},
  {n:'Bingöl',reg:'Doğu Anadolu',lat:38.88,lon:40.5}, {n:'Bitlis',reg:'Doğu Anadolu',lat:38.4,lon:42.11},
  {n:'Bolu',reg:'Karadeniz',lat:40.74,lon:31.51}, {n:'Burdur',reg:'Akdeniz',lat:37.72,lon:30.29},
  {n:'Bursa',reg:'Marmara',lat:40.18,lon:29.07}, {n:'Çanakkale',reg:'Marmara',lat:40.16,lon:26.41},
  {n:'Çankırı',reg:'İç Anadolu',lat:40.6,lon:33.61}, {n:'Çorum',reg:'Karadeniz',lat:40.55,lon:34.95},
  {n:'Denizli',reg:'Ege',lat:37.78,lon:29.09}, {n:'Diyarbakır',reg:'Güneydoğu Anadolu',lat:37.91,lon:40.23},
  {n:'Düzce',reg:'Karadeniz',lat:40.84,lon:31.16}, {n:'Edirne',reg:'Marmara',lat:41.68,lon:26.56},
  {n:'Elazığ',reg:'Doğu Anadolu',lat:38.68,lon:39.23}, {n:'Erzincan',reg:'Doğu Anadolu',lat:39.75,lon:39.49},
  {n:'Erzurum',reg:'Doğu Anadolu',lat:39.9,lon:41.27}, {n:'Eskişehir',reg:'İç Anadolu',lat:39.78,lon:30.52},
  {n:'Gaziantep',reg:'Güneydoğu Anadolu',lat:37.07,lon:37.38}, {n:'Giresun',reg:'Karadeniz',lat:40.91,lon:38.39},
  {n:'Gümüşhane',reg:'Karadeniz',lat:40.44,lon:39.51}, {n:'Hakkari',reg:'Doğu Anadolu',lat:37.57,lon:43.74},
  {n:'Hatay',reg:'Akdeniz',lat:36.4,lon:36.35}, {n:'Iğdır',reg:'Doğu Anadolu',lat:39.92,lon:44.05},
  {n:'Isparta',reg:'Akdeniz',lat:37.76,lon:30.56}, {n:'İstanbul',reg:'Marmara',lat:41.01,lon:28.98},
  {n:'İzmir',reg:'Ege',lat:38.42,lon:27.13}, {n:'Kahramanmaraş',reg:'Akdeniz',lat:37.59,lon:36.94},
  {n:'Karabük',reg:'Karadeniz',lat:41.21,lon:32.62}, {n:'Karaman',reg:'İç Anadolu',lat:37.18,lon:33.23},
  {n:'Kars',reg:'Doğu Anadolu',lat:40.6,lon:43.1}, {n:'Kastamonu',reg:'Karadeniz',lat:41.39,lon:33.78},
  {n:'Kayseri',reg:'İç Anadolu',lat:38.73,lon:35.48}, {n:'Kırıkkale',reg:'İç Anadolu',lat:39.85,lon:33.52},
  {n:'Kırklareli',reg:'Marmara',lat:41.73,lon:27.22}, {n:'Kırşehir',reg:'İç Anadolu',lat:39.15,lon:34.16},
  {n:'Kilis',reg:'Güneydoğu Anadolu',lat:36.72,lon:37.12}, {n:'Kocaeli',reg:'Marmara',lat:40.85,lon:29.88},
  {n:'Konya',reg:'İç Anadolu',lat:37.87,lon:32.49}, {n:'Kütahya',reg:'Ege',lat:39.42,lon:29.98},
  {n:'Malatya',reg:'Doğu Anadolu',lat:38.36,lon:38.31}, {n:'Manisa',reg:'Ege',lat:38.62,lon:27.43},
  {n:'Mardin',reg:'Güneydoğu Anadolu',lat:37.31,lon:40.73}, {n:'Mersin',reg:'Akdeniz',lat:36.81,lon:34.64},
  {n:'Muğla',reg:'Ege',lat:37.22,lon:28.36}, {n:'Muş',reg:'Doğu Anadolu',lat:38.74,lon:41.51},
  {n:'Nevşehir',reg:'İç Anadolu',lat:38.69,lon:34.69}, {n:'Niğde',reg:'İç Anadolu',lat:37.97,lon:34.68},
  {n:'Ordu',reg:'Karadeniz',lat:40.98,lon:37.88}, {n:'Osmaniye',reg:'Akdeniz',lat:37.07,lon:36.25},
  {n:'Rize',reg:'Karadeniz',lat:41.02,lon:40.52}, {n:'Sakarya',reg:'Marmara',lat:40.76,lon:30.38},
  {n:'Samsun',reg:'Karadeniz',lat:41.29,lon:36.33}, {n:'Siirt',reg:'Güneydoğu Anadolu',lat:37.93,lon:41.95},
  {n:'Sinop',reg:'Karadeniz',lat:42.02,lon:35.15}, {n:'Sivas',reg:'İç Anadolu',lat:39.75,lon:37.03},
  {n:'Şanlıurfa',reg:'Güneydoğu Anadolu',lat:37.17,lon:38.8}, {n:'Şırnak',reg:'Güneydoğu Anadolu',lat:37.52,lon:42.45},
  {n:'Tekirdağ',reg:'Marmara',lat:40.98,lon:27.52}, {n:'Tokat',reg:'Karadeniz',lat:40.32,lon:36.55},
  {n:'Trabzon',reg:'Karadeniz',lat:41.0,lon:39.72}, {n:'Tunceli',reg:'Doğu Anadolu',lat:39.11,lon:39.54},
  {n:'Uşak',reg:'Ege',lat:38.68,lon:29.41}, {n:'Van',reg:'Doğu Anadolu',lat:38.49,lon:43.38},
  {n:'Yalova',reg:'Marmara',lat:40.65,lon:29.27}, {n:'Yozgat',reg:'İç Anadolu',lat:39.82,lon:34.81},
  {n:'Zonguldak',reg:'Karadeniz',lat:41.46,lon:31.8}
];

const WMO = {
  0:['☀️','Güneşli'],1:['🌤️','Az bulutlu'],2:['⛅','Parçalı bulutlu'],3:['☁️','Bulutlu'],
  45:['🌫️','Sisli'],48:['🌫️','Kırağı sis'], 51:['🌦️','Hafif çiseleme'],53:['🌦️','Çiseleme'],55:['🌧️','Yoğun çiseleme'],
  56:['🌧️','Donan çiseleme'],57:['🌧️','Yoğun donan çiseleme'], 61:['🌧️','Hafif yağmur'],63:['🌧️','Yağmurlu'],65:['🌧️','Şiddetli yağmur'],
  66:['🌧️','Donan yağmur'],67:['🌧️','Şiddetli donan yağmur'], 71:['🌨️','Hafif kar'],73:['🌨️','Karlı'],75:['❄️','Yoğun kar'],77:['❄️','Kar taneleri'],
  80:['🌦️','Hafif sağanak'],81:['🌧️','Sağanak'],82:['⛈️','Şiddetli sağanak'], 85:['🌨️','Hafif kar yağışı'],86:['❄️','Yoğun kar yağışı'],
  95:['⛈️','Gök gürültülü fırtına'],96:['⛈️','Dolulu fırtına'],99:['⛈️','Şiddetli dolulu fırtına']
};
const wmoIcon = (code, isDay) => (!isDay && (code <= 1)) ? '🌙' : (WMO[code]?.[0] || '⛅');
const wmoDesc = code => WMO[code]?.[1] || 'Bilinmiyor';

const WX_URL = 'https://api.open-meteo.com/v1/forecast';
const AQ_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const WX_PARAMS = 'temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,pressure_msl,wind_direction_10m,is_day,precipitation';

/* ---------- API ---------- */
function applyCurrent(c, cur) {
  if (!c || !cur) return;
  c.t = Math.round(cur.temperature_2m); c.code = cur.weather_code; c.isDay = cur.is_day === 1;
  c.i = wmoIcon(c.code, c.isDay); c.d = wmoDesc(c.code); c.w = Math.round(cur.wind_speed_10m);
  c.h = Math.round(cur.relative_humidity_2m); c.p = Math.round(cur.pressure_msl); c.wdir = cur.wind_direction_10m;
  c.pr = cur.precipitation || 0;
}

/* Birden fazla şehri TEK istekte çeker (eskiden şehir başına 1 istek + bekleme vardı) */
async function fetchCitiesBatch(list) {
  list = (list || []).filter(Boolean);
  for (let i = 0; i < list.length; i += 50) {
    const chunk = list.slice(i, i + 50);
    const url = `${WX_URL}?latitude=${chunk.map(c => c.lat).join(',')}&longitude=${chunk.map(c => c.lon).join(',')}` +
      `&current=${WX_PARAMS}&timezone=Europe/Istanbul`;
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const arr = Array.isArray(data) ? data : [data];
      arr.forEach((d, k) => applyCurrent(chunk[k], d.current));
    } catch (e) { console.warn('Toplu veri alınamadı:', e); }
  }
}

async function fetchDetailed(lat, lon) {
  const url = `${WX_URL}?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
    `&hourly=temperature_2m,weather_code,precipitation_probability,is_day` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,wind_speed_10m_max,wind_direction_10m_dominant` +
    `&timezone=Europe/Istanbul&forecast_days=7`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Detaylı tahmin alınamadı');
  return await res.json();
}

async function fetchDetailedAQI(lat, lon) {
  const url = `${AQ_URL}?latitude=${lat}&longitude=${lon}&current=european_aqi&hourly=european_aqi&timezone=Europe/Istanbul&forecast_days=7`;
  try { const res = await fetch(url); if (!res.ok) return null; return await res.json(); } catch { return null; }
}

async function searchLocations(query) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=tr&country_code=TR&format=json`;
  try { const res = await fetch(url); if (!res.ok) return []; const data = await res.json(); return data.results || []; } catch { return []; }
}

async function reverseGeocode(lat, lon) {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=tr`;
    const res = await fetch(url);
    if (res.ok) {
      const d = await res.json();
      if (d.city || d.locality || d.principalSubdivision) {
        return { name: d.locality || d.city || d.principalSubdivision, admin1: d.principalSubdivision, admin2: d.city && d.city !== d.locality ? d.city : null, lat, lon };
      }
    }
  } catch {}
  const nearest = findNearestCity(lat, lon);
  return { name: nearest.n, admin1: nearest.reg, admin2: null, lat, lon };
}

/* ---------- YARDIMCI ---------- */
/* Harita koordinatları: stage her zaman 2:1 oranında (bkz. style.css .stage).
   Boylam 24–46 → %0–100 ; enlem 43.2–34.4 → %0–100 */
const X = lon => (lon - 24) / 22 * 100;
const Y = lat => (43.2 - lat) / 8.8 * 100;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const deg = t => (S.f ? Math.round(t * 9 / 5 + 32) : t) + '°';
const tr = (d, o) => d.toLocaleDateString('tr-TR', o);
const norm = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
const aqCls = v => v <= 20 ? ['good', 'İyi'] : v <= 40 ? ['mid', 'Orta'] : v <= 60 ? ['bad', 'Kötü'] : ['bad', 'Çok Kötü'];
const windDir = deg => ['K','KKD','KD','DKD','D','DGD','GD','GGD','G','GGB','GB','BGB','B','BKB','KB','KKB'][Math.round(deg / 22.5) % 16];
const timeStr = iso => iso.slice(11, 16);
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.k); toast.k = setTimeout(() => t.hidden = true, 2200); }

function findNearestCity(lat, lon) {
  let best = CITIES[0], bestDist = Infinity;
  for (const c of CITIES) { const d = (c.lat - lat) ** 2 + (c.lon - lon) ** 2; if (d < bestDist) { bestDist = d; best = c; } }
  return best;
}

const LAYERS = ['Hava','Sıcaklık','Rüzgar','Yağış'];
const S = {
  c: CITIES.find(x => x.n === 'İstanbul'),
  range: 'week', mode: 'forecast', f: false, z: 1, cx: 50, cy: 50,
  layer: 0, all: false, fx: null, aqi: null, loading: false,
  customLoc: null, lastFxUpdate: null, selDay: -1
};
const BIG_CITIES = ['İstanbul','Ankara','İzmir'];                       // haritada en başta görünenler
const SIDE_CITIES = ['İstanbul','Ankara','İzmir','Bursa','Antalya', 'Adana', 'Trabzon', 'Gaziantep', 'Konya', 'Erzurum', 'Diyarbakır']; // sağ kolon

/* ---------- FAVORİLER ---------- */
let favEditMode = false;

function getFavs() {
  try {
    const raw = JSON.parse(localStorage.getItem('wx.favorites'));
    // Listede olmayan / bozuk isimleri ayıkla (yoksa kutu boş görünürdü)
    return Array.isArray(raw) ? [...new Set(raw)].filter(n => CITIES.some(c => c.n === n)) : [];
  } catch { return []; }
}
function saveFavs(favs) {
  localStorage.setItem('wx.favorites', JSON.stringify(favs));
  renderFavoritesUI();
}

function renderFavoritesUI() {
  const favNames = getFavs();
  const container = $('#favorites');
  if (!container) return;

  if (favNames.length === 0) favEditMode = false;
  container.classList.toggle('edit-mode', favEditMode);
  $('#editFavBtn').textContent = favEditMode ? 'Bitti' : 'Düzenle';

  if (favNames.length === 0) {
    container.innerHTML = `<div class="fav-empty" id="emptyFavBtn" role="button" tabindex="0">Henüz favori şehrin yok.</div>`;
    const goSearch = () => {
      const inp = $('#search');
      inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inp.focus({ preventScroll: true });
    };
    $('#emptyFavBtn').onclick = goSearch;
    $('#emptyFavBtn').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') goSearch(); };
    return;
  }

  container.innerHTML = favNames.map(name => {
    const c = CITIES.find(x => x.n === name);
    return `
      <div class="city-wrap">
        <button class="city" data-n="${c.n}">
          <div>
            <small>${c.reg}</small>
            <b>${c.n}</b>
            <span>${c.d || '...'}</span>
          </div>
          <div class="r">
            <i>${c.i || '⏳'}</i>
            <strong>${c.t != null ? deg(c.t) : '--'}</strong>
          </div>
        </button>
        <button class="fav-remove" data-remove="${c.n}" title="Favorilerden çıkar">−</button>
      </div>
    `;
  }).join('');
}

$('#editFavBtn').onclick = function() {
  if (getFavs().length === 0) { toast('Önce arama kutusundan favori ekle'); return; }
  favEditMode = !favEditMode;
  renderFavoritesUI();
};

document.addEventListener('click', e => {
  const removeBtn = e.target.closest('.fav-remove');
  if (removeBtn) {
    e.stopPropagation();
    const cityName = removeBtn.dataset.remove;
    saveFavs(getFavs().filter(n => n !== cityName));
    toast(`${cityName} favorilerden çıkarıldı`);
  }
});

/* ---------- RENDER ---------- */
function checkUser() {
  const userStr = localStorage.getItem('wx.user');
  const nameText = document.getElementById('userNameText');
  if (userStr && nameText) {
    try { nameText.textContent = JSON.parse(userStr).name; }
    catch { nameText.textContent = 'Giriş Yap / Kayıt Ol'; }
  } else if (nameText) {
    nameText.textContent = 'Giriş Yap / Kayıt Ol';
  }
}

function showLoading() {
  S.loading = true;
  $('#days').innerHTML = Array(7).fill('<div class="day skeleton"></div>').join('');
  $('#hourly').innerHTML = Array(10).fill('<div class="hour skeleton"></div>').join('');
}
function hideLoading() { S.loading = false; }

function findHourIdx(hourly, date, hour) {
  return hourly.time.indexOf(`${date}T${String(hour).padStart(2, '0')}:00`);
}

function renderDays() {
  if (S.loading || !S.fx) return;
  const c = S.c, fx = S.fx;
  const air = S.mode === 'air';
  const daily = fx.daily;

  const small = (label, icon, i, hourT, aqiVal) => {
    const isSel = (S.selDay !== -1 && i === S.selDay) ? 'sel' : '';
    if (air) {
      const [k, l] = aqCls(aqiVal);
      return `<div class="day ${isSel}" data-idx="${i}"><div class="nm">${label}</div><div class="ic">${icon}</div><div class="t aq ${k}">${aqiVal}</div><small>${l}</small></div>`;
    }
    return `<div class="day ${isSel}" data-idx="${i}"><div class="nm">${label}</div><div class="ic">${icon}</div><div class="t">${deg(hourT)}</div></div>`;
  };

  const cards = [0, 1, 2, 3, 4, 5].map(i => {
    const dayIdx = i + 1;
    if (dayIdx >= daily.time.length) return '';
    const label = tr(new Date(daily.time[dayIdx] + 'T00:00'), { weekday: 'short' });
    const icon = wmoIcon(daily.weather_code[dayIdx], true);
    const temp = Math.round(daily.temperature_2m_max[dayIdx]);
    const aqi = S.aqi?.hourly ? Math.round(avgAQIForDay(S.aqi, daily.time[dayIdx])) : (c.aqi || 50);
    return small(label, icon, i, temp, aqi);
  }).join('');

  const cur = fx.current;
  const bt = Math.round(cur.temperature_2m);
  const feels = Math.round(cur.apparent_temperature);
  const icon = wmoIcon(cur.weather_code, cur.is_day === 1);
  const desc = wmoDesc(cur.weather_code);
  const wind = Math.round(cur.wind_speed_10m);
  const wdir = cur.wind_direction_10m;
  const press = Math.round(cur.pressure_msl);
  const hum = Math.round(cur.relative_humidity_2m);
  const rise = daily.sunrise?.[0] ? timeStr(daily.sunrise[0]) : '06:00';
  const set = daily.sunset?.[0] ? timeStr(daily.sunset[0]) : '18:00';

  $('#days').innerHTML =
    `<div class="day today"><div class="hd"><span>Bugün</span><span id="clock">${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span></div>` +
    `<div class="bd"><div class="big">${deg(bt)}</div><div class="ic">${icon}</div></div>` +
    `<div class="info"><div>Hissedilen ${deg(feels)}<br>Rüzgar: ${windDir(wdir)}, ${wind} km/s<br>Basınç: ${press} hPa<br>Nem: %${hum}</div>` +
    `<div>Gün doğumu: ${rise}<br>Gün batımı: ${set}<br>${desc}</div></div></div>` + cards;
}

function avgAQIForDay(aqiData, dateStr) {
  const vals = [];
  for (let h = 0; h < 24; h++) {
    const idx = aqiData.hourly.time.indexOf(`${dateStr}T${String(h).padStart(2, '0')}:00`);
    if (idx >= 0 && aqiData.hourly.european_aqi[idx] != null) vals.push(aqiData.hourly.european_aqi[idx]);
  }
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 50;
}

/* Saatlik liste: tarih hesabı yerine API'nin kendi saat dizisi kullanılıyor.
   (Eski kod toISOString() ile UTC'ye çevirdiği için Türkiye'de gece 00:00–03:00 arası yanlış gün/saat getirebiliyordu.) */
function renderHourly() {
  if (S.loading || !S.fx?.hourly) return;
  const h = S.fx.hourly;
  const air = S.mode === 'air';
  const aqiData = S.aqi?.hourly;
  const isToday = S.selDay === -1;

  let startKey, subText = 'Bugün';
  if (isToday) {
    startKey = S.fx.current.time.slice(0, 13) + ':00';
  } else {
    const d = S.fx.daily.time[S.selDay + 1];
    startKey = d + 'T00:00';
    subText = tr(new Date(d + 'T00:00'), { weekday: 'long' });
  }

  const start = h.time.indexOf(startKey);
  const items = [];

  if (start >= 0) {
    for (let k = 0; k < 24 && start + k < h.time.length; k++) {
      const idx = start + k;
      const key = h.time[idx];
      const first = k === 0 && isToday;
      const label = first ? 'Şimdi' : key.slice(11, 16);
      let icon, val, subVal;

      if (air) {
        if (!aqiData) continue;
        const aqiIdx = aqiData.time.indexOf(key);
        const aqiVal = aqiIdx >= 0 ? aqiData.european_aqi[aqiIdx] : null;
        if (aqiVal == null) continue;
        const [cls, l] = aqCls(aqiVal);
        icon = '🍃';
        val = `<span class="aq ${cls}">${Math.round(aqiVal)}</span>`;
        subVal = `<span class="aq ${cls}" style="font-size:0.55rem">${l}</span>`;
      } else {
        icon = wmoIcon(h.weather_code[idx], h.is_day[idx] === 1);
        val = deg(Math.round(h.temperature_2m[idx]));
        const pop = h.precipitation_probability?.[idx];
        subVal = pop != null ? `%${Math.round(pop)}` : '';
      }

      items.push(`
        <div class="hour ${first ? 'now' : ''}">
          <span class="h-time">${label}</span>
          <span class="h-ic">${icon}</span>
          <span class="h-t" style="font-size:${air ? '0.9rem' : '1rem'}">${val}</span>
          <span class="h-pop">${subVal}</span>
        </div>`);
    }
  }

  $('#hourly').innerHTML = items.join('') || '<div class="hour">Veri yok</div>';
  $('#hourly').scrollLeft = 0;
  $('#hourlySub').textContent = air ? `Hava Kalitesi · ${subText} · ${S.c.n}` : `${subText} · ${S.c.n} · ${S.c.d || ''}`;
}

function renderChart() {
  if (S.loading || !S.fx) return;
  const fx = S.fx, hourly = fx.hourly;

  let dateStr = fx.daily.time[0];
  let chartTitle = 'Bugün Yağış İhtimali';

  if (S.selDay !== -1 && fx.daily.time[S.selDay + 1]) {
    dateStr = fx.daily.time[S.selDay + 1];
    const dayName = tr(new Date(dateStr + 'T00:00'), { weekday: 'long' });
    chartTitle = `${dayName} Yağış İhtimali`;
  }

  $('#chartTitle').textContent = chartTitle;

  const bars = [];
  for (let i = 6; i < 12; i++) {
    const idx = findHourIdx(hourly, dateStr, i);
    const prob = idx >= 0 ? clamp(hourly.precipitation_probability[idx] ?? 0, 0, 100) : 0;
    bars.push({ label: String(i).padStart(2, '0') + ':00', value: prob });
  }

  $('#chart').innerHTML =
    `<div class="lines"><i style="top:0"></i><i style="top:50%"></i><i style="top:100%"></i></div>` +
    `<span class="y" style="top:0">Yoğun</span><span class="y" style="top:50%">Orta</span><span class="y" style="top:100%">Hafif</span>` +
    `<div class="bars">${bars.map(b => `<div class="bar" data-v="${b.value}"><span>${b.label}</span></div>`).join('')}</div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $$('.bar').forEach(b => b.style.height = b.dataset.v + '%')));
}

function renderCities() {
  const list = SIDE_CITIES.filter(n => n !== S.c.n).map(n => CITIES.find(c => c.n === n));
  const show = S.all ? list : list.slice(0, 3);
  $('#cities').innerHTML = show.map(x =>
    `<button class="city" data-n="${x.n}"><div><small>${x.reg}</small><b>${x.n}</b><span>${x.d || '...'}</span></div>` +
    `<div class="r"><i>${x.i || '⏳'}</i><strong>${x.t != null ? deg(x.t) : '--'}</strong></div></button>`).join('');
  $('#showAll').textContent = S.all ? 'Daha az ‹' : 'Tümünü gör ›';
}

const poly = (a, fill, stroke) => `<polygon points="${a.map(([x, y]) => X(x).toFixed(2) + ',' + Y(y).toFixed(2)).join(' ')}" fill="${fill}" stroke="${stroke || 'none'}" stroke-width="1"/>`;

function buildMap() {
  const TR = [[26,40.9],[28,41.9],[31,41.1],[35,42],[38,41],[41.5,41.5],[43.5,41.1],[44.8,39.7],[44.4,37.2],[42,37.1],[38,36.8],[36.2,36.6],[36,36.2],[34,36.2],[32,36.1],[30,36.3],[28,36.7],[26.5,37.9],[26.3,39.3],[26,40.2]];
  const W = [[24,43],[28.3,43],[28,41.9],[26,40.9],[26,40.2],[26.3,39.3],[26.5,37.9],[24,37]];
  const SE = [[36,36.2],[36.2,36.6],[38,36.8],[42,37.1],[44.4,37.2],[46,37.5],[46,35],[36,35]];
  const NE = [[41.5,41.5],[43.5,41.1],[44.8,39.7],[44.4,37.2],[46,37.5],[46,43],[41.5,43]];
  const CY = [[32.3,35.1],[34.6,35.7],[34,35],[32.6,34.6]];
  /* preserveAspectRatio="none": SVG, stage'i tam doldurur; stage zaten 2:1 olduğu için bozulma olmaz
     ve işaretçilerle (yüzde konumlu) birebir hizalanır. */
  $('#stage').innerHTML =
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${poly(W,'var(--land)')}${poly(SE,'var(--land)')}${poly(NE,'var(--land)')}${poly(CY,'var(--land)')}${poly(TR,'var(--land2)','var(--line)')}</svg>` +
    `<span class="sea" style="left:${X(34)}%;top:${Y(42.7)}%">KARADENİZ</span>` +
    `<span class="sea" style="left:${X(31)}%;top:${Y(35.3)}%">AKDENİZ</span>` +
    `<span class="sea" style="left:${X(25.4)}%;top:${Y(38.6)}%">EGE</span><div id="markers"></div>`;
  renderMarkers();
}

function renderMarkers() {
  const showAll = S.z >= 2;
  const listToShow = showAll ? CITIES : CITIES.filter(c => SIDE_CITIES.includes(c.n));
  const val = c => {
    if (S.layer === 0) return c.i || '⏳';
    if (S.layer === 1) return c.t != null ? deg(c.t) : '--';
    if (S.layer === 2) return c.w != null ? c.w + ' km/s' : '--';
    if (S.layer === 3) return c.pr != null ? c.pr.toFixed(1) + ' mm' : '--';
  };
  let html = listToShow.map(c => `<div class="mk ${c.n === S.c.n ? 'sel' : ''}" data-n="${c.n}" title="${c.n}" style="left:${X(c.lon)}%;top:${Y(c.lat)}%">${c.n === S.c.n ? `<em>${c.n}</em>` : ''}${val(c)}</div>`).join('');
  if (S.customLoc) {
    html += `<div class="mk sel" data-custom="1" title="${S.customLoc.n}" style="left:${X(S.customLoc.lon)}%;top:${Y(S.customLoc.lat)}%"><em>${S.customLoc.n}</em>${S.customLoc.i || '📍'}</div>`;
  }
  $('#markers').innerHTML = html;
}

/* Yakınlaştırınca 81 ilin verisini bir kereliğine tek istekte çek (yoksa ikonlar ⏳ kalıyordu) */
let allLoaded = false;
async function ensureAllWeather() {
  if (allLoaded) return;
  allLoaded = true;
  await fetchCitiesBatch(CITIES.filter(c => c.t == null));
  renderMarkers(); renderCities(); renderFavoritesUI();
}

function view() {
  const z = S.z;
  const tx = clamp(50 - S.cx * z, 100 - 100 * z, 0);
  const ty = clamp(50 - S.cy * z, 100 - 100 * z, 0);
  const st = $('#stage');
  st.style.setProperty('--z', z);
  st.style.transform = `translate(${tx}%, ${ty}%) scale(${z})`;
  renderMarkers();
  if (z >= 2) ensureAllWeather();
}

async function refreshSelectedWeather() {
  const now = Date.now();
  if (S.lastFxUpdate && (now - S.lastFxUpdate) < 300000) return;
  try {
    S.fx = await fetchDetailed(S.c.lat, S.c.lon);
    applyCurrent(S.c, S.fx.current);
    S.lastFxUpdate = now;
    if (S.mode === 'air' && !S.aqi) S.aqi = await fetchDetailedAQI(S.c.lat, S.c.lon);
  } catch {}
}

async function buildNotifications() {
  await refreshSelectedWeather();
  const notes = [];
  const c = S.c, fx = S.fx;
  const nowD = new Date();

  let maxProb = 0, maxProbHour = null;
  if (fx?.hourly && fx.current?.time) {
    const cur = fx.hourly.time.indexOf(fx.current.time.slice(0, 13) + ':00');
    if (cur >= 0) {
      for (let i = 1; i <= 6; i++) {
        const p = fx.hourly.precipitation_probability[cur + i];
        if (p != null && p > maxProb) { maxProb = p; maxProbHour = fx.hourly.time[cur + i].slice(11, 13); }
      }
    }
  }
  if (maxProb >= 60 && maxProbHour != null) notes.push(`🌧️ ${maxProbHour}:00 civarında yağış ihtimali %${maxProb}`);
  if (c.code >= 95) notes.push(`⛈️ ${c.n}'da şu an gök gürültülü fırtına var`);
  else if (c.code >= 71 && c.code <= 77) notes.push(`❄️ ${c.n}'da şu an kar yağıyor (${wmoDesc(c.code)})`);
  else if (c.code >= 65 && c.code <= 67) notes.push(`🌧️ ${c.n}'da şiddetli yağış var (${wmoDesc(c.code)})`);
  if (fx?.daily?.temperature_2m_max?.length >= 2) {
    const diff = Math.round(fx.daily.temperature_2m_max[1] - fx.daily.temperature_2m_max[0]);
    if (Math.abs(diff) >= 5) notes.push(`🌡️ Yarın sıcaklık ${Math.abs(diff)}°C ${diff > 0 ? 'yükselecek' : 'düşecek'}`);
  }
  if ((c.w || 0) >= 30) notes.push(`🌬️ ${c.n}'da rüzgar ${c.w} km/s (${windDir(c.wdir || 0)})`);
  if (fx?.daily?.wind_speed_10m_max?.[0] >= 40) notes.push(`💨 Bugün maksimum rüzgar ${Math.round(fx.daily.wind_speed_10m_max[0])} km/s`);
  if (S.aqi?.current?.european_aqi > 40) notes.push(`😷 Hava kalitesi düşük (AQI: ${Math.round(S.aqi.current.european_aqi)})`);
  if (notes.length === 0) notes.push(`✅ ${c.n}'da önemli bir hava olayı yok (${c.d || 'sakin'})`);

  const time = nowD.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  return `<div class="n" style="font-size:.7rem;color:var(--muted);padding-bottom:6px;border-bottom:1px solid var(--line);margin-bottom:4px">Son güncelleme: ${time}</div>` +
    notes.map(n => `<div class="n">${n}<small>güncel</small></div>`).join('');
}

async function selectCity(c) {
  S.c = c; S.customLoc = null; S.all = false; S.aqi = null; S.lastFxUpdate = null; S.selDay = -1;
  $('#locName').textContent = c.n;
  $('#gpsBtn').classList.remove('active');
  showLoading(); renderCities(); renderMarkers();
  S.cx = X(c.lon); S.cy = Y(c.lat); if (S.z > 1) view();
  try {
    S.fx = await fetchDetailed(c.lat, c.lon);
    S.lastFxUpdate = Date.now();
    if (S.mode === 'air') S.aqi = await fetchDetailedAQI(c.lat, c.lon);
    hideLoading(); renderDays();
    if (S.mode === 'air') renderChart();
    renderHourly(); renderMarkers();
  } catch (e) {
    hideLoading(); toast('Veri alınamadı, tekrar deneyin');
  }
}

async function selectCustomLocation(loc) {
  const c = { n: loc.name, reg: loc.admin1 || 'Türkiye', lat: loc.lat, lon: loc.lon, custom: true };
  if (loc.admin2) c.sub = loc.admin2;
  S.c = c; S.customLoc = c; S.all = false; S.aqi = null; S.lastFxUpdate = null; S.selDay = -1;
  $('#locName').textContent = loc.name + (loc.admin2 ? ` (${loc.admin2})` : '');
  $('#gpsBtn').classList.toggle('active', !!loc.gps);
  showLoading(); renderMarkers();
  S.cx = X(c.lon); S.cy = Y(c.lat); if (S.z > 1) view();
  try {
    S.fx = await fetchDetailed(c.lat, c.lon);
    S.lastFxUpdate = Date.now();
    applyCurrent(c, S.fx.current);
    if (S.mode === 'air') S.aqi = await fetchDetailedAQI(c.lat, c.lon);
    hideLoading(); renderDays();
    if (S.mode === 'air') renderChart();
    renderHourly(); renderCities(); renderMarkers();
    toast(`${loc.name} için hava durumu yüklendi`);
  } catch (e) {
    hideLoading(); toast('Veri alınamadı, tekrar deneyin');
  }
}

/* Konumumu bul. silent=true: sayfa açılışında ayardan otomatik çağrılır (hata olursa sessiz kalır) */
function locateMe(silent) {
  if (!navigator.geolocation) { if (!silent) toast('Tarayıcınız konum desteklemiyor'); return; }
  const btn = $('#gpsBtn');
  btn.classList.add('loading');
  btn.innerHTML = '<span class="spin"></span>';
  const done = () => { btn.classList.remove('loading'); btn.textContent = '📍'; };
  navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude: lat, longitude: lon } = pos.coords;
    try {
      const loc = await reverseGeocode(lat, lon);
      loc.gps = true; loc.lat = lat; loc.lon = lon;
      done();
      await selectCustomLocation(loc);
    } catch {
      done();
      if (!silent) toast('Konum bulunamadı');
    }
  }, err => {
    done();
    if (err.code === 1) {
      // İzin reddedildi: ayarı kapat ki her açılışta tekrar denemesin
      localStorage.setItem('wx.loc', 'off');
      toast('Konum izni reddedildi. Tarayıcı ayarlarından izin verebilirsin');
    } else if (!silent) {
      toast(err.code === 3 ? 'Konum zaman aşımına uğradı' : 'Konum bulunamadı');
    }
  }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
}
$('#gpsBtn').onclick = () => locateMe(false);

function pop(btn, html) {
  const p = $('#pop');
  if (!p.hidden && p.dataset.for === btn.id) { p.hidden = true; return; }
  p.innerHTML = html; p.hidden = false; p.dataset.for = btn.id;
  const r = btn.getBoundingClientRect();
  p.style.top = r.bottom + 8 + 'px';
  p.style.left = clamp(r.left, 8, innerWidth - p.offsetWidth - 8) + 'px';
}

$('#menuBtn').onclick = e => pop(e.currentTarget, `<button data-a="top">🌤️ Tahmin</button><button data-a="map">🗺️ Harita</button><button data-a="cities">🏙️ Şehirler</button><button data-a="gps">📍 Konumumu kullan</button>`);

$('#bellBtn').onclick = async e => {
  $('#bellDot').classList.add('off');
  const p = $('#pop');
  if (!p.hidden && p.dataset.for === 'bellBtn') { p.hidden = true; return; }
  p.innerHTML = '<div class="n" style="padding:10px 14px;font-size:.85rem;color:var(--muted)">Yükleniyor...</div>';
  p.hidden = false; p.dataset.for = 'bellBtn';
  const r = e.currentTarget.getBoundingClientRect();
  p.style.top = r.bottom + 8 + 'px';
  p.style.left = clamp(r.left, 8, innerWidth - p.offsetWidth - 8) + 'px';
  try {
    const html = await buildNotifications();
    if (p.dataset.for === 'bellBtn' && !p.hidden) p.innerHTML = html;
  } catch {
    if (p.dataset.for === 'bellBtn' && !p.hidden) p.innerHTML = '<div class="n" style="padding:10px 14px;font-size:.85rem;color:var(--muted)">Bildirimler yüklenemedi</div>';
  }
};

$('#pop').onclick = e => {
  const a = e.target.closest('[data-a]')?.dataset.a;
  if (!a) return;
  $('#pop').hidden = true;
  if (a === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
  if (a === 'map' || a === 'cities') $(a === 'map' ? '#map' : '#cities').scrollIntoView({ behavior: 'smooth', block: 'center' });
  if (a === 'gps') $('#gpsBtn').click();
};
document.addEventListener('click', e => {
  if (!e.target.closest('#pop,[data-pop]')) $('#pop').hidden = true;
  if (!e.target.closest('.search-wrap')) $('#results').hidden = true;
});

$('#days').onclick = e => {
  const todayCard = e.target.closest('.day.today');
  if (todayCard) {
    if (S.selDay !== -1) {
      S.selDay = -1;
      renderDays(); renderHourly();
      if (S.mode === 'air') renderChart();
    }
    return;
  }
  const dayCard = e.target.closest('.day:not(.today)');
  if (dayCard && dayCard.dataset.idx != null) {
    const clickedIdx = parseInt(dayCard.dataset.idx, 10);
    S.selDay = (S.selDay === clickedIdx) ? -1 : clickedIdx;
    renderDays(); renderHourly();
    if (S.mode === 'air') renderChart();
  }
};

$$('.seg button').forEach(b => b.onclick = async () => {
  S.mode = b.dataset.m;
  $$('.seg button').forEach(x => x.classList.toggle('active', x === b));

  if (S.mode === 'air') {
    $('#chartWrap').hidden = false;
    if (!S.aqi) {
      showLoading();
      try { S.aqi = await fetchDetailedAQI(S.c.lat, S.c.lon); }
      catch { toast('Hava kalitesi verisi alınamadı'); }
      hideLoading();
      renderMarkers();
    }
    renderChart();
  } else {
    $('#chartWrap').hidden = true;
  }

  renderDays();
  renderHourly();
});

document.addEventListener('click', e => {
  const el = e.target.closest('.city,.mk');
  if (!el) return;
  if (el.dataset.custom) return;
  const c = CITIES.find(x => x.n === el.dataset.n);
  if (c) selectCity(c);
});
$('#showAll').onclick = () => { S.all = !S.all; renderCities(); };

$('#zin').onclick = () => { S.z = Math.min(4, S.z + .5); view(); };
$('#zout').onclick = () => { S.z = Math.max(1, S.z - .5); view(); };
$('#backBtn').onclick = () => { S.z = 1; S.cx = S.cy = 50; S.layer = 0; view(); setTag(); renderMarkers(); };
$('#locBtn').onclick = () => { S.z = 2.5; S.cx = X(S.c.lon); S.cy = Y(S.c.lat); view(); };
function setTag() { $('#tag').textContent = 'Katman: ' + LAYERS[S.layer]; }
$('#layerBtn').onclick = () => { S.layer = (S.layer + 1) % 4; setTag(); renderMarkers(); };
$('#startBtn').onclick = () => { $('#promo').hidden = true; S.layer = 2; setTag(); renderMarkers(); toast('Rüzgar katmanı açıldı'); };

let isFullscreen = false;
function toggleFullscreenMap() {
  const map = $('#map');
  isFullscreen = !isFullscreen;
  map.classList.toggle('fullscreen', isFullscreen);
  document.body.style.overflow = isFullscreen ? 'hidden' : '';
  $('#wideBtn').textContent = isFullscreen ? 'Küçült ✦' : 'Geniş görünüm ✦';
  // Dikey telefonda tam ekran harita ince bir şerit kalır; biraz yakınlaştır
  if (isFullscreen && innerHeight > innerWidth && S.z < 2.5) {
    S.z = 2.5; S.cx = X(S.c.lon); S.cy = Y(S.c.lat);
  }
  view();
}
$('#wideBtn').onclick = toggleFullscreenMap;
$('#fsCloseBtn').addEventListener('click', (e) => {
  e.preventDefault(); e.stopPropagation();
  if (isFullscreen) toggleFullscreenMap();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && isFullscreen) toggleFullscreenMap(); });

/* ---------- SAATLİK: fareyle sürükleyerek kaydırma (PC) ---------- */
(() => {
  const el = $('#hourly');
  let down = false, sx = 0, sl = 0;
  el.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = true; sx = e.clientX; sl = el.scrollLeft;
    el.style.scrollSnapType = 'none'; el.classList.add('drag');
  });
  window.addEventListener('pointermove', e => { if (down) el.scrollLeft = sl - (e.clientX - sx); });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false; el.style.scrollSnapType = ''; el.classList.remove('drag');
  });
})();

/* ---------- ARAMA ---------- */
const inp = $('#search'), res = $('#results');
let searchTimer = null;

function renderSearchResults(provinceMatches, apiMatches = []) {
  let html = '';
  const favs = getFavs();

  if (provinceMatches.length) {
    html += provinceMatches.map(c => {
      const isFav = favs.includes(c.n);
      return `
        <div class="result-row">
          <button class="city-result" data-type="city" data-n="${c.n}">
            <span>${c.n}</span>
            <small>${c.reg} · ${c.t != null ? deg(c.t) : '--'}</small>
          </button>
          <button class="fav-btn ${isFav ? 'is-fav' : 'not-fav'}" data-fav="${c.n}" title="${isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}">
            ${isFav ? '❤️' : '🤍'}
          </button>
        </div>`;
    }).join('');
  }

  if (apiMatches.length) {
    if (html) html += `<div style="padding:8px 12px;font-size:.7rem;color:var(--muted);border-top:1px solid var(--line);margin-top:6px">Diğer yerleşim yerleri</div>`;
    html += apiMatches.map(r => {
      const sub = [r.admin2, r.admin1].filter(Boolean).join(', ');
      return `
        <button class="city-result" data-type="loc" data-lat="${r.latitude}" data-lon="${r.longitude}" data-name="${r.name}" data-admin1="${r.admin1 || ''}" data-admin2="${r.admin2 || ''}">
          <span>${r.name}</span>
          <small>${sub || 'Türkiye'}</small>
        </button>`;
    }).join('');
  }

  res.innerHTML = html || '<div class="n" style="padding:10px 14px;font-size:.85rem">Sonuç bulunamadı</div>';
  res.hidden = false;
}

async function showResults() {
  const q = inp.value.trim();
  if (!q) { res.hidden = true; return; }

  const provinceMatches = CITIES.filter(c => norm(c.n).includes(norm(q)));
  renderSearchResults(provinceMatches);

  clearTimeout(searchTimer);
  if (q.length < 2) return;
  searchTimer = setTimeout(async () => {
    const apiResults = await searchLocations(q);
    const filtered = apiResults.filter(r => !CITIES.some(c => norm(c.n) === norm(r.name)));
    if (inp.value.trim() === q) renderSearchResults(provinceMatches, filtered);
  }, 400);
}

inp.oninput = showResults;
inp.onfocus = () => { if (inp.value.trim() !== '') showResults(); };
inp.onkeydown = e => {
  if (e.key === 'Enter') { const b = res.querySelector('button'); if (b) b.click(); }
  if (e.key === 'Escape') res.hidden = true;
};

res.onclick = e => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    e.stopPropagation();
    const cityName = favBtn.dataset.fav;
    let favs = getFavs();
    if (favs.includes(cityName)) {
      favs = favs.filter(n => n !== cityName);
      toast(`${cityName} favorilerden çıkarıldı`);
      saveFavs(favs);
    } else {
      favs.push(cityName);
      toast(`${cityName} favorilere eklendi`);
      saveFavs(favs);
      const c = CITIES.find(x => x.n === cityName);
      // Henüz verisi yoksa getir, gelince favori kartını güncelle
      if (c && c.t == null) fetchCitiesBatch([c]).then(() => { renderFavoritesUI(); renderMarkers(); });
    }
    showResults();
    return;
  }

  const b = e.target.closest('button');
  if (!b) return;

  if (b.dataset.type === 'city') {
    const c = CITIES.find(c => c.n === b.dataset.n);
    if (c) selectCity(c);
  } else if (b.dataset.type === 'loc') {
    selectCustomLocation({
      name: b.dataset.name,
      admin1: b.dataset.admin1 || null,
      admin2: b.dataset.admin2 || null,
      lat: parseFloat(b.dataset.lat),
      lon: parseFloat(b.dataset.lon)
    });
  }
  inp.value = '';
  res.hidden = true;
};

setInterval(() => {
  const c = $('#clock');
  if (c) c.textContent = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}, 1000);

function visibleCityList() {
  const names = new Set([...SIDE_CITIES, ...BIG_CITIES, ...getFavs()]);
  const list = [...names].map(n => CITIES.find(c => c.n === n)).filter(Boolean);
  if (S.c && !S.c.custom && !list.includes(S.c)) list.push(S.c);
  return list;
}

/* 5 dk otomatik yenile */
setInterval(async () => {
  try {
    await fetchCitiesBatch(visibleCityList());
    S.lastFxUpdate = null;
    await refreshSelectedWeather();
    if (S.mode === 'air') S.aqi = await fetchDetailedAQI(S.c.lat, S.c.lon);
    renderDays();
    if (S.mode === 'air') renderChart();
    renderHourly(); renderCities(); renderMarkers(); renderFavoritesUI();
    $('#bellDot').classList.remove('off');
  } catch {}
}, 300000);

async function init() {
  if (localStorage.getItem('wx.theme') === 'light') document.body.classList.add('light');
  S.f = localStorage.getItem('wx.unit') === 'F';
  checkUser();
  buildMap(); showLoading(); renderCities(); renderFavoritesUI();

  try {
    // Şehir listesi ve ayrıntılı tahmin aynı anda yüklensin
    const [fx] = await Promise.all([fetchDetailed(S.c.lat, S.c.lon), fetchCitiesBatch(visibleCityList())]);
    S.fx = fx;
    S.lastFxUpdate = Date.now();
    hideLoading(); renderDays();
    if (S.mode === 'air') renderChart();
    renderHourly(); renderCities(); renderMarkers(); renderFavoritesUI();
    S.cx = X(S.c.lon); S.cy = Y(S.c.lat);
  } catch (e) {
    hideLoading(); toast('Hava durumu verisi alınamadı');
  }

  // Profil sayfasından gelen ?city=Ankara önceliklidir; yoksa ayarlardaki konum izni açıksa konuma git
  const qCity = new URLSearchParams(location.search).get('city');
  const target = qCity && CITIES.find(c => c.n === qCity);
  if (target) selectCity(target);
  else if (localStorage.getItem('wx.loc') === 'on') locateMe(true);
}
init();
