# Restorandan Gelsin · Faz 1 statik site

Bağımlılık yok, Node 18+ yeterli.

- `npm run build` → `dist/` (GitHub Pages için, temiz URL'ler: `/mekan/kebapci-ustam-kadikoy/`)
- `npm run preview` → `preview/` (linkler `index.html` ile biter, dosyayı çift tıklayıp açabilirsin)

Veri: `src/data/seed.mjs` (örnek). Şablonlar: `src/build.mjs`. Stil/JS: `src/assets/`.
Üretilen `dist/api/venues.json`, ileride backend'in döneceği JSON yapısının örneğidir.

## URL yapısı (backend ile birebir aynı kalacak)
| Sayfa | URL | Örnek |
|---|---|---|
| Şehir | `/{sehir}/` | `/istanbul/` |
| İlçe | `/{sehir}/{ilce}/` | `/istanbul/kadikoy/` |
| Şehir + menü | `/{sehir}/{menu}/` | `/istanbul/pizza/` |
| İlçe + menü | `/{sehir}/{ilce}/{menu}/` | `/istanbul/kadikoy/lahmacun/` |
| Mekan | `/{sehir}/{ilce}/{mekan}/` | `/istanbul/kadikoy/kebapci-ustam/` |
| Zincir | `/{sehir}/{ilce}/{zincir}/` | `/istanbul/kadikoy/burger-atolyesi/` |
| Tüm mekanlar + filtre | `/mekanlar/?q=&sehir=&ilce=&kategori=&menu=&yemek=&zincir=` | |

`{menu}` tek bir ad alanıdır: kategori (`pizza`), yiyecek (`lahmacun`) ve menü türü (`ogle-menusu`) slug'ları.
Aynı ilçede menü, mekan ve zincir slug'ları çakışamaz; build çakışmada hata verir. Sadece en az bir mekanı olan kombinasyonlar üretilir.
Rezerve kök adlar: mekanlar, isletmeler-icin, hakkimizda, assets, api.

GitHub Pages'te proje sayfası (kullanici.github.io/repo/) yerine özel alan adı kullanılırsa 404 sayfası `--base /` ile doğru çalışır.

## GitHub Pages yayını
Render edilmiş site `docs/` klasöründedir. GitHub > Settings > Pages > Source: "Deploy from a branch", branch `master`, klasör `/docs`.
- `npm run build:pages` → aliaga-yazilim.github.io/restorandangelsin.com/ adresi için
- `npm run build:domain` → restorandangelsin.com özel alan adı bağlandığında (docs/CNAME ekleyin)
