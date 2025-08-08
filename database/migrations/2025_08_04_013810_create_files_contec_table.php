<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('filesContec', function (Blueprint $table) {
            $table->id()->comment('ID primário da postagem');

            // FK para empresa
            $table->foreignId('company_id')->constrained()->onDelete('cascade')->comment('ID da empresa que enviou o arquivo');

            // FK para usuário que enviou (deve pertencer à empresa)
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ID do usuário que enviou o arquivo');

            // FK para médico responsável pelo laudo (pode ser nulo)
            $table->foreignId('doctor_id')->nullable()->constrained('users')->nullOnDelete()->comment('ID do médico responsável pelo laudo');

            $table->string('patient_name')->comment('Nome do paciente');
            $table->text('exam_description')->nullable()->comment('Descrição do exame, urgência ou outros detalhes importantes como exames, remédios, etc.');

            $table->string('file_sent')->nullable()->comment('Nome ou caminho do arquivo enviado');
            $table->string('file_received')->nullable()->comment('Nome ou caminho do arquivo recebido');

            $table->string('file_type', 50)->comment('Tipo do arquivo enviado (ex: pdf, jpg, docx)');

            $table->string('status', 50)->default('pending')->comment('Status do arquivo (ex: pending, processing, completed)');

            $table->enum('repeat_exam', ['YES', 'NO'])->default('NO')->comment('Indica se o exame precisa ser repetido');

            $table->text('repeat_description')->nullable()->comment('Descrição da repetição do exame');

            $table->boolean('deleted')->default(false)->comment('Flag de exclusão lógica: 0 = ativo, 1 = deletado');

            // FK para usuário que atualizou o post (pode ser nulo)
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete()->comment('ID do usuário que fez a última atualização');

            $table->timestamps(); // created_at e updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('files_contec');
    }
};
