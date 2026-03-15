# Product Requirements Document (PRD)
# Proje: Not Defteri

---

## 1. Genel Bakış

### Proje Adı
Not Defteri (Simple Notepad)

### Proje Özeti
Kullanıcıların hızlıca not ekleyebildiği, silebildiği ve düzenleyebildiği, Vanilla HTML/CSS/JS ile geliştirilmiş tek sayfa web uygulaması.

### Hedef Kitle
- Basit not alma ihtiyacı olan kullanıcılar
- Karmaşık özellikler gerektirmeyen, sade ve hızlı bir çözüm isteyenler

### Platform
Web (tarayıcıda çalışan tek sayfa uygulama)

---

## 2. Teknik Gereksinimler

### Teknoloji Stack
- **HTML5**: Tek index.html dosyası
- **CSS3**: Dahili stil (harici CSS dosyası yok)
- **JavaScript (ES6+)**: Dahili script (harici JS dosyası yok)
- **Framework**: Yok (Vanilla)
- **Veri Saklama**: LocalStorage (tarayıcı içi kalıcı depolama)

### Veri Yapısı
```javascript
{
  id: "uuid-string",
  title: "Not başlığı",
  content: "Not içeriği",
  createdAt: "2024-01-01T12:00:00Z",
  updatedAt: "2024-01-01T14:30:00Z"
}
```

### API Gereksinimleri
Yok — tamamen istemci taraflı çalışır.

### Güvenlik Gereksinimleri
- XSS koruması: Kullanıcı girdileri HTML olarak render edilmeden önce escape edilmeli
- Input validation: Başlık ve içerik alanları için maksimum karakter limiti

---

## 3. Fonksiyonel Gereksinimler

### Özellikler

#### 3.1 Not Ekleme
- Kullanıcı "Yeni Not" butonuna tıklar
- Modal/popup açılır
- Başlık (opsiyonel) ve içerik (zorunlu) girilir
- "Kaydet" ile not oluşturulur
- Notlar listesinin en üstüne eklenir (yeniden eskiye sıralı)

#### 3.2 Not Silme
- Her notun yanında silme ikonu/butonu bulunur
- Tıklandığında onay dialogu gösterilir
- "Evet" ile not kalıcı olarak silinir
- Silinen geri alınamaz

#### 3.3 Not Düzenleme
- Her notun yanında düzenleme ikonu/butonu bulunur
- Tıklandığında aynı modal açılır (amaç "Düzenleme" modunda)
- Başlık ve içerik doldurulmuş gelir
- "Güncelle" ile not güncellenir
- `updatedAt` timestamp'i yenilenir

#### 3.4 Not Listeleme
- Tüm notlar liste halinde gösterilir
- Her not kartı şunları gösterir:
  - Başlık (varsa)
  - İçeriğin ilk 100 karakteri (kısaltılmış)
  - Oluşturulma tarihi
  - Son güncelleme tarihi (güncellendiyse)
- Notlar tarihe göre sıralı (en yeni üstte)

#### 3.5 Arama/Filtreleme (Opsiyonel)
- Arama kutusu ile not başlıkları ve içeriğinde arama yapılabilir
- Anlık filtreleme (yazarken)

---

## 4. UI/UX Gereksinimleri

### Sayfa Yapısı (Tek Sayfa)

#### Header
- Uygulama başlığı: "Not Defteri"
- "Yeni Not" butonu (sağ üst köşe)

#### Ana İçerik
- Arama kutusu (opsiyonel, header'da)
- Not listesi (kart formatında)
- Boş durum: "Henüz notunuz yok. Yeni not ekleyin!" mesajı

#### Not Kartı
- Başlık (varsa, kalın)
- İçerik önizleme (max 2 satır, ellipsis)
- Tarih bilgisi (güncellendiyse "Düzenlendi: X", yoksa "Oluşturuldu: X")
- İşlem butonları: Düzenle (simge), Sil (simge)

#### Modal (Ekleme/Düzenleme)
- Başlık: "Yeni Not" veya "Notu Düzenle"
- Başlık inputu (placeholder: "Başlık (opsiyonel)")
- İçerik textarea (placeholder: "Notunuzu yazın...")
- İptal butonu
- Kaydet/Güncelle butonu

### Renk Paleti
- Arka plan: Açık gri (#f5f5f5)
- Kart arka planı: Beyaz (#ffffff)
- Primary: Mavi (#3b82f6)
- Danger/Sil: Kırmızı (#ef4444)
- Text: Koyu gri (#1f2937)
- Secondary text: Gri (#6b7280)

### Tipografi
- Font: System font stack (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)
- Başlık: 24px, kalın
- Kart başlık: 16px, yarı kalın
- Gövde metin: 14px, normal

### Düzen (Responsive)
- Mobil: Tek sütun, tam genişlik kartlar
- Tablet/Desktop: Maksimum 800px container, ortalanmış

### Etkileşimler
- Hover: Kartta hafif gölge artışı
- Buton hover: Renk koyulaşması
- Modal: Fade-in animasyonu
- Silme onayı: SweetAlert veya native confirm dialog

---

## 5. Kabul Kriterleri

### Must Have (MVP)
- [ ] Kullanıcı yeni not ekleyebilmeli
- [ ] Kullanıcı mevcut notu düzenleyebilmeli
- [ ] Kullanıcı notu silebilmeli (onay ile)
- [ ] Notlar LocalStorage'da kalıcı olmalı
- [ ] Sayfa yenilendiğinde notlar korunmalı
- [ ] Notlar tarihe göre sıralı olmalı
- [ ] Boş not eklenememeli (içerik zorunlu)
- [ ] XSS koruması çalışmalı

### Should Have
- [ ] Arama/filtreleme özelliği
- [ ] Not sayısı göstergesi ("Toplam X not")
- [ ] Yükleme animasyonu (opsiyonel)

### Could Have
- [ ] Dark mode toggle
- [ ] Notları dışa aktar (JSON)
- [ ] Notları içe aktar (JSON)

---

## 6. Kısıtlamalar

- Tek dosya (index.html) veya minimal dosya yapısı
- Backend yok — tamamen istemci taraflı
- Karmaşık auth/giriş sistemi yok
- Gerçek zamanlı işbirliği yok
- Mobil uygulama yok (sadece web)

---

## 7. Proje Yapısı

```
~/projects/not-defteri/
├── index.html          # Ana HTML dosyası (tüm markup)
├── styles.css          # Tüm stiller
├── app.js             # Uygulama mantığı
└── README.md          # Proje açıklaması (opsiyonel)
```

Alternatif tek dosya yapısı:
```
~/projects/not-defteri/
└── index.html          # HTML + CSS (style tag) + JS (script tag)
```

---

## 8. Milestone'lar

1. **MVP**: Tek sayfa, not ekle/sil/düzenle, LocalStorage
2. **Polish**: UI iyileştirmeleri, animasyonlar, responsive
3. **Bonus**: Arama, dark mode, export/import

---

*Bu PRD, geliştiricinin kodsuz olarak uygulamayı geliştirebileceği detay seviyesinde hazırlanmıştır.*
