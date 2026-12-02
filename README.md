# Jadwal Konten Balaasyiq

Web app jadwal konten TikTok Balaasyiq, 7 Des 2026 – 3 Jan 2027. Dibuka lewat GitHub Pages.

## Checklist & rekap (Google Sheet)

1. Buat Google Sheet baru, lalu buka **Ekstensi → Apps Script**.
2. Hapus isi `Code.gs`, tempel isi `backend/Code.gs`, simpan.
3. **Terapkan → Deployment baru → Aplikasi web**. Jalankan sebagai: *Saya*. Yang memiliki akses: *Siapa saja*. Klik Terapkan dan izinkan akses.
4. Salin URL aplikasi web (berakhiran `/exec`) dan isi ke `config.js` (`window.BL_API = '...'`).

Status posting tersimpan di tab **Status** pada Sheet tersebut.
