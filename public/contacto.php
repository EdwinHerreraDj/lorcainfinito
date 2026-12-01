<?php
/**
 * Lorca Infinito · Envío del formulario de contacto.
 *
 * - El destinatario es fijo: nunca se toma del formulario.
 * - Valida todos los campos y limpia saltos de línea en las cabeceras.
 * - Campo trampa «web» contra bots y límite de envíos por sesión.
 * - Responde JSON si el navegador lo pide (envío con JavaScript);
 *   si no, redirige a /contacto/gracias o a /contacto?error=1.
 */

declare(strict_types=1);

// ── Configuración ───────────────────────────────────────────────
const DESTINO   = 'info@lorcainfinito.com';      // TODO(cliente): confirmar el buzón que recibe los mensajes
const REMITENTE = 'web@lorcainfinito.es';         // Debe ser un buzón del dominio autorizado en el hosting (SPF)
const ASUNTOS   = [
    'Información general',
    'Visita guiada o grupos',
    'Talleres y centros educativos',
    'Colaboración o propuesta artística',
    'Prensa',
    'Otro',
];
const ESPERA_MINIMA = 30;   // segundos entre envíos de una misma sesión
const MAX_POR_HORA  = 5;

// ── Utilidades ──────────────────────────────────────────────────
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$quiereJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function responder(bool $ok, string $mensaje, int $codigo = 200, array $errores = []): never
{
    global $quiereJson;
    if ($quiereJson) {
        http_response_code($codigo);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'mensaje' => $mensaje, 'errores' => $errores], JSON_UNESCAPED_UNICODE);
        exit;
    }
    header('Location: ' . ($ok ? '/contacto/gracias' : '/contacto?error=1'), true, 303);
    exit;
}

function limpiar(string $texto, int $max): string
{
    $texto = trim(str_replace("\0", '', $texto));
    return mb_substr($texto, 0, $max);
}

function sinSaltos(string $texto): string
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', $texto) ?? '');
}

// ── Método ──────────────────────────────────────────────────────
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(false, 'Método no permitido.', 405);
}

// ── Anti-bots ───────────────────────────────────────────────────
if (!empty($_POST['web'])) {
    // Un humano nunca rellena este campo: fingimos éxito y no enviamos nada.
    responder(true, 'Mensaje enviado.');
}

session_start();
$ahora = time();
$envios = array_filter($_SESSION['envios'] ?? [], fn ($t) => $t > $ahora - 3600);
if ($envios && max($envios) > $ahora - ESPERA_MINIMA) {
    responder(false, 'Acabas de enviarnos un mensaje. Espera unos segundos antes de enviar otro.', 429);
}
if (count($envios) >= MAX_POR_HORA) {
    responder(false, 'Has enviado demasiados mensajes. Inténtalo más tarde o escríbenos por correo.', 429);
}

// ── Validación ──────────────────────────────────────────────────
$nombre     = sinSaltos(limpiar((string) ($_POST['nombre'] ?? ''), 100));
$email      = sinSaltos(limpiar((string) ($_POST['email'] ?? ''), 150));
$telefono   = sinSaltos(limpiar((string) ($_POST['telefono'] ?? ''), 30));
$asunto     = sinSaltos(limpiar((string) ($_POST['asunto'] ?? ''), 80));
$mensaje    = limpiar((string) ($_POST['mensaje'] ?? ''), 5000);
$privacidad = ($_POST['privacidad'] ?? '') === 'si';

$errores = [];
if (mb_strlen($nombre) < 2) {
    $errores['nombre'] = 'Escribe tu nombre.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errores['email'] = 'Revisa el correo electrónico.';
}
if ($telefono !== '' && !preg_match('/^[0-9 +().-]{6,30}$/', $telefono)) {
    $errores['telefono'] = 'Revisa el teléfono.';
}
if (!in_array($asunto, ASUNTOS, true)) {
    $errores['asunto'] = 'Elige un asunto.';
}
if (mb_strlen($mensaje) < 10) {
    $errores['mensaje'] = 'Cuéntanos un poco más (mínimo 10 caracteres).';
}
if (!$privacidad) {
    $errores['privacidad'] = 'Debes aceptar la política de privacidad.';
}
if ($errores) {
    responder(false, 'Revisa los campos marcados.', 422, $errores);
}

// ── Envío ───────────────────────────────────────────────────────
$cuerpo = "Nuevo mensaje desde lorcainfinito.es\n\n"
    . "Nombre:   {$nombre}\n"
    . "Correo:   {$email}\n"
    . ($telefono !== '' ? "Teléfono: {$telefono}\n" : '')
    . "Asunto:   {$asunto}\n\n"
    . "Mensaje:\n{$mensaje}\n\n"
    . '— Enviado el ' . date('d/m/Y H:i') . " desde el formulario de contacto.\n";

$nombreSeguro = str_replace(['"', '<', '>'], '', $nombre);
$cabeceras = [
    'From'                      => 'Lorca Infinito <' . REMITENTE . '>',
    'Reply-To'                  => '"' . $nombreSeguro . '" <' . $email . '>',
    'MIME-Version'              => '1.0',
    'Content-Type'              => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
    'X-Mailer'                  => 'LorcaInfinito',
];

mb_internal_encoding('UTF-8');
$enviado = mail(
    DESTINO,
    mb_encode_mimeheader('[Web] ' . $asunto . ' · ' . $nombre, 'UTF-8'),
    $cuerpo,
    $cabeceras,
    '-f' . REMITENTE
);

if (!$enviado) {
    responder(false, 'No hemos podido enviar el mensaje. Escríbenos a ' . DESTINO . ' o llámanos.', 500);
}

$envios[] = $ahora;
$_SESSION['envios'] = array_values($envios);
responder(true, 'Mensaje enviado. ¡Gracias!');
