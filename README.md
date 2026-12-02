# 🌦️ Hava Durumu – Türkiye

HTML5, CSS3 ve Vanilla JavaScript ile geliştirilmiş modern, duyarlı (responsive) hava durumu uygulaması. Open-Meteo ve BigDataCloud API'leri ile gerçek zamanlı hava durumu, hava kalitesi ve konum verilerini gösterir.

## 🚀 Kullanılan Teknolojiler

- HTML5
- CSS3 (Grid, Flexbox, CSS Variables, Container Query)
- Vanilla JavaScript (ES6+)
- Open-Meteo API (tahmin, hava kalitesi, şehir arama)
- BigDataCloud API (konumdan şehir/ilçe bulma)
- Geolocation API
- LocalStorage
- SVG

## ✨ Özellikler

- Gerçek zamanlı hava durumu ve 7 günlük tahmin
- Saatlik tahmin (güne tıklayınca o günün saatleri)
- Hava kalitesi (Avrupa AQI) görünümü
- 81 il, ilçe ve yerleşim yeri arama
- Favori şehirleri kaydetme ve düzenleme
- Cihaz konumunu kullanma; ayarlardan açılıp kapatılabilen otomatik konum izni
- Kayıt / giriş sistemi, profil ve ayarlar sayfaları
- Tema (açık/koyu) ve sıcaklık birimi (°C/°F) tercihleri
- SVG koordinatlarıyla oluşturulmuş, yakınlaştırılabilir Türkiye haritası (hava, sıcaklık, rüzgar ve yağış katmanları)
- Tam ekran harita
- PC, tablet ve mobil uyumlu tasarım

## 🔧 Teknik Detaylar

- Arayüz CSS Grid ve Flexbox ile oluşturulmuştur. Harita, kutu boyutundan bağımsız olarak 2:1 oranını korur; böylece şehir işaretçileri her ekranda doğru konumda kalır.
- Birden fazla şehrin anlık verisi **tek istekle** (toplu sorgu) alınır, böylece API istek sayısı azalır.
- Veriler 5 dakikada bir otomatik yenilenir.
- Kullanıcı bilgileri, favoriler ve tercihler `localStorage` içinde saklanır.
- Saat hesaplamaları API'nin kendi saat dizisiyle yapılır; saat dilimi kaynaklı kaymalar önlenmiştir.

## 🎓 Proje Amacı

Bu proje, web geliştirme becerilerini uygulamak ve geliştirmek amacıyla hazırlanmış bir staj / performans projesidir.
