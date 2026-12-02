# Kurum Portalı · CTE Yeni

Kurum içi kullanım için personel yetkileri, hükümlü kayıtları ve birim iş akışlarını yöneten Laravel ve React uygulaması. Kaynak kodu [turkerkagan/cte-yeni](https://github.com/turkerkagan/cte-yeni) deposunda, yerel çalışma kopyası Mac’te XAMPP’ın `htdocs` klasöründedir.

## İndir ve kur

**[Güncel Windows x64 kurulum ZIP’ini indir](https://github.com/turkerkagan/cte-yeni/releases/latest/download/cte-portal-windows-x64.zip)** · [Yayın ve SHA-256 bilgisi](https://github.com/turkerkagan/cte-yeni/releases/latest)

ZIP uygulama kodunu, üretim PHP bağımlılıklarını, derlenmiş arayüzü ve Excel araçları için gömülü Python’u içerir. Kurum bilgisayarında WampServer, PHP ve MariaDB ayrıca kurulur. Uygulama paketi çevrimdışı kurulabilir. Kurumun `.env` dosyası, veritabanı ve yüklenen belgeler kendi ortamında tutulur.

GitHub Actions, `main` dalındaki güncellemeler için Windows paketini üretir. Windows denetimleri başarılı olduğunda sürüm yayımlanır ve yukarıdaki bağlantı güncel paketi gösterir.

1. Windows x64 bilgisayarında **WampServer 3.4.3**, **PHP 8.6.0** ve **MariaDB 12.3.4 LTS** kur. Yeni kurulum için boş `cte` veritabanı ve uygulamaya ait bir veritabanı hesabı hazırla. [WampServer ve MariaDB eklentisi](https://wampserver.aviatechno.net/)
2. ZIP’i aç. Örneğin, arşivdeki `portal-next` klasörünü `C:\CTE` altına çıkar. PowerShell’de paket bütünlüğünü doğrula ve ilk kurulumu başlat:

   ```powershell
   $Php = 'C:\wamp64\bin\php\php8.6.0\php.exe'
   $Root = 'C:\CTE\portal-next'
   & $Php "$Root\tools\release\verify.php"
   & "$Root\deploy\windows\Install.ps1" -Php $Php -Root $Root -Administrator portaladmin
   ```

3. Apache VirtualHost’unun web kökünü `C:/CTE/portal-next/public` olarak ayarla. Kurum ağına açmadan önce giriş, yetkiler, kayıt, Excel ve yedekten geri yükleme akışlarını dene. [Apache örneği](deploy/windows/apache-vhost.conf.example) · [Windows işletim kılavuzu](deploy/windows/operator-guide.json)

Mevcut bir kurulumu güncellerken [Update.ps1](deploy/windows/Update.ps1) ve ayrı bir sürüm klasörü kullan. Güncelleme öncesinde veritabanı ve dosya yedeği al, mevcut `.env` ile `APP_KEY` değerini koru. Kurum ağındaki kabul testi kurum bilgisayarında yapılır. Windows zamanlanmış görevleri kullanılacaksa görevleri o bilgisayarda işletim kılavuzuna göre doğrula.

## Teknoloji ve son gelişmeler

| Bileşen | Mevcut durum |
| --- | --- |
| PHP | **8.6.0**, güncel kararlı seri. Proje PHP **8.6+** gerektirir. |
| Arka uç | **Laravel 13.44.1**, Inertia Laravel **3.8.0** |
| Arayüz | **React 19.3.1**, Inertia React **3.11.0** |
| Derleme | **Node.js 26 LTS**, **Vite 8.4.0**, **TypeScript 7.0.2** |
| Kurum sunucusu | **Windows x64**, WampServer **3.4.3**, Apache **2.4.71**, MariaDB **12.3.4 LTS** hedefi |
| Excel | Windows paketi içinde **Python 3.15.2** |

- PHP 8.6 ve Laravel 13 geçişi tamamlandı. Yerel Apache, portalı PHP 8.6 FPM üzerinden çalıştırıyor.
- Vite 8 geçişinde ilk yüklenen sıkıştırılmış JavaScript yaklaşık **%20** küçüldü. Mevcut tarayıcı hedefleri korundu.
- PHP 8.6 ile yerelde **453 PHP testi**, **47 ön yüz testi** ve izole MariaDB üzerinde **234 uygulama kontrolü** geçti. Çevrimdışı ZIP’ten kurulum ve geri yükleme provası **26 kontrolü** geçti.
- Dağıtım hedefi kurumun Windows sunucusu. Railway denemesi duraklatıldı.

Portalda kayıt arama ve yönetimi, koğuş ve sayım, kurum birimi ekranları, kullanıcı ve sayfa yetkileri, Excel aktarımı, raporlama, işlem geçmişi ve yedekleme bulunur.

## Yerel geliştirme

Mac’te giriş adresi `http://localhost/`, ana liste `/portal`, yönetim `/yonetim` ve erişim politikaları `/yonetim/erisim-politikalari` yolundadır. Yerel `cte` veritabanı MariaDB **10.4.28** üzerinde çalışır. Yeni Windows kurulumu da `cte` veritabanında öneksiz tablolar kullanır. Bağlantı bilgileri `.env` içinde tutulur.

```sh
php vendor/bin/phpunit --do-not-record-test-run-history
composer analyse
composer format:check
npm run typecheck
npm run lint
npm run format:check
npm run test:frontend
npm run build
npm run check:bundle
npm run test:browser
```

Yerel proje için PHP 8.6 ve Node 26 araçlarını kullan. Tarayıcı testleri için önce `npx playwright install chromium` çalıştır. Otomatik testler yalıtılmış veritabanlarını kullanır.
