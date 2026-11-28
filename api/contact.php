<?php

declare(strict_types=1);

ini_set('display_errors', '0');

use App\ContactRateLimiter;
use App\ContactService;
use Symfony\Component\Dotenv\Dotenv;
use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mailer\Transport\Smtp\EsmtpTransport;
use Symfony\Component\Mime\Address;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$respond = static function (int $status, string $message, bool $success = false): never {
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
};

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    $respond(405, 'Cette adresse accepte uniquement les demandes du formulaire.');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST);
    $originPort = parse_url($origin, PHP_URL_PORT);
    $originAuthority = $originHost . ($originPort === null ? '' : ':' . $originPort);
    if (strtolower($originAuthority) !== strtolower($_SERVER['HTTP_HOST'] ?? '')) {
        $respond(403, 'Envoyez votre demande depuis le formulaire du site.');
    }
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') {
    $respond(403, 'Envoyez votre demande depuis le formulaire du site.');
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    $respond(415, 'Le format de la demande est invalide.');
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) {
    $respond(413, 'Votre demande est trop volumineuse.');
}
$body = file_get_contents('php://input', false, null, 0, 32769);
if ($body === false || strlen($body) > 32768) {
    $respond(413, 'Votre demande est trop volumineuse.');
}
try {
    $input = json_decode($body, true, 16, JSON_THROW_ON_ERROR);
    if (!is_array($input)) {
        $respond(400, 'Le contenu de la demande est invalide.');
    }
} catch (JsonException) {
    $respond(400, 'Le contenu de la demande est invalide.');
}

$root = dirname(__DIR__);
if (!is_file($root . '/vendor/autoload.php')) {
    $respond(503, 'Le formulaire est momentanément indisponible. Contactez-nous par e-mail ou par téléphone.');
}
require $root . '/vendor/autoload.php';

try {
    if (is_file($root . '/.env')) {
        (new Dotenv())->load($root . '/.env');
    }
    $apiKey = $_ENV['MAILJET_API_KEY'] ?? $_SERVER['MAILJET_API_KEY'] ?? '';
    $secretKey = $_ENV['MAILJET_SECRET_KEY'] ?? $_SERVER['MAILJET_SECRET_KEY'] ?? '';
    if (trim($apiKey) === '' || trim($secretKey) === '') {
        $respond(503, 'Le formulaire est momentanément indisponible. Contactez-nous par e-mail ou par téléphone.');
    }

    $transport = new EsmtpTransport('in-v3.mailjet.com', 465, true);
    $transport->setUsername($apiKey);
    $transport->setPassword($secretKey);
    $transport->getStream()->setTimeout(15);
    $limiter = new ContactRateLimiter(
        sys_get_temp_dir() . '/g2k-contact-' . hash_hmac('sha256', $root, $secretKey) . '.json',
        $secretKey,
    );
    $service = new ContactService(
        new Mailer($transport),
        new Address($_ENV['MAIL_FROM_EMAIL'] ?? $_SERVER['MAIL_FROM_EMAIL'] ?? 'contact.g2kexpress@gmail.com', $_ENV['MAIL_FROM_NAME'] ?? $_SERVER['MAIL_FROM_NAME'] ?? 'G2K Express'),
        new Address($_ENV['MAIL_TO_EMAIL'] ?? $_SERVER['MAIL_TO_EMAIL'] ?? 'contact.g2kexpress@gmail.com', 'G2K Express'),
        $limiter,
    );
    $service->send($input, $_SERVER['REMOTE_ADDR'] ?? 'unknown');
} catch (InvalidArgumentException $exception) {
    $respond(422, $exception->getMessage());
} catch (OverflowException $exception) {
    header('Retry-After: 900');
    $respond(429, $exception->getMessage());
} catch (Throwable $exception) {
    error_log('G2K contact: envoi indisponible (' . get_class($exception) . ').');
    $respond(503, 'L’envoi a échoué. Réessayez dans quelques instants ou contactez-nous par e-mail ou par téléphone.');
}

$respond(200, 'Votre demande a été envoyée à notre équipe.', true);
