const NOMOR_WA = "628112833922";
const PESAN_WA = "Halo, saya mau info promo sepeda motor Honda...";

document.querySelectorAll('.tombol-wa').forEach(btn => {
  btn.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(PESAN_WA)}`;
});
