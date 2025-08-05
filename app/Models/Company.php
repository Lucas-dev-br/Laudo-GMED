<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Company extends Model
{
    protected $fillable = ['name', 'slug'];

    protected static function booted()
    {
        static::creating(function ($company) {
            $company->slug = Str::slug($company->name);
        });
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }

    // App\Models\Company.php
    public function getRouteKeyName()
    {
        return 'slug'; // deve ser 'slug' se sua URL usa isso
    }
}
