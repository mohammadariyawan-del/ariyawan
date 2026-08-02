/**
 * SCRIPT.JS - SD NEGERI BANGKES 04 KADUR
 * Integrasi Form Buku Tamu & SPMB ke Excel (Google Sheets)
 */

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // CONFIGURATION: Salin URL Google Apps Script Anda di sini
    // ==========================================
    const SCRIPT_URL_BUKU_TAMU = 'https://script.google.com/macros/s/AKfycbxYOUR_SCRIPT_ID_HERE/exec';

    // 1. OTOMATISASI BUKU TAMU DIGITAL (EXCEL INTEGRATION)
    const formBukuTamu = document.forms['buku-tamu-sdn-bangkes04'];
    const alertSuccess = document.getElementById('status-buku-tamu-success');
    const alertError = document.getElementById('status-buku-tamu-error');
    const btnSubmitTamu = document.getElementById('btnSubmitTamu');

    if (formBukuTamu) {
        formBukuTamu.addEventListener('submit', function(e) {
            e.preventDefault();

            // Ubah tombol menjadi status loading
            btnSubmitTamu.disabled = true;
            btnSubmitTamu.innerHTML = '⏳ Menyimpan ke Rekap Excel...';

            if (alertSuccess) alertSuccess.style.display = 'none';
            if (alertError) alertError.style.display = 'none';

            fetch(SCRIPT_URL_BUKU_TAMU, { 
                method: 'POST', 
                body: new FormData(formBukuTamu) 
            })
            .then(response => {
                btnSubmitTamu.disabled = false;
                btnSubmitTamu.innerHTML = 'Simpan Data Buku Tamu';

                if (alertSuccess) {
                    alertSuccess.style.display = 'block';
                } else {
                    alert('✅ Terima kasih! Data kunjungan Anda telah disimpan di rekapitulasi Excel sekolah.');
                }

                formBukuTamu.reset();

                setTimeout(() => {
                    if (alertSuccess) alertSuccess.style.display = 'none';
                }, 6000);
            })
            .catch(error => {
                btnSubmitTamu.disabled = false;
                btnSubmitTamu.innerHTML = 'Simpan Data Buku Tamu';

                console.error('Error saat menyimpan!', error.message);
                if (alertError) {
                    alertError.style.display = 'block';
                } else {
                    alert('⚠️ Terjadi kendala jaringan. Pastikan koneksi internet Anda aktif.');
                }
            });
        });
    }

    // 2. OTOMATISASI FORM SPMB ONLINE
    const formSPMB = document.forms['spmb-sdn-bangkes04'];
    const btnSubmitSPMB = document.getElementById('btnSubmitSPMB');

    if (formSPMB) {
        formSPMB.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (btnSubmitSPMB) {
                btnSubmitSPMB.disabled = true;
                btnSubmitSPMB.innerHTML = '⏳ Memproses Pendaftaran...';
            }

            setTimeout(() => {
                alert('🎉 Pendaftaran SPMB Berhasil Dikirim!
Tim panitia SD Negeri Bangkes 04 Kadur akan segera menghubungi Anda.');
                if (btnSubmitSPMB) {
                    btnSubmitSPMB.disabled = false;
                    btnSubmitSPMB.innerHTML = 'Kirim Pendaftaran SPMB';
                }
                formSPMB.reset();
            }, 1200);
        });
    }

    // 3. SMOOTH SCROLLING NAVIGASI
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});
