# LKP 4A: RESTful API Sederhana dengan Express

Nama : Sherly Patrecia
NIM  : 240511077

## Deskripsi
REST API dengan operasi CRUD untuk data `items`. Data disimpan di array in-memory, jadi akan kembali ke awal saat server di-restart.

## Cara Menjalankan
```bash
npm install
npm run dev
```
Server berjalan di `http://localhost:3000`.

## Daftar Endpoint

| Method | Endpoint | Fungsi | Status sukses |
|---|---|---|---|
| GET | `/api/items` | Ambil semua data | 200 |
| GET | `/api/items/:id` | Ambil 1 data | 200 |
| POST | `/api/items` | Tambah data | 201 |
| PUT | `/api/items/:id` | Ubah data | 200 |
| DELETE | `/api/items/:id` | Hapus data | 200 |

## Contoh Request dan Response

### GET /api/items
Response (200):
```json
{
  "sukses": true,
  "data": [
    { "id": 1, "nama": "Laptop", "harga": 8000000 },
    { "id": 2, "nama": "Mouse", "harga": 150000 }
  ]
}
```

### GET /api/items/:id
Contoh: `GET /api/items/1`

Response (200):
```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 8000000 } }
```
Jika id tidak ada (404):
```json
{ "sukses": false, "pesan": "Item tidak ditemukan" }
```

### POST /api/items
Body:
```json
{ "nama": "Keyboard", "harga": 300000 }
```
Response (201):
```json
{ "sukses": true, "data": { "id": 3, "nama": "Keyboard", "harga": 300000 } }
```
Jika nama atau harga kosong (400):
```json
{ "sukses": false, "pesan": "nama dan harga wajib diisi" }
```

### PUT /api/items/:id
Contoh: `PUT /api/items/1`

Body:
```json
{ "harga": 7500000 }
```
Response (200):
```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 7500000 } }
```

### DELETE /api/items/:id
Contoh: `DELETE /api/items/2`

Response (200):
```json
{ "sukses": true, "pesan": "Item berhasil dihapus" }
```

## Status Code yang Digunakan
- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found

## Screenshot Pengujian
Screenshot ada di folder `screenshots/` (opsional, letakkan 5 gambar pengujian di sana).