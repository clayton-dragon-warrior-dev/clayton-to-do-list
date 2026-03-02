<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>To-Do List — {{ config('app.name') }}</title>
    @vite(['resources/css/app.css', 'webapp/src/main.jsx'])
</head>
<body class="antialiased">
    <div id="root"></div>
</body>
</html>
