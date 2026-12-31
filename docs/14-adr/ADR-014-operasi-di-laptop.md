| Field | Nilai |
|---|---|
| Document ID | OS-ADR-014 |
| Title | Situs di laptop dibuka lewat Tailscale Funnel |
| Status | Accepted |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | Vivaldi (Product Owner), Gate 4, 2026-12-31 |
| Related | FR-009, NFR-004, OQ-017, OQ-128, RSK-016, ADR-006, ADR-007 |

# ADR-014: Situs di laptop dibuka lewat Tailscale Funnel

## Context

Pemain harus dapat membuka situs dari ponsel sementara situs berjalan di laptop dengan biaya Rp0. Login Discord memerlukan alamat yang tetap. Bot sendiri hanya membuat koneksi keluar.

## Options considered

1. [Tailscale Funnel](https://tailscale.com/docs/features/tailscale-funnel). Tersedia untuk semua paket dan memberi alamat HTTPS tetap di `ts.net`. Layanannya masih beta dan bandwidth-nya dibatasi.
2. [Cloudflare Quick Tunnel](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/). Gratis, tetapi alamatnya berubah setiap kali dibuat dan tidak ada jaminan waktu hidup.
3. Cloudflare Tunnel bernama. Alamatnya tetap, tetapi memerlukan domain yang biasanya dibayar tahunan.
4. Membuka porta di router. Alamat internet rumah terlihat, dan sebagian penyedia tidak memberi alamat publik.

## Decision

Selama tahap lokal, hanya situs yang dibuka ke internet, melalui Tailscale Funnel. PostgreSQL, layanan admin (ADR-016) dan alamat kesehatan tetap hanya di laptop. Alamat situs disimpan di konfigurasi supaya dapat diganti saat pindah ke AWS. Cadangan basis data disimpan di luar volume Docker, dan satu salinannya di luar laptop.

## Reasoning

Ini satu-satunya pilihan yang memberi alamat tetap tanpa biaya dan tanpa membuka porta rumah.

## Consequences

Positif: pemain memakai HTTPS dan login Discord dari jaringan mana pun.

Negatif: PO perlu membuat akun Tailscale. Alamatnya tidak memakai nama domain sendiri dan berubah saat pindah ke AWS. Pemain harus login ulang saat itu. Situs tidak dapat dibuka saat laptop mati.

## Risks

Funnel dapat berubah selama beta. Cloudflare Tunnel bernama menjadi pengganti bila PO memiliki domain. Nama jaringan tampil di alamat, jadi jangan memakai nama asli atau email. Tempat salinan cadangan menunggu OQ-128.

## Revisit condition

NFR-011 gagal lewat Funnel tetapi lulus di jaringan rumah. Funnel gagal dibuka lebih dari satu jam dalam sebulan saat laptop sehat, PO membeli domain, atau layanan pindah ke AWS.
