Hotfix v1.4
- payroll.php: tangkap Throwable + JSON pada fatal error via shutdown handler
- payroll.js: fetchJSON defensif untuk cegah 'Unexpected end of JSON'
Langkah:
1) Upload /api/payroll.php (replace), /payroll.js (replace)
2) Update tag script: <script src="payroll.js?v=20251001c"></script>
3) Tes POST karyawan (contoh curl di bawah):
curl -i -X POST -H "Content-Type: application/json" \  -d '{"employee_code":"E001","name":"Uji","base_salary":1000000}' \  https://domainmu/api/payroll.php?resource=employees
