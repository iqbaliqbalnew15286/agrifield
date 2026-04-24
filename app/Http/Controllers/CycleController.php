<?php

namespace App\Http\Controllers;

use App\Models\Cycle;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CycleController extends Controller
{
    // 1. Menampilkan Halaman Daftar Siklus
    public function index()
    {
        // Ambil siklus milik user, hitung juga total pemasukan & pengeluaran
        $cycles = Cycle::where('user_id', auth()->id())
            ->withSum(['transactions as total_income' => function($query) {
                $query->where('type', 'Pemasukan');
            }], 'amount')
            ->withSum(['transactions as total_expense' => function($query) {
                $query->where('type', 'Pengeluaran');
            }], 'amount')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Siklus/Index', [
            'cycles' => $cycles
        ]);
    }

    // 2. Menampilkan Halaman Form Tambah Siklus
    public function create()
    {
        return Inertia::render('Siklus/Create');
    }

    // 3. Menyimpan Data Siklus Baru ke Database
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:Pertanian,Peternakan',
            'start_date' => 'required|date',
        ]);

        Cycle::create([
            'user_id' => auth()->id(),
            'name' => $request->name,
            'type' => $request->type,
            'start_date' => $request->start_date,
            'status' => 'Aktif',
        ]);

        return redirect()->route('siklus.index');
    }

        // 4. Menghapus Siklus
    public function destroy($id)
    {
        $cycle = Cycle::findOrFail($id);
        
        // Pastikan siklus ini milik user yang sedang login
        if ($cycle->user_id === auth()->id()) {
            $cycle->delete();
        }

        return redirect()->back();
    }
}