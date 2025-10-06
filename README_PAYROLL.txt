
PAYROLL + DASHBOARD CLICK PATCH (Desktop-first)
Tanggal: 2025-10-01

Apa yang baru
-------------
1) Kartu ringkasan di dashboard sekarang aktif (klik) menuju laporan:
   - Pemasukan Bulan Ini -> reports.html?tab=Monthly&focus=in
   - Pengeluaran Bulan Ini -> reports.html?tab=Monthly&focus=out
   - Saldo -> reports.html?tab=Overall
   - Kas -> reports.html?tab=Cash
   - Bank -> reports.html?tab=Bank
   Implementasi ada di: pages/card-links.js
   Script otomatis disisipkan ke index.html.

2) Laporan membaca parameter URL ?tab=... untuk mengaktifkan tab/section laporan.
   Implementasi ada di: pages/reports-url-tab.js
   Script otomatis disisipkan ke reports.html.

3) Modul PAYROLL berbasis gaji tetap dengan potongan kasbon:
   - Halaman: payroll.html (desktop only)
   - Script:  pages/payroll.js
   - API:    api/employees.php, api/kasbon.php, api/payroll.php
   - Migrasi DB: migrations/2025-10-02_payroll.sql
   Fitur:
   - Master karyawan (gaji pokok, tunjangan)
   - Input kasbon (potongan)
   - Generate gaji bulanan (hitung gaji kotor, potongan, gaji bersih)
   - Opsional posting jurnal (Debit 502 Beban Gaji, Kredit 101 Kas)
   - Riwayat payroll + Ekspor CSV

Cara Pasang (Hostinger/CPanel)
------------------------------
1. Backup:
   - Backup database & public_html Anda.
2. Upload:
   - Upload & ekstrak ZIP ini ke public_html (timpa file baru).
3. Database:
   - Jalankan migrations/2025-10-02_payroll.sql di phpMyAdmin (jika tabel belum ada).
   - Atau cukup akses API; endpoint akan otomatis membuat tabel jika belum ada.
4. Konfigurasi:
   - Pastikan api/config.php menghasilkan koneksi PDO dalam variabel $pdo
     ATAU mendefinisikan DB_HOST, DB_NAME, DB_USER, DB_PASS.
5. Akses:
   - Buka /payroll.html untuk modul payroll.
   - Dashboard Anda kini dapat diklik menuju laporan.
   - Laporan dapat diakses via reports.html?tab=Monthly dll.

Catatan Teknis
--------------
- API mengembalikan JSON dan mengizinkan CORS.
- payroll.php menghindari duplikasi entri payroll per karyawan per bulan (upsert).
- Opsi posting jurnal membutuhkan salah satu tabel berikut:
  * entries (kolom: date, description, project, debit, credit, amount)
  * journal_entries (kolom: entry_date, description, project_code, debit_account, credit_account, amount)
  Jika salah satunya ada, API akan membuat 1 baris jurnal nilai gaji bersih.

Endpoint Contoh
---------------
- GET  api/employees.php                -> list karyawan
- POST api/employees.php                -> {name, position, base_salary, allowance, bank_account, status}
- GET  api/kasbon.php?employee_id=1&start=2025-10-01&end=2025-10-31
- POST api/kasbon.php                   -> {employee_id, date, amount, description}
- GET  api/payroll.php?start=2025-10-01&end=2025-10-31
- POST api/payroll.php                  -> {
    employee_id, pay_date (YYYY-MM-DD), extra_deduction, post_to_journal (bool),
    debit_account ('502'), credit_account ('101')
  }

Kustomisasi
-----------
- Ubah default akun jurnal di pages/payroll.js (debitAccount/creditAccount) sesuai COA Anda.
- Jika ID elemen ringkasan berbeda, tambahkan atribut data:
  data-report-target="reports.html?tab=Monthly" pada elemen kartu di index.html.

Troubleshooting
---------------
- "DB connection not found": pastikan api/config.php menyediakan $pdo (PDO) atau konstanta DB_*.
- Tabel tidak ada: jalankan file migrasi SQL atau akses endpoint agar auto-create.
- CORS: server mesti mengizinkan header default; API sudah set untuk *.
