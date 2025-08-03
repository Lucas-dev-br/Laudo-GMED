<!-- resources/views/dev/layout.blade.php -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>@yield('title', 'Documentação Técnica')</title>
    @vite('resources/css/app.css')
</head>
<body class="bg-zinc-900 text-gray-100 min-h-screen flex font-sans">
    <!-- Sidebar -->
    <aside class="w-72 bg-zinc-950 border-r border-zinc-800 p-6 shadow-md min-h-screen">
        <h2 class="text-xl font-bold mb-6 text-white flex items-center gap-2">
            📚 <span>Documentação</span>
        </h2>
        <nav class="space-y-2 text-sm">
            <a href="{{ route('dev.docs', 'overview') }}" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800 hover:text-white transition">🔍 Visão Geral</a>
            <a href="{{ route('dev.docs', 'estrutura') }}" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800 hover:text-white transition">📁 Estrutura</a>
            <a href="{{ route('dev.docs', 'api') }}" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800 hover:text-white transition">🌐 API</a>
            <a href="{{ route('dev.docs', 'comandos') }}" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800 hover:text-white transition">⚙️ Comandos Artisan</a>
        </nav>
    </aside>

    <!-- Main content -->
    <main class="flex-1 px-6 py-10">
        <!-- Top bar -->
        <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
            <div>
                <h1 class="text-3xl font-extrabold text-white mb-1">@yield('title')</h1>
                <nav class="text-sm text-gray-400">
                    <span class="text-gray-500">📁</span> <a href="{{ route('dev.docs', 'overview') }}" class="hover:underline">Documentação</a>
                    <span> / </span>
                    <span class="text-blue-400 font-medium">@yield('title')</span>
                </nav>
            </div>

            <div class="w-full md:w-1/3">
                <input type="text" placeholder="🔍 Buscar..." class="w-full px-4 py-2 rounded bg-zinc-800 border border-zinc-700 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </div>

        <!-- Page content -->
        <div class="prose prose-invert max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-blue-400 prose-a:underline hover:prose-a:text-blue-300">
            @yield('content')
        </div>
    </main>
</body>
</html>
