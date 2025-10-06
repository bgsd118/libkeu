<?php
// api/entries_list.php
require_once __DIR__.'/db.php';
header('Content-Type: application/json');

try {
  $pdo = db();
  $start = $_GET['start'] ?? null;
  $end   = $_GET['end']   ?? null;
  $args = [];
  $where = [];

  if ($start) { $where[] = "j.entry_date >= ?"; $args[] = $start; }
  if ($end)   { $where[] = "j.entry_date <= ?"; $args[] = $end; }

  $whereSql = $where ? ('WHERE '.implode(' AND ',$where)) : '';

  $sql = "
    SELECT
      j.id,
      j.entry_date,
      j.project_code,
      j.description,
      j.debit_account,
      j.credit_account,
      j.amount,
      p.name AS project_name,
      da.name AS debit_name,
      ca.name AS credit_name
    FROM journal_entries j
    LEFT JOIN projects  p  ON p.code  = j.project_code
    LEFT JOIN accounts  da ON da.code = j.debit_account
    LEFT JOIN accounts  ca ON ca.code = j.credit_account
    $whereSql
    ORDER BY j.entry_date DESC, j.id DESC
    LIMIT 10000
  ";

  $st = $pdo->prepare($sql);
  $st->execute($args);
  $rows = $st->fetchAll(PDO::FETCH_ASSOC);

  echo json_encode(['ok'=>true,'data'=>$rows]);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(['ok'=>false,'error'=>'SERVER','detail'=>$e->getMessage()]);
}
