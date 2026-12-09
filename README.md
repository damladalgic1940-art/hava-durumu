# 🌦️ Hava Durumu – Türkiye

<p align="center">
  <strong>Türkiye'nin hava durumunu modern ve kullanıcı dostu bir arayüzle keşfedin.</strong>
  <br>
  Gerçek zamanlı hava durumu, 7 günlük tahmin, hava kalitesi ve konum servislerini tek bir platformda sunan web uygulaması.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Open--Meteo-API-4CAF50?style=for-the-badge" alt="Open Meteo">
  <img src="https://img.shields.io/badge/Responsive-Design-8A2BE2?style=for-the-badge" alt="Responsive">
</p>

---

## 📸 Uygulama Görselleri

### 📱 Mobil Görünüm

Uygulamanın mobil cihazlar için optimize edilmiş ana sayfası.

<p align="center">
  <img src="assets/mobile-home.png" alt="Hava Durumu Mobil Ana Sayfa" width="300">
</p>

### 💻 Masaüstü Görünümü

Geniş ekranlar için tasarlanmış masaüstü arayüzü.

<p align="center">
  <img src="assets/desktop-home.png" alt="Hava Durumu PC Ana Sayfa" width="850">
</p>

---

## 🎬 Uygulama Tanıtım Videosu

Uygulamanın özelliklerini, mobil arayüzünü ve kullanım deneyimini aşağıdaki bağlantıdan inceleyebilirsiniz.

<p align="center">
  <a href="(https://github.com/user-attachments/assets/9e4804c6-f4dd-4c82-b56d-e034b1103c20)">
    <img src="https://img.shields.io/badge/▶_Uygulama_Tanıtım_Videosunu_İzle-1E88E5?style=for-the-badge&logo=youtube&logoColor=white" alt="Tanıtım Videosu">
  </a>
</p>

---

## ✨ Özellikler

- 🌤️ Gerçek zamanlı hava durumu bilgileri
- 📅 7 günlük hava durumu tahmini
- 🕒 Günlere göre saatlik hava durumu tahmini
- 🌫️ Avrupa AQI standardına göre hava kalitesi bilgisi
- 🔎 Türkiye genelinde 81 il, ilçe ve yerleşim yeri arama
- ⭐ Favori şehirleri kaydetme ve yönetme
- 📍 Cihaz konumuna göre hava durumu görüntüleme
- ⚙️ Konum iznini ayarlardan yönetebilme
- 🔐 Kayıt ve giriş sistemi
- 👤 Profil ve kullanıcı ayarları
- 🌙 Açık ve koyu tema seçenekleri
- 🌡️ Celsius (°C) ve Fahrenheit (°F) sıcaklık birimi
- 📱 Mobil, tablet ve masaüstü uyumlu tasarım

---

## 🚀 Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| HTML5 | Sayfa yapısı ve içerik |
| CSS3 | Tasarım, animasyonlar ve responsive yapı |
| JavaScript (ES6+) | Uygulama mantığı ve dinamik işlemler |
| Open-Meteo API | Hava durumu ve tahmin verileri |
| Open-Meteo Air Quality API | Hava kalitesi verileri |
| BigDataCloud API | Konum ve adres bilgileri |
| Geolocation API | Cihaz konumunu alma |
| LocalStorage | Kullanıcı tercihlerini ve favorileri saklama |
| SVG | Vektörel harita ve grafik öğeleri |

---

## 🔗 API Kaynakları ve Dokümantasyon

Projede kullanılan servisler, hava durumu ve konum verilerinin elde edilmesini sağlar.

### 🌤️ Open-Meteo – Weather API

Gerçek zamanlı hava durumu, saatlik tahmin ve günlük hava durumu verileri için kullanılır.

- [Open-Meteo Resmi Web Sitesi](https://open-meteo.com/)
- [Weather Forecast API Dokümantasyonu](https://open-meteo.com/en/docs)
- [API Kullanım Rehberi](https://open-meteo.com/en/docs#api_documentation)

### 🌫️ Open-Meteo – Air Quality API

Hava kalitesi bilgileri ve Avrupa AQI değerlerinin alınmasını sağlar.

- [Air Quality API Dokümantasyonu](https://open-meteo.com/en/docs/air-quality-api)

### 📍 BigDataCloud API

Koordinat ve adres bilgileri arasında dönüşüm yapmak, konum verilerini anlamlandırmak için kullanılır.

- [BigDataCloud Resmi Web Sitesi](https://www.bigdatacloud.com/)
- [Reverse Geocoding API](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api)
- [API Dokümantasyonu](https://www.bigdatacloud.com/geocoding-apis)

### 🌐 Tarayıcı Geolocation API

Kullanıcının cihaz konumunu alarak bulunduğu bölgeye ait hava durumu verilerini görüntülemek için kullanılır.

- [MDN – Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

---

## ⚙️ Teknik Detaylar

- Arayüz CSS Grid ve Flexbox kullanılarak oluşturulmuştur.
- JavaScript ES6+ özelliklerinden yararlanılmıştır.
- API istekleri `fetch()` yöntemiyle gerçekleştirilmiştir.
- Birden fazla şehrin hava durumu verileri tek istekte alınarak gereksiz API trafiği azaltılmıştır.
- Hava durumu verileri 5 dakikada bir otomatik olarak yenilenir.
- Favori şehirler ve kullanıcı tercihleri LocalStorage içerisinde saklanır.
- Geolocation API ile cihaz konumuna erişim sağlanır.
- Farklı ekran boyutları için responsive tasarım uygulanmıştır.

---

## 💻 Kurulum ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz.

**1. Repoyu klonlayın:**

```bash
git clone REPO_URL
```

**2. Proje klasörüne girin:**

```bash
cd Hava-Durumu-Turkiye
```

**3. Projeyi çalıştırın:**

`index.html` dosyasını tarayıcınızda açın veya Visual Studio Code üzerinden Live Server kullanın.

> Not: Konum servislerinin çalışması için güvenli bağlantı (HTTPS) veya localhost gerekebilir.

---

## 📂 Proje Görsel Dosyaları

```text
assets/
├── mobile-home.png
├── desktop-home.png
└── demo.gif
```

---

## 🎯 Proje Amacı

Bu proje, web geliştirme alanındaki bilgi ve becerileri uygulamalı olarak geliştirmek amacıyla hazırlanmış bir staj / performans projesidir.

HTML5, CSS3 ve Vanilla JavaScript kullanılarak geliştirilen uygulamada API entegrasyonu, dinamik veri yönetimi, kullanıcı tercihleri, konum servisleri ve responsive tasarım gibi modern web geliştirme konuları uygulanmıştır.

Projenin temel amacı, kullanıcıların Türkiye genelindeki hava durumu bilgilerine kolay, hızlı ve anlaşılır bir şekilde ulaşabileceği işlevsel bir web uygulaması geliştirmektir.

---

## 👩‍💻 Geliştirici

**Hava Durumu – Türkiye**

HTML5, CSS3 ve Vanilla JavaScript ile geliştirilmiştir.

---

<p align="center">
  🌦️ <strong>Hava Durumu – Türkiye</strong>
  <br>
  <em>Hava durumunu takip etmenin modern yolu.</em>
</p>
