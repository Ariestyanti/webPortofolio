// ==================================
// 1. TAHUN OTOMATIS PADA FOOTER
// ==================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ==================================
// 2. DATA DETAIL PROJECT
// ==================================

const projectDetails = {

    siperlab: {
        title: "SIPERLAB",
        description: `
            SIPERLAB merupakan Sistem Informasi Peminjaman
            dan Monitoring Peralatan Laboratorium Komputer.

            Aplikasi ini dibuat untuk membantu pengelolaan
            data peminjaman peralatan laboratorium seperti
            kabel LAN, mouse, keyboard, webcam, dan perangkat
            lainnya.

            Fitur yang dikembangkan meliputi login,
            halaman utama, penambahan data peminjaman,
            dan pemantauan status pengembalian.
        `
    },

    gesturefx: {
        title: "GestureFX",
        description: `
            GestureFX merupakan proyek eksperimen yang
            dibuat untuk mengenali gerakan tangan melalui
            kamera.

            Proyek ini memanfaatkan teknologi computer vision
            untuk mendeteksi landmark tangan dan mengenali
            gerakan jari.

            Teknologi yang digunakan adalah Python,
            OpenCV, dan MediaPipe.
        `
    },

    educampus: {
        title: "EduCampus",
        description: `
            EduCampus merupakan website portal informasi
            mahasiswa yang menyediakan informasi akademik,
            jadwal kegiatan, dan pengumuman.

            Website dibuat dengan HTML, CSS, dan JavaScript
            sebagai bagian dari pembelajaran pengembangan web.
        `
    },

    sweetcrumbs: {
        title: "Sweet Crumbs Café",
        description: `
            Sweet Crumbs Café merupakan website bertema
            café dan bakery dengan konsep desain pastel.

            Website menampilkan menu produk, informasi
            café, dan tampilan yang dibuat agar menarik
            dan nyaman dilihat oleh pengunjung.
        `
    },


    art: {
        title: "Art & Creative Works",
        description: `
            Art & Creative Works merupakan kumpulan
            karya kreatif berupa gambar dan lukisan.

            Karya ini menjadi salah satu bentuk
            pengembangan kreativitas di luar bidang
            teknologi dan pemrograman.
        `
    }

};


// ==================================
// 3. FUNGSI TOMBOL VIEW DETAILS
// ==================================

function showProject(projectName) {

    const project = projectDetails[projectName];

    if (!project) {
        return;
    }

    document.getElementById("modalTitle").textContent =
        project.title;

    document.getElementById("modalDescription").textContent =
        project.description;

    const modalElement = document.getElementById("projectModal");

    const projectModal = new bootstrap.Modal(modalElement);

    projectModal.show();

}


// ==================================
// 4. MENUTUP NAVBAR SETELAH DIKLIK
// ==================================

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (window.innerWidth < 992) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu,
                { toggle: false }
            );

            menu.hide();

        }

    });

});

// ==================================
// 5. SCROLL ANIMATION
// ==================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

const revealElements = document.querySelectorAll(".reveal");

revealElements.forEach((element) => {
    observer.observe(element);
});

// ==================================
// 6. DARK MODE & LIGHT MODE
// ==================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

// Ambil tema yang tersimpan
const savedTheme = localStorage.getItem("theme");

// Terapkan tema saat website dibuka
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.className = "bi bi-sun-fill";
}

// Fungsi mengganti tema
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeIcon.className = "bi bi-sun-fill";
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.className = "bi bi-moon-stars-fill";
        localStorage.setItem("theme", "light");
    }

});