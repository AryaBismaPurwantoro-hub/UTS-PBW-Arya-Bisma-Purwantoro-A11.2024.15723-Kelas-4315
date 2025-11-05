// Dapatkan elemen-elemen yang dibutuhkan
const body = document.body;
const toggleButton = document.getElementById('mode-toggle');
const darkClassName = 'dark-mode';
const lightClassName = 'light-mode';

// Fungsi untuk menyimpan mode saat ini di browser (agar mode tetap sama saat halaman dimuat ulang)
function saveModePreference(mode) {
    localStorage.setItem('themeMode', mode);
}

// Fungsi untuk mengatur tampilan Dark/Light Mode
function setMode(isDarkMode) {
    if (isDarkMode) {
        body.classList.remove(lightClassName);
        body.classList.add(darkClassName);
        toggleButton.textContent = 'Light Mode';
        saveModePreference(darkClassName);
    } else {
        body.classList.remove(darkClassName);
        body.classList.add(lightClassName);
        toggleButton.textContent = 'Dark Mode';
        saveModePreference(lightClassName);
    }
}

// 1. Cek preferensi mode dari local storage saat halaman dimuat
function loadModePreference() {
    const savedMode = localStorage.getItem('themeMode');
    
    if (savedMode === darkClassName) {
        // Jika mode tersimpan adalah dark-mode, atur ke dark
        setMode(true);
    } else {
        // Default atau jika tersimpan light-mode, atur ke light
        setMode(false);
    }
}

// 2. Tambahkan event listener pada tombol toggle
toggleButton.addEventListener('click', () => {
    // Cek apakah body saat ini memiliki kelas dark-mode
    const isCurrentlyDarkMode = body.classList.contains(darkClassName);
    
    // Ganti mode kebalikannya
    setMode(!isCurrentlyDarkMode);
});

// Panggil fungsi untuk memuat preferensi saat skrip berjalan
loadModePreference();