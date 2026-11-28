<?php

declare(strict_types=1);

namespace App;

use OverflowException;
use RuntimeException;

final class ContactRateLimiter
{
    public function __construct(
        private readonly string $storagePath,
        private readonly string $secret,
    ) {
    }

    public function consume(string $address): void
    {
        $file = fopen($this->storagePath, 'c+');
        if ($file === false) {
            throw new RuntimeException('Rate limiter unavailable.');
        }

        try {
            if (!flock($file, LOCK_EX)) {
                throw new RuntimeException('Rate limiter unavailable.');
            }
            chmod($this->storagePath, 0600);

            $contents = stream_get_contents($file);
            $entries = $contents === '' ? [] : json_decode($contents, true, 16, JSON_THROW_ON_ERROR);
            if (!is_array($entries)) {
                throw new RuntimeException('Invalid rate limiter state.');
            }
            $now = time();
            $entries = array_filter($entries, static fn (array $entry): bool => $entry['expiresAt'] > $now);
            $key = hash_hmac('sha256', $address, $this->secret);
            $entry = $entries[$key] ?? ['count' => 0, 'expiresAt' => $now + 900];
            $allowed = $entry['count'] < 5;
            if ($allowed) {
                ++$entry['count'];
                $entries[$key] = $entry;
            }

            $encoded = json_encode($entries, JSON_THROW_ON_ERROR);
            rewind($file);
            if (!ftruncate($file, 0) || fwrite($file, $encoded) !== strlen($encoded) || !fflush($file)) {
                throw new RuntimeException('Rate limiter unavailable.');
            }
        } finally {
            flock($file, LOCK_UN);
            fclose($file);
        }

        if (!$allowed) {
            throw new OverflowException('Vous avez envoyé plusieurs demandes. Réessayez dans 15 minutes ou contactez-nous par téléphone.');
        }
    }
}
