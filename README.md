# AutoForm Özel Servis

Banaz’daki AutoForm Özel Servis için statik web sitesi. Hizmet kartları ilk HTML yanıtında yer alır. Randevu seçenekleri bu kartlardan oluşturulur. Form ve servis asistanı mesajları işletmenin WhatsApp görüşmesinde açılır.

## Yayın ve alan adı

Üretim adresi https://autoformwebsite.vercel.app/ adresidir. Yerel önizleme için proje dizininde `python -m http.server 4173` çalıştırın.

`banazautoform.com` alındığında alan adını Vercel projesine ekleyip DNS ve HTTPS doğrulamasını tamamlayın. Alan adı hazır olduğunda şu adımları aynı yayında uygulayın.

1. `index.html` içindeki canonical, Open Graph ve AutoRepair adresleriyle `robots.txt` ve `sitemap.xml` içindeki üretim adresini değiştirin.
2. Vercel’de eski üretim adresini ve tercih edilmeyen www sürümünü yeni birincil adrese kalıcı yönlendirin.
3. Google Search Console’da alan adı sahipliğini DNS ile doğrulayın, yeni site haritasını gönderin ve ana sayfanın dizin durumunu kontrol edin.

Google Analytics ve Tag Manager için işletmeye ait ölçüm veya kapsayıcı kimliği gerekir. Bu sürüm ziyaretçi izleme kodu yüklemez.
