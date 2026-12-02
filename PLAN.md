# CTE Portalı (`portal-next`) — Birebir Uyumluluk, Yönetici Paneli, Merkezi CSS ve Performans Planı

> **Son Güncelleme:** 16 Ekim 2026  
> **Mimari:** Laravel 12 (Backend) + React 19 / Inertia.js / Vite (Frontend)  
> **Temel Prensip:** Altyapı modern Laravel + React mimarisinde çalışacak; ancak arayüz (Frontend), sol menü, çift katmanlı araç çubuğu, veri tabloları, pop-up pencereleri ve Yönetici Paneli alt sayfaları eski CTE Portalı (`htdocs`) ile **1:1 aynı tasarım dilinde, tek bir merkezi CSS yapısında ve maksimum hızda** çalışacaktır.

---

## Genel İlerleme Durumu

| Faz | Kapsam | Durum |
| :--- | :--- | :---: |
| **Önceki Aşamalar (1–6)** | Portal Kabuğu, 112px Çift Araç Çubuğu, 13 Sütunlu Ana Tablo, Çift Tıklama Kayıt/Not Modalları, Koğuşlar, Sayım, Birim Ekranları | **[TAMAMLANDI]** ✅ |
| **Faz 7** | Sol Menü (`Araçlar` & `Yönetim` Grubu), Yönetim Paneli 20 Alt Sayfa Navigasyonu ve Ana Sayfa Sayfalama Kaldırma | **[TAMAMLANDI]** ✅ |
| **Faz 8** | Merkezi CSS Birleştirme, Birbirini Ezen Kuralların (`!important`) Temizlenmesi ve Atık Kodların Kaldırılması | **[DEVAM EDİYOR]** 🔄 |
| **Faz 9** | Yönetici Paneli (`AdminWorkspace`, Veritabanı, Kurtarma, Kullanıcılar, Loglar) 1:1 Görsel Tasarım ve Ham JSON Çıktılarının Tablolaştırılması | **[PLANLANDI]** ⏳ |
| **Faz 10** | Performans Optimizasyonu (Hızlı Tablo Render, Sıfır Gecikmeli Sol Menü, GPU Hızlandırma) | **[PLANLANDI]** ⏳ |
| **Faz 11** | Otomatik Testler, Vite Production Build ve Çalışan Sunucu (`CTE-Local-Test/portal-next`) Senkronizasyonu | **[PLANLANDI]** ⏳ |

---

## Tamamlanan Önceki Aşamalar (Aşama 1 – Aşama 6 Özeti)

- [x] **Aşama 1 — Portal Kabuğu & Ortak Alanlar:** Zero-reflow sol yan menü (`.sidebar`), tema değiştirici (Aydınlık/Gece), ortak alt bilgi (`.cte-footer`), dahili Telefon Rehberi pop-up penceresi (`FooterPhoneModal`) ve arka plan okunmamış mesaj bildirimi.
- [x] **Aşama 2 — 112px Standart Çift Araç Çubuğu (`.cte-standard-bars`):** Üst barda Menü, Filtreleri Temizle, Aktif Filtreler, Excel Dışa Aktar ve Yeni Kayıt Ekle; alt barda sola yaslı Hızlı Ad Soyad Arama ve yanında tek satır canlı Vardiya/İstatistik çipleri (`Toplam Mevcut`, `Bugün Yapılan Kayıt`, `İzinli Hükümlüler`, `İzin Raporu`, `14:00 İzin Kontrol Alarmı`, `Koğuş Değişikliği`, `Nöbetçi İnfaz Memuru`, `Nöbetçi Müdür`).
- [x] **Aşama 3 — Ana Sayfa Veri Tablosu (`People.tsx` & `DataTable.tsx`):** 13 sütun (`ID`, `TC Kimlik No`, `Adı Soyadı`, `Blok`, `Koğuş`, `Ranza`, `Çalışma Yeri`, `Çalışma Kararı`, `Sağlık Durumu`, `Kayıt Tarihi`, `Notlar`, `Risk`, `Durum`), satır renklendirmesi, bulaşıcı hastalık uyarı ikonu (⚠️), özel not kırmızı üçgen kulakçığı (🔺), isim üzerine gelince açılan vesikalık fotoğraf kartı (`InmateHoverCard`).
- [x] **Aşama 4 — Sayfa İçi Pop-up Modallar:** Satıra çift tıklayınca sayfadan ayrılmadan açılan 2 sütunlu `Kayıt İşlemleri` modalı (`HomeRecordDialog` — Tekli Kayıt, Toplu İşlemler, Kısayollar), `Boş Koğuşları Göster` penceresi ve `Özel Not` modalı (`PrivateNoteModal`).
- [x] **Aşama 5 — Koğuşlar ve Sayım Ekranları:** 4 sütunlu kompakt koğuş kartları (`RoomLists.tsx`) ve 3 sekmeli Sayım & UYAP Kıyaslama ekranı (`Comparison.tsx`).
- [x] **Aşama 6 — Kurum ve Birim Ekranları:** İlk Görüşme, İnfaz (sol özet + sağ ızgara), İzin Raporu (3 özet kartı + A4 yatay baskı), Fotoğraf Galerisi (10 sütunlu ızgara), Kimlik Kartı Baskısı, Duyurular, Nöbet Çizelgeleri, Yemek Menüsü, Kurum Sohbeti ve Kişisel Mesajlar.

---

## Yeni Analiz Bulguları ve Yapılacaklar Listesi (Faz 7 – Faz 11)

### Faz 7: Sol Menü, Yönetim Navigasyonu ve Ana Sayfa Liste Yapısı Düzeltmeleri
- [x] **7.1. Sol Menüde Yöneticiye Gizlenen "Araçlar" Hatasının Düzeltilmesi (`HandleInertiaRequests.php`):**
  - `HandleInertiaRequests.php` içinde Sistem Yöneticisinin de sol menüde **Araçlar (Excel Birleştirme & Özel Rapor)** bağlantısını görmesi sağlandı.
- [x] **7.2. Ana Sol Menüde "Yönetim" Bölümünün Eski Sistemle Birebir Eşitlenmesi (`HandleInertiaRequests.php` & `AppShell.tsx`):**
  - `#workflows` altındaki ana gruplar (`Hükümlü İşlemleri`, `Kurum Birimleri`, `Kurum Hakkında`) doğrudan sol menü kökünde gösterildi.
  - Sol menünün altındaki `Yönetim` grup başlığı altında eski sistemdeki gibi `Yönetim Paneli`, `Erişim Politikaları` ve `Araçlar` doğrudan erişilebilir hale getirildi.
- [x] **7.3. Yönetim Paneli Sol Menüsüne Eksik 8 Alt Sayfanın Eklenmesi (`ManagementNavigation.php`):**
  - Mevcut 12 bağlantıya ek olarak 8 yönetim sayfası ve Sistem Sağlığı ilgili grupların altına eklendi (toplam 21 yönetim ekranı sol yönetim menüsünden doğrudan erişilebilir).
- [x] **7.4. Ana Sayfada (`People.tsx`) Sayfalama Barının Kaldırılması:**
  - Eski sistemde ana sayfada sayfa numaraları olmadığı ve tüm liste açık olduğu için `People.tsx` altındaki `<ListPagination>` bileşeni kaldırıldı (`per_page: 0` ile tüm aktif kayıtlar tek tabloda listeleniyor).

### Faz 8: Merkezi CSS Mimarisi, Çakışan Kuralların Çözümü ve Atık Kod Temizliği
- [x] **8.1. `app.css` İçindeki Mükerrer ve Ölü CSS Sınıflarının Temizlenmesi:**
  - `cte-design-system.css` içinde zaten var olup `app.css` içinde tekrar edilen `.summary-info` blokları ve çakışan `th.data-table__cell` arka plan kuralları temizlendi.
  - Hiçbir bileşende kullanılmayan eski prototip sınıfları (`.app-shell__*`, `.portal-summary`, `.home-primary-actions`, `.home-secondary-bar`, `.home-quick-search`, `.home-summary`, `.home-housing`, `.home-column-menu`) `app.css` içinden silindi (`AuthCard.tsx` tarafından kullanılan `.auth-page` ve `.auth-card` korundu).
- [x] **8.2. `frontend-parity.css` ve `shared-tables.css` İçindeki Stil Çakışmalarının Giderilmesi:**
  - `frontend-parity.css` satır 70'teki `.portal-shell--listing .summary-info p { padding: 0!important; border: 0!important; background: transparent!important; }` kuralının ana sayfa istatistik çiplerini bozması engellendi; istatistik çipleri eski sistemdeki kutulu görünümünü koruyor.
  - `shared-tables.css` içindeki `.data-table` ve `.portal-table` kuralları tek merkezde birleştirildi; başlık (`var(--cte-primary)`), tek/çift satır renkleri ve sarı satır hover (`var(--cte-row-hover, #ffe27a)`) davranışları tüm tablolarda standartlaştırıldı.
  - `cte-design-system.css` ve `frontend-parity.css` içinde iki kez tanımlanmış olan `.cte-kismi-container` kuralları tekilleştirildi.
- [x] **8.3. Backend ve Frontend Atık Kod Temizliği:**
  - `AdminWorkspace.tsx` içindeki kullanılmayan `useForm`, `const [plan, setPlan]`, `const [group, setGroup]` ve `const upload` tanımları kaldırıldı; `AppShell.tsx` içindeki mükerrer `'Sistem sağlığı'` ikon anahtarı temizlendi.

### Faz 9: Yönetici Paneli (`AdminWorkspace` ve Alt Sayfaları) 1:1 Görsel Uyum ve Tablolaştırma
- [x] **9.1. Yönetici Paneli Merkezi Tasarım Stilleri (`frontend-parity.css`):**
  - Yönetim paneli kartları (`.editor-panel`), 6'lı özet metrik kartları (`.admin-metrics`, `.admin-metric`), hızlı aksiyon butonları (`.admin-quick-links`), sekmeler (`.admin-tabs`) ve yapılandırılmış durum kartları (`.admin-status`) eski `admin/yonetim.php` şıklığında stillendirildi.
- [x] **9.2. `AdminWorkspace.tsx` İçindeki Ham `<pre>{JSON.stringify}</pre>` Çıktılarının Yapılandırılması:**
  - Veritabanı Sağlık/Onarım, Yedek Özeti, SQL Sorgu Sonuçları, Kurtarma ve İşlem Ayrıntısı çıktıları doğrudan ham JSON yerine Türkçe etiketli `.admin-status` bilgi kartları ve `<DataTable>` veri tabloları olarak gösterilecek şekilde dönüştürüldü (`renderStructuredData`); teknik JSON verisi isteğe bağlı açılır `<details className="admin-raw-json">` içine alındı.
- [x] **9.3. Genel Bakış, Kullanıcılar, Giriş Kayıtları ve İşlem Kayıtları Görsel İyileştirmesi:**
  - Kullanıcılar (`Users.tsx`) ekranının üst barında bekleyen başvuru/şifre taleplerine hızlı geçiş butonu (`/yonetim/talepler`) ve Yönetim Paneli metrik kartları doğrulandı.

### Faz 10: Performans Optimizasyonu (Tablo ve Menü Hızı)
- [x] **10.1. Sol Menü Açılış Hızı (`cte-design-system.css`):**
  - `.sidebar` geçişi GPU hızlandırmalı `transform: translate3d(-100%, 0, 0)` -> `translate3d(0, 0, 0)` ve `will-change: transform` (`0.16s cubic-bezier(0.2, 0, 0, 1)`) ile optimize edildi; menü açılırken ana tabloda yeniden hesaplama (reflow) tetiklenmiyor.
- [x] **10.2. Veri Tablosu (`DataTable.tsx` & `shared-tables.css`) Render ve Boyama Hızı:**
  - `.data-table-wrap` ve `.portal-table-wrap` sarıcılarına `contain: layout style` uygulanarak çok satırlı tabloların kaydırma ve açılış hızı optimize edildi.

### Faz 11: Test, Derleme ve Çalışan Ortama (`CTE-Local-Test/portal-next`) Aktarım
- [x] **11.1. TypeScript (`tsc --noEmit`) ve Backend Testlerinin Doğrulanması:**
  - `tsc --noEmit` sıfır hatayla geçti; PHPUnit test paketi `385 passed (4671 assertions)` sonucuyla %100 başarılı tamamlandı.
- [x] **11.2. `npm run build` ile Üretim Varlıklarının Derlenmesi:**
  - `public/build` altında tüm JS/CSS varlıkları başarıyla derlendi.
- [x] **11.3. `htdocs/portal-next` ile `CTE-Local-Test/portal-next` (`127.0.0.1:8012`) Klasörlerinin Birebir Eşitlenmesi ve Canlı Kontrolü:**
  - `app/`, `resources/`, `routes/`, `public/build/` ve `PLAN.md` çalışan yerel sunucu dizinine (`CTE-Local-Test/portal-next`) senkronize edildi ve `http://127.0.0.1:8012` üzerinde `HTTP 200` yanıtı doğrulandı.

---

## Uygulama Kayıt Günlüğü (Yapılan İşlemler)

* **16 Ekim 2026:** Kapsamlı sistem, atık kod, CSS çakışması ve Yönetici Paneli 1:1 karşılaştırma analizi tamamlandı; `portal-next/PLAN.md` oluşturuldu.
* **16 Ekim 2026:** Faz 7 (Sol menü, Yönetim Paneli 21 alt sayfa navigasyonu, Ana sayfa sayfalama kaldırma), Faz 8 (Merkezi CSS mimarisi, çakışan kuralların ve atık kodların temizliği), Faz 9 (`AdminWorkspace.tsx` yapılandırılmış tablo/kart görünümü ve yönetim paneli stilleri), Faz 10 (Sol menü GPU `translate3d` ve tablo `contain: layout style` hız optimizasyonu) ve Faz 11 (`tsc --noEmit`, `vite build`, `385 passed / 4671 assertions` PHPUnit testi ve `127.0.0.1:8012` senkronizasyonu) eksiksiz tamamlandı.
