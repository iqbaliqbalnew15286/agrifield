import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Calendar, Newspaper, ChevronRight, Sprout } from 'lucide-react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';

export default function Show({ article, recentArticles = [] }) {
    // Fungsi untuk memformat tanggal ke format Indonesia
    const formatDate = (dateStr) => {
        if (!dateStr) return "-";
        return new Date(dateStr).toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-emerald-500 selection:text-white">
            <Head title={article.title} />

            {/* Navbar berbentuk Capsule dari Welcome.jsx */}
            <Navbar />

            {/* Main Content dengan Padding Top agar tidak tertabrak Navbar Fixed */}
            <main className="max-w-6xl mx-auto px-6 pt-32 pb-12 lg:pt-40 lg:pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* KOLOM KIRI: Artikel Utama */}
                    <div className="lg:col-span-2">
                        <article className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
                            <header className="mb-10">
                                <div className="inline-flex items-center gap-2 text-xs font-black text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full mb-6 uppercase tracking-[0.1em]">
                                    <Calendar size={14} /> {formatDate(article.created_at)}
                                </div>
                                <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-[1.15] mb-8">
                                    {article.title}
                                </h1>
                            </header>

                            {/* Gambar Utama Artikel */}
                            {article.image_url && (
                                <div className="w-full aspect-video bg-gray-100 rounded-[2rem] overflow-hidden mb-12 shadow-inner border border-gray-50">
                                    <img 
                                        src={article.image_url} 
                                        alt={article.title} 
                                        className="w-full h-full object-cover" 
                                    />
                                </div>
                            )}

                            {/* Isi Konten Artikel */}
                            <div className="prose prose-lg prose-emerald max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap font-medium">
                                {article.content}
                            </div>
                        </article>
                    </div>

                    {/* KOLOM KANAN: Sidebar Sticky */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-32 space-y-8">
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                                <div className="flex items-center gap-3 mb-8 border-b border-gray-50 pb-6">
                                    <div className="bg-emerald-50 p-2 rounded-lg">
                                        <Newspaper size={20} className="text-emerald-600" />
                                    </div>
                                    <h3 className="font-black text-xl text-gray-900">Rekomendasi</h3>
                                </div>

                                <div className="flex flex-col gap-8">
                                    {recentArticles.length > 0 ? (
                                        recentArticles.map((item) => (
                                            <Link 
                                                key={item.id} 
                                                href={`/articles/${item.id}`} 
                                                className="group flex gap-4 items-center"
                                            >
                                                {/* Thumbnail Mini */}
                                                <div className="w-20 h-20 bg-gray-100 rounded-2xl overflow-hidden shrink-0 border border-gray-100">
                                                    {item.image_url ? (
                                                        <img 
                                                            src={item.image_url} 
                                                            alt={item.title} 
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-emerald-200">
                                                            <Sprout size={24} />
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                {/* Detail Singkat */}
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-gray-800 text-sm leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2">
                                                        {item.title}
                                                    </h4>
                                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2 block">
                                                        {formatDate(item.created_at)}
                                                    </span>
                                                </div>
                                            </Link>
                                        ))
                                    ) : (
                                        <p className="text-sm text-gray-400 italic text-center">Belum ada konten lainnya.</p>
                                    )}
                                </div>

                                {/* Tombol Navigasi Kembali */}
                                <Link 
                                    href="/" 
                                    className="mt-10 w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-emerald-600 text-white py-4 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg shadow-gray-200 hover:shadow-emerald-200"
                                >
                                    Lihat Semua <ChevronRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            {/* Footer sesuai Welcome.jsx */}
            <Footer />
        </div>
    );
}