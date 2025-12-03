<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "bolsa"; // cámbialo según tu base de datos

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die(json_encode([
        "success" => false,
        "message" => "Error de conexión: " . $e->getMessage()
    ]));
}
?>
