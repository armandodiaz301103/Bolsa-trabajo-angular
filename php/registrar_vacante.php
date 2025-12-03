<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// IMPORTANTE: Ajusta la ruta según cómo tengas organizado tu proyecto
require_once("Conexion.php");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "message" => "Método no permitido"]);
    exit;
}

$empresa     = $_POST["empresa"] ?? "";
$puesto      = $_POST["puesto"] ?? "";
$categoria   = $_POST["categoria"] ?? "";
$ubicacion   = $_POST["ubicacion"] ?? "";
$salario     = $_POST["salario"] ?? "";
$fechaLimite = $_POST["fechaLimite"] ?? "";
$descripcion = $_POST["descripcion"] ?? "";

// Validación simple
if (empty($empresa) || empty($puesto)) {
    echo json_encode(["success" => false, "message" => "Faltan datos requeridos"]);
    exit;
}

try {
    $sql = "INSERT INTO vacante (empresa, puesto, categoria, ubicacion, salario, fecha_lp, descripcion)
            VALUES (?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);

    $success = $stmt->execute([
        $empresa,
        $puesto,
        $categoria,
        $ubicacion,
        $salario,
        $fechaLimite,
        $descripcion
    ]);

    if ($success) {
        echo json_encode([
            "success" => true,
            "message" => "Vacante registrada correctamente"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Error al registrar en la base de datos"
        ]);
    }

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "Error: " . $e->getMessage()
    ]);
}

?>