import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, PlusCircle, List, FileText, Menu, X, LogOut, User, Sprout, ChevronLeft, Globe, Quote } from 'lucide-react';
import Dropdown from '@/Components/Dropdown';

export default function AuthenticatedLayout({ user, header, children }) {
    const { url, props } = usePage();
    const authUser = user || props.auth.user;

    const [showingMobileMenu, setShowingMobileMenu] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    // --- KATA-KATA MOTIVASI ---
    const quotes = [
        "Pertanian adalah profesi paling mulia, karena ia memberi makan dunia.",
        "Kesabaran adalah pupuk terbaik untuk menumbuhkan kesuksesan.",
        "Siapa yang menabur kerja keras, akan menuai hasil yang berlimpah.",
        "Setiap benih yang ditanam hari ini adalah harapan untuk masa depan.",
        "Keringat hari ini adalah kepingan emas di musim panen nanti."
    ];
    
    const [motivation, setMotivation] = useState("");

    // Mengacak kata motivasi setiap kali komponen dirender (di-refresh)
    useEffect(() => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setMotivation(randomQuote);
    }, []);

    // --- MENU SIDEBAR ---
    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} strokeWidth={2} />, href: '/dashboard', active: url === '/dashboard' },
        { name: 'Daftar Siklus', icon: <List size={20} strokeWidth={2} />, href: '/siklus', active: url === '/siklus' },
        { name: 'Tambah Siklus', icon: <PlusCircle size={20} strokeWidth={2} />, href: '/siklus/create', active: url.startsWith('/siklus/create') },
        { name: 'Laporan', icon: <FileText size={20} strokeWidth={2} />, href: '/laporan', active: url.startsWith('/laporan') },
        { name: 'Halaman Utama', icon: <Globe size={20} strokeWidth={2} />, href: '/', active: url === '/' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans selection:bg-emerald-500 selection:text-white">
            
            {/* --- SIDEBAR DESKTOP --- */}
            <aside 
                className={`hidden md:flex flex-col bg-neutral-950 text-neutral-300 shadow-2xl z-20 border-r border-neutral-900 transition-all duration-300 relative ${
                    isSidebarCollapsed ? 'w-20' : 'w-64'
                }`}
            >
                <button
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="absolute -right-3.5 top-8 bg-neutral-800 border border-neutral-600 text-neutral-300 hover:text-white hover:bg-neutral-700 rounded-full p-1 z-30 transition-all shadow-md"
                >
                    <ChevronLeft size={16} className={`transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} />
                </button>

                <div className="flex items-center justify-center h-20 border-b border-neutral-800 px-4 overflow-hidden">
                    <Link href="/dashboard" className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'space-x-3 w-full'} group`}>
                        <div className="bg-neutral-800 p-2 rounded-lg border border-neutral-700 group-hover:border-emerald-500 transition-colors shrink-0">
                            <Sprout size={24} className="text-emerald-400" />
                        </div>
                        {!isSidebarCollapsed && (
                            <h1 className="text-xl font-bold tracking-wide text-white truncate animate-fade-in-up">
                                Agrifield<span className="text-emerald-500">.</span>
                            </h1>
                        )}
                    </Link>
                </div>

                {/* Container flex-col agar motivasi bisa di-push ke bawah (mt-auto) */}
                <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col">
                    {!isSidebarCollapsed && (
                        <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-4 px-3 animate-fade-in-up">Menu Utama</div>
                    )}
                    <nav className="space-y-1.5 mt-2">
                        {menuItems.map((item, index) => (
                            <div key={item.name}>
                                {index === 4 && !isSidebarCollapsed && (
                                    <div className="my-4 border-t border-neutral-800 pt-4">
                                        <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-3 px-3">Eksternal</div>
                                    </div>
                                )}
                                {index === 4 && isSidebarCollapsed && (
                                    <div className="my-3 border-t border-neutral-800"></div>
                                )}
                                
                                <Link
                                    href={item.href}
                                    title={isSidebarCollapsed ? item.name : ""}
                                    className={`flex items-center ${isSidebarCollapsed ? 'justify-center py-3' : 'space-x-3 px-3 py-3'} rounded-lg transition-all duration-200 group ${
                                        item.active 
                                        ? 'bg-neutral-800 text-white border-l-2 border-emerald-500' 
                                        : 'hover:bg-neutral-900 hover:text-white'
                                    }`}
                                >
                                    <span className={`shrink-0 ${item.active ? 'text-emerald-400' : 'text-neutral-400 group-hover:text-neutral-300'}`}>
                                        {item.icon}
                                    </span>
                                    {!isSidebarCollapsed && (
                                        <span className="font-medium text-sm truncate">{item.name}</span>
                                    )}
                                </Link>
                            </div>
                        ))}
                    </nav>

                    {/* --- KOTAK MOTIVASI (Selalu di bawah) --- */}
                    {!isSidebarCollapsed && motivation && (
                        <div className="mt-auto pt-8 pb-2 px-2 animate-fade-in-up">
                            <div className="bg-neutral-900/80 rounded-xl p-4 border border-neutral-800 relative overflow-hidden group">
                                <Quote size={24} className="text-neutral-700 absolute -top-1 -left-1 opacity-50 transform -scale-x-100" />
                                <div className="absolute -right-3 -top-3 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500">
                                    <Sprout size={64} />
                                </div>
                                <p className="text-xs text-neutral-400 font-medium italic leading-relaxed relative z-10 text-center">
                                    "{motivation}"
                                </p>
                            </div>
                        </div>
                    )}
                </div>
                
                {/* User Info Bottom */}
                <div className="p-4 border-t border-neutral-800 overflow-hidden shrink-0">
                    <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center p-2' : 'space-x-3 p-3'} bg-neutral-900 rounded-xl border border-neutral-800 transition-all`}>
                        {authUser.avatar ? (
                            <img src={`/storage/${authUser.avatar}`} alt="Avatar" className="h-9 w-9 rounded-full object-cover shrink-0 border-2 border-neutral-700 shadow-sm" />
                        ) : (
                            <div className="h-9 w-9 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm shrink-0 border-2 border-neutral-700 shadow-sm">
                                {authUser.name.charAt(0)}
                            </div>
                        )}
                        
                        {!isSidebarCollapsed && (
                            <div className="flex-1 min-w-0 animate-fade-in-up">
                                <p className="text-sm font-bold text-white truncate">{authUser.name}</p>
                                <p className="text-[10px] text-neutral-400 uppercase tracking-wider truncate">
                                    {authUser.role || 'Petani Mandiri'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* --- AREA KONTEN UTAMA --- */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden transition-all duration-300">
                
                <header className="bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-200 h-20 flex items-center justify-between px-6 z-10 shadow-sm">
                    <button
                        onClick={() => setShowingMobileMenu(true)}
                        className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="hidden md:block">
                        {header}
                    </div>
                    <div className="md:hidden font-black text-xl text-neutral-900 flex items-center gap-2 tracking-tight">
                        <Sprout size={20} className="text-emerald-600"/> Agrifield.
                    </div>

                    <div className="ml-auto flex items-center space-x-4">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors bg-white border border-gray-200 p-2 rounded-lg hover:shadow-sm">
                                    <User size={18} className="text-gray-500"/>
                                    <span className="hidden sm:inline-block font-bold">Pengaturan Akun</span>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content align="right" width="48">
                                <Dropdown.Link href={route('profile.edit')} className="flex items-center space-x-2 py-2">
                                    <User size={16} className="text-gray-500" /> <span className="text-gray-700 font-bold">Profile</span>
                                </Dropdown.Link>
                                <div className="border-t border-gray-100"></div>
                                <Dropdown.Link href={route('logout')} method="post" as="button" className="flex items-center space-x-2 py-2 group">
                                    <LogOut size={16} className="text-red-500 group-hover:text-red-600" /> <span className="text-red-600 font-bold">Log Out</span>
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                {/* --- SIDEBAR MOBILE --- */}
                {showingMobileMenu && (
                    <div className="fixed inset-0 z-50 md:hidden">
                        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity" onClick={() => setShowingMobileMenu(false)}></div>
                        <nav className="fixed top-0 left-0 bottom-0 flex flex-col w-72 bg-neutral-950 text-neutral-300 p-6 shadow-2xl transition-transform transform translate-x-0">
                            
                            <div className="flex items-center justify-between mb-8 border-b border-neutral-800 pb-4">
                                <div className="flex items-center space-x-3 group">
                                    <div className="bg-neutral-800 p-2 rounded-lg border border-neutral-700">
                                        <Sprout size={24} className="text-emerald-400" />
                                    </div>
                                    <h1 className="text-xl font-bold tracking-wide text-white">Agrifield<span className="text-emerald-500">.</span></h1>
                                </div>
                                <button onClick={() => setShowingMobileMenu(false)} className="p-2 bg-neutral-900 rounded-lg text-neutral-400 hover:text-white border border-neutral-800">
                                    <X size={20} />
                                </button>
                            </div>
                            
                            <div className="flex items-center space-x-3 mb-8 bg-neutral-900 p-3 rounded-xl border border-neutral-800 shrink-0">
                                {authUser.avatar ? (
                                    <img src={`/storage/${authUser.avatar}`} alt="Avatar" className="h-10 w-10 rounded-full object-cover shrink-0 border-2 border-neutral-700" />
                                ) : (
                                    <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold shrink-0 border-2 border-neutral-700">
                                        {authUser.name.charAt(0)}
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-white truncate">{authUser.name}</p>
                                    <p className="text-[10px] text-neutral-400 uppercase tracking-wider truncate">
                                        {authUser.role || 'Petani Mandiri'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto flex flex-col">
                                <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-4 px-2">Menu Utama</div>
                                <div className="space-y-2">
                                    {menuItems.map((item, index) => (
                                        <div key={item.name}>
                                            {index === 4 && (
                                                <div className="my-4 border-t border-neutral-800 pt-4">
                                                    <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-2 px-2">Eksternal</div>
                                                </div>
                                            )}
                                            <Link
                                                href={item.href}
                                                onClick={() => setShowingMobileMenu(false)}
                                                className={`flex items-center space-x-4 px-4 py-3.5 rounded-xl ${
                                                    item.active ? 'bg-neutral-800 text-white border-l-2 border-emerald-500' : 'text-neutral-400 hover:bg-neutral-900 hover:text-white transition-colors'
                                                }`}
                                            >
                                                <span className={item.active ? 'text-emerald-400' : ''}>{item.icon}</span>
                                                <span className="font-bold text-sm">{item.name}</span>
                                            </Link>
                                        </div>
                                    ))}
                                </div>

                                {/* Kotak Motivasi di Mobile Sidebar */}
                                {motivation && (
                                    <div className="mt-auto pt-8 pb-4">
                                        <div className="bg-neutral-900/80 rounded-xl p-4 border border-neutral-800 relative overflow-hidden">
                                            <Quote size={20} className="text-neutral-700 absolute -top-1 -left-1 opacity-50 transform -scale-x-100" />
                                            <p className="text-xs text-neutral-400 font-medium italic leading-relaxed relative z-10 text-center">
                                                "{motivation}"
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </nav>
                    </div>
                )}

                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}