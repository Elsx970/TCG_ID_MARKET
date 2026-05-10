import { Link, router, usePage } from '@inertiajs/react';
import React, { PropsWithChildren, useState } from 'react';

export default function TcgLayout({ children }: PropsWithChildren) {
    const { url } = usePage();

    const [showUserMenu, setShowUserMenu] = useState(false);
    const user: any = usePage().props.auth.user;

    const isActive = (path: string) => url.startsWith(path);

    return (
        <div className="bg-background text-on-background font-body antialiased min-h-screen dark">
            {/* SideNavBar Shell */}
            <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-[#0c141b] border-r border-white/5 z-50 py-6 gap-2">
                <div className="px-6 mb-8">
                    <h1 className="text-xl font-black text-[#c3f5ff] tracking-tighter uppercase flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#00e5ff] rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#0c141b] text-xl font-black">token</span>
                        </div>
                        TCG ID
                    </h1>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Pro Seller Suite</p>
                </div>
                
                <nav className="flex-1 px-4 space-y-1">
                    <Link 
                        href="/admin/dashboard" 
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-300 font-['Inter'] text-sm font-medium tracking-wide rounded-lg ${
                            isActive('/admin/dashboard') 
                            ? 'bg-gradient-to-r from-[#00e5ff]/10 to-transparent text-[#00e5ff] border-r-2 border-[#00e5ff]' 
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                        }`}
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/admin/dashboard') ? "'FILL' 1" : "" }}>dashboard</span>
                        Overview
                    </Link>
                    <Link 
                        href="/admin/inventory" 
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-300 font-['Inter'] text-sm font-medium tracking-wide rounded-lg ${
                            isActive('/admin/inventory') 
                            ? 'bg-gradient-to-r from-[#00e5ff]/10 to-transparent text-[#00e5ff] border-r-2 border-[#00e5ff]' 
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                        }`}
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/admin/inventory') ? "'FILL' 1" : "" }}>database</span>
                        Inventory
                    </Link>
                    <Link 
                        href="/orders" 
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-300 font-['Inter'] text-sm font-medium tracking-wide rounded-lg ${
                            isActive('/orders') 
                            ? 'bg-gradient-to-r from-[#00e5ff]/10 to-transparent text-[#00e5ff] border-r-2 border-[#00e5ff]' 
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                        }`}
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/orders') ? "'FILL' 1" : "" }}>shopping_cart</span>
                        Orders
                    </Link>
                    <Link 
                        href="/analytics" 
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-300 font-['Inter'] text-sm font-medium tracking-wide rounded-lg ${
                            isActive('/analytics') 
                            ? 'bg-gradient-to-r from-[#00e5ff]/10 to-transparent text-[#00e5ff] border-r-2 border-[#00e5ff]' 
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                        }`}
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/analytics') ? "'FILL' 1" : "" }}>bar_chart</span>
                        Analytics
                    </Link>
                </nav>
                
                <div className="px-6 mb-4">
                    <Link href="/admin/inventory" className="w-full py-4 bg-[#00e5ff] text-[#0c141b] rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-cyan-500/20 active:scale-95 transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-sm">add</span>
                        Add New Card
                    </Link>
                </div>
                
                <div className="px-4 border-t border-white/5 pt-4">
                    <Link href="/buyer/marketplace" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-[#00e5ff] text-sm font-bold transition-all">
                        <span className="material-symbols-outlined">storefront</span>
                        Marketplace Mode
                    </Link>
                    <button onClick={() => router.post('/logout')} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg text-sm font-bold transition-all">
                        <span className="material-symbols-outlined">logout</span>
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="md:ml-64 relative min-h-screen">
                {/* TopNavBar Shell */}
                <header className="flex justify-between items-center px-4 md:px-8 h-20 fixed top-0 right-0 left-0 md:left-64 border-b border-white/5 bg-[#0c141b]/60 backdrop-blur-xl z-40">
                    <div className="flex items-center gap-8">
                        <div className="hidden lg:flex relative">
                            <input 
                                type="text" 
                                className="bg-white/5 border-none rounded-full px-6 py-2 w-80 text-sm focus:ring-1 focus:ring-[#00e5ff] text-white" 
                                placeholder="Cari kartu, order, atau SKU..." 
                            />
                            <span className="material-symbols-outlined absolute right-4 top-2 text-slate-500 text-lg">search</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="flex gap-4 pr-6 border-r border-white/10">
                            <button className="text-slate-400 hover:text-[#00e5ff] transition-colors duration-300 relative">
                                <span className="material-symbols-outlined text-xl">notifications</span>
                                <span className="absolute top-0 right-0 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0c141b]"></span>
                            </button>
                            <Link href="/account/address" className="text-slate-400 hover:text-[#00e5ff] transition-colors duration-300">
                                <span className="material-symbols-outlined text-xl">settings</span>
                            </Link>
                        </div>
                        
                        {/* Admin Profile PopUp Trigger */}
                        <div className="relative">
                            <button 
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                className={`flex items-center gap-3 p-1 pr-4 rounded-full transition-all border ${showUserMenu ? 'bg-white/10 border-[#00e5ff]/50' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                            >
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c3f5ff] to-[#00e5ff] flex items-center justify-center text-[#0c141b] font-black text-sm uppercase shadow-lg shadow-cyan-500/20">
                                    {user?.name?.charAt(0) ?? 'A'}
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-xs font-black text-white leading-none">{user?.name}</p>
                                    <p className="text-[9px] text-[#00e5ff] font-bold uppercase tracking-widest mt-1">Admin Panel</p>
                                </div>
                            </button>

                            {/* Dropdown PopUp Menu */}
                            {showUserMenu && (
                                <>
                                    <div className="fixed inset-0 z-[-1]" onClick={() => setShowUserMenu(false)}></div>
                                    <div className="absolute right-0 mt-3 w-64 bg-[#1a2228] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl p-2 animate-in fade-in zoom-in duration-200">
                                        <div className="space-y-1">
                                            <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl font-light">dashboard</span>
                                                Store Overview
                                            </Link>
                                            <a href="/account/address" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl font-light">account_circle</span>
                                                Profil & Alamat
                                            </a>
                                            <Link href="/buyer/marketplace" className="flex items-center gap-3 px-4 py-3 text-[#00e5ff] font-bold text-sm hover:bg-[#00e5ff]/10 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl font-light">storefront</span>
                                                Buka Marketplace
                                            </Link>
                                            <a href="/account/address" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl font-light">settings</span>
                                                Pengaturan Akun
                                            </a>
                                        </div>

                                        <div className="h-px bg-white/5 my-2 mx-2"></div>
                                        
                                        <button 
                                            onClick={() => router.post('/logout')}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 font-bold text-sm hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all"
                                        >
                                            <span className="material-symbols-outlined text-xl font-light">logout</span>
                                            Log Out Admin
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Content Canvas */}
                <div className="pt-28 px-8 pb-12">
                    {children}
                </div>
            </main>

            {/* BottomNavBar for Mobile */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0c141b]/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-around z-50">
                <Link href="/admin/dashboard" className={`flex flex-col items-center gap-1 ${isActive('/admin/dashboard') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/admin/dashboard') ? "'FILL' 1" : "" }}>dashboard</span>
                    <span className="text-[10px] font-bold">Home</span>
                </Link>
                <Link href="/buyer/marketplace" className="flex flex-col items-center gap-1 text-slate-500 hover:text-[#00e5ff]">
                    <span className="material-symbols-outlined">storefront</span>
                    <span className="text-[10px] font-bold">Market</span>
                </Link>
                <Link href="/admin/inventory" className={`flex flex-col items-center gap-1 ${isActive('/admin/inventory') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/admin/inventory') ? "'FILL' 1" : "" }}>database</span>
                    <span className="text-[10px] font-bold">Stock</span>
                </Link>
                <div className="relative -top-6">
                    <Link href="/admin/inventory" className="w-12 h-12 rounded-full bg-gradient-to-r from-[#c3f5ff] to-[#00e5ff] text-on-primary-container shadow-lg shadow-cyan-500/40 flex items-center justify-center">
                        <span className="material-symbols-outlined">add</span>
                    </Link>
                </div>
                <Link href="/orders" className={`flex flex-col items-center gap-1 ${isActive('/orders') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/orders') ? "'FILL' 1" : "" }}>shopping_cart</span>
                    <span className="text-[10px] font-bold">Orders</span>
                </Link>
            </nav>
        </div>
    );
}
