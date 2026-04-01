<?php
require "db.php";
$result = $connection->query("SELECT id, type, amount, category, date FROM transactions ORDER BY date DESC");
$transactions = [];
while ($row = $result->fetch_assoc()) {
    $transactions[] = $row;
}
echo json_encode($transactions);
?>
