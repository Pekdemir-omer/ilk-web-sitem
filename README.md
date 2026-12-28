# ÖGE Takımı | TEKNOFEST Çip Tasarım Yarışması
Siteyi kurmaktaki amacım, bu alanda yarışmaya katılmak isteyen üniversite öğrencilerinin yarışma hakkında kolay bir şekilde fikir sahibi olmalarını sağlamaktı. Siteye giren öğrencilerin yarışma sürecini takip edebilmeleri için yarışma takvimini ve kurallarını siteye ekledim. Aynı zamanda yarışma hakkında önceden bilgi sahibi olabilmeleri için geçmiş yıllardaki yarışmalara ait raporları da incelemelerine sundum.
Yarışmanın kapsamını göz önünde bulundurarak sadece kişisel bilgilerin alındığı bir başvuru formunun çok yüzeysel kalacağını düşündüm. Bu nedenle başvuran öğrencilerin CV'lerini ekleyebilecekleri, ilgi alanlarını seçebilecekleri ve geçmiş deneyimlerinden bahsedebilecekleri alanlar oluşturdum. Buradaki amacım, başvuran öğrencileri daha yakından tanımak ve takımımızı genişletmekti.
## Siteyi nasıl çalıştırabilirsiniz?

Projeyi indirip ZIP dosyasını çıkarın. Ana klasördeki `index.html` dosyasını tarayıcıda açabilirsiniz. Başvuruları aynı adres üzerinden denemek için VS Code kullanıyorsanız `index.html` dosyasına sağ tıklayıp Live Server eklentisiyle açabilirsiniz.

Siteyi HTML, CSS ve JavaScript ile geliştirdim. Ek bir JavaScript kütüphanesi veya veritabanı kurulumu gerekmiyor.

## Sitede neler var?

- **Ana Sayfa** üzerinden takım duyurusuna ve diğer sayfalara ulaşabilirsiniz.
- **Kurallar** sayfasında yarışma takvimini, katılım şartlarını, rapor yazım kurallarını ve iki kategorinin puan dağılımını görebilirsiniz.
- **Raporlar** sayfasında belgeleri adlarına ve kategorilerine göre süzebilirsiniz. Örneğin arama kutusuna “ÖTR” yazıp “Analog” seçtiğinizde yalnızca analog kategorisinin ön tasarım raporu şablonu listelenir.
- **Ekibimiz** sayfasında isimle veya yapılan işle arama yapabilirsiniz. Örneğin “Verilog” yazarak bu alanda çalışan üyeyi bulabilirsiniz.
- **Katıl / Başvuru** sayfasında örnek bir başvuru oluşturabilir, sayfanın altındaki tablodan kaydı düzenleyebilir veya silebilirsiniz.
- **İletişim** formu cihazınızdaki e-posta uygulamasını açmayı dener. Mesajı göndermek için işlemi o uygulamada tamamlamanız gerekir.

## Başvuru formunu denerken

Formu denemek için örnek bilgiler ve kişisel bilgi içermeyen bir PDF kullanın. Başvuruyu kaydettikten sonra sayfayı yenilerseniz kaydı tabloda tekrar görebilirsiniz.

Başvuru işlemlerini göstermek için tarayıcının `localStorage` özelliğini kullandım. Kayıtlar yalnızca kullandığınız tarayıcıda ve site adresinde tutulur. Site verilerini temizlediğinizde kayıtlar silinir. Başvuru takıma iletilmez.
## Projeyi geliştirirken

Bu projeyi geliştirirken HTML ile sayfaların temel yapısını oluşturdum. CSS ile sayfaların tasarımını ve farklı ekran boyutlarına uyumunu sağladım. JavaScript ile mobil menü, başvuru işlemleri, arama ve filtreleme gibi özellikleri geliştirdim. Başvuruların kaydedilmesi, listelenmesi, güncellenmesi ve silinmesi işlemlerinde localStorage kullandım.
