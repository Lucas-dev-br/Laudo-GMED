<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class MakeInertiaPage extends Command
{
    protected $signature = 'make:inertia-page {name}';

    protected $description = 'Cria um componente Inertia.js React (.tsx)';

    public function handle()
    {
        $name = $this->argument('name');

        // Converte Posts/Index em caminho correto e nome de componente
        $path = resource_path('js/Pages/' . str_replace('\\', '/', $name) . '.tsx');
        $componentName = str_replace('/', '', ucwords($name, '/'));

        if (File::exists($path)) {
            $this->error('Arquivo já existe: ' . $path);
            return;
        }

        // Cria a pasta se não existir
        $dir = dirname($path);
        if (!File::exists($dir)) {
            File::makeDirectory($dir, 0755, true);
        }

        // Conteúdo base para componente React com TypeScript
        $stub = <<<TSX
import React from 'react';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';

export default function {$componentName}({}: PageProps) {
    return (
        <>
            <Head title="{$componentName}" />
            <div>
                <h1>{$componentName} Page</h1>
            </div>
        </>
    );
}
TSX;

        File::put($path, $stub);

        $this->info("Página Inertia React criada: {$path}");
    }
}
