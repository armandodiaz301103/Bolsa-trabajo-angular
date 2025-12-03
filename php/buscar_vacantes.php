<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

require_once("Conexion.php");

// verificar conexión
if (!$conn) {
    echo json_encode(["success" => false, "message" => "Error de conexión a la base de datos"]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "message" => "Método no permitido"]);
    exit;
}

// recibir datos
$busqueda = $_POST["busqueda"] ?? "";

if (empty($busqueda)) {
    echo json_encode([
        "success" => false,
        "message" => "Debes ingresar un puesto o palabra clave."
    ]);
    exit;
}

try {

    // búsqueda simple por puesto
    $sql = "SELECT * FROM vacante 
            WHERE puesto LIKE ? 
            OR categoria LIKE ?
            OR ubicacion LIKE ?";

    $stmt = $conn->prepare($sql);

    $like = "%" . $busqueda . "%";

    $stmt->execute([$like, $like, $like]);

    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$resultados) {
        echo json_encode([
            "success" => false,
            "message" => "No se encontraron vacantes con ese criterio."
        ]);
        exit;
    }

    echo json_encode([
        "success" => true,
        "data" => $resultados
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "Error en la consulta: " . $e->getMessage()
    ]);
}
