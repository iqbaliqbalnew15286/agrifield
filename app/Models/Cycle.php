<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cycle extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'type',
        'start_date',
        'status',
    ];

    // Relasi: 1 Siklus memiliki Banyak Transaksi
    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
}