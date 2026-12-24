import { sahne, type Yer } from "./sahne";
declare const gsap: any, ScrollTrigger: any;
const $ = <E extends Element = HTMLElement>(q: string, k: ParentNode = document) => k.querySelector(q) as unknown as E;
const $$ = <E extends Element = HTMLElement>(q: string, k: ParentNode = document) => [...k.querySelectorAll(q)] as unknown as E[];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TEL = "905415351229";

/* ---------- bir gün ---------- */
type An = { b: number; ad: string; kisa: string; not: string; yer: Yer; renk: string };
const GUN: An[] = [
  { b: 480, ad: "Kapıda karşılanıyor", kisa: "Karşılama", not: "Montunu kendi askısına asıyor. Öğretmeni onu adıyla karşılıyor.", yer: "kapi", renk: "#E2492F" },
  { b: 540, ad: "Kahvaltı ediyor", kisa: "Kahvaltı", not: "Peynirini kendi kesiyor, sofrayı arkadaşlarıyla kuruyor.", yer: "masa", renk: "#F5B82E" },
  { b: 590, ad: "Sabah çemberinde", kisa: "Çember", not: "Halıda oturup hafta sonunu anlatıyor. Sırası gelene kadar bekliyor.", yer: "cember", renk: "#2F6FB5" },
  { b: 630, ad: "Bahçede", kisa: "Bahçe", not: "Yağmur çiseliyorsa çizmesiyle çıkıyor. Kum havuzu her gün açık.", yer: "bahce", renk: "#4B9B5A" },
  { b: 690, ad: "Atölyede boya yapıyor", kisa: "Atölye", not: "Ellerini, bazen de kolunu boyuyor. Yedek tişörtü dolabında.", yer: "atolye", renk: "#E88A3A" },
  { b: 735, ad: "Öğle yemeğinde", kisa: "Öğle", not: "Mercimek çorbası, pilav, taze fasulye. Alerjisi varsa tabağı ayrı.", yer: "masa", renk: "#F5B82E" },
  { b: 780, ad: "Uyuyor", kisa: "Uyku", not: "Uykusu yoksa yatağında kitaplara bakıyor. Kimse zorlamıyor.", yer: "uyku", renk: "#8A6BB0" },
  { b: 870, ad: "İkindi yiyor", kisa: "İkindi", not: "Meyvesini seçiyor. Bugün elma ile havuç var.", yer: "masa", renk: "#F5B82E" },
  { b: 900, ad: "Masal dinliyor", kisa: "Masal", not: "Aynı kitabı üçüncü kez istiyor. Üçüncü kez okuyoruz.", yer: "cember", renk: "#2F6FB5" },
  { b: 950, ad: "Yine bahçede", kisa: "Bahçe", not: "Günün son salıncağı. Sıra kavgası burada çözülüyor.", yer: "bahce", renk: "#4B9B5A" },
  { b: 1020, ad: "Sizi bekliyor", kisa: "Eve dönüş", not: "Çantası hazır. Teslim listenizde adı olmayan kimseye verilmiyor.", yer: "kapi", renk: "#E2492F" },
];
const BAS = 480, SON = 1080, sl = $<HTMLInputElement>("#saat"), ray = $(".ray"), kok = document.documentElement;
GUN.forEach((g, i) => { const s = (GUN[i + 1]?.b ?? SON) - g.b; const d = document.createElement("button"); d.type = "button"; d.tabIndex = -1; d.style.cssText = `flex:${s};background:${g.renk}`; d.innerHTML = `<span>${g.kisa}</span>`; d.onclick = () => surdur(g.b + s / 2); ray.append(d); });
let S: ReturnType<typeof sahne> | null = null; try { S = sahne($<HTMLCanvasElement>("#sahne"), calm); } catch { document.body.classList.add("duz"); }
const saatYaz = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(Math.floor(m % 60)).padStart(2, "0")}`;
const kar = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const GOK = [[0, [253, 226, 188], [205, 228, 240]], [.25, [222, 240, 248], [150, 204, 234]], [.6, [218, 239, 249], [140, 199, 233]], [.85, [255, 226, 178], [158, 206, 232]], [1, [255, 190, 140], [172, 168, 208]]] as [number, number[], number[]][];
let son = -1;
function ayarla(m: number) {
  m = Math.max(BAS, Math.min(SON, m)); sl.value = String(m); const f = (m - BAS) / (SON - BAS); kok.style.setProperty("--f", String(f));
  let i = GUN.length - 1; while (i && GUN[i].b > m) i--;
  const k = Math.max(0, GOK.findIndex(g => g[0] >= f) - 1), a = GOK[k], b = GOK[k + 1], t = (f - a[0]) / (b[0] - a[0]);
  kok.style.setProperty("--gok1", `rgb(${kar(a[2], b[2], t)})`); kok.style.setProperty("--gok2", `rgb(${kar(a[1], b[1], t)})`);
  $("#dijital").textContent = saatYaz(m); S?.saat(f); sl.setAttribute("aria-valuetext", `${saatYaz(m)}, ${GUN[i].ad}`);
  if (i !== son) { son = i; $("#ne").textContent = GUN[i].ad + "."; $("#nenot").textContent = GUN[i].not; $$("button", ray).forEach((x, j) => x.classList.toggle("acik", j === i)); S?.git(GUN[i].yer, calm); if (!calm) gsap.fromTo("#ne", { yPercent: 40, rotation: 2 }, { yPercent: 0, rotation: 0, duration: .5, ease: "back.out(2)" }); }
}
const o = { m: BAS }; const surdur = (h: number, d = .9) => { gsap.killTweensOf(o); o.m = +sl.value; if (calm) return ayarla(h); gsap.to(o, { m: h, duration: d, ease: "power2.inOut", onUpdate: () => ayarla(o.m) }); };
sl.addEventListener("input", () => { gsap.killTweensOf(o); ayarla(+sl.value); $("#simdi").textContent = ""; });
const ist = () => { const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }).formatToParts(new Date()); const g = (t: string) => p.find(x => x.type === t)!.value; return { m: +g("hour") * 60 + +g("minute"), hs: /Sat|Sun/.test(g("weekday")) }; };
const z = ist(), acik = !z.hs && z.m >= BAS && z.m < SON;
$("#simdi").textContent = acik ? "Saatinize göre açıldı. Boncuğu kaydırıp günü gezin." : z.hs ? "Bugün okul kapalı. Hafta içi bir günü gösteriyoruz, boncuğu kaydırıp gezin." : "Okul şu an kapalı. Sıradan bir günü gösteriyoruz, boncuğu kaydırıp gezin.";
$("#soru").textContent = acik ? "Çocuğunuz şu\u00a0an ne yapıyor?" : "Çocuğunuz gün boyu ne yapıyor?";
ayarla(BAS); setTimeout(() => surdur(acik ? z.m : 655, 3), 700);

/* ---------- buzdolabı ---------- */
let ust = 10; const kapak = $(".dolap");
$$(".yapisik").forEach(e => {
  let x = 0, y = 0, sx = 0, sy = 0, k = false, oy = false; const harf = e.classList.contains("harf");
  const cevir = () => { if (!harf) { const c = e.classList.toggle("arka"); e.setAttribute("aria-pressed", String(c)); } };
  e.addEventListener("dragstart", v => v.preventDefault());
  e.addEventListener("pointerdown", v => { k = true; oy = false; sx = v.clientX - x; sy = v.clientY - y; e.style.zIndex = String(++ust); });
  e.addEventListener("pointermove", v => { if (!k) return; const nx = v.clientX - sx, ny = v.clientY - sy; if (!oy && Math.hypot(nx - x, ny - y) < 6) return; if (!oy) { oy = true; e.setPointerCapture(v.pointerId); e.classList.add("elde"); }
    const D = kapak.getBoundingClientRect(), r = e.getBoundingClientRect(); const dx = nx - x, dy = ny - y; if ((r.left + dx > D.left - 10 || dx > 0) && (r.right + dx < D.right + 10 || dx < 0)) x = nx; if ((r.top + dy > D.top - 10 || dy > 0) && (r.bottom + dy < D.bottom + 10 || dy < 0)) y = ny;
    e.style.setProperty("--x", x + "px"); e.style.setProperty("--y", y + "px"); });
  const br = () => { k = false; e.classList.remove("elde"); }; e.addEventListener("pointerup", br); e.addEventListener("pointercancel", br);
  e.addEventListener("click", () => { if (oy) { oy = false; return; } cevir(); });
  e.addEventListener("keydown", v => { const a: any = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }; if (a[v.key]) { v.preventDefault(); x += a[v.key][0]; y += a[v.key][1]; e.style.setProperty("--x", x + "px"); e.style.setProperty("--y", y + "px"); } });
});

/* ---------- sınıf ---------- */
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
type Sn = { a: number; ad: string; yas: string; oran: string; not: string; renk: string };
const SN: Sn[] = [
  { a: 24, ad: "Tohum", yas: "2 yaş", oran: "10 çocuk, 2 öğretmen", not: "Bez bırakma, kendi yeme ve ilk arkadaşlıklar yılı. Günlük notunuz her akşam telefonunuzda.", renk: "#F5B82E" },
  { a: 36, ad: "Fidan", yas: "3 yaş", oran: "14 çocuk, 2 öğretmen", not: "Cümleler uzuyor, sorular bitmiyor. Hamur, su ve kumla geçen bol vakit.", renk: "#E88A3A" },
  { a: 48, ad: "Dal", yas: "4 yaş", oran: "16 çocuk, 2 öğretmen", not: "Kurallı oyun, ritim, makas. Haftada bir gün mutfakta kendi ekmeğini yoğuruyor.", renk: "#4B9B5A" },
  { a: 60, ad: "Çınar", yas: "5 yaş", oran: "18 çocuk, 2 öğretmen", not: "İlkokula hazırlık. Kalem tutma, sıra bekleme, kendi çantasını toplama.", renk: "#2F6FB5" },
];
const sAy = $$<HTMLSelectElement>("select[data-ay]"), sYil = $$<HTMLSelectElement>("select[data-yil]"); const bug = new Date(), yil0 = bug.getFullYear();
sAy.forEach(s => AY.forEach((a, i) => s.add(new Option(a, String(i))))); sYil.forEach(s => { for (let y = yil0; y >= yil0 - 7; y--) s.add(new Option(String(y), String(y))); });
const rng = $<HTMLInputElement>("#boy"), beb = $(".kukla");
$$(".cetvel [data-a]").forEach(b => { b.addEventListener("click", () => { yas(+b.dataset.a! + 6, true); }); });
function yas(ay: number, kur = false) {
  ay = Math.max(0, ay); const g = ay < 24 ? null : ay >= 72 ? null : [...SN].reverse().find(s => ay >= s.a)!;
  const yz = Math.max(18, Math.min(78, ay)); rng.value = String(yz); kok.style.setProperty("--boy", String((yz - 18) / 60)); beb.style.setProperty("--kr", g?.renk ?? "#A9B7C0");
  $$(".cetvel [data-a]").forEach(b => b.classList.toggle("acik", !!g && +b.dataset.a! === g.a));
  const y = Math.floor(ay / 12), k = ay % 12; $("#kac").textContent = (y ? `${y} yaş` : "") + (y && k ? " " : "") + (k || !y ? `${k} ay` : "");
  $("#sinif").textContent = g ? `${g.ad} sınıfı` : ay < 24 ? "Biraz daha büyüsün" : "Artık ilkokullu"; $("#sinif").style.color = "";
  $("#sinifnot").textContent = g ? g.not : ay < 24 ? "24 ayını dolduranları alıyoruz. Ön kaydı şimdiden bırakabilirsiniz, sırası gelince ararız." : "Bizde en büyük grup 71 aylık. Kayıtlı kardeşi varsa yaz okuluna bekleriz.";
  $("#oran").textContent = g ? g.oran : "";
  if (kur) { const d = new Date(yil0, bug.getMonth() - ay, 1); sAy.forEach(s => s.value = String(d.getMonth())); sYil.forEach(s => s.value = String(d.getFullYear())); }
}
rng.addEventListener("input", () => yas(+rng.value, true));
const secim = (e: Event) => { const t = e.target as HTMLSelectElement, f = t.closest(".dogum")!; const a = $<HTMLSelectElement>("[data-ay]", f).value, y = $<HTMLSelectElement>("[data-yil]", f).value; sAy.forEach(s => s.value = a); sYil.forEach(s => s.value = y); if (a !== "" && y !== "") yas((yil0 - +y) * 12 + bug.getMonth() - +a); };
[...sAy, ...sYil].forEach(s => s.addEventListener("change", secim)); yas(41, true);

/* ---------- ön kayıt ---------- */
const fr = $<HTMLFormElement>("#kayit"), el = (n: string) => fr.elements.namedItem(n) as HTMLInputElement;
const bas = $<HTMLSelectElement>("#baslangic"); for (let i = 0; i < 10; i++) { const d = new Date(yil0, bug.getMonth() + i, 1), t = `${AY[d.getMonth()]} ${d.getFullYear()}`; bas.add(new Option(t, t)); }
const buyut = (s: string) => s.split(" ").map(w => w ? w[0].toLocaleUpperCase("tr") + w.slice(1) : w).join(" ");
el("cocuk").addEventListener("input", () => { const v = buyut(el("cocuk").value.trim()); $("#etiket").textContent = v || "adı"; $("#askinot").textContent = v ? `${v} için bir askı ayırdık. Montunun rengini seçin.` : "Çocuğunuzun adını yazın, askısına etiketini takalım."; if (!calm) gsap.fromTo(".mont", { rotation: 3 }, { rotation: 0, duration: 1.1, ease: "elastic.out(1.4,.3)" }); });
$$<HTMLInputElement>("[name=mont]").forEach(r => r.addEventListener("change", () => { $(".aski").style.setProperty("--m", r.value); if (!calm) gsap.fromTo(".mont", { rotation: -5 }, { rotation: 0, duration: 1.2, ease: "elastic.out(1.4,.3)" }); }));
const hata = (n: string, m: string) => { const i = el(n), h = $(`#h-${n}`); h.textContent = m; i.setAttribute("aria-invalid", String(!!m)); return !m; };
const telTemiz = (s: string) => s.replace(/\D/g, "").replace(/^90/, "").replace(/^0/, "");
const kural: Record<string, () => string> = { cocuk: () => el("cocuk").value.trim().length > 1 ? "" : "Çocuğunuzun adını yazın.", veli: () => el("veli").value.trim().length > 2 ? "" : "Adınızı ve soyadınızı yazın.", tel: () => /^5\d{9}$/.test(telTemiz(el("tel").value)) ? "" : "05 ile başlayan cep numaranızı yazın.", kvkk: () => el("kvkk").checked ? "" : "Devam etmek için metni okuduğunuzu işaretleyin.", riza: () => el("riza").checked ? "" : "Sizi arayabilmemiz için izniniz gerekiyor." };
Object.keys(kural).forEach(n => { const i = el(n), ku = i.type === "checkbox"; i.addEventListener(ku ? "change" : "input", () => { if (i.getAttribute("aria-invalid") === "true" && !kural[n]()) hata(n, ""); }); if (!ku) i.addEventListener("blur", () => setTimeout(() => { if (i.value) hata(n, kural[n]()); }, 250)); });
fr.addEventListener("submit", e => { e.preventDefault(); const kotu = Object.keys(kural).filter(n => !hata(n, kural[n]())); if (kotu.length) { el(kotu[0]).focus(); return; }
  const t = `Merhaba, ön kayıt bırakmak istiyorum.\n\nÇocuk: ${buyut(el("cocuk").value.trim())}\nDoğum: ${AY[+sAy[1].value]} ${sYil[1].value} (${$("#sinif").textContent})\nBaşlangıç: ${bas.value}\nGün: ${el("gun").value}\nVeli: ${buyut(el("veli").value.trim())}\nTelefon: 0${telTemiz(el("tel").value)}${el("notunuz").value.trim() ? "\nNot: " + el("notunuz").value.trim() : ""}\n\n(Örnek anaokulu sitesinden gönderildi)`;
  const u = `https://wa.me/${TEL}?text=${encodeURIComponent(t)}`; const b = $<HTMLAnchorElement>("#wabag"); b.href = u; $(".bitti").hidden = false; $(".bitti").focus(); window.open(u, "_blank", "noopener"); });

/* ---------- hareket ---------- */
gsap.registerPlugin(ScrollTrigger);
if (!calm) {
  gsap.from(".harf", { y: -260, rotation: () => gsap.utils.random(-120, 120), opacity: 0, stagger: .06, duration: .9, ease: "bounce.out", scrollTrigger: { trigger: ".dolap", start: "top 70%" } , clearProps: "transform,opacity,rotate,translate,scale" });
  gsap.from(".citler i", { scaleY: 0, transformOrigin: "50% 100%", stagger: { each: .015, from: "center" }, duration: .5, ease: "back.out(2)", scrollTrigger: { trigger: ".citler", start: "top 96%" } });
}
