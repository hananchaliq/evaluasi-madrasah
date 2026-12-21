<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Evaluasi Pembelajaran MAKN Ende') }}</title>

        <!-- App Icons & Web Manifest -->
        <link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2">
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=2">
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2">
        <link rel="manifest" href="/site.webmanifest">
        <meta name="theme-color" content="#15803d" media="(prefers-color-scheme: light)">
        <meta name="theme-color" content="#0a0a0b" media="(prefers-color-scheme: dark)">
        <meta name="apple-mobile-web-app-title" content="Evaluasi MAKN">

        <!-- Zero-Flash Theme Init -->
        <script>
            (function () {
                try {
                    var saved = localStorage.getItem('makn-theme');
                    if (saved === 'dark') {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                } catch (e) {}
            })();
        </script>

        <!-- Fonts: Bricolage Grotesque (Display) + Fraunces (Editorial Italic Accent) + DM Sans (UI Body) + JetBrains Mono (Labels) -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Fraunces:ital,opsz,SOFT,wght@1,9..144,50,600..700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
