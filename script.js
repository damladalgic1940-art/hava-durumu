const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- 81 İl (koordinatlar) ---------- */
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
const WX_PARAMS = 'temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,pressure_msl,wind_direction_10m,is_day';

/* ---------- API VERİ ÇEKME (Hata Toleranslı) ---------- */
async function fetchVisibleCitiesWeather(cityList) {
  if (!cityList.length) return;
  for (const c of cityList) {
    try {
      const url = `${WX_URL}?latitude=${c.lat}&longitude=${c.lon}&current=${WX_PARAMS}&timezone=Europe/Istanbul`;
      const res = await fetch(url);
      if (!res.ok) continue; 
      const data = await res.json();
      if (!data.current) continue;
      const cur = data.current;
      c.t = Math.round(cur.temperature_2m); c.code = cur.weather_code; c.isDay = cur.is_day === 1;
      c.i = wmoIcon(c.code, c.isDay); c.d = wmoDesc(c.code); c.w = Math.round(cur.wind_speed_10m);
      c.h = Math.round(cur.relative_humidity_2m); c.p = Math.round(cur.pressure_msl); c.wdir = cur.wind_direction_10m;
      await new Promise(r => setTimeout(r, 120));
    } catch (e) { console.warn(c.n + " verisi alınamadı:", e); }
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

// YENİ: İlçe aramasını ve yerel filtrelemeyi kaldır, sadece Türkiye için API araması yap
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

/* ---------- YARDIMCI FONKSİYONLAR ---------- */
const X = lon => (lon - 24) / 22 * 100;
const Y = lat => (43 - lat) / 8 * 100;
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
const S = { c: CITIES.find(x => x.n === 'İstanbul'), range: 'week', mode: 'forecast', f: false, z: 1, cx: 50, cy: 50, layer: 0, all: false, fx: null, aqi: null, loading: false, customLoc: null, lastFxUpdate: null, selDay: -1 };
const BIG_CITIES = ['İstanbul','Ankara','İzmir','Antalya','Bursa','Trabzon','Konya','Erzurum','Diyarbakır','Gaziantep','Adana'];

/* ---------- FAVORİLER ---------- */
let favEditMode = false;

function getFavs() {
  try { return JSON.parse(localStorage.getItem('wx.favorites')) || []; } catch { return []; }
}

function saveFavs(favs) {
  localStorage.setItem('wx.favorites', JSON.stringify(favs));
  renderFavoritesUI(); 
}

function renderFavoritesUI() {
  const favNames = getFavs();
  const container = $('#favorites');
  if (!container) return;

  container.classList.toggle('edit-mode', favEditMode);

  if (favNames.length === 0) {
    container.innerHTML = `<div class="fav-empty" id="emptyFavBtn">Henüz favori şehrin yok.</div>`;
    $('#emptyFavBtn').onclick = () => {
        const inp = $('#search');
        inp.focus();
        inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    return;
  }

  container.innerHTML = favNames.map(name => {
    const c = CITIES.find(x => x.n === name);
    if (!c) return '';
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
  favEditMode = !favEditMode;
  this.textContent = favEditMode ? 'Bitti' : 'Düzenle';
  renderFavoritesUI();
};

document.addEventListener('click', e => {
  const removeBtn = e.target.closest('.fav-remove');
  if (removeBtn) {
    e.stopPropagation(); 
    const cityName = removeBtn.dataset.remove;
    let favs = getFavs();
    favs = favs.filter(n => n !== cityName);
    saveFavs(favs);
    toast(`${cityName} favorilerden çıkarıldı`);
  }
});

/* ---------- ANA HAVA DURUMU RENDER ---------- */
function checkUser() {
  const userStr = localStorage.getItem('wx.user');
  const nameText = document.getElementById('userNameText');
  if (userStr && nameText) {
    const user = JSON.parse(userStr); nameText.textContent = `Hoş geldin, ${user.name}`;
  } else if (nameText) { nameText.textContent = 'Giriş Yap / Kayıt Ol'; }
}

function showLoading() {
  S.loading = true;
  $('#days').innerHTML = Array(7).fill('<div class="day skeleton"></div>').join('');
  $('#hourly').innerHTML = Array(10).fill('<div class="hour skeleton"></div>').join('');
}
function hideLoading() { S.loading = false; }

function findHourIdx(hourly, date, hour) { return hourly.time.indexOf(`${date}T${String(hour).padStart(2, '0')}:00`); }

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
  const todayIdx = 0;
  const todayDaily = daily.time[todayIdx] ? {
    max: Math.round(daily.temperature_2m_max[todayIdx]), min: Math.round(daily.temperature_2m_min[todayIdx]),
    sunrise: daily.sunrise[todayIdx], sunset: daily.sunset[todayIdx], code: daily.weather_code[todayIdx],
    wmax: Math.round(daily.wind_speed_10m_max[todayIdx]), wdir: daily.wind_direction_10m_dominant[todayIdx]
  } : null;

  const bt = Math.round(cur.temperature_2m);
  const feels = Math.round(cur.apparent_temperature);
  const icon = wmoIcon(cur.weather_code, cur.is_day === 1);
  const desc = wmoDesc(cur.weather_code);
  const wind = Math.round(cur.wind_speed_10m);
  const wdir = cur.wind_direction_10m;
  const press = Math.round(cur.pressure_msl); const hum = Math.round(cur.relative_humidity_2m);
  const rise = todayDaily ? timeStr(todayDaily.sunrise) : '06:00'; const set = todayDaily ? timeStr(todayDaily.sunset) : '18:00';

  $('#days').innerHTML =
    `<div class="day today"><div class="hd"><span>Bugün</span><span id="clock">${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span></div>` +
    `<div class="bd"><div class="big">${deg(bt)}</div><div class="ic">${icon}</div></div>` +
    `<div class="info"><div>Hissedilen ${deg(feels)}<br>Rüzgar: ${windDir(wdir)}, ${wind} km/s<br>Basınç: ${press} hPa<br>Nem: %${hum}</div>` +
    `<div>Gün doğumu: ${rise}<br>Gün batımı: ${set}<br>${desc}</div></div></div>` + cards;
    
  $('#days').style.gridTemplateColumns = '1.7fr repeat(6,1fr)';
}

function avgAQIForDay(aqiData, dateStr) {
  const vals = []; for (let h = 0; h < 24; h++) { const idx = aqiData.hourly.time.indexOf(`${dateStr}T${String(h).padStart(2, '0')}:00`); if (idx >= 0 && aqiData.hourly.european_aqi[idx] != null) vals.push(aqiData.hourly.european_aqi[idx]); }
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 50;
}

function getAQIAtHour(aqiData, dateStr, hour) {
  const idx = aqiData.hourly.time.indexOf(`${dateStr}T${String(hour).padStart(2, '0')}:00`);
  if (idx >= 0 && aqiData.hourly.european_aqi[idx] != null) return aqiData.hourly.european_aqi[idx];
  return aqiData.current?.european_aqi || 50;
}

function renderHourly() {
  if (S.loading || !S.fx?.hourly) return;
  const h = S.fx.hourly; 
  const now = new Date();
  const currentHour = now.getHours();
  
  let dateStr = now.toISOString().slice(0,10);
  let subText = 'Bugün';
  let startHour = currentHour;
  
  if (S.selDay !== -1) {
    const dayIdx = S.selDay + 1; 
    if (S.fx.daily.time[dayIdx]) {
      dateStr = S.fx.daily.time[dayIdx];
      subText = tr(new Date(dateStr + 'T00:00'), { weekday: 'long' });
      startHour = 0;
    }
  }

  const items = [];
  
  for (let i = 0; i < 24; i++) {
    const checkHour = (startHour + i) % 24;
    const idx = findHourIdx(h, dateStr, checkHour);
    if (idx < 0) continue;
    const temp = Math.round(h.temperature_2m[idx]); 
    const code = h.weather_code[idx];
    const isDay = h.is_day[idx] === 1; 
    const pop = h.precipitation_probability?.[idx];
    
    items.push(`
      <div class="hour ${i === 0 && S.selDay === -1 ? 'now' : ''}">
        <span class="h-time">${i === 0 && S.selDay === -1 ? 'Şimdi' : String(checkHour).padStart(2, '0') + ':00'}</span>
        <span class="h-ic">${wmoIcon(code, isDay)}</span>
        <span class="h-t">${deg(temp)}</span>
        <span class="h-pop">${pop != null ? '%' + Math.round(pop) : ''}</span>
      </div>`);
  }
  
  $('#hourly').innerHTML = items.join('') || '<div class="hour">Veri yok</div>';
  $('#hourlySub').textContent = `${subText} · ${S.c.n} · ${S.c.d || ''}`;
}

function renderChart() {
  if (S.loading || !S.fx || S.mode !== 'air') return;
  const fx = S.fx, hourly = fx.hourly; 
  
  let dateStr = new Date().toISOString().slice(0,10);
  let chartTitle = 'Bugün Yağış İhtimali';
  
  if (S.selDay !== -1) {
    const dayIdx = S.selDay + 1;
    if (fx.daily.time[dayIdx]) {
      dateStr = fx.daily.time[dayIdx];
      const dayName = tr(new Date(dateStr + 'T00:00'), { weekday: 'long' });
      chartTitle = `${dayName} Yağış İhtimali`;
    }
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
  const bigList = CITIES.filter(c => BIG_CITIES.includes(c.n)); const list = bigList.filter(x => x.n !== S.c.n);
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
  $('#stage').innerHTML =
    `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">${poly(W,'var(--land)')}${poly(SE,'var(--land)')}${poly(NE,'var(--land)')}${poly(CY,'var(--land)')}${poly(TR,'var(--land2)','var(--line)')}</svg>` +
    `<span class="sea" style="left:${X(34)}%;top:${Y(42.7)}%">KARADENİZ</span>` +
    `<span class="sea" style="left:${X(31)}%;top:${Y(35.3)}%">AKDENİZ</span>` +
    `<span class="sea" style="left:${X(25.4)}%;top:${Y(38.6)}%">EGE</span><div id="markers"></div>`;
  renderMarkers();
}

function renderMarkers() {
  const showAll = S.z >= 2;
  const listToShow = showAll ? CITIES : CITIES.filter(c => BIG_CITIES.includes(c.n));
  const val = c => { if (S.layer === 0) return c.i || '⏳'; if (S.layer === 1) return c.t != null ? deg(c.t) : '--'; if (S.layer === 2) return (c.w || 0) + ' km/s'; if (S.layer === 3) return '%' + (c.rain || 0); };
  let html = listToShow.map(c => `<div class="mk ${c.n === S.c.n ? 'sel' : ''}" data-n="${c.n}" title="${c.n}" style="left:${X(c.lon)}%;top:${Y(c.lat)}%">${c.n === S.c.n ? `<em>${c.n}</em>` : ''}${val(c)}</div>`).join('');
  if (S.customLoc) { html += `<div class="mk sel" data-custom="1" title="${S.customLoc.n}" style="left:${X(S.customLoc.lon)}%;top:${Y(S.customLoc.lat)}%"><em>${S.customLoc.n}</em>${S.customLoc.i || '📍'}</div>`; }
  $('#markers').innerHTML = html;
}

function view() {
  const z = S.z; const tx = clamp(50 - S.cx * z, 100 - 100 * z, 0); const ty = clamp(50 - S.cy * z, 100 - 100 * z, 0);
  const st = $('#stage'); st.style.setProperty('--z', z); st.style.transform = `translate(${tx}%, ${ty}%) scale(${z})`;
  renderMarkers(); 
}

async function refreshSelectedWeather() {
  const now = Date.now(); if (S.lastFxUpdate && (now - S.lastFxUpdate) < 300000) return;
  try {
    S.fx = await fetchDetailed(S.c.lat, S.c.lon); 
    const cur = S.fx.current;
    S.c.t = Math.round(cur.temperature_2m); S.c.code = cur.weather_code; S.c.isDay = cur.is_day === 1;
    S.c.i = wmoIcon(S.c.code, S.c.isDay); S.c.d = wmoDesc(S.c.code); S.c.w = Math.round(cur.wind_speed_10m); S.c.wdir = cur.wind_direction_10m;
    S.lastFxUpdate = now; if (S.mode === 'air' && !S.aqi) S.aqi = await fetchDetailedAQI(S.c.lat, S.c.lon);
  } catch { }
}

async function buildNotifications() {
  await refreshSelectedWeather(); const notes = []; const c = S.c; const fx = S.fx; const nowD = new Date(); const today = nowD.toISOString().slice(0, 10); const hourNow = nowD.getHours();
  let maxProb = 0, maxProbHour = null;
  if (fx?.hourly) { for (let i = 1; i <= 6; i++) { const h = (hourNow + i) % 24; const dateStr = h < hourNow ? new Date(Date.now() + 864e5).toISOString().slice(0, 10) : today; const idx = fx.hourly.time.indexOf(`${dateStr}T${String(h).padStart(2, '0')}:00`); if (idx >= 0 && fx.hourly.precipitation_probability[idx] != null) { const p = fx.hourly.precipitation_probability[idx]; if (p > maxProb) { maxProb = p; maxProbHour = h; } } } }
  if (maxProb >= 60 && maxProbHour != null) { notes.push(`🌧️ ${String(maxProbHour).padStart(2, '0')}:00 civarında yağış ihtimali %${maxProb}`); }
  if (c.code >= 95) notes.push(`⛈️ ${c.n}'da şu an gök gürültülü fırtına var`); else if (c.code >= 71 && c.code <= 77) notes.push(`❄️ ${c.n}'da şu an kar yağıyor (${wmoDesc(c.code)})`); else if (c.code >= 65 && c.code <= 67) notes.push(`🌧️ ${c.n}'da şiddetli yağış var (${wmoDesc(c.code)})`);
  if (fx?.daily?.temperature_2m_max?.length >= 2) { const diff = Math.round(fx.daily.temperature_2m_max[1] - fx.daily.temperature_2m_max[0]); if (Math.abs(diff) >= 5) notes.push(`🌡️ Yarın sıcaklık ${Math.abs(diff)}°C ${diff > 0 ? 'yükselecek' : 'düşecek'}`); }
  if ((c.w || 0) >= 30) notes.push(`🌬️ ${c.n}'da rüzgar ${c.w} km/s (${windDir(c.wdir || 0)})`); if (fx?.daily?.wind_speed_10m_max?.[0] >= 40) notes.push(`💨 Bugün maksimum rüzgar ${Math.round(fx.daily.wind_speed_10m_max[0])} km/s`); if (S.aqi?.current?.european_aqi > 40) notes.push(`😷 Hava kalitesi düşük (AQI: ${Math.round(S.aqi.current.european_aqi)})`);
  if (notes.length === 0) notes.push(`✅ ${c.n}'da önemli bir hava olayı yok (${c.d || 'sakin'})`);
  const times = ['az önce', 'güncel', 'bugün']; const time = nowD.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  return `<div class="n" style="font-size:.7rem;color:var(--muted);padding-bottom:6px;border-bottom:1px solid var(--line);margin-bottom:4px">Son güncelleme: ${time}</div>` + notes.map((n, i) => `<div class="n">${n}<small>${times[i] || 'güncel'}</small></div>`).join('');
}

async function selectCity(c) {
  S.c = c; S.customLoc = null; S.all = false; S.aqi = null; S.lastFxUpdate = null; S.selDay = -1;
  $('#locName').textContent = c.n; $('#gpsBtn').classList.remove('active');
  showLoading(); renderCities(); renderMarkers(); S.cx = X(c.lon); S.cy = Y(c.lat); if (S.z > 1) view();
  try {
    S.fx = await fetchDetailed(c.lat, c.lon); S.lastFxUpdate = Date.now();
    if (S.mode === 'air') S.aqi = await fetchDetailedAQI(c.lat, c.lon);
    hideLoading(); renderDays(); if (S.mode === 'air') renderChart(); renderHourly(); renderMarkers();
  } catch (e) { hideLoading(); toast('Veri alınamadı, tekrar deneyin'); }
}

async function selectCustomLocation(loc) {
  const c = { n: loc.name, reg: loc.admin1 || 'Türkiye', lat: loc.lat, lon: loc.lon, custom: true };
  if (loc.admin2) c.sub = loc.admin2;
  S.c = c; S.customLoc = c; S.all = false; S.aqi = null; S.lastFxUpdate = null; S.selDay = -1;
  $('#locName').textContent = loc.name + (loc.admin2 ? ` (${loc.admin2})` : '');
  $('#gpsBtn').classList.toggle('active', !!loc.gps);
  showLoading(); renderMarkers(); S.cx = X(c.lon); S.cy = Y(c.lat); if (S.z > 1) view();
  try {
    S.fx = await fetchDetailed(c.lat, c.lon); S.lastFxUpdate = Date.now();
    const cur = S.fx.current; c.t = Math.round(cur.temperature_2m); c.code = cur.weather_code; c.isDay = cur.is_day === 1;
    c.i = wmoIcon(c.code, c.isDay); c.d = wmoDesc(c.code); c.w = Math.round(cur.wind_speed_10m);
    c.h = Math.round(cur.relative_humidity_2m); c.p = Math.round(cur.pressure_msl); c.wdir = cur.wind_direction_10m;
    if (S.mode === 'air') S.aqi = await fetchDetailedAQI(c.lat, c.lon);
    hideLoading(); renderDays(); if (S.mode === 'air') renderChart(); renderHourly(); renderCities(); renderMarkers();
    toast(`${loc.name} için hava durumu yüklendi`);
  } catch (e) { hideLoading(); toast('Veri alınamadı, tekrar deneyin'); }
}

$('#gpsBtn').onclick = async () => {
  if (!navigator.geolocation) { toast('Tarayıcınız konum desteklemiyor'); return; }
  const btn = $('#gpsBtn'); btn.classList.add('loading'); btn.innerHTML = '<span class="spin"></span>';
  navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude: lat, longitude: lon } = pos.coords;
    try {
      const loc = await reverseGeocode(lat, lon); loc.gps = true; loc.lat = lat; loc.lon = lon;
      btn.classList.remove('loading'); btn.textContent = '📍'; await selectCustomLocation(loc);
    } catch { btn.classList.remove('loading'); btn.textContent = '📍'; toast('Konum bulunamadı'); }
  }, err => {
    btn.classList.remove('loading'); btn.textContent = '📍';
    const msgs = { 1: 'Konum izni reddedildi', 2: 'Konum bulunamadı', 3: 'Zaman aşımı' };
    toast(msgs[err.code] || 'Konum hatası');
  }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
};

function pop(btn, html) {
  const p = $('#pop'); if (!p.hidden && p.dataset.for === btn.id) { p.hidden = true; return; }
  p.innerHTML = html; p.hidden = false; p.dataset.for = btn.id;
  const r = btn.getBoundingClientRect(); p.style.top = r.bottom + 8 + 'px'; p.style.left = clamp(r.left, 8, innerWidth - p.offsetWidth - 8) + 'px';
}

$('#menuBtn').onclick = e => pop(e.currentTarget, `<button data-a="top">🌤️ Tahmin</button><button data-a="map">🗺️ Harita</button><button data-a="cities">🏙️ Şehirler</button><button data-a="gps">📍 Konumumu kullan</button>`);

$('#bellBtn').onclick = async e => {
  $('#bellDot').classList.add('off'); const p = $('#pop');
  if (!p.hidden && p.dataset.for === 'bellBtn') { p.hidden = true; return; }
  p.innerHTML = '<div class="n" style="padding:10px 14px;font-size:.85rem;color:var(--muted)">Yükleniyor...</div>';
  p.hidden = false; p.dataset.for = 'bellBtn';
  const r = e.currentTarget.getBoundingClientRect(); p.style.top = r.bottom + 8 + 'px'; p.style.left = clamp(r.left, 8, innerWidth - p.offsetWidth - 8) + 'px';
  try {
    const html = await buildNotifications();
    if (p.dataset.for === 'bellBtn' && !p.hidden) p.innerHTML = html;
  } catch { if (p.dataset.for === 'bellBtn' && !p.hidden) p.innerHTML = '<div class="n" style="padding:10px 14px;font-size:.85rem;color:var(--muted)">Bildirimler yüklenemedi</div>'; }
};

$('#pop').onclick = e => {
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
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
  const dayCard = e.target.closest('.day:not(.today)');
  if (dayCard) {
    const clickedIdx = parseInt(dayCard.dataset.idx, 10);
    if (S.selDay === clickedIdx) { S.selDay = -1; } else { S.selDay = clickedIdx; }
    renderDays();
    renderHourly();
    if (S.mode === 'air') renderChart();
  }
};

$$('.seg button').forEach(b => b.onclick = async () => {
  S.mode = b.dataset.m; $$('.seg button').forEach(x => x.classList.toggle('active', x === b));
  if (S.mode === 'air') {
    $('#chartWrap').hidden = false;
    if (!S.aqi) {
      showLoading();
      try {
        S.aqi = await fetchDetailedAQI(S.c.lat, S.c.lon);
      } catch { toast('Hava kalitesi verisi alınamadı'); }
      hideLoading(); renderMarkers();
    }
    renderChart();
  } else {
    $('#chartWrap').hidden = true;
  }
  renderDays();
});

document.addEventListener('click', e => {
  const el = e.target.closest('.city,.mk'); if (!el) return;
  if (el.dataset.custom) return;
  const c = CITIES.find(x => x.n === el.dataset.n); if (c) selectCity(c);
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
  if (isFullscreen) { $('#wideBtn').textContent = 'Küçült ✦'; setTimeout(() => { buildMap(); view(); }, 100); } 
  else { $('#wideBtn').textContent = 'Geniş görünüm ✦'; setTimeout(() => { buildMap(); view(); }, 100); }
}
$('#wideBtn').onclick = toggleFullscreenMap;
$('#fsCloseBtn').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); if (isFullscreen) toggleFullscreenMap(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && isFullscreen) toggleFullscreenMap(); });

/* ---------- ARAMA (SADECE 81 İL VE KALP BUTONU) ---------- */
const inp = $('#search'), res = $('#results'); let searchTimer = null; let lastQuery = '';

function renderSearchResults(provinceMatches) {
  let html = '';
  const favs = getFavs();
  
  if (provinceMatches.length) {
    html += provinceMatches.map((c, i) => {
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
        </div>
      `;
    }).join('');
  }
  
  if (!html) { res.innerHTML = '<div class="n" style="padding:10px 14px;font-size:.85rem">Sonuç bulunamadı</div>'; } else { res.innerHTML = html; }
  res.hidden = false;
}

function showResults() {
  const q = norm(inp.value.trim()); 
  if (!q) { res.hidden = true; return; }
  lastQuery = q; 
  
  // Sadece yerel 81 il listesinden anında filtreleme yap
  const provinceMatches = CITIES.filter(c => norm(c.n).includes(q));
  renderSearchResults(provinceMatches);
}

inp.oninput = showResults; 
inp.onfocus = () => { if(inp.value.trim() !== '') showResults(); };
inp.onkeydown = e => { if (e.key === 'Enter') { const b = res.querySelector('button'); if (b) b.click(); } if (e.key === 'Escape') res.hidden = true; };

res.onclick = e => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    e.stopPropagation();
    const cityName = favBtn.dataset.fav;
    let favs = getFavs();
    if (favs.includes(cityName)) {
      favs = favs.filter(n => n !== cityName);
      toast(`${cityName} favorilerden çıkarıldı`);
    } else {
      favs.push(cityName);
      toast(`${cityName} favorilere eklendi`);
    }
    saveFavs(favs);
    showResults();
    return;
  }

  const b = e.target.closest('button'); if (!b) return;
  const type = b.dataset.type;
  if (type === 'city') { 
    const c = CITIES.find(c => c.n === b.dataset.n); 
    if(c) selectCity(c); 
  }
  inp.value = ''; res.hidden = true;
};

setInterval(() => { const c = $('#clock'); if (c) c.textContent = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); }, 1000);

setInterval(async () => {
  try {
    const visibleCities = [S.c, ...CITIES.filter(c => BIG_CITIES.includes(c.n)), ...getFavs().map(n => CITIES.find(c => c.n === n))];
    const uniqueCities = Array.from(new Set(visibleCities)).filter(c => c); 
    
    await fetchVisibleCitiesWeather(uniqueCities);
    S.fx = await fetchDetailed(S.c.lat, S.c.lon); S.lastFxUpdate = Date.now();
    if (S.mode === 'air') S.aqi = await fetchDetailedAQI(S.c.lat, S.c.lon);
    renderDays(); if (S.mode === 'air') renderChart(); renderHourly(); renderCities(); renderMarkers();
    renderFavoritesUI(); 
    $('#bellDot').classList.remove('off');
  } catch { }
}, 300000);

async function init() {
  if (localStorage.getItem('wx.theme') === 'light') { document.body.classList.add('light'); }
  checkUser();
  buildMap(); showLoading(); renderCities(); renderFavoritesUI();
  try {
    const initCities = [S.c, ...CITIES.filter(c => BIG_CITIES.includes(c.n)), ...getFavs().map(n => CITIES.find(c => c.n === n))];
    const uniqueInitCities = Array.from(new Set(initCities)).filter(c => c);
    
    await fetchVisibleCitiesWeather(uniqueInitCities);
    S.fx = await fetchDetailed(S.c.lat, S.c.lon); S.lastFxUpdate = Date.now();
    hideLoading(); renderDays(); if (S.mode === 'air') renderChart(); renderHourly(); renderCities(); renderMarkers();
    renderFavoritesUI(); 
    S.cx = X(S.c.lon); S.cy = Y(S.c.lat);
  } catch (e) { hideLoading(); toast('Hava durumu verisi alınamadı'); }
}
init();
