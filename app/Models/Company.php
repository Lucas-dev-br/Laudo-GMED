<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Company extends Model
{

    protected static function booted()
    {
        static::creating(function ($company) {
            $company->slug = Str::slug($company->name);
        });
    }

    protected $fillable = ['name']; // array de campos

    public function users()
    {
        return $this->hasMany(User::class);
    }

    
}
