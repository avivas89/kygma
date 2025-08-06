<?php
// Incluye PHPMailer
require_once __DIR__ . '/phpmailer/PHPMailer.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Configuración de CORS para permitir peticiones desde Next.js
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Recibe los datos del formulario
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['success' => false, 'error' => 'No se recibieron datos']);
    exit;
}

$nombre = $data['nombre'] ?? '';
$email = $data['email'] ?? '';
$telefono = $data['telefono'] ?? '';
$empresa = $data['empresa'] ?? '';
$tipoProyecto = $data['tipoProyecto'] ?? '';
$mensaje = $data['mensaje'] ?? '';

// Configura PHPMailer
$mail = new PHPMailer(true);
try {
    // Configuración SMTP
    $mail->isSMTP();
    $mail->Host = 'smtp.tuservidor.com'; // Cambia por tu servidor SMTP
    $mail->SMTPAuth = true;
    $mail->Username = 'tuusuario@tudominio.com'; // Cambia por tu usuario SMTP
    $mail->Password = 'tu_contraseña'; // Cambia por tu contraseña SMTP
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('tuusuario@tudominio.com', 'Formulario Web Kygma');
    $mail->addAddress('hola@kygma.site'); // Cambia por tu email de destino
    $mail->addReplyTo($email, $nombre);

    $mail->isHTML(true);
    $mail->Subject = 'Nueva solicitud de cotización desde el sitio web';
    $mail->Body = "<h2>Datos del formulario</h2>
        <p><strong>Nombre:</strong> $nombre</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Teléfono:</strong> $telefono</p>
        <p><strong>Empresa:</strong> $empresa</p>
        <p><strong>Tipo de Proyecto:</strong> $tipoProyecto</p>
        <p><strong>Mensaje:</strong> $mensaje</p>";

    $mail->send();
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $mail->ErrorInfo]);
}
?>
