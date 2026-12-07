<p align="left">
  <img src="./apps/docs/public/logo-full.svg" alt="Kain UI" height="44" />
</p>

# Kain UI (`kain-ui`)

**Kain UI** adalah koleksi komponen UI SolidJS modern berbasis **Tailwind CSS** dan **`@kobalte/core`**, dirancang dengan arsitektur *copy-paste* CLI sehingga Anda memiliki kendali penuh atas setiap baris kode di dalam proyek Anda.

## Filosofi Desain

Terinspirasi dari tekstur **kain** yang halus, ringan, dan fleksibel:

- **Bersih & Lembut**: Permukaan (*surface*) bernuansa netral hangat, garis batas (*hairline border*) halus, dan hierarki tipografi yang tenang.
- **Aksesibel Secara Bawaan**: Dibangun di atas primitif [`@kobalte/core`](https://kobalte.dev) dengan dukungan penuh keyboard navigation, ARIA attributes, dan focus management.
- **Milik Anda Sepenuhnya**: Komponen disalin langsung ke direktori proyek Anda melalui CLI — bebas dikustomisasi tanpa terkunci oleh dependensi hitam (*black-box*).
- **Siap Mode Terang & Gelap**: Menggunakan variabel CSS semantik (`:root` dan `.dark`) yang konsisten.

## Struktur Monorepo

```text
kain-ui/
├── packages/
│   ├── ui/          # Paket komponen inti (@kain-ui/ui), utilitas cn(), dan tema CSS
│   └── cli/         # CLI installer siap publish ke npm (kain-ui)
└── apps/
    └── docs/        # Website dokumentasi & live interactive playground (Vite + SolidJS)
```

## Instalasi Cepat (Sekali Install, Semua Komponen Tersedia)

### 1. Install Paket `@kain-ui/ui`

```bash
bun add @kain-ui/ui
```

### 2. Import Styles Global

Tambahkan di bagian atas `src/index.css`:

```css
@import "@kain-ui/ui/styles/kain.css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Import Komponen Langsung

```tsx
import { Button, Input, Card, Dialog } from "@kain-ui/ui";
// atau gunakan alias "@kain" di vite.config.ts & tsconfig.json:
// import { Button, Input } from "@kain";
```

## Daftar Perintah CLI

| Perintah | Deskripsi |
| --- | --- |
| `kain-ui init` | Menginisialisasi `kain.json`, `utils.ts`, dan menyuntikkan variabel tema CSS |
| `kain-ui init -y` | Inisialisasi cepat menggunakan pengaturan default tanpa prompt |
| `kain-ui add [components...]` | Menyalin komponen `.tsx` ke proyek Anda dan menginstal dependensi yang dibutuhkan |
| `kain-ui add --all` | Menyalin seluruh komponen dari registry |
| `kain-ui add button -o` | Menimpa file komponen yang sudah ada (`--overwrite`) |
| `kain-ui list` | Menampilkan seluruh komponen yang tersedia beserta dependensinya |

## Daftar Komponen

- **Button** — Varian `default`, `secondary`, `outline`, `ghost`, `destructive` serta ukuran `sm`, `default`, `lg`, `icon`.
- **Input** & **Label** — Input formulir yang bersih dengan fokus lembut dan label aksesibel.
- **Card** — `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **Badge** — Varian `default`, `secondary`, `outline`, `success`, `warning`.
- **Dialog** — Modal aksesibel berbasis `@kobalte/core/dialog` dengan transisi halus.
- **Tabs** — Navigasi tab berbasis `@kobalte/core/tabs`.
- **Switch** — Toggle interaktif berbasis `@kobalte/core/switch`.

## Pengembangan Lokal (Monorepo)

Pastikan Anda telah menginstal [Bun](https://bun.sh):

```bash
bun install
bun run build:cli
bun run dev:docs
```

## Lisensi

Dirilis di bawah lisensi **MIT**. Lihat file [LICENSE](./LICENSE) untuk detail hak cipta serta atribusi untuk Solid UI, Kobalte, dan shadcn/ui.
