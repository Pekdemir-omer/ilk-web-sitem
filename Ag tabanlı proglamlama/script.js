function uyariGoster(mesaj, tur) {
    const kutu = document.createElement("div");
    kutu.className = "uyari uyari-" + tur;
    kutu.textContent = mesaj;
    document.body.appendChild(kutu);
    setTimeout(() => kutu.remove(), 3000);
}

const menuButonu = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuButonu.addEventListener("click", () => {
    menu.classList.toggle("acik");
});

const duyuruKapat = document.querySelector("#duyuru-kapat");

if (duyuruKapat) {
    duyuruKapat.addEventListener("click", () => {
        document.querySelector("#duyuru").remove();
    });
}

const form = document.querySelector("form");

if (form) {
    const gonderButonu = form.querySelector('button[type="submit"]');

    gonderButonu.addEventListener("click", () => {
        if (!form.checkValidity()) {
            uyariGoster("Lütfen kırmızı alanları kontrol edin.", "hata");
        }
    });

    form.addEventListener("submit", (olay) => {
        if (form.action.startsWith("mailto:")) {
            uyariGoster("E-posta uygulamanız açılıyor...", "bilgi");
        } else {
            olay.preventDefault();
            uyariGoster("Başvurunuz alındı, teşekkürler!", "basari");
            form.reset();
        }
    });
}