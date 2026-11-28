<?php

declare(strict_types=1);

namespace App;

use DateTimeImmutable;
use DateTimeZone;
use InvalidArgumentException;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\Email;

final class ContactService
{
    private const TYPES = ['livraison' => 'livraison', 'demenagement' => 'déménagement', 'question' => 'renseignement'];
    private const HOMES = ['Studio', '2 pièces', '3 pièces', '4 pièces et +', 'Maison'];
    private const ITEMS = ['Meuble', 'Canapé', 'Électroménager', 'Cartons', 'Autre'];

    public function __construct(
        private readonly MailerInterface $mailer,
        private readonly Address $sender,
        private readonly Address $recipient,
        private readonly ContactRateLimiter $rateLimiter,
    ) {
    }

    public function send(array $input, string $clientAddress): void
    {
        if ($this->text($input, 'website', 250) !== '') {
            return;
        }

        $type = $this->text($input, 'type', 20);
        if (!isset(self::TYPES[$type])) {
            throw new InvalidArgumentException('Choisissez un type de demande.');
        }
        $name = $this->text($input, 'name', 120, 2);
        $phone = $this->text($input, 'phone', 30, 9);
        $emailAddress = $this->text($input, 'email', 254, 1);
        $message = $this->text($input, 'message', 3000, $type === 'question' ? 5 : 0);
        $digits = preg_replace('/\D/', '', $phone);
        if (!preg_match('/^[+\d\s().-]+$/D', $phone) || strlen($digits) < 9 || strlen($digits) > 15) {
            throw new InvalidArgumentException('Indiquez un numéro de téléphone valide.');
        }
        if (!filter_var($emailAddress, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $name . $emailAddress . $phone)) {
            throw new InvalidArgumentException('Vérifiez votre nom et votre adresse e-mail.');
        }

        $lines = [
            'Nouvelle demande de ' . self::TYPES[$type],
            '',
            'Nom : ' . $name,
            'Téléphone : ' . $phone,
            'E-mail : ' . $emailAddress,
        ];

        if ($type !== 'question') {
            $lines[] = '';
            $lines[] = 'Départ : ' . $this->text($input, 'pickup', 250, 5);
            $lines[] = 'Arrivée : ' . $this->text($input, 'delivery', 250, 5);
            $date = $this->text($input, 'date', 10);
            if ($date !== '') {
                $timezone = new DateTimeZone('Europe/Paris');
                $parsedDate = DateTimeImmutable::createFromFormat('!Y-m-d', $date, $timezone);
                if (!$parsedDate || $parsedDate->format('Y-m-d') !== $date || $parsedDate < new DateTimeImmutable('today', $timezone)) {
                    throw new InvalidArgumentException('Indiquez une date souhaitée valide, à partir d’aujourd’hui.');
                }
                $lines[] = 'Date souhaitée : ' . $parsedDate->format('d/m/Y');
            }

            if ($type === 'demenagement') {
                $home = $this->text($input, 'home', 30);
                if ($home !== '' && !in_array($home, self::HOMES, true)) {
                    throw new InvalidArgumentException('Choisissez un type de logement valide.');
                }
                if ($home !== '') {
                    $lines[] = 'Logement : ' . $home;
                }
            } else {
                $items = $input['items'] ?? [];
                if (!is_array($items) || !array_is_list($items) || count($items) > count(self::ITEMS)) {
                    throw new InvalidArgumentException('Vérifiez les objets à transporter.');
                }
                foreach ($items as $item) {
                    if (!is_string($item) || !in_array($item, self::ITEMS, true)) {
                        throw new InvalidArgumentException('Choisissez des objets à transporter valides.');
                    }
                }
                if ($items !== []) {
                    $lines[] = 'À transporter : ' . implode(', ', array_unique($items));
                }
            }
        }

        if ($message !== '') {
            $lines[] = '';
            $lines[] = $type === 'question' ? 'Question :' : 'Précisions :';
            $lines[] = $message;
        }

        $this->rateLimiter->consume($clientAddress);
        $email = (new Email())
            ->from($this->sender)
            ->to($this->recipient)
            ->replyTo(new Address($emailAddress, $name))
            ->subject('G2K Express — Demande de ' . self::TYPES[$type])
            ->text(implode("\n", $lines));
        $email->getHeaders()->addTextHeader('X-Mailjet-TrackOpen', '0');
        $email->getHeaders()->addTextHeader('X-Mailjet-TrackClick', '0');
        $this->mailer->send($email);
    }

    private function text(array $input, string $field, int $maximum, int $minimum = 0): string
    {
        $value = $input[$field] ?? '';
        if (!is_string($value)) {
            throw new InvalidArgumentException('Vérifiez les informations du formulaire.');
        }
        $value = trim($value);
        $length = mb_strlen($value, 'UTF-8');
        if ($length < $minimum || $length > $maximum || str_contains($value, "\0")) {
            throw new InvalidArgumentException('Vérifiez les informations du formulaire et la longueur des champs.');
        }

        return $value;
    }
}
