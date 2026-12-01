// js/katalog.js — chiqarish, qidiruv, filtr, saralash, statistika

const konteyner = document.getElementById("konteyner");
const soni = document.getElementById("soni");
const bosh = document.getElementById("bosh");
const qidiruv = document.getElementById("qidiruv");
const kategoriya = document.getElementById("kategoriya");
const tartib = document.getElementById("tartib");

/* ---------- Statistika: reduce va find ---------- */
function statistika() {
  const jami = taomlar.length;
  const yigindi = taomlar.reduce((s, m) => s + m.narx, 0);
  const ortacha = Math.round(yigindi / jami);
  const maxNarx = taomlar.reduce((eng, m) => Math.max(eng, m.narx), 0);
  const engQimmat = taomlar.find(m => m.narx === maxNarx);

  document.getElementById("stat-jami").textContent = jami;
  document.getElementById("stat-ortacha").textContent = narxFormat(ortacha);
  document.getElementById("stat-qimmat").textContent = engQimmat.nomi;
}

/* ---------- Kategoriya tanlovini massivdan to'ldirish: map ---------- */
function kategoriyalarniToldir() {
  const noyob = [...new Set(taomlar.map(m => m.kategoriya))];
  noyob.forEach(nom => {
    const variant = document.createElement("option");
    variant.value = nom;
    variant.textContent = nom;
    kategoriya.append(variant);
  });
}

/* ---------- Karta yaratish (faqat textContent) ---------- */
function kartaYarat(m) {
  const karta = document.createElement("article");
  karta.className = "karta";
  karta.dataset.id = m.id;

  const rasm = document.createElement("img");
  rasm.src = m.rasm;
  rasm.alt = m.nomi;
  rasm.loading = "lazy";

  const h3 = document.createElement("h3");
  h3.textContent = m.nomi;

  const kat = document.createElement("p");
  kat.className = "kat";
  kat.textContent = m.kategoriya;

  const narx = document.createElement("p");
  narx.className = "narx";
  narx.textContent = narxFormat(m.narx);

  const holat = document.createElement("span");
  holat.className = "holat " + (m.mavjud ? "bor" : "yoq");
  holat.textContent = m.mavjud ? "Bugun bor" : "Bugun tugagan";

  const teglar = document.createElement("ul");
  teglar.className = "teglar";
  m.teglar.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    teglar.append(li);
  });

  const tugmalar = document.createElement("div");
  tugmalar.className = "tugmalar";

  const batafsil = document.createElement("button");
  batafsil.type = "button";
  batafsil.className = "tugma";
  batafsil.dataset.amal = "batafsil";
  batafsil.textContent = "Batafsil";

  const sevimli = document.createElement("button");
  sevimli.type = "button";
  sevimli.className = "tugma yurak" + (sevimlimi(m.id) ? " faol" : "");
  sevimli.dataset.amal = "sevimli";
  sevimli.setAttribute("aria-pressed", sevimlimi(m.id));
  sevimli.setAttribute("aria-label", "Sevimli taomlarga qo'shish");
  sevimli.textContent = "♥";

  tugmalar.append(batafsil, sevimli);
  karta.append(rasm, h3, kat, narx, holat, teglar, tugmalar);
  return karta;
}

function chiqar(royxat) {
  konteyner.innerHTML = ""; // faqat tozalash; foydalanuvchi matni qo'yilmaydi
  royxat.forEach(m => konteyner.append(kartaYarat(m)));
  soni.textContent = royxat.length;
  bosh.hidden = royxat.length !== 0;
}

/* ---------- Qidiruv + filtr + saralash birgalikda ---------- */
function yangila() {
  const soz = qidiruv.value.trim().toLowerCase();
  const tanlangan = kategoriya.value;

  const royxat = taomlar
    .filter(m => m.nomi.toLowerCase().includes(soz))
    .filter(m => tanlangan === "hammasi" || m.kategoriya === tanlangan);

  // filter yangi massiv qaytaradi, shuning uchun sort asl massivni buzmaydi
  switch (tartib.value) {
    case "narx-osish":
      royxat.sort((a, b) => a.narx - b.narx);
      break;
    case "narx-kamayish":
      royxat.sort((a, b) => b.narx - a.narx);
      break;
    case "nom":
      royxat.sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
      break;
  }
  chiqar(royxat);
}

/* ---------- Event delegation: bitta ota konteynerda ---------- */
konteyner.addEventListener("click", e => {
  const tugma = e.target.closest("button[data-amal]");
  if (!tugma || !konteyner.contains(tugma)) return;

  const id = Number(tugma.closest(".karta").dataset.id);

  if (tugma.dataset.amal === "batafsil") {
    const m = taomlar.find(x => x.id === id);
    modalOch(m);
  } else if (tugma.dataset.amal === "sevimli") {
    const qoshildi = sevimliniAlmashtir(id);
    tugma.classList.toggle("faol", qoshildi);
    tugma.setAttribute("aria-pressed", qoshildi);
  }
});

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
tartib.addEventListener("change", yangila);

statistika();
kategoriyalarniToldir();
yangila();
