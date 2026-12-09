<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Honeypot check — if this field has a value, it's a bot
    if (!empty($_POST['website_url'])) {
        // Silently reject bot submissions
        http_response_code(200); // Send 200 to avoid raising suspicion
        exit;
    }

    $nombre     = $_POST['nombre'];
    $apellidos  = $_POST['apellidos'];
    $email      = $_POST['email'];
    $comentario = $_POST['comentario'];

    // Optional: Basic validation
    if (empty($nombre) || empty($email) || empty($comentario)) {
        echo "error";
        exit;
    }

    $destinatario = "info@accionarte.org";
    $asunto       = "Nuevo mensaje de contacto - " . $nombre . " " . $apellidos;

    $mensaje = "Nombre: $nombre\n"
            . "Apellidos: $apellidos\n"
            . "Email: $email\n"
            . "Comentario: $comentario";

    $headers = "From: info@accionarte.org\r\n"
            . "Reply-To: $email\r\n"
            . "X-Mailer: PHP/" . phpversion();

    if (mail($destinatario, $asunto, $mensaje, $headers)) {
        echo "success";
    } else {
        echo "error";
    }
}
?>