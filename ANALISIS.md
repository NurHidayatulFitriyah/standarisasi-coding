# Analisis Kasus: Tim dengan 15 Developer

Nama: Nur Hidayatul Fitriyah
NIM: E41250360

## 1. Identifikasi Masalah

Sebuah tim memiliki 15 developer yang melakukan commit
langsung ke branch main, tidak memiliki CI/CD, memiliki
test coverage sebesar 25%, dan mengalami bug production
setiap minggu.

| Masalah                   | Dampak                               |
| ------------------------- | ------------------------------------ |
| Tidak ada branch strategy | Konflik merge dan main tidak stabil  |
| Tidak ada code review     | Kesalahan kode sulit terdeteksi      |
| Tidak ada CI/CD           | Bug tidak terdeteksi secara otomatis |
| Coverage hanya 25%        | Risiko regresi tinggi                |
| Tidak ada quality gate    | Kualitas kode tidak terkontrol       |

Akar masalahnya adalah kurangnya standarisasi proses
pengembangan, pengujian, dan integrasi kode dalam tim.

## 2. Prioritas Penerapan Standar

### Prioritas 1: Branch Protection dan Code Review

Minggu 1–2: melindungi branch main, mewajibkan pull
request, dan minimal satu reviewer sebelum merge.

Tujuannya mencegah perubahan kode yang belum diperiksa
masuk langsung ke branch main.

### Prioritas 2: Continuous Integration

Minggu 3–4: menerapkan GitHub Actions untuk menjalankan
lint dan unit testing secara otomatis.

Tujuannya mendeteksi kesalahan sebelum kode diintegrasikan.

### Prioritas 3: Peningkatan Test Coverage

Minggu 5–8: meningkatkan coverage secara bertahap
dengan memprioritaskan modul yang paling kritis.

Peningkatan dilakukan bertahap agar tidak menghambat
pengembangan fitur yang sedang berjalan.

### Prioritas 4: Quality Gate dan Continuous Delivery

Minggu 9–12: menerapkan batas minimum coverage dan
deployment otomatis ke staging.

Tujuannya memastikan hanya kode yang memenuhi standar
kualitas yang dapat dilanjutkan ke tahap deployment.

## 3. Roadmap Perbaikan Tiga Bulan

### Bulan 1 — Fondasi

- Mengaktifkan branch protection.
- Menerapkan conventional commits.
- Mewajibkan pull request dan satu reviewer.
- Membuat pipeline CI dasar.
- Melakukan sosialisasi standar kepada developer.

### Bulan 2 — Peningkatan

- Meningkatkan test coverage menjadi 50%.
- Mewajibkan unit test pada fitur baru.
- Menerapkan coverage reporting.
- Membuat checklist code review.
- Melakukan refactoring pada lima modul kritis.

### Bulan 3 — Otomasi

- Meningkatkan coverage minimal 70%.
- Mengaktifkan quality gate.
- Menerapkan deployment otomatis ke staging.
- Melengkapi dokumentasi standar.
- Melakukan evaluasi terhadap bug production.

## 4. Metrik Keberhasilan

| Metrik            | Kondisi Awal  | Target                |
| ----------------- | ------------- | --------------------- |
| Test coverage     | 25%           | Minimal 70%           |
| Bug production    | Setiap minggu | Maksimal 1 per minggu |
| Waktu merge PR    | Belum diukur  | Kurang dari 1 hari    |
| Broken main       | Belum diukur  | 0 per bulan           |
| Waktu code review | Belum diukur  | Kurang dari 4 jam     |

## Kesimpulan

Penerapan standarisasi secara bertahap dapat meningkatkan
kualitas kode, mengurangi risiko bug production, dan
memperbaiki kolaborasi antar-developer. Branch protection,
code review, CI/CD, dan unit testing merupakan fondasi
penting untuk menjaga stabilitas pengembangan perangkat
lunak.
