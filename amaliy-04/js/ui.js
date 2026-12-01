// js/ui.js — umumiy komponentlar: tema, menyu, sevimlilar, modal, forma tekshiruvi

/* ---------- localStorage yordamchilari ---------- */
function oqi(kalit, boshlangich) {
  try {
    const qiymat = localStorage.getItem(kalit);
    return qiymat === null ? boshlangich : JSON.parse(qiymat);
  } catch (xato) {
    return boshlangich;
  }
}
function saqla(kalit, qiymat) {
  try {
    localStorage.setItem(kalit, JSON.stringify(qiymat));
  } catch (xato) { /* brauzer saqlashga ruxsat bermasa, e'tibor bermaymiz */ }
}

function narxFormat(son) {
  return son.toLocaleString("ru-RU") + " so'm";
}

/* ---------- Mobil menyu ---------- */
const menyuTugma = document.getElementById("menyu-tugma");
const nav = document.getElementById("nav");
menyuTugma.addEventListener("click", () => {
  const ochiq = nav.classList.toggle("ochiq");
  menyuTugma.setAttribute("aria-expanded", ochiq);
});

/* ---------- Tungi rejim (localStorage da saqlanadi) ---------- */
const temaTugma = document.getElementById("tema-tugma");
function temaQoy(tema) {
  document.documentElement.dataset.tema = tema;
  temaTugma.textContent = tema === "tungi" ? "☀" : "☾";
}
let tema = oqi("tema", "yorug");
temaQoy(tema);
temaTugma.addEventListener("click", () => {
  tema = tema === "tungi" ? "yorug" : "tungi";
  temaQoy(tema);
  saqla("tema", tema);
});

/* ---------- Sevimlilar (hisoblagich + localStorage) ---------- */
let sevimlilar = oqi("sevimlilar", []);
const sevimliSoni = document.getElementById("sevimli-soni");
function sanagichniYangila() {
  sevimliSoni.textContent = sevimlilar.length;
}
function sevimlimi(id) {
  return sevimlilar.includes(id);
}
function sevimliniAlmashtir(id) {
  if (sevimlimi(id)) {
    sevimlilar = sevimlilar.filter(x => x !== id);
  } else {
    sevimlilar.push(id);
  }
  saqla("sevimlilar", sevimlilar);
  sanagichniYangila();
  return sevimlimi(id);
}
sanagichniYangila();

/* ---------- Modal oyna ---------- */
const modal = document.getElementById("modal");
let oldingiFokus = null;
if (modal) {
  const yopTugma = document.getElementById("modal-yop");

  window.modalOch = function (t) {
    const rasm = document.getElementById("modal-rasm");
    rasm.src = t.rasm;
    rasm.alt = t.nomi;
    document.getElementById("modal-nomi").textContent = t.nomi;
    document.getElementById("modal-kategoriya").textContent = t.kategoriya;
    document.getElementById("modal-narx").textContent = narxFormat(t.narx);
    document.getElementById("modal-holat").textContent = t.mavjud ? "Bugun bor" : "Bugun tugagan";
    document.getElementById("modal-tavsif").textContent = t.tavsif;
    document.getElementById("modal-teglar").textContent = "Teglar: " + t.teglar.join(", ");
    oldingiFokus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("qulf");
    yopTugma.focus();
  };

  function modalYop() {
    modal.hidden = true;
    document.body.classList.remove("qulf");
    if (oldingiFokus) oldingiFokus.focus();
  }

  yopTugma.addEventListener("click", modalYop);
  modal.addEventListener("click", e => {
    if (e.target === modal) modalYop(); // fon ustiga bosilganda
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) modalYop();
  });
}

/* ---------- Stol band qilish formasi (aloqa.html) ---------- */
const forma = document.getElementById("aloqa-forma");
if (forma) {
  function bugunMatn() {
    const d = new Date();
    const oy = String(d.getMonth() + 1).padStart(2, "0");
    const kun = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + oy + "-" + kun;
  }
  forma.elements.sana.min = bugunMatn();

  const qoidalar = {
    ism: q => {
      if (q === "") return "Ismingizni kiriting.";
      if (q.length < 2) return "Ism kamida 2 ta belgidan iborat bo'lsin.";
      return "";
    },
    telefon: q => {
      if (q === "") return "Telefon raqamingizni kiriting.";
      if (!/^\+998\d{9}$/.test(q)) return "Raqam +998XXXXXXXXX ko'rinishida bo'lsin.";
      return "";
    },
    email: q => {
      if (q === "") return "Email manzilingizni kiriting.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(q)) return "Email formati noto'g'ri. Masalan: ism@mail.uz";
      return "";
    },
    sana: q => {
      if (q === "") return "Sanani tanlang.";
      if (q < bugunMatn()) return "O'tib ketgan sanani tanlab bo'lmaydi.";
      return "";
    },
    vaqt: q => (q === "" ? "Vaqtni tanlang." : ""),
    joy: q => (q === "" ? "Stol turini tanlang." : ""),
    mehmon: q => {
      if (q === "") return "Mehmonlar sonini kiriting.";
      const son = Number(q);
      if (!Number.isInteger(son) || son < 1 || son > 20) return "Mehmonlar soni 1 dan 20 gacha bo'lsin.";
      return "";
    },
    izoh: q => (q.length > 200 ? "Izoh 200 ta belgidan oshmasin (hozir " + q.length + " ta)." : "")
  };

  function maydonniTekshir(nom) {
    const maydon = forma.elements[nom];
    const xato = qoidalar[nom](maydon.value.trim());
    forma.querySelector('[data-xato="' + nom + '"]').textContent = xato;
    maydon.classList.toggle("xatoli", xato !== "");
    maydon.setAttribute("aria-invalid", xato !== "");
    return xato === "";
  }

  const muvaffaqiyat = document.getElementById("muvaffaqiyat");

  forma.addEventListener("submit", e => {
    e.preventDefault();
    muvaffaqiyat.hidden = true;
    // map hamma maydonni tekshiradi (xatolar chiqadi), every esa hammasi to'g'riligini aytadi
    const natijalar = Object.keys(qoidalar).map(maydonniTekshir);
    if (natijalar.every(Boolean)) {
      const ism = forma.elements.ism.value.trim();
      const sana = forma.elements.sana.value;
      const vaqt = forma.elements.vaqt.value;
      const mehmon = forma.elements.mehmon.value;
      forma.reset();
      muvaffaqiyat.textContent = "Rahmat, " + ism + "! " + sana + " kuni soat " + vaqt +
        " ga " + mehmon + " kishilik stol band qilindi. Tasdiqlash uchun qo'ng'iroq qilamiz.";
      muvaffaqiyat.hidden = false;
    }
  });

  forma.addEventListener("input", e => {
    if (qoidalar[e.target.name]) maydonniTekshir(e.target.name);
  });
  forma.addEventListener("change", e => {
    if (qoidalar[e.target.name]) maydonniTekshir(e.target.name);
  });
}
