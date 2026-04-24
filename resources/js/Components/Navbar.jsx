import React from 'react';
import { Link } from '@inertiajs/react';
import { Sprout } from 'lucide-react';

export default function Navbar() {
    return (
        <div className="fixed top-6 left-0 right-0 z-50 px-6">
            <nav className="max-w-6xl mx-auto bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-full px-8 h-20 flex items-center justify-between">
                {/* Logo & Brand */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="bg-emerald-500 p-2.5 rounded-2xl group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-emerald-200">
                        <Sprout size={22} className="text-white" />
                    </div>
                    <span className="font-black text-2xl text-gray-900 tracking-tighter">
                        Agrifield<span className="text-emerald-500">.</span>
                    </span>
                </Link>
                
                {/* Menu Navigasi */}
                <div className="hidden md:flex items-center gap-10">
                    <Link href="/" className="text-[13px] font-black text-gray-400 hover:text-emerald-600 uppercase tracking-widest transition-colors">
                        Beranda
                    </Link>
                    <Link href="/#articles" className="text-[13px] font-black text-gray-400 hover:text-emerald-600 uppercase tracking-widest transition-colors">
                        Artikel
                    </Link>
                    <Link href="/#about" className="text-[13px] font-black text-gray-400 hover:text-emerald-600 uppercase tracking-widest transition-colors">
                        Tentang
                    </Link>
                </div>

                {/* Tombol Aksi (Opsional, agar simetris) */}
                <div className="hidden sm:block">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                </div>
            </nav>
        </div>
    );
}