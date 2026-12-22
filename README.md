# Doğru–Yanlış Quiz (sınıf sürümü)

Tarayıcıda çalışan, sunucusuz quiz uygulaması. GitHub Pages ile yayınlanır.

## Dosyalar
- `index.html` – ana uygulama (tahta ekranı)
- `sonuc.html` – QR ile açılan telefon sonuç sayfası (PNG / PDF / JSON indirme)
- `data/topics.js` – ünite/bölüm listesi (yeni ders eklemek için düzenleyin)
- `data/students.js` – sınıf listeleri; `data/students.example.js` sahte örnektir
- `lib/qrcode.js` – QR üretici (qrcode-generator, MIT)

## Yayınlama
Depo → Settings → Pages → Branch: `main` / root. QR ile telefona gönderme **https adresinden** çalışır (dosyadan açınca telefon sayfayı bulamaz).

## Öğrenci gizliliği
`data/students.js` gerçek isimler içerir. Herkese açık depoya koymayacaksanız `.gitignore`'a ekleyin ya da özel (private) depo kullanın; uygulama dosya yoksa örnek listeyle çalışır.

## Kullanım notları
- Bonus Soru: hedeften fazla soru (JSON'daki fazlalık) bonus havuzudur. Düğme sıradaki soruyu aynı öğrenci için bonusla değiştirir, süre baştan başlar, toplam soru ve istatistikler değişmez.
- Duraklat: her şeyi (süre, tanıtım, sonraki-soru sayacı) durdurur. "Ana sayfa" ilerlemeyi kaydeder; ana ekrandan "Kaldığı yerden devam et".

## Tahtaya kurulum (PWA)
Chrome/Edge ile adresi açın → adres çubuğundaki **Yükle (⊕)** simgesi ya da menü → "Answer Now'ı yükle". Uygulama kendi penceresinde, tam ekran ve internetsiz açılır; quiz sürerken ekran kapanmaz.
Dosyaları güncelledikten sonra `sw.js` içindeki `answer-now-v1` numarasını artırın (v2, v3…), tahtalar yeni sürümü alır.
