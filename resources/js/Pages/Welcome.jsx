import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Sprout, ArrowRight, BarChart3, ShieldCheck, Smartphone, Target, X, Info, Calendar, TrendingUp, TrendingDown, CheckCircle2, Leaf, Mail, Globe, MessageCircle, Users, Zap, MapPin, Phone } from 'lucide-react';

export default function Welcome({ auth, laravelVersion, phpVersion, announcement, articles = [] }) {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        if (announcement && announcement.is_active) {
            const timer = setTimeout(() => setShowPopup(true), 1000);
            return () => clearTimeout(timer);
        }
    }, [announcement]);

    const closePopup = () => setShowPopup(false);

    const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <>
            <Head title="Welcome to Agrifield" />
            <style>{`
                    @keyframes fadeInUp { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
                    @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
                    @keyframes float-reverse { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(15px); } }
                    @keyframes scaleIn { 0% { opacity: 0; transform: scale(0.95); } 100% { opacity: 1; transform: scale(1); } }
                    @keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
                    
                    .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                    .animate-float { animation: float 6s ease-in-out infinite; }
                    .animate-float-delayed { animation: float-reverse 7s ease-in-out infinite 1s; }
                    .animate-scale-in { animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                    .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
                    
                    .glass-capsule { background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.5); box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05); }
                    .glass-card { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.5); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.04); }
                    
                    .bg-dots { background-image: radial-gradient(rgba(16, 185, 129, 0.15) 1.5px, transparent 1.5px); background-size: 24px 24px; }
                    html { scroll-behavior: smooth; }
                `}</style>

            <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-emerald-500 selection:text-white overflow-hidden relative flex flex-col">

                {/* --- BACKGROUND DECORATION --- */}
                <div className="absolute inset-0 bg-dots z-0"></div>
                <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-white via-white/80 to-transparent z-0"></div>
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-emerald-400/20 blur-[120px] z-0 animate-float"></div>
                <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/15 blur-[100px] z-0 animate-float-delayed"></div>

                {/* --- NAVBAR KAPSUL --- */}
                <nav className="fixed top-6 left-0 right-0 z-50 px-4 transition-all duration-300 animate-fade-in-up">
                    <div className="max-w-6xl mx-auto glass-capsule rounded-full px-4 h-20 flex items-center justify-between">

                        {/* Kiri: Logo + Menu */}
                        <div className="flex items-center gap-8 pl-2">
                            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                                <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2.5 rounded-full shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                                    <Sprout size={24} className="text-white" />
                                </div>
                                <span className="text-2xl font-black tracking-tight text-gray-900 hidden sm:block">
                                    Agrifield<span className="text-emerald-500">.</span>
                                </span>
                            </div>

                            <div className="hidden lg:flex items-center gap-6 font-bold text-sm text-gray-500">
                                <a href="#features" className="hover:text-emerald-600 transition-colors">Fitur</a>
                                // Sangat Disarankan: Menggunakan nama rute
                                <Link href={route('about')} className="hover:text-emerald-600 transition-colors">
                                    Tentang
                                </Link>
                                <a href="#contact" className="hover:text-emerald-600 transition-colors">Kontak</a>
                                {articles.length > 0 && (
                                    <a href="#artikel" className="hover:text-emerald-600 transition-colors">Berita</a>
                                )}
                            </div>
                        </div>

                        {/* Kanan: Tombol Login/Register */}
                        <div className="flex items-center gap-2 sm:gap-4 pr-1">
                            {auth.user ? (
                                <Link href={route('dashboard')} className="group flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-emerald-600 transition-all hover:shadow-xl hover:shadow-emerald-900/20">
                                    Dashboard <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform hidden sm:block" />
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="text-gray-600 font-bold text-sm hover:text-emerald-600 transition-colors px-4 py-2 hidden sm:block">Log in</Link>
                                    <Link href={route('register')} className="group flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-emerald-500 transition-all hover:shadow-xl hover:shadow-emerald-500/20">
                                        Mulai Gratis <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform hidden sm:block" />
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                <div className="flex-1">
                    {/* --- HERO SECTION --- */}
                    <main className="relative z-10 pt-40 pb-20 px-6 lg:pt-48 max-w-7xl mx-auto">
                        <div className="hidden lg:flex absolute top-48 left-4 glass-card p-4 rounded-2xl items-center gap-4 animate-float">
                            <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl"><TrendingUp size={24} /></div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pemasukan Siklus</p>
                                <p className="font-black text-gray-900 text-lg">+ Rp 12.4M</p>
                            </div>
                        </div>

                        <div className="hidden lg:flex absolute bottom-32 right-4 glass-card p-4 rounded-2xl items-center gap-4 animate-float-delayed">
                            <div className="bg-rose-100 text-rose-600 p-3 rounded-xl"><TrendingDown size={24} /></div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Biaya Operasional</p>
                                <p className="font-black text-gray-900 text-lg">- Rp 3.2M</p>
                            </div>
                        </div>

                        <div className="text-center max-w-4xl mx-auto relative">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-100 text-emerald-600 font-bold text-sm mb-8 opacity-0 animate-fade-in-up shadow-sm">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Era Baru Agrikultur Digital 2026
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.15] mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                                Modernisasi <span className="relative inline-block text-emerald-600">
                                    Peternakan
                                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-emerald-200/50" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent" /></svg>
                                </span> <br className="hidden md:block" /> & Pertanian Anda.
                            </h1>
                            <p className="text-lg md:text-xl text-gray-500 font-medium mb-12 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                                Ubah catatan manual menjadi wawasan cerdas. Kelola siklus, lacak keuangan harian, dan maksimalkan hasil panen dalam satu ekosistem canggih.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                                <Link href={route('register')} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-400 transition-all hover:shadow-2xl hover:shadow-emerald-500/30 hover:-translate-y-1">
                                    Coba Gratis Sekarang
                                </Link>
                                <a href="#features" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 border border-gray-200 transition-all hover:shadow-lg">
                                    Lihat Fitur <ArrowRight size={18} className="text-gray-400" />
                                </a>
                            </div>
                        </div>
                    </main>

                    {/* --- FEATURE SECTION --- */}
                    <section id="features" className="py-32 relative z-10 overflow-hidden">
                        <div className="max-w-7xl mx-auto px-6">
                            {/* Header Section dengan Desain Lebih Clean */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                                <div className="max-w-2xl">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold text-xs uppercase tracking-[0.2em] mb-6">
                                        <Zap size={14} fill="currentColor" /> Keunggulan Utama
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                                        Ekosistem Cerdas untuk <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                                            Pertumbuhan Bisnis Anda.
                                        </span>
                                    </h2>
                                </div>
                                <p className="text-lg text-gray-500 font-medium max-w-sm leading-relaxed border-l-2 border-emerald-500 pl-6">
                                    Dirancang untuk presisi. Pantau setiap rupiah dan setiap perkembangan komoditas dalam satu dashboard terpadu.
                                </p>
                            </div>

                            {/* Feature Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                                {/* Soft Ambient Background Glows */}
                                <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/10 blur-[100px] rounded-full -z-10"></div>
                                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-400/10 blur-[100px] rounded-full -z-10"></div>

                                {/* Card 1: Keuangan */}
                                <div className="glass-card group p-10 rounded-[3rem] border-white/60 hover:border-blue-200 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(59,130,246,0.15)] relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors"></div>
                                    <div className="relative z-10">
                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-gray-100 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                            <BarChart3 className="text-blue-500" size={30} strokeWidth={2} />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">Analitik Finansial</h3>
                                        <p className="text-gray-500 font-medium leading-relaxed">
                                            Visualisasi arus kas otomatis yang membantu Anda mengambil keputusan strategis berdasarkan data profitabilitas real-time.
                                        </p>
                                    </div>
                                </div>

                                {/* Card 2: Siklus (The Featured Card) */}
                                <div className="relative group">
                                    {/* Decorative Ring */}
                                    <div className="absolute -inset-1 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                                    <div className="relative bg-white p-10 rounded-[3rem] border border-emerald-100 shadow-xl shadow-emerald-900/5 hover:-translate-y-2 transition-all duration-500 h-full">
                                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-emerald-200 group-hover:scale-110 transition-transform duration-500">
                                            <Target className="text-white" size={30} strokeWidth={2} />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900 mb-4">Siklus Terstruktur</h3>
                                        <p className="text-gray-600 font-medium leading-relaxed">
                                            Manajemen batch produksi yang rapi. Pantau performa setiap komoditas secara individual tanpa risiko data tumpang tindih.
                                        </p>
                                        <div className="mt-8 inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider">
                                            Populer di 2026
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3: Akses Lapangan */}
                                <div className="glass-card group p-10 rounded-[3rem] border-white/60 hover:border-purple-200 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(168,85,247,0.15)] relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-colors"></div>
                                    <div className="relative z-10">
                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-gray-100 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                                            <Smartphone className="text-purple-500" size={30} strokeWidth={2} />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">Mobilitas Tinggi</h3>
                                        <p className="text-gray-500 font-medium leading-relaxed">
                                            Akses penuh dari lokasi mana pun. Dirancang ringan untuk sinkronisasi instan antara pekerja lapangan dan pemilik bisnis.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- CONTACT SECTION --- */}
                    <section id="contact" className="py-32 relative z-10 overflow-hidden bg-[#F8FAFC]">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                                {/* Sisi Kiri: Info Kontak */}
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold text-xs uppercase tracking-[0.2em] mb-6">
                                        <Mail size={14} fill="currentColor" /> Hubungi Kami
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-6">
                                        Siap Modernisasi <br />
                                        <span className="text-emerald-500">Bisnis Anda?</span>
                                    </h2>
                                    <p className="text-lg text-gray-500 font-medium mb-12 max-w-md">
                                        Tim ahli kami siap memberikan konsultasi gratis mengenai integrasi sistem digital untuk lahan atau peternakan Anda.
                                    </p>

                                    <div className="space-y-6">
                                        {/* Item Kontak 1 */}
                                        <div className="glass-card p-6 rounded-3xl border-white hover:border-emerald-200 transition-all group flex items-center gap-6">
                                            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                                <Phone size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Telepon & WhatsApp</p>
                                                <p className="text-lg font-black text-gray-900">+62 812-3456-7890</p>
                                            </div>
                                        </div>

                                        {/* Item Kontak 2 */}
                                        <div className="glass-card p-6 rounded-3xl border-white hover:border-blue-200 transition-all group flex items-center gap-6">
                                            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                                <Mail size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Support</p>
                                                <p className="text-lg font-black text-gray-900">halo@agrifield.id</p>
                                            </div>
                                        </div>

                                        {/* Item Kontak 3 */}
                                        <div className="glass-card p-6 rounded-3xl border-white hover:border-purple-200 transition-all group flex items-center gap-6">
                                            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                                <MapPin size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Kantor Pusat</p>
                                                <p className="text-lg font-black text-gray-900">Bogor, Jawa Barat, Indonesia</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Sisi Kanan: Google Maps dengan Bingkai Glassmorphism */}
                                <div className="relative group">
                                    <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/10 to-blue-500/10 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
                                    <div className="relative glass-card p-3 rounded-[2.5rem] border-white shadow-2xl overflow-hidden h-[500px]">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126829.31131971725!2d106.72105156637401!3d-6.595193077651065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c5b7ad0f8223%3A0x7a35f7c474451877!2sBogor%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1713245678901!5m2!1sen!2sid"
                                            className="w-full h-full rounded-[2rem] grayscale-[20%] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
                                            style={{ border: 0 }}
                                            allowFullScreen=""
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                        ></iframe>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* --- SECTION ARTIKEL & BERITA --- */}
                    {articles.length > 0 && (
                        <section id="artikel" className="py-32 bg-white relative z-10">
                            <div className="max-w-7xl mx-auto px-6">
                                {/* Header dengan Style yang Lebih Tajam */}
                                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                                    <div className="max-w-xl">
                                        <div className="inline-flex items-center gap-2 text-emerald-600 font-bold text-sm mb-4 uppercase tracking-[0.2em]">
                                            <Leaf size={18} className="animate-pulse" /> Wawasan Agrikultur
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-none">
                                            Kabar & <span className="text-emerald-500">Inovasi</span>
                                        </h2>
                                    </div>
                                    <div className="hidden md:block">
                                        <Link
                                            href="#"
                                            className="group flex items-center gap-3 font-bold text-gray-900 hover:text-emerald-600 transition-colors"
                                        >
                                            Lihat Semua Berita
                                            <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-emerald-500 group-hover:bg-emerald-50 transition-all">
                                                <ArrowRight size={18} />
                                            </div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Grid Artikel dengan Kartu yang Lebih Elegan */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                    {articles.map((art) => (
                                        <article
                                            key={art.id}
                                            className="flex flex-col h-full bg-white rounded-[2.5rem] border border-gray-100 hover:border-emerald-100 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(16,185,129,0.12)] group"
                                        >
                                            {/* Thumbnail dengan Overlay Gradien */}
                                            <div className="relative h-64 m-3 overflow-hidden rounded-[2rem]">
                                                {art.image_url ? (
                                                    <img
                                                        src={art.image_url}
                                                        alt={art.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-200">
                                                        <Sprout size={64} strokeWidth={1.5} />
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                                <div className="absolute top-4 left-4">
                                                    <span className="glass-capsule px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-700 shadow-sm border-white/50">
                                                        Berita Terkini
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Konten Artikel */}
                                            <div className="p-8 pt-4 flex flex-col flex-1">
                                                <div className="flex items-center gap-3 text-gray-400 text-xs font-bold mb-4">
                                                    <Calendar size={14} className="text-emerald-500" />
                                                    {formatDate(art.created_at)}
                                                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                                    <span className="text-emerald-600">5 Menit Baca</span>
                                                </div>

                                                <h3 className="text-2xl font-black text-gray-900 mb-4 leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2">
                                                    {art.title}
                                                </h3>

                                                <p className="text-gray-500 font-medium leading-relaxed mb-8 line-clamp-3">
                                                    {art.content}
                                                </p>

                                                <div className="mt-auto">
                                                    <Link
                                                        href={route('articles.show', art.id)}
                                                        className="inline-flex items-center gap-2 font-black text-sm text-gray-900 group-hover:gap-4 transition-all"
                                                    >
                                                        Baca Selengkapnya
                                                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center group-hover:shadow-lg group-hover:shadow-emerald-500/30 transition-all">
                                                            <ArrowRight size={14} />
                                                        </div>
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                {/* Mobile View CTA */}
                                <div className="mt-12 md:hidden">
                                    <Link
                                        href="#"
                                        className="flex items-center justify-center gap-3 w-full py-4 bg-gray-900 text-white font-bold rounded-2xl shadow-xl shadow-gray-900/10"
                                    >
                                        Lihat Semua Berita <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* --- CTA BANNER BAWAH --- */}
                    <section className="py-12 px-6 relative z-10">
                        <div className="max-w-5xl mx-auto bg-gradient-to-br from-emerald-600 to-teal-800 rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-emerald-900/20">
                            <div className="absolute top-[-50%] right-[-10%] w-64 h-64 border-[30px] border-white/10 rounded-full"></div>
                            <div className="absolute bottom-[-20%] left-[-5%] w-32 h-32 border-[15px] border-white/10 rounded-full"></div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 relative z-10">Siap Mengubah Cara Anda Bertani?</h2>
                            <p className="text-emerald-100 font-medium text-lg mb-10 max-w-2xl mx-auto relative z-10">
                                Bergabunglah dengan ratusan peternak dan petani modern lainnya yang sudah menggunakan Agrifield.
                            </p>
                            <Link href={route('register')} className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-4 rounded-2xl font-black text-lg hover:bg-gray-50 transition-all hover:shadow-xl hover:scale-105 relative z-10">
                                Mulai Gunakan Gratis <ArrowRight size={20} />
                            </Link>
                        </div>
                    </section>
                </div>

                {/* --- FOOTER --- */}
                <footer className="bg-white border-t border-gray-200 relative z-10">
                    <div className="max-w-7xl mx-auto px-6 py-16">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
                            <div className="md:col-span-2 lg:col-span-1">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="bg-emerald-100 p-2 rounded-xl">
                                        <Sprout size={24} className="text-emerald-600" />
                                    </div>
                                    <span className="font-black text-gray-900 text-2xl tracking-tight">Agrifield<span className="text-emerald-500">.</span></span>
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                                    Platform manajemen modern yang meredefinisi cara peternak dan petani mencatat keuangan, melacak siklus, dan memantau bisnis agrikultur mereka di era digital.
                                </p>
                                <div className="flex items-center gap-4">
                                    <a href="#" className="w-10 h-10 bg-gray-50 flex items-center justify-center rounded-full text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"><MessageCircle size={18} /></a>
                                    <a href="#" className="w-10 h-10 bg-gray-50 flex items-center justify-center rounded-full text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"><Globe size={18} /></a>
                                    <a href="#" className="w-10 h-10 bg-gray-50 flex items-center justify-center rounded-full text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"><Users size={18} /></a>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-black text-gray-900 mb-6 uppercase tracking-wider text-sm">Produk</h3>
                                <ul className="space-y-4 text-sm font-medium text-gray-500">
                                    <li><a href="#features" className="hover:text-emerald-600 transition-colors">Fitur Utama</a></li>
                                    <li><a href="#about" className="hover:text-emerald-600 transition-colors">Tentang Kami</a></li>
                                    <li><a href="#" className="hover:text-emerald-600 transition-colors">Manajemen Siklus</a></li>
                                    <li><a href="#" className="hover:text-emerald-600 transition-colors">Laporan Keuangan</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-black text-gray-900 mb-6 uppercase tracking-wider text-sm">Sumber Daya</h3>
                                <ul className="space-y-4 text-sm font-medium text-gray-500">
                                    <li><a href="#artikel" className="hover:text-emerald-600 transition-colors">Blog Peternakan</a></li>
                                    <li><a href="#" className="hover:text-emerald-600 transition-colors">Panduan Pengguna</a></li>
                                    <li><a href="#" className="hover:text-emerald-600 transition-colors">Kisah Sukses</a></li>
                                    <li><a href="#" className="hover:text-emerald-600 transition-colors">Pusat Bantuan</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-black text-gray-900 mb-6 uppercase tracking-wider text-sm">Dukungan</h3>
                                <ul className="space-y-4 text-sm font-medium text-gray-500">
                                    <li className="flex items-center gap-3"><Mail size={16} className="text-emerald-500" /><a href="mailto:support@agrifield.id" className="hover:text-emerald-600 transition-colors">support@agrifield.id</a></li>
                                    <li className="flex items-center gap-3"><ShieldCheck size={16} className="text-emerald-500" /><a href="#" className="hover:text-emerald-600 transition-colors">Privasi & Keamanan</a></li>
                                    <li><a href="#contact" className="hover:text-emerald-600 transition-colors">Hubungi Kami</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-100 bg-gray-50/50">
                        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                            <p className="text-gray-500 font-medium text-sm text-center md:text-left">© 2026 Agrifield System. Seluruh Hak Cipta Dilindungi.</p>
                            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                            </div>
                        </div>
                    </div>
                </footer>
            </div>

            {/* --- MODAL POP-UP --- */}
            {showPopup && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
                    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm animate-fade-in" onClick={closePopup}></div>
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg z-10 overflow-hidden animate-scale-in flex flex-col relative border border-gray-100">
                        <button onClick={closePopup} className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full z-20 backdrop-blur-md transition-transform hover:rotate-90"><X size={18} /></button>
                        {announcement?.image_url ? (
                            <div className="w-full h-48 bg-gray-100 relative">
                                <img src={announcement.image_url} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                            </div>
                        ) : (
                            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-8 text-center relative"><Info size={32} className="text-white mx-auto" /></div>
                        )}
                        <div className="p-8 pt-6">
                            <h2 className="text-2xl font-black text-gray-900 mb-4">{announcement?.title}</h2>
                            <div className="text-gray-600 text-[15px] whitespace-pre-wrap">{announcement?.content}</div>
                            <button onClick={closePopup} className="w-full mt-8 px-6 py-3.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-black hover:shadow-lg transition-all">Tutup & Lanjutkan</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}