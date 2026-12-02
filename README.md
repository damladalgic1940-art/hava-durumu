<div align="center">

# 🌦️ Hava Durumu – Türkiye

HTML5, CSS3 ve Vanilla JavaScript ile geliştirilmiş modern, duyarlı hava durumu uygulaması.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-4a90d9)

### 🔗 [Canlı Demo]([https://damladalgic1940-art.github.io/hava-durumu/])

<img src="screenshots/masaustu.png" alt="Masaüstü görünüm" width="90%">

</div>

## 🎬 Tanıtım Videosu

<!-- GitHub'da bu dosyayı düzenlerken videoyu (mp4) buraya sürükleyip bırak; otomatik link oluşur. Oluşan linki bu satırın yerine yapıştır. -->
https://github.com/user-attachments/assets/VIDEO_ID

## 📸 Ekran Görüntüleri

| Masaüstü | Mobil |
|:---:|:---:|
| <img src="screenshots/masaustu.png" width="480"> | <img src="screenshots/mobil.png" width="220"> |

| Hava kalitesi | Harita | Profil |
|:---:|:---:|:---:|
| <img src="screenshots/hava-kalitesi.png" width="300"> | <img src="screenshots/harita.png" width="300"> | <img src="screenshots/profil.png" width="300"> |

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

## 🚀 Kullanılan Teknolojiler

- HTML5
- CSS3 (Grid, Flexbox, CSS Variables, Container Query)
- Vanilla JavaScript (ES6+)
- Open-Meteo API (tahmin, hava kalitesi, şehir arama)
- BigDataCloud API (konumdan şehir/ilçe bulma)
- Geolocation API
- LocalStorage
- SVG

## 🔧 Teknik Detaylar

- Arayüz CSS Grid ve Flexbox ile oluşturulmuştur. Harita, kutu boyutundan bağımsız olarak 2:1 oranını korur; böylece şehir işaretçileri her ekranda doğru konumda kalır.
- Birden fazla şehrin anlık verisi **tek istekle** (toplu sorgu) alınır, böylece API istek sayısı azalır.
- Veriler 5 dakikada bir otomatik yenilenir.
- Kullanıcı bilgileri, favoriler ve tercihler `localStorage` içinde saklanır.
- Saat hesaplamaları API'nin kendi saat dizisiyle yapılır; saat dilimi kaynaklı kaymalar önlenmiştir.

## 🎓 Proje Amacı

Bu proje, web geliştirme becerilerini uygulamak ve geliştirmek amacıyla hazırlanmış bir staj / performans projesidir.
