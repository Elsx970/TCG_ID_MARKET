import { Head, Link, usePage } from '@inertiajs/react';
import React from 'react';

const TiltCardHero = ({ src, defaultTransform, hoverTransform, zIndex, glow = false }: { src: string, defaultTransform: string, hoverTransform: string, zIndex: string, glow?: boolean }) => {
    const cardRef = React.useRef<HTMLDivElement>(null);
    const holoRef = React.useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current || !holoRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Memutar maksimal 20 derajat tergantung letak mouse
        const rotateX = ((y - centerY) / centerY) * -20; 
        const rotateY = ((x - centerX) / centerX) * 20;
        
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        
        // Efek cahaya hologram bergerak
        holoRef.current.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
        holoRef.current.style.opacity = '1';
    };

    const handleMouseLeave = () => {
        if (!cardRef.current || !holoRef.current) return;
        // Kembali normal
        cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        holoRef.current.style.opacity = '0';
    };

    return (
        <div className={`absolute w-44 md:w-56 aspect-[2.5/3.5] ${defaultTransform} ${hoverTransform} transition-all duration-500 ${zIndex} group`}>
            <div 
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`relative w-full h-full bg-black rounded-xl md:rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border ${glow ? 'border-amber-500/30' : 'border-white/10'} transition-transform duration-100 ease-out cursor-pointer group-hover:shadow-[0_40px_80px_rgba(245,158,11,0.2)]`}
                style={{ transformStyle: 'preserve-3d' }}
            >
                <img src={src} alt="Card" className="w-full h-full object-cover" />
                
                {/* 3D Holo Glare yang mengikuti Mouse */}
                <div 
                    ref={holoRef}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0)_70%)] opacity-0 transition-opacity duration-300 pointer-events-none mix-blend-overlay"
                    style={{ backgroundSize: '200% 200%' }}
                ></div>
            </div>
        </div>
    );
};

// Komponen Animasi: Muncul dari Bawah
const FadeInUp = ({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) => {
    const [isVisible, setVisible] = React.useState(false);
    const domRef = React.useRef<HTMLDivElement>(null);
    
    React.useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => entry.isIntersecting && setVisible(true));
        }, { threshold: 0.1 });
        if (domRef.current) observer.observe(domRef.current);
        return () => observer.disconnect();
    }, []);
    
    return (
        <div ref={domRef} className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

// Komponen Animasi: Melebar (Scale In)
const FadeInScale = ({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) => {
    const [isVisible, setVisible] = React.useState(false);
    const domRef = React.useRef<HTMLDivElement>(null);
    
    React.useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => entry.isIntersecting && setVisible(true));
        }, { threshold: 0.1 });
        if (domRef.current) observer.observe(domRef.current);
        return () => observer.disconnect();
    }, []);
    
    return (
        <div ref={domRef} className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

export default function Welcome() {
    const { props } = usePage();
    const auth: any = props.auth;
    const user = auth?.user;

    return (
        <div className="bg-[#05070a] text-slate-300 font-['Inter'] antialiased min-h-screen selection:bg-amber-400 selection:text-black overflow-x-hidden">
            <Head title="TCG ID - Surga Para Kolektor Kartu" />
            
            {/* Epic TCG Background Pattern */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                {/* Image Background */}
                <img 
                    src="https://i0.wp.com/www.qpmarketnetwork.com/wp-content/uploads/2025/01/Blog21-2.jpg?resize=1536%2C990&ssl=1" 
                    alt="Cards Background" 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 md:opacity-50"
                />
                {/* Gradient Mask for Readability (Diterangkan) */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#05070a]/50 via-[#05070a]/70 to-[#05070a]"></div>

                {/* Glowing Background Orbs */}
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/10 blur-[150px] animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/10 blur-[120px] animate-pulse" style={{ animationDuration: '6s' }}></div>
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 inset-x-0 h-20 z-50 bg-[#05070a]/90 backdrop-blur-xl border-b border-white/5 flex items-center transition-all duration-500 animate-[fadeIn_1s_ease-out]">
                <div className="max-w-[1400px] w-full mx-auto px-6 lg:px-12 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white font-black text-2xl tracking-widest font-serif uppercase">
                        <span className="material-symbols-outlined text-amber-500 text-3xl animate-[spin_10s_linear_infinite]">style</span>
                        TCG ID
                    </div>
                    
                    <div className="hidden md:flex items-center gap-8 text-sm font-bold tracking-widest uppercase text-slate-400">
                        <a href="#koleksi" className="hover:text-white transition-colors">Koleksi</a>
                        <Link href="/buyer/marketplace" className="hover:text-white transition-colors">Marketplace</Link>
                        <a href="#komunitas" className="hover:text-white transition-colors">Komunitas</a>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {!user ? (
                            <>
                                <Link href="/login" className="hidden md:block px-5 py-2.5 text-sm font-bold text-slate-300 hover:text-white uppercase tracking-widest transition-colors">Masuk</Link>
                                <Link href="/register" className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-black text-sm font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(245,158,11,0.3)]">Mulai Koleksi</Link>
                            </>
                        ) : (
                            <Link href="/buyer/dashboard" className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-black text-sm font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(245,158,11,0.3)]">Buka Binder</Link>
                        )}
                    </div>
                </div>
            </nav>

            <main className="relative z-10 pt-20">
                {/* Hero Section */}
                <section className="min-h-[85vh] flex items-center max-w-[1400px] mx-auto px-6 lg:px-12 py-20 relative">
                    <div className="grid lg:grid-cols-2 gap-16 items-center w-full z-10">
                        <div className="space-y-8">
                            <FadeInUp delay={100}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10">
                                    <span className="material-symbols-outlined text-amber-500 text-sm">stars</span>
                                    <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Marketplace Kartu #1</span>
                                </div>
                            </FadeInUp>
                            
                            <FadeInUp delay={300}>
                                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter uppercase relative">
                                    Surga Baru <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500 font-serif italic">
                                        Para Kolektor.
                                    </span>
                                </h1>
                            </FadeInUp>
                            
                            <FadeInUp delay={500}>
                                <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed">
                                    Temukan, tambah, dan pamerkan kartu favorit Anda. Bergabunglah dengan puluhan ribu penggemar TCG di seluruh Indonesia untuk membangun *deck* impian Anda.
                                </p>
                            </FadeInUp>
                            
                            <FadeInUp delay={700}>
                                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                                    <Link href="/buyer/marketplace" className="w-full sm:w-auto h-14 px-8 bg-white text-black flex items-center justify-center font-black uppercase tracking-widest rounded-full hover:bg-amber-100 transition-colors">
                                        Lihat Pasar
                                    </Link>
                                    {!user && (
                                        <Link href="/register" className="w-full sm:w-auto h-14 px-8 bg-transparent border border-white/20 text-white flex items-center justify-center font-bold uppercase tracking-widest rounded-full hover:bg-white/5 transition-colors">
                                            Bergabung
                                        </Link>
                                    )}
                                </div>
                            </FadeInUp>
                        </div>
                        
                        {/* 3D Floating Interactive Cards Showcase */}
                        <FadeInScale delay={800} className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex justify-center items-center mt-10 lg:mt-0 perspective-1000 group/showcase cursor-crosshair">
                            
                            {/* Yugioh: Blue-Eyes White Dragon */}
                            <TiltCardHero 
                                src="https://images.ygoprodeck.com/images/cards/89631139.jpg"
                                zIndex="z-10"
                                defaultTransform="transform -rotate-12 -translate-x-20 md:-translate-x-32"
                                hoverTransform="group-hover/showcase:-translate-y-6 group-hover/showcase:rotate-[-5deg] group-hover/showcase:-translate-x-28 md:group-hover/showcase:-translate-x-48"
                            />
                            
                            {/* MTG: Black Lotus */}
                            <TiltCardHero 
                                src="https://cards.scryfall.io/large/front/b/d/bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd.jpg"
                                zIndex="z-10"
                                defaultTransform="transform rotate-12 translate-x-20 md:translate-x-32"
                                hoverTransform="group-hover/showcase:-translate-y-6 group-hover/showcase:rotate-[5deg] group-hover/showcase:translate-x-28 md:group-hover/showcase:translate-x-48"
                            />

                            {/* Pokemon: Base Charizard (Center Focus) */}
                            <TiltCardHero 
                                src="https://images.pokemontcg.io/base1/4_hires.png"
                                zIndex="z-20"
                                glow={true}
                                defaultTransform="w-52 md:w-64 transform"
                                hoverTransform="group-hover/showcase:-translate-y-8 md:w-64"
                            />

                        </FadeInScale>
                    </div>
                </section>

                {/* Casual Stats / Community Banner */}
                <div className="border-y border-white/5 bg-white/[0.01]">
                    <div className="max-w-[1400px] mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5 text-center overflow-hidden">
                        <FadeInUp delay={100} className="px-4">
                            <span className="material-symbols-outlined text-4xl text-amber-500 mb-2">groups</span>
                            <div className="text-xl md:text-2xl font-black text-white mb-1">50 Ribu+</div>
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Kolektor Aktif</div>
                        </FadeInUp>
                        <FadeInUp delay={300} className="px-4">
                            <span className="material-symbols-outlined text-4xl text-orange-400 mb-2">auto_stories</span>
                            <div className="text-xl md:text-2xl font-black text-white mb-1">100 rb+</div>
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Kartu Terdaftar</div>
                        </FadeInUp>
                        <FadeInUp delay={500} className="px-4">
                            <span className="material-symbols-outlined text-4xl text-yellow-400 mb-2">verified</span>
                            <div className="text-xl md:text-2xl font-black text-white mb-1">Terjamin</div>
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Barang Asli</div>
                        </FadeInUp>
                        <FadeInUp delay={700} className="px-4">
                            <span className="material-symbols-outlined text-4xl text-emerald-400 mb-2">local_shipping</span>
                            <div className="text-xl md:text-2xl font-black text-white mb-1">Aman</div>
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Layanan Pengiriman</div>
                        </FadeInUp>
                    </div>
                </div>

                {/* Hobbyist Features Section */}
                <section id="koleksi" className="py-32 max-w-[1400px] mx-auto px-6 lg:px-12">
                    <FadeInUp className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase font-serif italic">Lintas Universe TCG.</h2>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Kami merancang platform ini dengan dedikasi tinggi terhadap seluruh ekosistem Trading Card Game. Apapun franchise Anda, markasnya ada di sini.
                        </p>
                    </FadeInUp>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FadeInUp delay={100} className="p-8 md:p-10 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
                            {/* Pokemon Umbreon VMAX Alt Art (Holy Grail) */}
                            <img src="https://images.pokemontcg.io/swsh7/215_hires.png" alt="Fitur 1" className="w-40 md:w-48 xl:w-56 aspect-[2.5/3.5] object-cover rounded-xl md:rounded-2xl mb-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] rotate-[-6deg] hover:rotate-[0deg] hover:scale-105 transition-all duration-500 cursor-pointer" />
                            <h3 className="text-2xl font-bold text-white mb-4">Lengkapi Deck Anda</h3>
                            <p className="text-slate-400 leading-relaxed">Beli kartu kepingan (single) One Piece, Pokemon, atau MTG dari seluruh Indonesia dengan cepat untuk menyempurnakan strategi bermain Anda.</p>
                        </FadeInUp>
                        
                        <FadeInUp delay={300} className="p-8 md:p-10 rounded-[2rem] bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/20 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col items-center text-center">
                            <div className="absolute top-0 right-0 w-60 h-60 bg-amber-500/20 blur-[80px] group-hover:bg-amber-400/30 transition-colors duration-500 pointer-events-none"></div>
                            <div className="relative z-10 mb-10 w-40 md:w-48 xl:w-56 aspect-[2.5/3.5]">
                                {/* Digimon Card Omnimon */}
                                <img src="https://en.digimoncard.com/images/cardlist/card/BT1-084.png" alt="Fitur 2" className="w-full h-full object-cover rounded-xl md:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] rotate-[-10deg] group-hover:rotate-[0deg] group-hover:scale-110 transition-all duration-700 ease-out bg-black/50 cursor-pointer" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4 relative z-20">Etalase Digital Virtual</h3>
                            <p className="text-slate-400 leading-relaxed relative z-20">Pamerkan kartu-kartu paling Anda banggakan di profil publik (baik itu Ghost Rare Yugioh atau SCR Digimon) agar bisa mempesona teman-teman sehobi.</p>
                        </FadeInUp>
                        
                        <FadeInUp delay={500} className="p-8 md:p-10 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
                            {/* Yugioh Dark Magician */}
                            <img src="https://images.ygoprodeck.com/images/cards/46986414.jpg" alt="Fitur 3" className="w-40 md:w-48 xl:w-56 aspect-[2.5/3.5] object-cover rounded-xl md:rounded-2xl mb-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] rotate-[6deg] hover:rotate-[0deg] hover:scale-105 transition-all duration-500 cursor-pointer" />
                            <h3 className="text-2xl font-bold text-white mb-4">Cari Kartu Langka</h3>
                            <p className="text-slate-400 leading-relaxed">Filter cerdas kami memungkinkan Anda mencari sub-varian spesifik seperti *Starlight*, *Ghost Rare*, atau *First Edition* langka lintas game.</p>
                        </FadeInUp>
                    </div>
                </section>

                {/* Fun CTA Component */}
                <FadeInScale>
                    <section id="komunitas" className="my-24 mx-6 lg:mx-auto max-w-[1400px] rounded-[3rem] border border-amber-500/20 relative overflow-hidden bg-gradient-to-b from-amber-500/10 to-[#020408]">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] pointer-events-none animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/20 blur-[150px] rounded-full pointer-events-none"></div>
                        <div className="py-24 max-w-[800px] mx-auto px-6 text-center relative z-10">
                            <span className="material-symbols-outlined text-6xl text-amber-400 mb-6 drop-shadow-[0_0_20px_rgba(251,191,36,0.8)]">workspace_premium</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter">Mulai Bangun Dinasti Anda.</h2>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                {!user ? (
                                    <Link href="/register" className="inline-flex justify-center items-center gap-3 h-14 md:h-16 px-10 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black uppercase tracking-widest rounded-full hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-[0_15px_30px_rgba(245,158,11,0.4)]">
                                        Gabung Sekarang! <span className="material-symbols-outlined font-black">sports_esports</span>
                                    </Link>
                                ) : (
                                    <Link href="/buyer/dashboard" className="inline-flex justify-center items-center gap-3 h-14 md:h-16 px-10 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black uppercase tracking-widest rounded-full hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-[0_15px_30px_rgba(245,158,11,0.4)]">
                                        Buka Koleksi <span className="material-symbols-outlined font-black">inventory_2</span>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </section>
                </FadeInScale>

                {/* Footer */}
                <footer className="border-t border-white/5 py-8 md:py-12 px-6">
                    <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2 text-white/50 font-black text-xl tracking-widest font-serif">
                            <span className="material-symbols-outlined">style</span>
                            TCG ID
                        </div>
                        <div className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-600">
                            Pusat Komunitas TCG Indonesia.
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
