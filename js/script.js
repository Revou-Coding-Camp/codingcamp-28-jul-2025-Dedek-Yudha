// Menampilkan pesan selamat datang saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    tampilkanPesanSelamatDatang();
});

// Fungsi untuk memvalidasi input form dan menampilkan hasil
function validateForm() {
    const inputNama = document.getElementById('name-input');
    const inputEmail = document.getElementById('email-input');
    const inputSubjek = document.getElementById('subject-input');
    const inputPesan = document.getElementById('message');
    
    // Memeriksa apakah ada field yang kosong
    if (inputNama.value === '' || inputEmail.value === '' || inputSubjek.value === '' || inputPesan.value === '') {
        alert('Mohon lengkapi semua kolom yang wajib diisi!');
        return;
    }
    
    // Validasi format email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(inputEmail.value)) {
        alert('Alamat email yang Anda masukkan tidak valid!');
        return;
    }
    
    // Mengambil container hasil
    const hasil = document.getElementById('result-form');
    
    // Membuat HTML untuk hasil
    hasil.innerHTML = `
        <p><strong class="text-primary-800">Nama:</strong> ${inputNama.value}</p>
        <p><strong class="text-primary-800">Email:</strong> ${inputEmail.value}</p>
        <p><strong class="text-primary-800">Subjek:</strong> ${inputSubjek.options[inputSubjek.selectedIndex].text}</p>
        <p><strong class="text-primary-800">Pesan:</strong> ${inputPesan.value}</p>
        <div class="mt-3 p-2 bg-primary-100 text-primary-800 rounded">
            Terima kasih atas pesan Anda! Saya akan segera menghubungi Anda.
        </div>
    `;
    
    // Menampilkan waktu terkini
    const elemenWaktu = document.getElementById('current-time');
    const sekarang = new Date();
    const opsi = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    elemenWaktu.textContent = `Dikirim pada: ${sekarang.toLocaleDateString('id-ID', opsi)}`;
    
    // Scroll ke hasil
    hasil.scrollIntoView({ behavior: 'smooth' });
    
    // Mereset form
    inputNama.value = '';
    inputEmail.value = '';
    inputSubjek.value = '';
    inputPesan.value = '';
}

// Fungsi untuk menampilkan pesan selamat datang
function tampilkanPesanSelamatDatang() {
    // Memeriksa apakah sudah meminta nama (untuk mencegah permintaan saat refresh)
    if (!sessionStorage.getItem('sudahMemintaNama')) {
        const nama = prompt('Silakan masukkan nama Anda:');
        
        if (nama) {
            const elemenSelamatDatang = document.getElementById('welcome-speech');
            elemenSelamatDatang.textContent = nama;
            sessionStorage.setItem('namaPengguna', nama);
        }
        
        sessionStorage.setItem('sudahMemintaNama', 'true');
    } else {
        // Jika sudah meminta, gunakan nama yang tersimpan
        const namaTersimpan = sessionStorage.getItem('namaPengguna');
        if (namaTersimpan) {
            const elemenSelamatDatang = document.getElementById('welcome-speech');
            elemenSelamatDatang.textContent = namaTersimpan;
        }
    }
}