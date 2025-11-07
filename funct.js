// Ambil semua tab dan konten
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

// Loop untuk menambahkan event click pada setiap tab
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Hapus class active dari semua tab
    tabs.forEach((t) => t.classList.remove("active"));
    // Hapus class active dari semua konten
    tabContents.forEach((c) => c.classList.remove("active"));

    // Tambahkan class active ke tab yang diklik
    tab.classList.add("active");
    // Tampilkan konten yang sesuai
    const target = document.getElementById(tab.dataset.tab);
    target.classList.add("active");
  });
});
