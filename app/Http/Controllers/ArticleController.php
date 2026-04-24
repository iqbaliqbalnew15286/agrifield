<?php

namespace App\Http\Controllers;

use App\Models\Article; // Pastikan nama model sesuai (biasanya tunggal: Article)
use Illuminate\Http\Request;
use Inertia\Inertia;

class ArticleController extends Controller
{
    // Menampilkan semua artikel di halaman Welcome
    public function index()
    {
        return Inertia::render('Welcome', [
            'articles' => Article::latest()->get()
        ]);
    }

    // Menampilkan detail artikel dan daftar shortcut di sebelah kanan
    public function show($id)
    {
        $article = Article::findOrFail($id);

        // Mengambil 5 artikel terbaru lainnya untuk shortcut di kanan
        $recentArticles = Article::where('id', '!=', $article->id)
                                 ->latest()
                                 ->take(5)
                                 ->get();

        return Inertia::render('Show', [
            'article' => $article,
            'recentArticles' => $recentArticles
        ]);
    }
}