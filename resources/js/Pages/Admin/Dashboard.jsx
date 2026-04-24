import React from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { ShieldCheck, LogOut, Megaphone, Save, Newspaper, Trash2, Plus } from 'lucide-react';

export default function AdminDashboard({ announcement, articles = [] }) {
    // Form untuk Pengumuman
    const { data: annData, setData: setAnnData, post: postAnn, processing: procAnn } = useForm({
        title: announcement?.title || '',
        content: announcement?.content || '',
        image_url: announcement?.image_url || '',
        is_active: announcement?.is_active || false,
    });

    // Form untuk Artikel Baru
    const { data: artData, setData: setArtData, post: postArt, processing: procArt, reset: resetArt } = useForm({
        title: '',
        content: '',
        image_url: '',
    });

    const submitAnnouncement = (e) => {
        e.preventDefault();
        postAnn(route('admin.announcement.update'), { preserveScroll: true });
    };

    const submitArticle = (e) => {
        e.preventDefault();
        postArt(route('admin.articles.store'), { 
            preserveScroll: true,
            onSuccess: () => resetArt() 
        });
    };

    const deleteArticle = (id) => {
        if(confirm('Yakin ingin menghapus artikel ini?')) {
            router.delete(route('admin.articles.destroy', id), { preserveScroll: true });
        }
    };

    const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="min-h-screen bg-neutral-950 text-white p-8 font-sans">
            <Head title="Admin Command Center" />
            
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <ShieldCheck size={28} className="text-emerald-500" />
                        <h1 className="text-xl font-black tracking-widest uppercase">Command Center</h1>
                    </div>
                    <Link href={route('logout')} method="post" as="button" className="flex items-center gap-2 text-red-500 hover:text-red-400 font-bold px-4 py-2 bg-red-500/10 rounded-lg transition-colors">
                        <LogOut size={18} /> Exit System
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* BAGIAN 1: KONTROL PENGUMUMAN POP-UP */}
                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl h-fit">
                        <div className="flex items-center gap-3 mb-6 border-b border-neutral-800 pb-4">
                            <Megaphone size={24} className="text-amber-500" />
                            <h2 className="text-lg font-black uppercase tracking-wider">Pop-up Pengumuman</h2>
                        </div>

                        <form onSubmit={submitAnnouncement} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Judul</label>
                                <input type="text" value={annData.title} onChange={e => setAnnData('title', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-lg text-white px-4 py-2 focus:border-emerald-500" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Link Gambar (Opsional)</label>
                                <input type="url" value={annData.image_url} onChange={e => setAnnData('image_url', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-lg text-white px-4 py-2 focus:border-emerald-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Isi Pesan</label>
                                <textarea value={annData.content} onChange={e => setAnnData('content', e.target.value)} rows="3" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg text-white px-4 py-2 focus:border-emerald-500" required></textarea>
                            </div>
                            <label className="flex items-center gap-3 p-3 border border-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-800/50">
                                <input type="checkbox" checked={annData.is_active} onChange={e => setAnnData('is_active', e.target.checked)} className="rounded bg-neutral-950 border-neutral-700 text-emerald-500 w-5 h-5" />
                                <span className="text-sm font-bold text-white">Aktifkan Pop-up di Halaman Depan</span>
                            </label>
                            <button type="submit" disabled={procAnn} className="w-full flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-lg disabled:opacity-50">
                                <Save size={18} /> Simpan Pengumuman
                            </button>
                        </form>
                    </div>

                    {/* BAGIAN 2: KONTROL ARTIKEL / BERITA */}
                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl h-fit">
                        <div className="flex items-center gap-3 mb-6 border-b border-neutral-800 pb-4">
                            <Newspaper size={24} className="text-blue-500" />
                            <h2 className="text-lg font-black uppercase tracking-wider">Tulis Artikel / Berita Baru</h2>
                        </div>

                        <form onSubmit={submitArticle} className="space-y-4 mb-8">
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Judul Artikel</label>
                                <input type="text" value={artData.title} onChange={e => setArtData('title', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-lg text-white px-4 py-2 focus:border-blue-500" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Link Gambar Sampul</label>
                                <input type="url" value={artData.image_url} onChange={e => setArtData('image_url', e.target.value)} placeholder="https://..." className="w-full bg-neutral-950 border border-neutral-800 rounded-lg text-white px-4 py-2 focus:border-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Isi Artikel</label>
                                <textarea value={artData.content} onChange={e => setArtData('content', e.target.value)} rows="4" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg text-white px-4 py-2 focus:border-blue-500" required></textarea>
                            </div>
                            <button type="submit" disabled={procArt} className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-2.5 rounded-lg disabled:opacity-50">
                                <Plus size={18} /> Terbitkan Artikel
                            </button>
                        </form>

                        <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-3">Daftar Artikel Aktif</h3>
                        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                            {articles.map(art => (
                                <div key={art.id} className="flex justify-between items-center bg-neutral-950 border border-neutral-800 p-3 rounded-lg">
                                    <div className="truncate pr-4">
                                        <p className="font-bold text-sm text-white truncate">{art.title}</p>
                                        <p className="text-[10px] text-neutral-500">{formatDate(art.created_at)}</p>
                                    </div>
                                    <button onClick={() => deleteArticle(art.id)} className="p-2 text-neutral-500 hover:text-red-500 hover:bg-red-500/10 rounded-md transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            {articles.length === 0 && <p className="text-sm text-neutral-600 italic">Belum ada artikel yang diterbitkan.</p>}
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}