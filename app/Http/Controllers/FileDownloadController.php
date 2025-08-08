<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use App\Models\Company;
use App\Models\FileContec;

class FileDownloadController extends Controller
{
    // App\Http\Controllers\FileDownloadController.php

    public function download(Company $company, FileContec $file)
    {
        // Verifica se o arquivo pertence à empresa
        if ($file->company_id !== $company->id) {
            abort(403, 'Acesso não autorizado ao arquivo.');
        }

        if (!auth()->check()) {
            abort(401, 'Você precisa estar logado.');
        }

        // Caminho real do arquivo (exemplo: public/uploads/files/NOME_DA_EMPRESA/arquivo.pdf)
        $filePath = 'public/uploads/files/' . $company->name . '/' . $file->file_sent;

        // Verifica se o arquivo existe
        if (!Storage::exists($filePath)) {
            abort(404, 'Arquivo não encontrado: ' . $filePath);
        }

        return Storage::download($filePath);
    }
}
