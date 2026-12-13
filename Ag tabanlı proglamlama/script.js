// Ekranda geçici uyarı kutusu oluşturan ve 3 saniye sonra kaldıran fonksiyon
function uyariGoster(mesaj, tur) {
    const kutu = document.createElement("div"); 
    kutu.className = "uyari uyari-" + tur; 
    kutu.textContent = mesaj; 
    document.body.appendChild(kutu); 
    setTimeout(() => kutu.remove(), 3000); 
}

// Mobil/dar ekran menü butonu ve menü listesi elemanlarını seçer
const menuButonu = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

// Menü butonuna tıklandığında "acik" sınıfını ekleyip çıkararak menüyü açar/kapatır
menuButonu.addEventListener("click", () => {
    menu.classList.toggle("acik");
});

// Duyuru kapatma butonunu seçer
const duyuruKapat = document.querySelector("#duyuru-kapat");

// Sayfada duyuru kapatma butonu varsa tıklama olayını dinler ve #duyuru alanını kaldırır
if (duyuruKapat) {
    duyuruKapat.addEventListener("click", () => {
        document.querySelector("#duyuru").remove();
    });
}

// Sayfadaki formu seçer
const form = document.querySelector("form");

// Sayfada bir form varsa doğrulama ve gönderim davranışlarını yönetir
if (form) {
    const gonderButonu = form.querySelector('button[type="submit"]'); // Formdaki gönder butonunu bulur

    // Gönder butonuna tıklandığında form alanlarının geçerliliğini kontrol eder
    gonderButonu.addEventListener("click", () => {
        if (!form.checkValidity()) { // Zorunlu/kurallı alanlar eksik veya hatalıysa
            uyariGoster("Lütfen kırmızı alanları kontrol edin.", "hata");
        }
    });

    // Form gönderildiğinde çalışır
    form.addEventListener("submit", (olay) => {
        if (form.action.startsWith("mailto:")) {
            // Form action değeri mailto: ile başlıyorsa e-posta istemcisinin açılacağını bildirir
            uyariGoster("E-posta uygulamanız açılıyor...", "bilgi");
        } else {
            // Standart gönderimde sayfa yenilenmesini engeller, başarı uyarısı verir ve formu sıfırlar
            olay.preventDefault();
            basvuruKaydet();
        }
    });
}

// ===== 6. HAFTA: localStorage ile Başvuru Yönetimi (CRUD) =====

// Başvuruların listeleneceği tablo gövdesini seçer (sadece katil.html'de var)
const tablo = document.querySelector("#basvuru-listesi");


let duzenlenenSira = null;


function basvurulariGetir() {
    return JSON.parse(localStorage.getItem("basvurular")) || [];
}


function basvurulariYaz(liste) {
    localStorage.setItem("basvurular", JSON.stringify(liste));
}


function basvuruKaydet() {
    const basvuru = {
        adsoyad: form.adsoyad.value,
        eposta: form.eposta.value,
        ogrno: form.ogrno.value,
        bolum: form.bolum.value,
        duzey: form.duzey.value,
        kategori: form.kategori.value,
        deneyim: form.deneyim.value
    };
    const liste = basvurulariGetir();

    if (duzenlenenSira === null) {
        liste.push(basvuru);
        uyariGoster("Başvurunuz kaydedildi!", "basari");
    } else {
        liste[duzenlenenSira] = basvuru;
        uyariGoster("Başvuru güncellendi!", "basari");
    }

    basvurulariYaz(liste);
    form.reset();
    listeyiGoster();
}

// READ: localStorage'daki başvuruları tabloya satır satır yazar
function listeyiGoster() {
    const liste = basvurulariGetir();
    tablo.innerHTML = "";

    if (liste.length === 0) {
        tablo.innerHTML = '<tr><td colspan="5">Henüz başvuru yok.</td></tr>';
        return;
    }

    liste.forEach((b, sira) => {
        tablo.innerHTML += `<tr>
            <td>${b.adsoyad}</td>
            <td>${b.eposta}</td>
            <td>${b.bolum}</td>
            <td>${b.kategori}</td>
            <td>
                <button type="button" onclick="duzenle(${sira})">Düzenle</button>
                <button type="button" class="sil-btn" onclick="sil(${sira})">Sil</button>
            </td>
        </tr>`;
    });
}

// UPDATE: Seçilen başvurunun bilgilerini forma geri doldurur
function duzenle(sira) {
    const b = basvurulariGetir()[sira];
    form.adsoyad.value = b.adsoyad;
    form.eposta.value = b.eposta;
    form.ogrno.value = b.ogrno;
    form.bolum.value = b.bolum;
    form.duzey.value = b.duzey;
    form.kategori.value = b.kategori;
    form.deneyim.value = b.deneyim;
    form.cv.required = false;
    duzenlenenSira = sira;
    form.scrollIntoView();
    uyariGoster("Bilgileri değiştirip Gönder'e basın.", "bilgi");
}


function sil(sira) {
    if (!confirm("Bu başvuru silinsin mi?")) return;
    const liste = basvurulariGetir();
    liste.splice(sira, 1);
    basvurulariYaz(liste);
    listeyiGoster();
    uyariGoster("Başvuru silindi.", "hata");
}

if (tablo) {
    listeyiGoster();
    form.addEventListener("reset", () => {
        duzenlenenSira = null;
        form.cv.required = true;
    });
}


// ===== 7. HAFTA: Canlı Arama ve Kategori Filtreleme =====


const aramaKutusu = document.querySelector("#arama");
const kategoriSecimi = document.querySelector("#kategori-filtre");
const sonucSayisi = document.querySelector("#sonuc-sayisi");
const sonucYok = document.querySelector("#sonuc-yok");


function filtrele() {
    const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr"); 
    const kategori = kategoriSecimi.value;                           
    const ogeler = document.querySelectorAll("[data-kategori]");     
    let gorunenSayi = 0;                                         

    ogeler.forEach((oge) => {
        const yaziUyuyor = oge.textContent.toLocaleLowerCase("tr").includes(aranan); 
        const kategoriUyuyor = kategori === "hepsi" || oge.dataset.kategori === kategori;
        const gorunsun = yaziUyuyor && kategoriUyuyor;              

        oge.hidden = !gorunsun;                                     
        if (gorunsun) gorunenSayi++;             
    });

    // İçindeki bütün satırlar gizlenen bölümü (boş kalan tabloyu) da gizler
    document.querySelectorAll("section").forEach((bolum) => {
        const icindekiler = bolum.querySelectorAll("[data-kategori]");
        if (icindekiler.length > 0) {
            bolum.hidden = [...icindekiler].every((o) => o.hidden);
        }
    });

    sonucSayisi.textContent = gorunenSayi + " sonuç gösteriliyor";   
    sonucYok.hidden = gorunenSayi !== 0;                            
}


if (aramaKutusu && kategoriSecimi) {
    aramaKutusu.addEventListener("input", filtrele);     // Her tuşa basışta filtrele (canlı arama)
    kategoriSecimi.addEventListener("change", filtrele); 
    filtrele();                                      
}
