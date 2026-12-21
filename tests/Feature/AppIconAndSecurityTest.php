<?php

namespace Tests\Feature;

use Tests\TestCase;

class AppIconAndSecurityTest extends TestCase
{
    public function test_upgraded_app_icons_and_manifest_exist_and_are_valid(): void
    {
        $requiredAssets = [
            'favicon.ico',
            'favicon-16x16.png',
            'favicon-32x32.png',
            'apple-touch-icon.png',
            'icon-192.png',
            'icon-512.png',
            'icon-maskable-512.png',
            'site.webmanifest',
        ];

        foreach ($requiredAssets as $asset) {
            $path = public_path($asset);
            $this->assertFileExists($path);
            $this->assertGreaterThan(0, filesize($path), "Asset {$asset} should not be empty.");
        }

        $manifest = json_decode((string) file_get_contents(public_path('site.webmanifest')), true);
        $this->assertIsArray($manifest);
        $this->assertSame('Evaluasi MAKN', $manifest['short_name'] ?? null);
        $this->assertNotEmpty($manifest['icons'] ?? []);

        foreach ($manifest['icons'] as $icon) {
            $iconPath = public_path(ltrim((string) ($icon['src'] ?? ''), '/'));
            $this->assertFileExists($iconPath);
        }
    }

    public function test_homepage_renders_app_icon_links_and_security_headers(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('/favicon.ico?v=2', false);
        $response->assertSee('/favicon-32x32.png?v=2', false);
        $response->assertSee('/apple-touch-icon.png?v=2', false);
        $response->assertSee('/site.webmanifest', false);

        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    }
}
