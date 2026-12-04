# boost-x-daily-20261204-0800 — entri Zynth Labs

[![make.fun](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/zynthlabsio/boost-x-daily-20261204-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/zynthlabsio/boost-x-daily-20261204-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entri Zynth Labs untuk kompetisi [boost-x-daily-20261204-0800](https://make.fun/bounty/boost-x-daily-20261204-0800) di [make.fun](https://make.fun). Entri ini mencatat empat quote post dari akun @zynthlabs di X, masing-masing mengutip satu postingan pool @makefunai yang berbeda untuk edisi ini, lengkap dengan kode play masing-masing postingan. Daftar alamat postingannya tersimpan di `POSTS.json`, dan `main.ts` adalah pemeriksa offline yang memvalidasi daftar itu sebelum diserahkan.

## Menjalankan pemeriksa

Butuh Node.js 22 atau lebih baru. Dari root repo ini:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Pemeriksa membaca `POSTS.json`, mencetak satu baris `post <id>: valid` untuk setiap postingan, menyalin `POSTS.json` ke direktori output, lalu menutup dengan ringkasan `posts: <n> (<valid> valid)`. Perintah selesai dengan kode 0 hanya bila semua postingan valid; bila ada yang bermasalah, perintah berhenti dengan kode 1 dan pesan `error: ...`.
