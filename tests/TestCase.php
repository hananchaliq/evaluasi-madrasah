<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use RuntimeException;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        $cachedConfig = dirname(__DIR__).'/bootstrap/cache/config.php';

        if (is_file($cachedConfig)) {
            throw new RuntimeException(
                'Refusing to run PHPUnit while bootstrap/cache/config.php exists. Run "php artisan config:clear" first so tests cannot touch the live database.',
            );
        }

        parent::setUp();

        $connection = (string) config('database.default');
        $database = (string) config("database.connections.{$connection}.database");

        if ($connection !== 'sqlite' || $database !== ':memory:') {
            throw new RuntimeException(
                "Refusing to run PHPUnit against non-memory database [{$connection}:{$database}].",
            );
        }
    }
}
