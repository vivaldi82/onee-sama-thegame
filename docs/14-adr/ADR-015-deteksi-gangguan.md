| Field | Nilai |
|---|---|
| Document ID | OS-ADR-015 |
| Title | Pengawas di luar laptop mendeteksi layanan mati |
| Status | Proposed |
| Date | 2026-12-31 |
| Owner | Vivaldi (Architect) |
| Approved By | menunggu PO di Gate 4 |
| Related | NFR-005, FR-148, RSK-016, ADR-014 |

# ADR-015: Pengawas di luar laptop mendeteksi layanan mati

## Context

Gangguan bot atau situs harus terdeteksi paling lambat 5 menit. Program di laptop tidak dapat memberi kabar ketika laptopnya mati.

## Options considered

1. Layanan luar yang menunggu sinyal berkala. Laptop yang mati terdeteksi karena sinyalnya berhenti. [Healthchecks.io](https://healthchecks.io/pricing) menyediakan paket gratis untuk 20 pengawasan.
2. Pengawas di laptop. Tidak memerlukan akun luar, tetapi ikut mati.
3. Prometheus dan Grafana di laptop. Grafiknya lengkap, dengan dua layanan lagi dan kelemahan yang sama.

## Decision

Bot dan situs masing-masing memeriksa dirinya, lalu mengirim sinyal ke Healthchecks.io setiap menit. Kabar dikirim ke PO bila sinyal tidak tiba selama 4 menit. Sinyal hanya dikirim setelah pemeriksaan berhasil. Log proses berbentuk JSON dan membawa ID aksi yang sama dengan audit.

## Reasoning

Satu menit selang dan empat menit batas tunggu menyisakan waktu sebelum batas 5 menit NFR-005. Layanan luar tetap berjalan saat laptop mati.

## Consequences

Positif: gangguan proses dan laptop mati terdeteksi dengan cara yang sama.

Negatif: satu akun luar lagi. Gangguan internet rumah juga menghasilkan kabar, karena pemain memang tidak dapat memakai layanan.

## Risks

Alamat sinyal dapat disalahgunakan bila bocor, sehingga diperlakukan sebagai rahasia. Kirim sinyal tanpa data pemain. Selang dan batas tunggu harus diuji menurut SRS §5 sebelum NFR-005 dinyatakan lulus.

## Revisit condition

Paket gratis berubah, atau uji menunjukkan deteksi lebih lama dari 5 menit.
