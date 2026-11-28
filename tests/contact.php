<?php

declare(strict_types=1);

use App\ContactRateLimiter;
use App\ContactService;
use Symfony\Component\Mailer\Envelope;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\RawMessage;

require dirname(__DIR__) . '/vendor/autoload.php';

function check(bool $condition, string $description): void
{
    if (!$condition) {
        throw new RuntimeException($description);
    }
}

function expectException(string $class, callable $action): void
{
    try {
        $action();
    } catch (Throwable $exception) {
        check($exception instanceof $class, 'Unexpected exception: ' . get_class($exception));

        return;
    }

    throw new RuntimeException('Expected exception: ' . $class);
}

$mailer = new class implements MailerInterface {
    public array $messages = [];
    public bool $fail = false;

    public function send(RawMessage $message, ?Envelope $envelope = null): void
    {
        if ($this->fail) {
            throw new TransportException('Simulated SMTP failure.');
        }
        $this->messages[] = $message;
    }
};
$rateFile = tempnam(sys_get_temp_dir(), 'g2k-contact-test-');
$limiterFile = tempnam(sys_get_temp_dir(), 'g2k-limit-test-');

try {
    $service = new ContactService(
        $mailer,
        new Address('sender@example.com', 'G2K Express'),
        new Address('test-recipient@example.com'),
        new ContactRateLimiter($rateFile, 'test-secret'),
    );
    $delivery = [
        'type' => 'livraison',
        'name' => 'Camille Exemple',
        'email' => 'camille@example.com',
        'phone' => '+33 6 12 34 56 78',
        'pickup' => '1 rue du Départ, 67000 Strasbourg',
        'delivery' => '2 rue de l’Arrivée, 68000 Colmar',
        'items' => ['Canapé', 'Cartons'],
        'message' => 'Accès par la cour.',
        'to' => 'attacker@example.com',
    ];
    $service->send($delivery, '203.0.113.10');
    $email = $mailer->messages[0];
    check($email->getTo()[0]->getAddress() === 'test-recipient@example.com', 'Recipient must come from server configuration.');
    check($email->getFrom()[0]->getAddress() === 'sender@example.com', 'Sender must come from server configuration.');
    check($email->getReplyTo()[0]->getAddress() === 'camille@example.com', 'Reply-To must reach the customer.');
    check(str_contains($email->getTextBody(), $delivery['pickup']) && str_contains($email->getTextBody(), 'Canapé, Cartons'), 'Delivery details missing.');
    check($email->getHeaders()->get('X-Mailjet-TrackOpen')->getBodyAsString() === '0', 'Open tracking must be disabled.');
    check($email->getHeaders()->get('X-Mailjet-TrackClick')->getBodyAsString() === '0', 'Click tracking must be disabled.');

    $question = array_replace($delivery, ['type' => 'question', 'date' => 'invalid', 'message' => 'Livrez-vous le samedi ?']);
    $service->send($question, '203.0.113.11');
    check(!str_contains($mailer->messages[1]->getTextBody(), $delivery['pickup']), 'Question must exclude stale route data.');
    check(!str_contains($mailer->messages[1]->getTextBody(), 'À transporter'), 'Question must exclude stale item data.');

    $moving = array_replace($delivery, ['type' => 'demenagement', 'home' => '3 pièces']);
    $service->send($moving, '203.0.113.12');
    check(str_contains($mailer->messages[2]->getTextBody(), 'Logement : 3 pièces'), 'Moving details missing.');
    check(!str_contains($mailer->messages[2]->getTextBody(), 'À transporter'), 'Moving request must exclude delivery-only items.');

    $invalidRequests = [
        array_replace($delivery, ['email' => "camille@example.com\r\nBcc: attacker@example.com"]),
        array_replace($delivery, ['name' => "Camille\r\nBcc: attacker@example.com"]),
        array_replace($delivery, ['pickup' => '']),
        array_replace($delivery, ['phone' => 'not a phone number']),
        array_replace($delivery, ['name' => ['unexpected array']]),
        array_replace($delivery, ['items' => ['Unexpected item']]),
        array_replace($delivery, ['date' => '2099-02-30']),
        array_replace($moving, ['home' => 'Unknown']),
        array_replace($question, ['message' => '']),
    ];
    foreach ($invalidRequests as $request) {
        expectException(InvalidArgumentException::class, static fn () => $service->send($request, '203.0.113.13'));
    }
    check(count($mailer->messages) === 3, 'Invalid requests must not send mail.');

    $service->send(['website' => 'https://spam.example'], '203.0.113.14');
    check(count($mailer->messages) === 3, 'Honeypot must not send mail.');

    $mailer->fail = true;
    expectException(TransportException::class, static fn () => $service->send($delivery, '203.0.113.15'));
    check(count($mailer->messages) === 3, 'SMTP failure must not be reported as a sent message.');

    $limiter = new ContactRateLimiter($limiterFile, 'rate-test-secret');
    for ($attempt = 0; $attempt < 5; ++$attempt) {
        $limiter->consume('203.0.113.20');
    }
    expectException(OverflowException::class, static fn () => $limiter->consume('203.0.113.20'));
    $limiter->consume('203.0.113.21');
    check(!str_contains(file_get_contents($limiterFile), '203.0.113.'), 'Rate limiter must not store raw IP addresses.');

    echo "Contact tests passed: routing, request types, validation, injection, honeypot, SMTP failure, rate limiting.\n";
} finally {
    unlink($rateFile);
    unlink($limiterFile);
}
