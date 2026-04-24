import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-emerald-500 p-1.5 rounded-lg">
                            <ShieldCheck size={18} className="text-white" />
                        </div>
                        <span className="font-black text-xl text-gray-900 tracking-tight">Agrifield.</span>
                    </div>
                    <p className="text-gray-500 text-sm max-w-md leading-relaxed font-medium">
                        Platform informasi pertanian modern untuk mendukung ketahanan pangan lokal Indonesia.
                    </p>
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4"></div>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2 justify-center">
                        © 2026 Crafted with <Heart size={12} className="text-rose-500 fill-rose-500" /> by Agrifield Team
                    </p>
                </div>
            </div>
        </footer>
    );
}