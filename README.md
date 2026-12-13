# Praktikum 10: PHP OOP dan Framework Modular

**Nama:** [Amanda Eka Putri Sri Lestari]
**NIM:** [312510464]
**Kelas:** [I253C]
**Mata Kuliah:** Pemrograman Web

## Deskripsi Project
Aplikasi PHP berbasis OOP dengan struktur modular. Project ini memakai class
library (Form dan Database), template bersama (header, sidebar, footer),
front controller (`index.php`) dengan routing whitelist, dan URL rewrite
melalui `.htaccess`. Terdapat dua modul CRUD: **artikel** dan **barang**.

## Kebutuhan Perangkat
- PHP 8.x dan Apache (XAMPP)
- MySQL/MariaDB
- Browser
- Visual Studio Code

## Instalasi
1. Letakkan folder `lab10_php_oop` di `C:\xampp\htdocs\`.
2. Jalankan Apache dan MySQL di XAMPP.
3. Pastikan `mod_rewrite` aktif dan `AllowOverride All`.
4. Buat database dan tabel (lihat bagian berikut).
5. Buka `http://localhost/lab10_php_oop/`.

## Konfigurasi Database
Edit `config.php` sesuai database lokal:

```php
$config = [
    "host"     => "localhost",
    "username" => "root",
    "password" => "",
    "db_name"  => "latihan_oop"
];
```

Jalankan SQL berikut di phpMyAdmin:

```sql
CREATE DATABASE latihan_oop;
USE latihan_oop;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE
);

CREATE TABLE artikel (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(200) NOT NULL,
  isi TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE data_barang (
  id_barang INT(10) AUTO_INCREMENT PRIMARY KEY,
  kategori VARCHAR(30),
  nama VARCHAR(30),
  gambar VARCHAR(100),
  harga_beli DECIMAL(10,0),
  harga_jual DECIMAL(10,0),
  stok INT(4)
);
```

## Struktur Folder
lab10_php_oop/
├── .htaccess
├── config.php
├── index.php
├── class/
│ ├── Database.php
│ └── Form.php
├── module/
│ ├── artikel/ (index, tambah, ubah, hapus)
│ └── barang/ (index, tambah, ubah, hapus)
└── template/
├── header.php
├── sidebar.php
└── footer.php


## Daftar Route
| URL | Fungsi |
|---|---|
| `/artikel/index` | Daftar artikel |
| `/artikel/tambah` | Tambah artikel |
| `/artikel/ubah?id=` | Ubah artikel |
| `/artikel/hapus` | Hapus artikel (POST) |
| `/barang/index` | Daftar barang |
| `/barang/tambah` | Tambah barang |
| `/barang/ubah?id=` | Ubah barang |
| `/barang/hapus` | Hapus barang (POST) |

Route di luar daftar menampilkan halaman 404.

## Langkah Pengujian
1. Buka `/lab10_php_oop/artikel/index`, daftar artikel tampil.
2. Tambah, ubah, dan hapus artikel.
3. Buka `/lab10_php_oop/barang/index`, lakukan tambah, ubah, hapus barang.
4. Buka `/lab10_php_oop/admin/rahasia`, harus tampil 404.
5. Uji input dengan tanda kutip dan karakter khusus.

## Kendala dan Solusi
| Kendala | Solusi |
|---|---|
| Parse error di `Database.php` | Method terpaste di luar class. Dipindah ke dalam class sebelum `}` terakhir |
| Error "Failed to open stream" untuk modul barang | Folder `barang` terbuat di dalam `module/artikel`. Dipindah sejajar dengan `artikel` |
| "Artikel tidak ditemukan" saat buka `ubah?id=1` | Tabel masih kosong. Data ditambah dulu lewat menu Tambah |

## Screenshoot
### 1. Class Mobil
![Class Mobil](screenshoot/mobil.png)
### 2. Class Mahasiswa
![Class Mahasiswa](screenshoot/mahasiswa.png)
### 3. Penggunaan form user
![form user](screenshoot/form-user.png)
![Hasil brhasil form user](screenshoot/berhasil-user.png)
![percobaan user 2](screenshoot/nama-email-kosong-user.png)
![percobaan user 3](screenshoot/hasil%20percobaan%20ulang.png)
### MySQL
![table SQL](screenshoot/table-user.png)
### 4. Penggunaan form input
![form input](sCreenshoot/form-input.png)
![berhasil input](screenshoot/terima.png)
![percobaan input](screenshoot/percobaan-input.png)
### 5. Koneksi Database
![tes koneksi](screenshoot/tes-db.png)
### CRUD Artikel 
![daftar artikel](screenshoot/artikel-daftar.png)
![tambah artikel](screenshoot/artikel%20tambah.png)
![ubah artikel](screenshoot/artikel%20ubah.png)
![hapus artikel](screenshoot/artikel%20hapus.png)
### CRUD Barang
![daftar barang](screenshoot/barang-daftar.png)
![ubah barang](screenshoot/ubah-barang.png)
![hapus barang](screenshoot/hapus-barang.png)
![tambah barang](screenshoot/tambah-barang.png)
### Halaman 404
![404](screenshoot/404.png)

## Praktikum 11: Autentikasi dan Manajemen Sesi PHP

### Konfigurasi Database
- Database: `latihan_oop`
- Atur koneksi di `config.php`

### Perubahan Skema Tabel `users`
```sql
ALTER TABLE users
  ADD COLUMN password_hash VARCHAR(255) NOT NULL,
  ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'user';
ALTER TABLE users ADD UNIQUE (email);
```
Kolom: id, nama, email (unique), password_hash, role.

### Daftar Route
| Route | Keterangan | Akses |
|---|---|---|
| /auth/register | Registrasi | Publik |
| /auth/login | Login | Publik |
| /auth/logout | Logout | Login |
| /auth/profil | Profil pengguna | Login |
| /dashboard/index | Dashboard | Login |
| /admin/kelola | Kelola (admin) | Role admin |
| /artikel/tambah, ubah, hapus | CRUD artikel | Login |
| /barang/tambah, ubah, hapus | CRUD barang | Login |

### Akun Uji
- User: `budi@example.com` (password diatur sendiri saat registrasi, minimal 8 karakter)
- Admin: ubah role lewat phpMyAdmin:
  `UPDATE users SET role = 'admin' WHERE email = 'budi@example.com';`

### Cara Menjalankan
1. Jalankan Apache dan MySQL di XAMPP.
2. Taruh project di `htdocs/lab10_php_oop`.
3. Jalankan SQL perubahan tabel `users` di phpMyAdmin.
4. Buka `http://localhost/lab10_php_oop/auth/register`.

### Kendala dan Solusi
1. **Parse error di index.php**: keterangan `← BARU` ikut tertempel ke kode. Solusi: hapus teks itu, sisakan hanya kode PHP.
2. **Menu sidebar dan header tidak tampil**: file belum disimpan sehingga server membaca versi lama. Solusi: simpan semua file (Save All) lalu refresh dengan Ctrl + F5.

### Screenshoot

### 1. Struktur Direktori
![!](screenshoot1.png)
![!](screenshoot2.png)
### 2. Registrasi
![!](screenshoot3.png)
### 4. phpMyAdmin
![!](screenshoot4.png)
### 5. Login
![!](screenshoot5.png)
### 6. Dashboard
![!](screenshoot6.png)
### 7. 403
![!](screenshoot8.png)
### 8. Halaman Admin
![!](screenshoot9.png)