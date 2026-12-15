# Standarisasi Coding — Pengujian dan Integrasi Kode

## Deskripsi

Project penerapan standar pengujian perangkat lunak
menggunakan AAA Pattern, prinsip FIRST, unit testing,
code coverage, dan Continuous Integration.

Project terdiri dari dua modul utama:

- User: validasi nama, email, dan umur.
- ShoppingCart: pengelolaan keranjang belanja,
  perhitungan subtotal, diskon, dan pajak.

## Teknologi

- Node.js
- Jest 29.7.0
- ESLint 8.57.0
- Prettier 3.2.0
- GitHub Actions

## Cara Menjalankan

```bash
npm ci
npm test
npm run test:coverage
npm run lint
npm run format:check
```

## Hasil Pengujian

| Modul        | Jumlah Test |
| ------------ | ----------- |
| User         | 9           |
| ShoppingCart | 21          |
| Total        | 30          |

Target minimum coverage: 70%.

Status CI: Passing.

## Struktur Project

```text
standarisasi-coding/
├── .github/workflows/ci.yml
├── src/
│   ├── User.js
│   └── ShoppingCart.js
├── tests/
│   ├── User.test.js
│   └── ShoppingCart.test.js
├── ANALISIS.md
├── jest.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Standar yang Diterapkan

- Arrange, Act, Assert (AAA Pattern).
- Prinsip FIRST dalam unit testing.
- Penamaan test should...when....
- Conventional commits.
- Automated testing melalui GitHub Actions.
- Standarisasi kode menggunakan ESLint dan Prettier.
- Quality gate berdasarkan code coverage.

## Author

- Nama: Nur Hidayatul Fitriyah
- NIM: E41250360
- Mata Kuliah: Standarisasi Coding
- Pertemuan: 11
