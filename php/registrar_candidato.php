<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

include("Conexion.php");

$nombre = $_POST['nombre'] ?? '';
$email = $_POST['email'] ?? '';
$telefono = $_POST['telefono'] ?? '';
$categoria = $_POST['categoria'] ?? '';
$fecha = $_POST['fechaDisponibilidad'] ?? '';
$descripcion = $_POST['descripcion'] ?? '';

// Ejemplo de inserción, dependiendo de tu tabla:
$sql = "INSERT INTO candidato (nombre, email, telefono, categoria, fecha)
        VALUES ('$nombre', '$email', '$telefono', '$categoria', '$fecha')";

if ($conn->query($sql)) {
    echo json_encode([
        'success' => true,
        'message' => 'Candidato registrado correctamente'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Error al registrar: ' . $conn->error
    ]);
}

?>
