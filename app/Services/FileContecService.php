<?php

namespace App\Services;

use App\Models\Company;
use App\Models\FileContec;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class FileContecService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function storeFile(array $data, UploadedFile $file): FileContec
    {
        $originalName = $file->getClientOriginalName();
        $timestampedName = time() . '_' . $originalName;

        // Extrair nome do paciente
        $filenameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
        $patientName = preg_replace('/[^a-zA-Z_ ]/', '', $filenameWithoutExt);
        $patientName = ucwords(strtolower(str_replace('_', ' ', trim($patientName))));

        // Obter empresa do usuário
        $user = Auth::user();
        $company = $user->company ?? Company::find($user->company_id);

        // Garantir que temos uma empresa válida
        $companyNameOriginal = $company->name ?? 'empresa-desconhecida';
        $companySlug = Str::slug($companyNameOriginal, '_'); // ex: clinica_vida

        // Tipo de exame (limpo)
        $examType = preg_replace('/[^a-zA-Z0-9]/', '', strtolower($data['file_type']));

        // Pasta com data e ID
        $dateFolder = now()->format('Y-m-d') . '_user_' . $user->id;
        $folderPath = "uploads/files/{$companySlug}/{$examType}/{$dateFolder}";

        // Log para garantir debug
        Log::info("Upload iniciado por usuário {$user->id}, empresa: {$companyNameOriginal}, pasta: {$folderPath}");

        // Salvar arquivo
        $path = $file->storeAs($folderPath, $timestampedName, 'public');

        return FileContec::create([
            'file_sent'          => $path,
            'file_type'          => $data['file_type'],
            'company_id'         => $company->id ?? null,
            'user_id'            => $user->id,
            'status'             => $data['status'] ?? 'pending',
            'repeat_exam'        => $data['repeat_exam'] ?? 'NO',
            'repeat_description' => $data['repeat_description'] ?? null,
            'patient_name'       => $patientName,
            'exam_description'   => $data['exam_description'] ?? null,
            'deleted'            => false,
            'updated_by'         => $user->id,
        ]);
    }
}
