<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FileContec extends Model
{
    protected $table = 'filesContec';

    protected $fillable = [
        'company_id',
        'user_id',
        'doctor_id',
        'patient_name',
        'exam_description',
        'file_sent',
        'file_received',
        'file_type',
        'status',
        'repeat_exam',
        'repeat_description',
        'deleted',
        'updated_by',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function doctor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }
}
