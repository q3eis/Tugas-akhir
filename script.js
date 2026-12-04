const tombol = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

tombol.addEventListener("click", function () {
  menu.classList.toggle("open");
});
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("open");
  });
});

document.getElementById("tahun").textContent = new Date().getFullYear();

const daftarTeks = [
  "Mahasiswa Teknik Elektro",
  "Anggota KSM IoT, divisi Software Engineering",
  "Peserta Youth IoT"
];
const elKetik = document.getElementById("ketik");
let urutan = 0;      
let huruf = 0;       
let sedangHapus = false;

function ketik() {
  const teks = daftarTeks[urutan];

  if (!sedangHapus) {
    huruf++;                                    
    elKetik.textContent = teks.slice(0, huruf);
    if (huruf === teks.length) {                
      sedangHapus = true;
      setTimeout(ketik, 1500);
      return;
    }
    setTimeout(ketik, 70);
  } else {
    huruf--;                                    
    elKetik.textContent = teks.slice(0, huruf);
    if (huruf === 0) {                          
      sedangHapus = false;
      urutan = (urutan + 1) % daftarTeks.length;
      setTimeout(ketik, 350);
      return;
    }
    setTimeout(ketik, 35);
  }
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  elKetik.textContent = daftarTeks[0];
} else {
  ketik();
}

const targetMuncul = document.querySelectorAll(
  "section:not(.hero) h2, #tentang p, .skills li, .card, #kontak p, .contacts li"
);

targetMuncul.forEach(function (el) {
  el.classList.add("reveal");
  const nomor = Array.from(el.parentNode.children).indexOf(el);
  el.style.setProperty("--jeda", nomor * 120 + "ms");
});

const pengintai = new IntersectionObserver(function (daftar) {
  daftar.forEach(function (item) {
    if (item.isIntersecting) {
      item.target.classList.add("tampil");   
      pengintai.unobserve(item.target);      
    }
  });
}, { threshold: 0.15 });

targetMuncul.forEach(function (el) { pengintai.observe(el); });


document.querySelectorAll(".card").forEach(function (kartu) {
  function ganti() {
    const terbuka = kartu.classList.toggle("buka");   
    kartu.setAttribute("aria-expanded", terbuka);
  }
  kartu.addEventListener("click", ganti);
  kartu.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      ganti();
    }
  });
});
