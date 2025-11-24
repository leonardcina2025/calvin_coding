document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    // =======================================================
    // 1. FUNGSI NAVIGASI RESPONSIVE (Menu Hamburger)
    // =======================================================
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            // Toggle class 'active' pada navigasi untuk menampilkan/menyembunyikan menu
            nav.classList.toggle('active');
            
            // Mengganti ikon hamburger menjadi 'X' (close)
            const icon = menuToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Menutup menu setelah link diklik (khusus mobile)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // =======================================================
    // 2. FUNGSI SCROLL SPY (Highlight Link Aktif)
    // =======================================================
    const sections = document.querySelectorAll('section');
    
    function updateActiveLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80; // Sesuaikan dengan tinggi header
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop) {
                // Mendapatkan ID bagian yang sedang aktif
                current = section.getAttribute('id');
            }
        });

        // Hapus kelas 'active' dari semua link
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Tambahkan kelas 'active' ke link yang sesuai
        if (current) {
            const activeLink = document.querySelector(`.main-nav a[href="#${current}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }

    // Panggil fungsi saat terjadi scroll
    window.addEventListener('scroll', updateActiveLink);
    
    // Panggil fungsi saat halaman pertama dimuat
    updateActiveLink(); 
});