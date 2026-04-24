import { Info, ShieldCheck } from 'lucide-react';

export default function AboutSection() {
    return (
        <section id="about" className="py-24 px-6 relative z-10 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="glass-card rounded-[3rem] p-8 md:p-16 border-white/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                        <div>
                            <div className="inline-flex items-center gap-2 text-emerald-600 font-bold text-sm mb-6 uppercase tracking-[0.2em]">
                                <Info size={18} /> Tentang Agrifield
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
                                Membangun Masa Depan <span className="text-emerald-600">Pangan Indonesia</span> yang Terukur.
                            </h2>
                            <p className="text-lg text-gray-500 font-medium leading-relaxed mb-10">
                                Kami percaya bahwa data adalah kunci untuk meningkatkan produktivitas agrikultur. Agrifield hadir untuk memudahkan para pelaku usaha tani dan ternak mengelola operasional harian tanpa kerumitan administrasi manual.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                                    <div className="text-3xl font-black text-emerald-600 mb-1">500+</div>
                                    <div className="text-sm font-bold text-gray-600">Mitra Peternak</div>
                                </div>
                                <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100">
                                    <div className="text-3xl font-black text-blue-600 mb-1">2026</div>
                                    <div className="text-sm font-bold text-gray-600">Tahun Visi</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="relative">
                            <div className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                                <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1932&auto=format&fit=crop" className="w-full h-full object-cover" alt="Farm View" />
                            </div>
                            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-3xl shadow-xl animate-float">
                                <div className="flex items-center gap-4">
                                    <div className="bg-emerald-500 p-3 rounded-2xl text-white"><ShieldCheck /></div>
                                    <div>
                                        <div className="font-black text-gray-900 text-lg">Keamanan Data</div>
                                        <div className="text-xs font-bold text-gray-500">Terenskripsi 256-bit</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}