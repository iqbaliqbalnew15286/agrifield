<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'cycle_id',
        'type',
        'item_name',
        'amount',
        'date',
        'payment_method', 
    ];

    // INI YANG DITAMBAHKAN: Memberi tahu bahwa Transaksi ini MILIK sebuah Siklus
    public function cycle()
    {
        return $this->belongsTo(Cycle::class);
    }
}