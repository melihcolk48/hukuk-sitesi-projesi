# ÇOLAK & KURU Avukatlık Ortaklığı
## Web Sitesi Proje Spesifikasyonu

> **Teslim Notu:** Bu doküman geliştirici/ajans ekibine yönelik hazırlanmıştır.  
> Tüm tasarım kararları, içerik yapısı, teknik gereksinimler ve sayfa bazlı detaylar burada tanımlanmıştır. Uygulama bu dokümana tam uygunluk göstermelidir.

---

## 1. Proje Özeti

| Alan | Bilgi |
|------|-------|
| **Büro Adı** | ÇOLAK & KURU Avukatlık Ortaklığı |
| **Konum** | Ankara, Türkiye |
| **Büro Yapısı** | 2 ortaklı avukatlık bürosu |
| **Dil** | Türkçe (varsayılan) + İngilizce (tam çeviri, dil seçici ile) |
| **Referans Tasarım** | Legal 500 listesindeki uluslararası hukuk bürolarının siteleri (Erdem & Erdem, Esin Attorney Partnership, Paksoy vb.) |
| **Birincil Amaç** | Kurumsal prestij ve imaj |
| **İkincil Amaçlar** | Müvekkil kazanmak (lead generation) · Hukuki blog/içerik paylaşımı |

---

## 2. Tasarım Dili & Stil Kılavuzu

### 2.1 Genel Estetik

Legal 500 listesindeki üst düzey hukuk bürosu sitelerinin ortak tasarım dili esas alınacaktır:

- **Tipografi ağırlıklı** — görsel yerine metin ve boşluk konuşturur
- **Minimal** — gereksiz dekoratif öge yok, her alan bir işlev taşır
- **Kurumsal ve ciddi** — güven hissi birincil öncelik
- **Geniş whitespace** — hava veren, sıkışık olmayan layout
- Scroll animasyonları varsa subtle (hafif fade-in); flash/bounce/pop animasyon kesinlikle yok

### 2.2 Renk Paleti

| Rol | Renk | Hex |
|-----|------|-----|
| Birincil Arka Plan | Koyu lacivert / antrasit siyah | `#0D0F1A` |
| İkincil Arka Plan | Açık krem gri (bölüm ayırıcı) | `#F5F4F0` |
| Birincil Metin (koyu bg) | Kırık beyaz / krem | `#F0EDE6` |
| Birincil Metin (açık bg) | Koyu antrasit | `#1A1A1A` |
| Vurgu Rengi | Mat altın | `#B8965A` |
| İkincil Vurgu | Açık altın / krem altın | `#D4A96A` |
| Ayırıcı Çizgiler | Şeffaf altın — ince 0.5–1px | `rgba(184,150,90,0.4)` |

> **Not:** Parlak, canlı renkler kesinlikle kullanılmayacak. Palet soylu, mat ve zamansız olmalı.

### 2.3 Tipografi

#### Başlıklar (H1–H3)
- **Font:** `Playfair Display` veya `Cormorant Garamond` (Google Fonts)
- **Stil:** Serif, zarif, editorial
- **Ağırlık:** Regular (400) veya Medium (500) — bold kaçınılacak
- **Boyutlar:** H1: 56–72px · H2: 36–48px · H3: 24–30px
- **Letter-spacing:** Başlıklarda hafif negatif veya sıfır

#### Gövde Metni
- **Font:** `Inter` veya `DM Sans` (Google Fonts)
- **Boyut:** 16–18px
- **Line-height:** 1.7–1.8
- **Ağırlık:** Regular (400)

#### Navigasyon & Etiketler
- **Font:** `Inter` — tümü büyük harf, geniş letter-spacing (2–4px)
- **Boyut:** 11–13px
- **Ağırlık:** Medium (500)

### 2.4 Logo Tasarımı

**Konsept:** Legal 500 büroları gibi saf wordmark — ikon/amblem yok.

```
ÇOLAK & KURU
─────────────────────────
AVUKATLIK ORTAKLIĞI · ANKARA
```

- **Font:** Playfair Display veya Cormorant Garamond — ince/regular kesim
- **Renklendirme:**
  - `ÇOLAK` ve `KURU` → Krem beyaz `#F0EDE6` (koyu bg) / Koyu `#1A1A1A` (açık bg)
  - `&` → Mat altın `#B8965A` (her iki versiyonda da altın kalır)
  - Tagline → Gri krem, küçük font, geniş letter-spacing
- **Çıktılar (tümü zorunlu):**
  - SVG — vektör, koyu arka plan versiyonu
  - SVG — vektör, açık arka plan versiyonu
  - PNG şeffaf arka plan — 2x retina çözünürlük
  - Favicon — 32x32 ve 64x64 px, `Ç` veya `C·K` monogram

---

## 3. Site Yapısı & Sayfalar

### 3.1 Header / Navigasyon

- **Pozisyon:** Sticky — scroll ile kaybolmaz
- **Başlangıç:** Şeffaf arka plan (hero üzerinde)
- **Scroll sonrası:** Koyu arka plan `#0D0F1A` + hafif drop shadow — smooth transition
- **Düzen:**

```
[Logo — sol]    [Hizmetlerimiz · Ekibimiz · Hakkımızda · Blog · İletişim]    [TR / EN — sağ]
```

- Hover efekti: Altın renk geçişi (0.2s ease)
- Aktif sayfa: Altın ince alt çizgi
- Mobil: Hamburger → slide-in drawer menü (sağdan açılır)
- Dil seçici: `TR | EN` — tıklanınca dil değişir, aynı sayfanın çevirisi açılır

---

### 3.2 Ana Sayfa

#### Bölüm 1 — Hero (Full Screen)

- **Yükseklik:** 100vh
- **Arka plan:** Koyu tonlu yüksek kalite fotoğraf (Ankara silueti, hukuk temalı mimari, ofis içi) + koyu overlay (%65 opacity) **VEYA** saf koyu arka plan `#0D0F1A` — iki seçenek de kabul edilebilir
- **İçerik (sol hizalı veya ortalı — tasarımcı kararı):**

```
[Küçük etiket — büyük harf, letter-spaced, altın rengi]
ANKARA · TÜRKİYE

[Ana başlık — büyük serif, 2 satır]
Hukuki Mükemmeliyette
Güvenilir Ortağınız.

[Alt başlık — küçük, krem, 2 satır]
Ceza, ticaret, iş ve bilişim hukuku alanlarında
Ankara merkezli avukatlık ortaklığı.

[CTA Butonlar — yatay]
[Hizmetlerimizi İnceleyin]    [İletişime Geçin →]
```

- **Buton 1 (birincil):** Altın kenarlıklı, şeffaf içi, beyaz metin — hover: altın dolgu
- **Buton 2 (ikincil):** Kenarlıksız, sadece metin + ok ikon → hover: altın renk
- **Scroll işareti:** Alt ortada aşağı yönlü animasyonlu ok veya chevron

#### Bölüm 2 — Uzmanlık Alanları

- **Arka plan:** `#F5F4F0` (hero'nun zıttı — açık)
- **Başlık:** `Uzmanlık Alanlarımız`
- **Alt başlık:** Kısa bir cümle (örn. "Hukuki uzmanlığımız beş temel alanda yoğunlaşmaktadır.")
- **Layout:** 5 kart — 3+2 grid veya 5'li yatay kaydırma (mobilde swipe)
- **Her kart:**
  - İnce line-art ikon (ceza için terazi, ticaret için握手 vb.)
  - Hizmet başlığı
  - 2–3 satır açıklama
  - `Daha Fazla →` linki (altın rengi)
  - Hover: Altın alt kenarlık belirir + hafif yukarı kayma (4px)

| # | Alan |
|---|------|
| 1 | Ceza Hukuku |
| 2 | Ticaret & Şirketler Hukuku |
| 3 | İş ve İşçi Hukuku |
| 4 | Bilişim Hukuku |
| 5 | KVKK & Veri Koruma |

#### Bölüm 3 — Büro Hakkında (Kısa)

- **Arka plan:** Koyu `#0D0F1A`
- **Layout:** 2 kolon (50/50)
  - Sol: Küçük üst etiket + H2 başlık + 3–4 satır metin + `Hakkımızda →` butonu
  - Sağ: Profesyonel ofis veya avukat fotoğrafı — köşeli (border-radius: 0), ince altın kenarlık opsiyonel

#### Bölüm 4 — Ortaklar (Önizleme)

- **Arka plan:** `#F5F4F0`
- **Başlık:** `Ortaklarımız`
- **Layout:** 2 kart — yatay
- **Her kart:**
  - Fotoğraf (kare veya dikey, siyah-beyaz filtre opsiyonel)
  - Ad Soyad (serif)
  - Ünvan: Kurucu Ortak
  - Kısa bio (2 satır)
  - `Profili Görüntüle →`

#### Bölüm 5 — Son Blog Yazıları

- **Başlık:** `Hukuki Gündem`
- **Layout:** 3 kart — yatay grid
- **Her kart:**
  - Tarih + Kategori etiketi (altın rengi)
  - Başlık (serif)
  - Kısa özet (2–3 satır)
  - `Okumaya Devam Et →`
- **Alt link:** `Tüm Makaleleri Görüntüle →`

#### Bölüm 6 — İletişim CTA Banner

- Tam genişlik, koyu arka plan
- Solda: `Hukuki danışmanlık için bizimle iletişime geçin.`
- Sağda: Altın buton — `İletişim Formu →`

#### Footer

```
[Logo]              [Nav Linkleri — dikey]       [İletişim Bilgileri]
                    Hakkımızda                    Adres: ...
                    Hizmetler                     Tel: ...
                    Ekip                          E-posta: ...
                    Blog                          [LinkedIn ikonu]
                    İletişim

─────────────────────────────────────────────────────────────────────
© 2024 ÇOLAK & KURU Avukatlık Ortaklığı · Tüm Hakları Saklıdır.
Gizlilik Politikası · KVKK Aydınlatma Metni
```

- Arka plan: `#0A0C14` (hero'dan daha koyu)
- Üst kenarda ince altın çizgi

---

### 3.3 Hizmetler Sayfası

**URL:** `/hizmetler` | `/en/services`

- **Sayfa başı:** Tam genişlik dar banner — başlık + breadcrumb
- **Layout:** 
  - Sol: Sticky hizmet menüsü (sayfada ilerledikçe aktif alan highlight olur)
  - Sağ: Her hizmet için içerik bölümü (anchor link ile)

**Her hizmet bölümü:**
```
[Hizmet Adı — H2]
[Altın ince ayırıcı çizgi]
[Geniş açıklama — 150–250 kelime]
[Bu hizmette neler yapıyoruz — madde listesi, 4–6 madde]
[CTA: Bu Konuda Danışmanlık Alın →]
```

**5 Hizmet:**

**1. Ceza Hukuku**
- Soruşturma ve kovuşturma süreçlerinde savunma
- Ağır ceza davaları, tutukluluğun kaldırılması
- Şikâyet dilekçeleri, uzlaşma süreçleri

**2. Ticaret & Şirketler Hukuku**
- Şirket kuruluşu ve yapılandırma
- Ticari sözleşmeler ve müzakereler
- Ortaklık anlaşmazlıkları, M&A işlemleri
- Ticari uyuşmazlıklar ve dava takibi

**3. İş ve İşçi Hukuku**
- İş sözleşmelerinin hazırlanması ve incelenmesi
- İşe iade davaları, kıdem/ihbar tazminatı uyuşmazlıkları
- İş güvencesi, fesih süreçleri
- İşyeri politikaları ve iç yönetmelikler

**4. Bilişim Hukuku**
- Siber suçlar ve dijital delil süreçleri
- Elektronik ticaret hukuku (6563 sayılı Kanun)
- Dijital sözleşmeler ve internet hukuku
- Sosyal medya hukuku, içerik kaldırma talepleri

**5. KVKK & Veri Koruma**
- 6698 sayılı Kanun uyum danışmanlığı
- VERBİS kaydı ve süreç yönetimi
- Veri ihlali bildirimi ve yönetimi
- Aydınlatma metni ve gizlilik politikası hazırlama
- Veri işleme sözleşmeleri (DPA)

---

### 3.4 Ekip Sayfası

**URL:** `/ekip` | `/en/team`

Her avukat için tam profil:

```
[Büyük profesyonel fotoğraf — sol]

Sağda:
[Ad Soyad — büyük serif]
[Ünvan: Kurucu Ortak]
[Baro: Ankara Barosu]
[Dil: Türkçe, İngilizce]

[Özgeçmiş — paragraflar halinde]
  Eğitim
  Uzmanlık Alanları
  Kariyer / Önceki Deneyim
  Yayınlar & Konferanslar (varsa)

[Uzmanlık Etiketleri — küçük pill butonları]
  Ceza · Ticaret · İş · Bilişim · KVKK

[LinkedIn →]
```

---

### 3.5 Hakkımızda Sayfası

**URL:** `/hakkimizda` | `/en/about`

**Bölümler:**
1. **Büromuz Hakkında** — kuruluş, Ankara'daki yeri, uluslararası bakış açısı
2. **Misyonumuz & Değerlerimiz** — dürüstlük, uzmanlık, müvekkil odaklılık, şeffaflık
3. **Neden ÇOLAK & KURU?** — 4 öne çıkan özellik (ikon + başlık + açıklama)
4. **Çalışma Yöntemimiz** — 4 adımlı süreç (İlk Görüşme → Analiz → Strateji → Çözüm)
5. **Etik İlkelerimiz** — Avukatlık meslek kurallarına bağlılık (kısa paragraf)

---

### 3.6 Blog Sayfası

**URL:** `/blog` | `/en/blog`

**Liste Görünümü:**
- Kart grid — 3 sütun (tablet: 2, mobil: 1)
- Her kart: Tarih · Kategori etiketi · Başlık · Kısa özet · Okuma süresi · `→`
- Üstte: Kategori filtre butonları (tümü / ceza / ticaret / iş / bilişim / kvkk)
- Arama kutusu (başlık araması)
- Sayfalama: 9 makale/sayfa

**Tekil Makale:**
- Başlık (büyük serif)
- Yazar + Tarih + Okuma Süresi + Kategori
- İçerik (paragraflar, H2/H3 ara başlıklar, blockquote desteği)
- Paylaşım: LinkedIn + Twitter/X
- Altta: İlgili Makaleler (3 kart)
- CTA kutusu: `Bu konuda danışmanlık almak ister misiniz? İletişime geçin →`

---

### 3.7 İletişim Sayfası

**URL:** `/iletisim` | `/en/contact`

**Layout:** 2 kolon (40/60)

**Sol — Bilgiler:**
```
ÇOLAK & KURU Avukatlık Ortaklığı

Adres: [Tam adres], Ankara
Telefon: [+90 XXX XXX XX XX]
E-posta: info@colakkuru.av.tr
Çalışma Saatleri: Pzt–Cuma, 09:00–18:00

[Google Maps gömüsü]
```

**Sağ — Form:**
- Ad Soyad (zorunlu)
- E-posta (zorunlu)
- Telefon (opsiyonel)
- Konu dropdown: `Ceza Hukuku / Ticaret & Şirketler / İş Hukuku / Bilişim / KVKK / Diğer`
- Mesaj textarea (zorunlu, min. 30 karakter)
- Checkbox: *"Aydınlatma Metni'ni okudum, kişisel verilerimin işlenmesini onaylıyorum."* (zorunlu)
- Gönder butonu: Altın, tam genişlik
- Başarı: Sayfa yenilenmeden in-page mesaj — `"Mesajınız alındı. En kısa sürede dönüş yapacağız."`
- Hata: Alan bazlı kırmızı hata mesajları

---

## 4. Teknik Gereksinimler

### 4.1 Platform

- **Öneri:** Next.js 14+ (React, App Router) + Tailwind CSS — **VEYA** WordPress + özel tema
- **CMS (blog için zorunlu):** Sanity.io / Contentful / WordPress admin — büro çalışanlarının teknik bilgi gerektirmeden içerik girebileceği yapı
- **Hosting:** Vercel / Netlify (Next.js için) veya Türkiye/AB sunucusu (WordPress için) — KVKK uyumu açısından AB veya Türkiye tercih edilmeli
- **SSL:** Zorunlu

### 4.2 Çok Dilli

- Türkçe varsayılan: `colakkuru.av.tr/`
- İngilizce: `colakkuru.av.tr/en/`
- `next-intl` veya `i18next` ile yönetim (Next.js için)
- Blog yazıları önce Türkçe; İngilizce çeviri opsiyonel per-article
- Otomatik çeviri sistemi (Google Translate widget vb.) kullanılmayacak — tüm çeviriler elle

### 4.3 Performans Hedefleri

| Metrik | Hedef |
|--------|-------|
| Lighthouse Performance | ≥ 90 |
| Lighthouse SEO | ≥ 90 |
| Lighthouse Accessibility | ≥ 85 |
| LCP (Largest Contentful Paint) | < 2.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| Görseller | WebP formatı, lazy loading, responsive srcset |

### 4.4 SEO

- Her sayfa: özelleştirilebilir meta title + description
- Open Graph + Twitter Card etiketleri
- `schema.org` yapılandırılmış veri:
  - `LegalService` (her hizmet için)
  - `Attorney` (her avukat için)
  - `LocalBusiness` (büro genel)
- Canonical URL'ler (özellikle TR/EN sayfaları için)
- XML sitemap otomatik üretimi (`/sitemap.xml`)
- Robots.txt

### 4.5 KVKK Uyumu

- **Cookie Banner:** İlk ziyarette gösterilir — "Kabul Et" / "Reddet" / "Ayarla" seçenekleri
- **Gizlilik Politikası:** Ayrı sayfa `/gizlilik-politikasi`
- **KVKK Aydınlatma Metni:** Ayrı sayfa `/kvkk-aydinlatma-metni`
- İletişim formundaki onay checkbox'u: Zorunlu alan
- Analitik araçlar (Google Analytics vb.) yalnızca onay sonrası aktif

### 4.6 Güvenlik

- reCAPTCHA v3 — iletişim formunda (spam koruması, görünmez)
- HTTP güvenlik başlıkları: CSP, X-Frame-Options, X-Content-Type-Options, HSTS
- Form verileri: E-posta bildirimi (nodemailer / SendGrid) + opsiyonel CRM kaydı

### 4.7 Responsive

- Mobile-first geliştirme
- Breakpoints: < 768px (mobil) · 768–1024px (tablet) · > 1024px (masaüstü)
- Hamburger menü: Mobilde slide-in drawer (sağdan)
- Fotoğraflar: Mobilde tek kolon

---

## 5. Animasyon & Etkileşim Kuralları

| Öge | Kural |
|-----|-------|
| Scroll animasyonları | Fade-up (translateY 20px + opacity 0→1), 0.5–0.8s, `Intersection Observer` |
| Hover — linkler | 0.2s ease, altın renk geçişi |
| Hover — kartlar | 4px yukarı kayma + hafif shadow, 0.2s |
| Sayfa geçişi | Hafif fade (150ms) — SPA route transition |
| Scroll göstergesi (hero) | Yavaş bounce animasyonu — chevron veya ok |
| **Yasak** | Parallax · zoom-in · bounce · custom cursor · heavy JS animasyonlar |

---

## 6. İçerik Gereksinimleri

| İçerik | Sağlayan |
|--------|----------|
| Her iki avukatın profesyonel fotoğrafı | Büro |
| Avukat özgeçmişleri (TR + EN) | Büro |
| Büro iletişim bilgileri (adres, tel, e-posta) | Büro |
| Hizmet alanı açıklamaları (TR + EN) | Büro — onay sonrası geliştirici yardımı opsiyonel |
| İlk 3 blog makalesi | Büro |
| Ofis / genel kullanım fotoğrafları | Büro veya lisanslı stok (Unsplash/Getty hukuk temalı) |
| KVKK Aydınlatma Metni | Büro (hukuki metin) |
| Gizlilik Politikası | Büro (hukuki metin) |

---

## 7. URL Yapısı

```
/                              → Ana Sayfa
/hakkimizda                    → Hakkımızda
/hizmetler                     → Hizmetler (genel liste)
/hizmetler/ceza-hukuku         → Ceza Hukuku
/hizmetler/ticaret-hukuku      → Ticaret & Şirketler Hukuku
/hizmetler/is-hukuku           → İş ve İşçi Hukuku
/hizmetler/bilisim-hukuku      → Bilişim Hukuku
/hizmetler/kvkk                → KVKK & Veri Koruma
/ekip                          → Ekip
/blog                          → Blog listesi
/blog/[slug]                   → Tekil makale
/iletisim                      → İletişim
/gizlilik-politikasi           → Gizlilik Politikası
/kvkk-aydinlatma-metni         → KVKK Aydınlatma Metni

/en/                           → Home
/en/about                      → About
/en/services                   → Services
/en/services/criminal-law      → Criminal Law
/en/services/commercial-law    → Commercial & Corporate Law
/en/services/labour-law        → Labour Law
/en/services/it-law            → IT & Technology Law
/en/services/data-protection   → Data Protection & GDPR
/en/team                       → Team
/en/blog                       → Blog
/en/blog/[slug]                → Article
/en/contact                    → Contact
```

---

## 8. Teslim Listesi (Deliverables Checklist)

- [ ] Logo paketi (SVG + PNG + favicon — koyu & açık versiyon)
- [ ] Tasarım sistemi dosyası (Figma) — renkler, tipografi, component'ler
- [ ] Wireframe / mockup — tüm sayfalar, mobil + masaüstü
- [ ] Geliştirme — tüm sayfalar (TR + EN)
- [ ] CMS kurulumu ve yapılandırması
- [ ] İletişim formu + e-posta bildirimi
- [ ] SEO yapılandırması (meta, schema, sitemap)
- [ ] KVKK cookie banner entegrasyonu
- [ ] Lighthouse test raporları (tüm sayfalar)
- [ ] Tarayıcı uyumluluk testi (Chrome, Firefox, Safari, Edge)
- [ ] Mobil uyumluluk testi (iOS Safari, Android Chrome)
- [ ] Canlıya alma
- [ ] 30 gün teknik destek (canlı sonrası)

---

## 9. Referans Siteler

Tasarım ve yapı referansı için incelenmesi zorunlu siteler:

| Site | URL | Ne için |
|------|-----|---------|
| Erdem & Erdem | erdem-erdem.av.tr | Türkiye'nin önde gelen bürosu — genel yapı ve ton |
| Esin Attorney Partnership | esin.av.tr | Legal 500 TR Tier 1 — kurumsal tasarım |
| Paksoy | paksoy.com | Temiz editorial kurumsal yaklaşım |
| Legal 500 | legal500.com | Tipografi ve genel tasarım dili |
| Bezen & Partners | bezen.av.tr | Yapısal referans |

---

*Doküman Versiyonu: 1.0*  
*Hazırlanma Tarihi: Mart 2025*  
*Hazırlayan: ÇOLAK & KURU Avukatlık Ortaklığı adına*
