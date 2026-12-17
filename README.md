# Internet Programlama Vize Projesi

**Öğrenci:** Gizem Sontay — 25580123  
**Ders:** İnternet Programlama  
**Bölüm:** Bilgisayar Programcılığı (Meslek Yüksekokulu)

**Canlı demo:** https://gizems05.github.io/internet-programlama-vize/  
**Kaynak kod:** https://github.com/gizemS05/internet-programlama-vize

## Projenin Amacı

Bu proje, React.js'in temel kavramlarını (fonksiyon bileşenleri, `useState`, props, `map()` ve `filter()`) uygulamalı olarak göstermek için hazırlanmıştır. Aynı sayfada birbirinden bağımsız çalışan iki uygulama bulunur:

1. **Öğrenci Not Takip Paneli** (Soru 1)
2. **Yapılacak İşler Uygulaması** (Soru 2)

Sunucu, API veya veritabanı kullanılmamıştır. Bütün veriler React state içinde tutulur, bu yüzden sayfa yenilendiğinde sıfırlanır.

## Kullanılan Teknolojiler

- React.js (fonksiyon bileşenleri, `useState`, props)
- JavaScript (ES6+: `map`, `filter`, spread `...`, arrow function)
- Vite (geliştirme sunucusu ve derleme aracı)
- CSS (Flexbox, media query ile mobil uyum)

Ek bir kütüphane kullanılmamıştır.

## Proje Klasör Yapısı

```
internet-programlama-vize/
├── .github/workflows/
│   └── deploy.yml            # GitHub Pages'e otomatik yayın
├── public/
│   └── favicon.svg
├── screenshots/              # Ekran görüntüleri
├── src/
│   ├── components/
│   │   ├── NotPaneli.jsx       # Soru 1: öğrenci state'i, ekleme, silme, istatistik
│   │   ├── OgrenciFormu.jsx    # Ad/not formu ve doğrulama
│   │   ├── OgrenciListesi.jsx  # Öğrencileri map() ile listeleme, Sil butonu
│   │   ├── GorevPaneli.jsx     # Soru 2: görev state'i, filtre, sayaçlar
│   │   ├── GorevFormu.jsx      # Görev ekleme formu (trim kontrolü)
│   │   └── GorevListesi.jsx    # Görevleri checkbox ve Sil ile listeleme
│   ├── App.jsx               # İki paneli alt alta gösteren ana bileşen
│   ├── App.css               # Kart, form, buton, liste ve mobil stilleri
│   ├── index.css             # Genel sayfa stilleri
│   └── main.jsx              # React'in giriş noktası
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Kurulum ve Çalıştırma

Bilgisayarda **Node.js** (v20 veya üzeri) kurulu olmalıdır.

1. ZIP dosyasını bir klasöre çıkarın ve terminalde o klasöre girin:
   ```bash
   cd internet-programlama-vize
   ```
2. Gerekli paketleri yükleyin:
   ```bash
   npm install
   ```
3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
4. Tarayıcıda terminalde yazan adresi açın (genellikle `http://localhost:5173`).

## Uygulamanın Özellikleri

### Soru 1: Öğrenci Not Takip Paneli

- Öğrenci adı ve notu ile öğrenci ekleme (kontrollü form, `preventDefault`)
- Doğrulama:
  - Ad boş olamaz.
  - Not boş olamaz.
  - Not 0–100 arasında olmalıdır. 0 geçerlidir; negatif değerler ve 101 üzeri reddedilir.
- Hatalı girişte anlaşılır hata mesajı, başarılı eklemeden sonra formun temizlenmesi
- Her kayda benzersiz `id` (`crypto.randomUUID()`); aynı isimli öğrenciler eklenebilir
- `map()` ile listeleme (`key` = `id`)
- `filter()` ile id üzerinden silme
- Toplam öğrenci sayısı ve iki ondalık basamaklı ortalama not
- Liste boşken "Henüz öğrenci eklenmedi" mesajı ve ortalama yerine "—"

### Soru 2: Yapılacak İşler

- Görev ekleme; boş veya yalnızca boşluktan oluşan görevler `trim()` ile reddedilir
- Yeni görev `tamamlandi: false` ile oluşturulur
- Checkbox ile tamamlama ve geri alma (`map()` ile güncelleme); tamamlanan görev üzeri çizili görünür
- `filter()` ile id üzerinden silme
- **Tümü / Aktif / Tamamlanan** filtreleri (asıl diziyi değiştirmeden)
- Filtreden bağımsız **Toplam / Aktif / Tamamlanan** sayaçları
- "Henüz görev yok" ve "Bu filtrede görev yok" boş durum mesajları

### Tasarım

- Açık arka plan, beyaz kartlar, hafif gölgeler ve yuvarlak köşeler
- Hover efektli butonlar
- 600px'ten dar ekranlar için mobil uyumlu düzen; yatay taşma yok

## useState, Props ve Filtrelenmiş Liste Açıklaması

`useState`, bir bileşenin ekranı etkileyen verisini saklamamızı sağlayan React hook'udur; set fonksiyonu çağrıldığında React bileşeni yeniden çizer ve ekran güncellenir. Bu projede `NotPaneli` öğrenci dizisini, `GorevPaneli` ise görev dizisini ve seçili filtreyi kendi state'inde tutar; bu yüzden iki panel birbirinden bağımsız çalışır. Props, üst bileşenden alt bileşene veri ve fonksiyon aktarmak için kullanılır; örneğin `OgrenciListesi` öğrenci dizisini ve `ogrenciSil` fonksiyonunu props ile alır. Alt bileşenler state'i kendileri değiştirmez, props ile gelen fonksiyonu çağırarak üst bileşenden değişiklik ister. Asıl görev dizisi `gorevler` state'idir ve yalnızca ekleme, silme ve tamamlama işlemlerinde yeni bir diziyle güncellenir. Filtrelenmiş liste ise her çizimde `filter()` ile asıl diziden üretilen geçici bir dizidir ve yalnızca ekranda neyin gösterileceğini belirler. Bu sayede "Aktif" filtresi seçildiğinde tamamlanan görevler silinmez, sadece gizlenir; "Tümü" seçildiğinde hepsi geri görünür. Sayaçlar da filtrelenmiş listeden değil asıl diziden hesaplandığı için filtre değişse bile doğru kalır.

## Ekran Görüntüleri

Ekran görüntüleri `screenshots/` klasöründedir. Her soru için en az iki görüntü bulunur:

| Dosya | İçerik |
|---|---|
| `soru1-liste.jpg` | Ali (80) ve Ayşe (60) eklenmiş: öğrenci sayısı 2, ortalama 70.00 |
| `soru1-hata.jpg` | 101 notu girilince "Not 0 ile 100 arasında olmalıdır." mesajı |
| `soru2-sayaclar.jpg` | Sayaçlar: Toplam 2, Aktif 1, Tamamlanan 1 |
| `soru2-filtre.jpg` | Aktif filtresi seçili, yalnızca "Ödev yükle" görünüyor |

## Kaynaklar

- React resmi dokümantasyonu: https://react.dev/learn
- React `useState`: https://react.dev/reference/react/useState
- Vite resmi dokümantasyonu: https://vite.dev/guide/
- MDN Web Docs: `Array.prototype.map()`, `Array.prototype.filter()`, `String.prototype.trim()`, CSS Flexbox, https://developer.mozilla.org/tr/
- İnternet Programlama ders notları

## Yapay Zekâ Kullanımı Beyanı

Bu projenin geliştirilmesinde yapay zekâ desteği (Claude, Anthropic) kullanılmıştır. Yapay zekâ; proje kurulumu, klasör yapısı, bileşen kodlarının yazılması, CSS tasarımı ve test senaryolarının uygulanması aşamalarında adım adım rehber olarak kullanılmıştır. Kodlar tarafımdan incelenmiş, çalıştırılmış, ödevde istenen test senaryolarıyla denenmiş ve her bölümün ne işe yaradığı öğrenilmiştir.
