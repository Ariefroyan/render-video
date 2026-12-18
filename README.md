# Render Video Dunia Cerita

Repo khusus render episode animasi pakai GitHub Actions (gratis kuota repo private 2.000 menit/bulan).

Cara pakai:
1. Push folder episode ke `video/tiga/` (HTML, JS, JSON, font, vendor, sfx) dan skrip `render-3d.mjs` + `campur-audio-<episode>.py`.
2. Buka tab Actions → Render Video → Run workflow.
3. Isi halaman (mis. lomba.html), durasi detik, nama hasil.
4. Selesai, unduh artifact MP4-nya.

Render 3 bagian paralel, gabung, campur audio bila skripnya ada.
