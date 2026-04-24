<?php

use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Carbon\Carbon;

// Controllers
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CycleController;
use App\Http\Controllers\ArticleController;

// Models
use App\Models\Cycle;
use App\Models\Transaction;
use App\Models\Announcement;
use App\Models\Article;


// ==========================================
// 1. AREA PUBLIK
// ==========================================
Route::get('/', function () {
    $announcement = Announcement::where('is_active', true)->first();
    $articles = Article::latest()->get(); 

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'announcement' => $announcement,
        'articles' => $articles, 
    ]);
});

/** * FIX: Route Detail Artikel 
 * Menggunakan '/articles/' agar sinkron dengan file Show.jsx kamu
 */
Route::get('/articles/{id}', function ($id) {
    $article = Article::findOrFail($id);

    // Ambil 5 artikel terbaru lainnya (kecuali yang sedang dibaca)
    $recentArticles = Article::where('id', '!=', $id)
                             ->latest()
                             ->take(5)
                             ->get();

    return Inertia::render('Article/Show', [
        'article' => $article,
        'recentArticles' => $recentArticles,
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('articles.show');


// ==========================================
// 2. AREA RAHASIA ADMIN (SECURITY LEVEL: HIGH)
// ==========================================
Route::middleware('guest')->group(function () {
    Route::get('/admin/login', function () {
        return inertia('Admin/Login');
    })->name('admin.login');

    Route::post('/admin/login', function (Request $request) {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::attempt($credentials)) {
            if (Auth::user()->role === 'admin') {
                $request->session()->regenerate();
                return to_route('admin.dashboard');
            }
            Auth::logout();
            return back()->withErrors(['email' => 'Akses ditolak. Akun Anda bukan Administrator.']);
        }
        return back()->withErrors(['email' => 'Email atau Password salah.']);
    });
});

Route::middleware(['auth', 'admin'])->prefix('admin')->group(function () {

    Route::get('/dashboard', function () {
        $announcement = Announcement::firstOrCreate(
            ['id' => 1],
            ['title' => 'Selamat Datang', 'content' => 'Sistem pencatatan digital', 'is_active' => false]
        );
        $articles = Article::latest()->get();

        return inertia('Admin/Dashboard', [
            'announcement' => $announcement,
            'articles' => $articles
        ]);
    })->name('admin.dashboard');

    Route::post('/announcement', function (Request $request) {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'image_url' => 'nullable|url',
            'is_active' => 'boolean',
        ]);

        Announcement::updateOrCreate(
            ['id' => 1],
            [
                'title' => $validated['title'],
                'content' => $validated['content'],
                'image_url' => $validated['image_url'] ?? null,
                'is_active' => $validated['is_active'] ?? false,
            ]
        );
        return redirect()->back();
    })->name('admin.announcement.update');

    Route::post('/articles', function (Request $request) {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'image_url' => 'nullable|url',
        ]);

        Article::create($validated);
        return redirect()->back();
    })->name('admin.articles.store');

    Route::delete('/articles/{id}', function ($id) {
        Article::findOrFail($id)->delete();
        return redirect()->back();
    })->name('admin.articles.destroy');
});


// ==========================================
// 3. AREA PENGGUNA BIASA (PETANI / PETERNAK)
// ==========================================
Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', function () {
        $userId = auth()->id();
        $cycleIds = Cycle::where('user_id', $userId)->pluck('id');

        $totalIncome = Transaction::whereIn('cycle_id', $cycleIds)->where('type', 'Pemasukan')->sum('amount');
        $totalExpense = Transaction::whereIn('cycle_id', $cycleIds)->where('type', 'Pengeluaran')->sum('amount');

        $recentHarvests = Transaction::whereIn('cycle_id', $cycleIds)
            ->where('type', 'Pemasukan')
            ->orderBy('date', 'desc')
            ->take(5)
            ->get();

        $chartData = collect();
        $monthsIndo = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];

        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $chartData->put($date->format('Y-m'), [
                'name' => $monthsIndo[$date->format('n') - 1],
                'Pendapatan' => 0,
                'Pengeluaran' => 0,
            ]);
        }

        $transactions = Transaction::whereIn('cycle_id', $cycleIds)
            ->where('date', '>=', now()->subMonths(5)->startOfMonth()->format('Y-m-d'))
            ->get();

        foreach ($transactions as $trx) {
            $monthKey = Carbon::parse($trx->date)->format('Y-m');
            if ($chartData->has($monthKey)) {
                $item = $chartData->get($monthKey);
                if ($trx->type === 'Pemasukan') {
                    $item['Pendapatan'] += (float) $trx->amount;
                } else {
                    $item['Pengeluaran'] += (float) $trx->amount;
                }
                $chartData->put($monthKey, $item);
            }
        }

        return Inertia::render('Dashboard', [
            'totalIncome' => (float) $totalIncome,
            'totalExpense' => (float) $totalExpense,
            'recentHarvests' => $recentHarvests,
            'chartData' => $chartData->values()->toArray(),
        ]);
    })->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/siklus', [CycleController::class, 'index'])->name('siklus.index');
    Route::get('/siklus/create', [CycleController::class, 'create'])->name('siklus.create');
    Route::post('/siklus', [CycleController::class, 'store'])->name('siklus.store');
    Route::delete('/siklus/{id}', [CycleController::class, 'destroy'])->name('siklus.destroy');

    Route::post('/siklus/{cycle_id}/transaksi', function (Request $request, $cycle_id) {
        $request->validate([
            'type' => 'required|in:Pemasukan,Pengeluaran',
            'item_name' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'date' => 'required|date',
            'payment_method' => 'required|string|max:255',
        ]);

        Transaction::create([
            'cycle_id' => $cycle_id,
            'type' => $request->type,
            'item_name' => $request->item_name,
            'amount' => $request->amount,
            'date' => $request->date,
            'payment_method' => $request->payment_method,
        ]);
        return redirect()->back();
    });

    Route::delete('/transaksi/{id}', function ($id) {
        $transaction = Transaction::findOrFail($id);
        if ($transaction->cycle->user_id === auth()->id()) {
            $transaction->delete();
        }
        return redirect()->back();
    })->name('transaksi.destroy');

    Route::get('/laporan', function () {
        $userId = auth()->id();
        $transactions = Transaction::whereHas('cycle', function ($query) use ($userId) {
            $query->where('user_id', $userId);
        })
            ->with('cycle:id,name,type')
            ->orderBy('date', 'desc')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Laporan/Index', [
            'transactions' => $transactions
        ]);
    })->name('laporan.index');
});

require __DIR__ . '/auth.php';