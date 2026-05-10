import React, { PropsWithChildren, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

export default function CollectorLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage();
    const auth: any = props.auth;
    const isAdmin = auth?.user?.is_admin;
    const user = auth?.user;

    const [showUserMenu, setShowUserMenu] = useState(false);

    const isActive = (path: string) => url === path;

    return (
        <div className="bg-[#0c141b] text-[#f8f9fa] font-['Inter'] antialiased min-h-screen">
            {/* Top Navigation Bar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0c141b]/80 backdrop-blur-xl shadow-2xl shadow-[#00e5ff]/5 border-b border-white/5">
                <div className="flex justify-between items-center w-full px-6 py-3 max-w-[1920px] mx-auto text-white">
                    <div className="text-xl font-black tracking-tighter text-[#c3f5ff] uppercase flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#00e5ff] rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#0c141b] text-xl font-black">token</span>
                        </div>
                        TCG ID
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/buyer/marketplace" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isActive('/buyer/marketplace') ? 'text-[#00e5ff]' : 'text-slate-400 hover:text-white'}`}>Marketplace</Link>
                        <Link href="/buyer/dashboard" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isActive('/buyer/dashboard') ? 'text-[#00e5ff]' : 'text-slate-400 hover:text-white'}`}>Portofolio</Link>
                        <Link href="/buyer/marketplace" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isActive('/buyer/marketplace') && !url.includes('/product/') ? 'text-[#00e5ff]' : 'text-slate-400 hover:text-white'}`}>Komunitas</Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 transition-all rounded-full">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                        
                        {isAdmin && (
                            <Link href="/admin/dashboard" className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-[#00e5ff]/10 border border-[#00e5ff]/30 rounded-full text-[#00e5ff] hover:bg-[#00e5ff]/20 transition-all">
                                <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
                                <span className="text-[10px] font-black uppercase tracking-wider">Seller Mode</span>
                            </Link>
                        )}

                        {/* User Profile PopUp Trigger */}
                        <div className="relative">
                            {user ? (
                                <button 
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className={`flex items-center gap-3 p-1 pr-3 rounded-full transition-all border ${showUserMenu ? 'bg-white/10 border-[#00e5ff]/50' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c3f5ff] to-[#00e5ff] flex items-center justify-center text-[#0c141b] font-black text-xs uppercase shadow-lg shadow-cyan-500/20">
                                        {user?.name?.charAt(0) ?? 'U'}
                                    </div>
                                    <span className="material-symbols-outlined text-slate-400 text-sm transition-transform duration-300" style={{ transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0)' }}>expand_more</span>
                                </button>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Link href="/login" className="px-4 py-2 text-xs font-bold text-slate-300 hover:text-white uppercase tracking-widest transition-colors">Masuk</Link>
                                    <Link href="/register" className="px-5 py-2 bg-[#00e5ff] text-[#0c141b] text-xs font-bold uppercase tracking-widest rounded-full shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all">Daftar</Link>
                                </div>
                            )}

                            {/* Dropdown PopUp Menu */}
                            {showUserMenu && user && (
                                <>
                                    <div className="fixed inset-0 z-[-1]" onClick={() => setShowUserMenu(false)}></div>
                                    <div className="absolute right-0 mt-3 w-72 bg-[#1a2228] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl p-2 animate-in fade-in zoom-in duration-200 z-50">
                                        <div className="p-4 border-b border-white/5 flex items-center gap-4 mb-2">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c3f5ff] to-[#00e5ff] flex items-center justify-center text-[#0c141b] font-black text-xl uppercase">
                                                {user?.name?.charAt(0) ?? 'U'}
                                            </div>
                                            <div>
                                                <div className="font-black text-white leading-tight">{user?.name}</div>
                                                <div className="text-[10px] text-[#00e5ff] font-bold uppercase tracking-widest mt-0.5">Premium Collector</div>
                                            </div>
                                        </div>
                                        
                                        <div className="space-y-1">
                                            <Link href="/buyer/dashboard" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl">database</span>
                                                My Collection
                                            </Link>
                                            <Link href="/cart" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl">shopping_cart</span>
                                                Keranjang
                                            </Link>
                                            <Link href="/orders" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl">receipt_long</span>
                                                Order History
                                            </Link>
                                            <a href="/account/address" className="flex items-center gap-3 px-4 py-3 text-slate-400 font-bold text-sm hover:text-white hover:bg-white/5 rounded-xl transition-all">
                                                <span className="material-symbols-outlined text-xl">settings</span>
                                                Account Settings
                                            </a>
                                        </div>

                                        <div className="h-px bg-white/5 my-2"></div>
                                        
                                        <button 
                                            onClick={() => router.post('/logout')}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 font-bold text-sm hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all"
                                        >
                                            <span className="material-symbols-outlined text-xl">logout</span>
                                            Sign Out
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Side Navigation (Visible on Large Screens) */}
            <aside className="h-screen w-64 fixed left-0 top-0 hidden lg:flex flex-col bg-[#0c141b] shadow-[10px_0_30px_rgba(0,0,0,0.5)] pt-20 z-40 border-r border-white/5">
                <div className="px-6 mb-8 pt-4">
                    <div className="text-lg font-bold text-[#c3f5ff]">{user ? 'The Vault' : 'Welcome'}</div>
                    <div className="text-xs text-slate-500">{user ? 'Elite Collector Status' : 'Guest Access'}</div>
                </div>
                
                <nav className="flex flex-col space-y-2 flex-grow">
                    <Link 
                        href="/buyer/marketplace" 
                        className={`px-4 py-3 ml-2 rounded-l-lg flex items-center gap-3 transition-all duration-300 ${
                            isActive('/buyer/marketplace') 
                            ? 'bg-gradient-to-r from-[#00e5ff]/20 to-transparent text-[#00e5ff] border-l-4 border-[#00e5ff]' 
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                        }`}
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/buyer/marketplace') ? "'FILL' 1" : "" }}>storefront</span>
                        <span className="font-semibold text-sm">Marketplace</span>
                    </Link>
                    
                    {user && (
                        <>
                            <Link 
                                href="/buyer/dashboard" 
                                className={`px-6 py-3 transition-all duration-300 flex items-center gap-3 ${
                                    isActive('/buyer/dashboard') 
                                    ? 'bg-gradient-to-r from-[#00e5ff]/20 to-transparent text-[#00e5ff] border-l-4 border-[#00e5ff]' 
                                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                }`}
                            >
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/buyer/dashboard') ? "'FILL' 1" : "" }}>database</span>
                                <span className="font-semibold text-sm">My Collection</span>
                            </Link>

                            <Link 
                                href="/cart" 
                                className={`px-6 py-3 transition-all duration-300 flex items-center gap-3 ${
                                    isActive('/cart') 
                                    ? 'bg-gradient-to-r from-[#00e5ff]/20 to-transparent text-[#00e5ff] border-l-4 border-[#00e5ff]' 
                                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                }`}
                            >
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/cart') ? "'FILL' 1" : "" }}>shopping_cart</span>
                                <span className="font-semibold text-sm">Cart</span>
                            </Link>

                            <Link 
                                href="/orders" 
                                className={`px-6 py-3 transition-all duration-300 flex items-center gap-3 ${
                                    isActive('/orders') 
                                    ? 'bg-gradient-to-r from-[#00e5ff]/20 to-transparent text-[#00e5ff] border-l-4 border-[#00e5ff]' 
                                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                }`}
                            >
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/orders') ? "'FILL' 1" : "" }}>package_2</span>
                                <span className="font-semibold text-sm">Orders</span>
                            </Link>

                            <Link 
                                href="/account/address" 
                                className={`px-6 py-3 transition-all duration-300 flex items-center gap-3 ${
                                    isActive('/account/address') 
                                    ? 'bg-gradient-to-r from-[#00e5ff]/20 to-transparent text-[#00e5ff] border-l-4 border-[#00e5ff]' 
                                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                }`}
                            >
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/account/address') ? "'FILL' 1" : "" }}>settings</span>
                                <span className="font-semibold text-sm">Settings</span>
                            </Link>
                        </>
                    )}

                    {isAdmin && (
                        <>
                            <div className="h-px bg-white/5 mx-6 my-4"></div>
                            <div className="px-6 mb-2 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Seller Suite</div>
                            <Link 
                                href="/admin/dashboard" 
                                className={`px-6 py-3 transition-all duration-300 flex items-center gap-3 ${
                                    url.startsWith('/admin/dashboard') && !url.includes('buyer')
                                    ? 'bg-gradient-to-r from-[#00e5ff]/20 to-transparent text-[#00e5ff] border-l-4 border-[#00e5ff]' 
                                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                }`}
                            >
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: (url.startsWith('/admin/dashboard') && !url.includes('buyer')) ? "'FILL' 1" : "" }}>dashboard</span>
                                <span className="font-semibold text-sm">Seller Panel</span>
                            </Link>
                        </>
                    )}
                </nav>
                
                <div className="mt-auto p-4 flex flex-col gap-2">
                    <div className="h-px bg-white/10 my-2"></div>
                    <Link href="/account/address" className="text-slate-500 px-6 py-3 hover:text-slate-200 hover:bg-white/5 transition-all flex items-center gap-3">
                        <span className="material-symbols-outlined">help_outline</span>
                        <span className="font-semibold text-sm">Support</span>
                    </Link>
                    {user && (
                        <button onClick={() => router.post('/logout')} className="w-full text-red-400 px-6 py-3 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all flex items-center gap-3">
                            <span className="material-symbols-outlined">logout</span>
                            <span className="font-semibold text-sm">Log Out</span>
                        </button>
                    )}
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="lg:ml-64 pt-24 pb-20 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen">
                {children}
            </main>

            {/* BottomNavBar for Mobile */}
            <nav className="fixed bottom-0 left-0 right-0 bg-[#0c141b]/95 backdrop-blur-md lg:hidden flex justify-around items-center h-16 z-50 border-t border-white/5">
                <Link href="/buyer/marketplace" className={`flex flex-col items-center gap-1 ${isActive('/buyer/marketplace') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/buyer/marketplace') ? "'FILL' 1" : "" }}>storefront</span>
                    <span className="text-[10px] font-bold">Market</span>
                </Link>
                {user && (
                    <>
                        <Link href="/buyer/dashboard" className={`flex flex-col items-center gap-1 ${isActive('/buyer/dashboard') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/buyer/dashboard') ? "'FILL' 1" : "" }}>database</span>
                            <span className="text-[10px] font-bold">Vault</span>
                        </Link>
                        <Link href="/cart" className={`flex flex-col items-center gap-1 ${isActive('/cart') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/cart') ? "'FILL' 1" : "" }}>shopping_cart</span>
                            <span className="text-[10px] font-bold">Cart</span>
                        </Link>
                    </>
                )}
                {isAdmin ? (
                    <Link href="/admin/dashboard" className="flex flex-col items-center gap-1 text-slate-500">
                        <span className="material-symbols-outlined">switch_account</span>
                        <span className="text-[10px] font-bold">Seller</span>
                    </Link>
                ) : user ? (
                    <Link href="/account/address" className={`flex flex-col items-center gap-1 ${isActive('/account/address') ? 'text-[#00e5ff]' : 'text-slate-500'}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/account/address') ? "'FILL' 1" : "" }}>account_circle</span>
                        <span className="text-[10px] font-bold">Profile</span>
                    </Link>
                ) : (
                    <Link href="/login" className="flex flex-col items-center gap-1 text-slate-500">
                        <span className="material-symbols-outlined">login</span>
                        <span className="text-[10px] font-bold">Login</span>
                    </Link>
                )}
            </nav>
        </div>
    );
}
