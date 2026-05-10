import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="bg-[#05070a] text-slate-300 font-['Inter'] antialiased min-h-screen selection:bg-amber-400 selection:text-black overflow-x-hidden flex flex-col items-center justify-center p-6 md:p-10 relative">
            
            {/* Epic TCG Background Pattern */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <img 
                    src="https://i0.wp.com/www.qpmarketnetwork.com/wp-content/uploads/2025/01/Blog21-2.jpg?resize=1536%2C990&ssl=1" 
                    alt="Cards Background" 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 md:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#05070a]/50 via-[#05070a]/80 to-[#05070a]"></div>

                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/10 blur-[150px] animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/10 blur-[120px] animate-pulse" style={{ animationDuration: '6s' }}></div>
            </div>

            <div className="w-full max-w-md relative z-10">
                <div className="flex flex-col gap-8 bg-black/40 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[2rem] shadow-2xl">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={home()}
                            className="flex items-center gap-2 text-white font-black text-3xl tracking-widest font-serif uppercase hover:scale-105 transition-transform"
                        >
                            <span className="material-symbols-outlined text-amber-500 text-4xl">style</span>
                            TCG ID
                        </Link>

                        <div className="space-y-2 text-center mt-2">
                            <h1 className="text-2xl font-black text-white uppercase tracking-wider">{title}</h1>
                            <p className="text-sm text-slate-400">
                                {description}
                            </p>
                        </div>
                    </div>
                    
                    {/* The form children */}
                    <div className="dark">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
