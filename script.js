const backToTopBtn = document.getElementById("backToTop");

// Tampilkan tombol saat scroll ke bawah
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "flex";
  } else {
    backToTopBtn.style.display = "none";
  }
});

// Scroll halus ke atas saat tombol diklik
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Form Contact
const contactForm = document.getElementById('contactForm');
const messageSentDiv = document.getElementById('messageSent');
const showMessageDiv = document.getElementById('showMessage');

if(contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // cegah reload halaman

    // Ambil nilai input
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      alert('Tolong isi semua form dengan benar ya!');
      return;
    }

    // Tampilkan div pesan terkirim dan isi dengan pesan user
    messageSentDiv.style.display = 'block';
    showMessageDiv.textContent = `Dari: ${name}\nEmail: ${email}\nPesan:\n${message}`;

    // Reset form agar kosong lagi
    contactForm.reset();
  });
}
