# 🌦️ Hava Durumu – Türkiye

HTML5, CSS3 ve Vanilla JavaScript ile geliştirilmiş; **Open-Meteo**, **BigDataCloud** ve **Geolocation** API'lerini kullanarak gerçek zamanlı hava durumu, hava kalitesi ve konum verileri sunan duyarlı web uygulaması.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## ✨ Özellikler

### 🌍 Konum, Harita ve Arama
- **81 İl ve Yerleşim Yeri Arama:** İl, ilçe ve yerleşim yerleri arasında hızlı arama.
- **Etkileşimli Türkiye Haritası:** SVG tabanlı, yakınlaştırılabilir harita üzerinden konum seçimi.
- **Cihaz Konumu:** Tarayıcı konum servisi desteği ve ayarlardan yönetilebilen konum izni.

### ⛅ Hava Durumu ve Hava Kalitesi
- **Anlık ve 7 Günlük Tahmin:** Güncel hava durumu verileri ve haftalık görünüm.
- **Saatlik Detay:** İlgili güne tıklandığında o güne ait saatlik tahminlerin görüntülenmesi.
- **Hava Kalitesi (AQI):** Avrupa hava kalitesi indeksi görünümü.

### 👤 Hesap, Favoriler ve Kişiselleştirme
- **Favori Şehirler:** Sık takip edilen şehirleri kaydetme ve düzenleme.
- **Kullanıcı Ekranları:** Kayıt/giriş akışı, profil ve ayarlar sayfaları.
- **Tema ve Birim Tercihleri:** Açık/koyu tema geçişi ve `°C` / `°F` sıcaklık birimi seçimi.
- **Duyarlı Tasarım:** Masaüstü, tablet ve mobil ekranlara uyumlu arayüz.

---

## 🚀 Kullanılan Teknolojiler

- **Arayüz:** HTML5, CSS3 (Grid, Flexbox, CSS Variables), SVG
- **Mantık ve Veri:** Vanilla JavaScript (ES6+), `localStorage`, Geolocation API
- **Dış Servisler:** Open-Meteo API, BigDataCloud API

---

## 🔧 Teknik Detaylar

- **Performans ve API Optimizasyonu:** Çoklu şehir sorgularının tek istekte birleştirilmesiyle API çağrı sayısı azaltılmıştır; veriler **5 dakikada bir** otomatik güncellenir.
- **Yerel Kalıcılık:** Kullanıcı verileri, favori şehirler ve tema/birim tercihleri `localStorage` üzerinde tutulur.
- **Düzen Mimarisi:** Sayfa yerleşimi CSS Grid, Flexbox ve CSS değişkenleri ile modüler biçimde kurgulanmıştır.

---

## 📁 Proje Yapısı

```text
├── index.html
├── css/
├── js/
└── README.md
