import React, { useEffect, useRef, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import CollectorLayout from '../layouts/collector-layout';
import { toast } from 'sonner';

export default function AddressSettings() {
    const { props }: any = usePage();
    const user = props.user || props.auth?.user;
    const mapRef = useRef<any>(null);
    const markerRef = useRef<any>(null);
    const [mapLoaded, setMapLoaded] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        address: user?.address || '',
        city: user?.city || '',
        state: user?.state || '',
        zip: user?.zip || '',
        country: user?.country || 'Indonesia',
    });

    useEffect(() => {
        const loadAssets = async () => {
            if (!document.getElementById('leaflet-css')) {
                const link = document.createElement('link');
                link.id = 'leaflet-css';
                link.rel = 'stylesheet';
                link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
                document.head.appendChild(link);
            }
            if (!document.getElementById('geocoder-css')) {
                const link = document.createElement('link');
                link.id = 'geocoder-css';
                link.rel = 'stylesheet';
                link.href = 'https://unpkg.com/leaflet-control-geocoder/dist/Control.Geocoder.css';
                document.head.appendChild(link);
            }

            if (!document.getElementById('leaflet-js')) {
                const script = document.createElement('script');
                script.id = 'leaflet-js';
                script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
                document.head.appendChild(script);
                await new Promise(resolve => script.onload = resolve);
            }
            if (!document.getElementById('geocoder-js')) {
                const script = document.createElement('script');
                script.id = 'geocoder-js';
                script.src = 'https://unpkg.com/leaflet-control-geocoder/dist/Control.Geocoder.js';
                document.head.appendChild(script);
                await new Promise(resolve => script.onload = resolve);
            }

            initMap();
        };

        loadAssets();

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

    const initMap = () => {
        if (typeof window === 'undefined' || !(window as any).L || mapRef.current) return;

        const L = (window as any).L;
        const defaultLat = -6.200000;
        const defaultLng = 106.816666;

        const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OSM'
        });

        const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{y}/{x}/{z}', {
            attribution: '© Esri'
        });

        mapRef.current = L.map('map-container', {
            center: [defaultLat, defaultLng],
            zoom: 13,
            layers: [streetLayer] // DEFAULT TERANG
        });

        const baseMaps = {
            "Peta Jalan": streetLayer,
            "Satelit": satelliteLayer
        };
        L.control.layers(baseMaps, null, { position: 'bottomright' }).addTo(mapRef.current);

        markerRef.current = L.marker([defaultLat, defaultLng], {
            draggable: true
        }).addTo(mapRef.current);

        const geocoder = (L.Control as any).geocoder({
            defaultMarkGeocode: false,
            placeholder: 'Cari Alamat...',
            collapsed: false,
            geocoder: (L.Control as any).Geocoder.photon({
                params: {
                    lang: 'id',
                    bbox: '94.75,-11.0,141.0,6.0'
                }
            })
        })
        .on('markgeocode', (e: any) => {
            const latlng = e.geocode.center;
            const displayName = e.geocode.name;
            const res = e.geocode.properties;

            mapRef.current.setView(latlng, 17);
            markerRef.current.setLatLng(latlng);
            
            setData(prev => ({
                ...prev,
                address: displayName,
                city: res.city || res.town || res.district || res.suburb || '',
                state: res.state || '',
                zip: res.postcode || '',
            }));
        })
        .addTo(mapRef.current);

        markerRef.current.on('dragend', async () => {
            const pos = markerRef.current.getLatLng();
            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.lat}&lon=${pos.lng}&addressdetails=1`);
                const result = await response.json();
                if (result) {
                    const res = result.address;
                    setData(prev => ({
                        ...prev,
                        address: result.display_name,
                        city: res.city || res.town || res.district || res.suburb || '',
                        state: res.state || '',
                        zip: res.postcode || '',
                    }));
                }
            } catch (e) {
                console.error('Reverse geocode error');
            }
        });

        setMapLoaded(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put('/account/address', {
            onSuccess: () => toast.success('Alamat berhasil disimpan!'),
            onError: () => toast.error('Cek kembali data Anda.'),
        });
    };

    return (
        <CollectorLayout>
            <Head title="Alamat Pengiriman - TCG ID" />

            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-8 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#00e5ff] flex items-center justify-center shadow-lg shadow-cyan-500/10">
                        <span className="material-symbols-outlined text-white text-2xl font-black italic">location_on</span>
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none underline decoration-[#00e5ff] decoration-4 underline-offset-4">Shipping Info.</h1>
                        <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.3em] mt-2">Logistik Marketplace Terintegrasi</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
                    {/* Form Panel - Clean White */}
                    <div className="xl:col-span-5 bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-slate-200">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Detail Alamat Lengkap</label>
                                <textarea
                                    value={data.address}
                                    onChange={(e) => setData('address', e.target.value)}
                                    rows={4}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-slate-800 focus:ring-2 focus:ring-[#00e5ff]/30 transition-all text-sm leading-relaxed placeholder:text-slate-300"
                                    placeholder="Jl. Nama Jalan, No Rumah, Patokan..."
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Kota</label>
                                    <input
                                        type="text"
                                        value={data.city}
                                        onChange={(e) => setData('city', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-slate-800 focus:ring-2 focus:ring-[#00e5ff]/30 transition-all text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Provinsi</label>
                                    <input
                                        type="text"
                                        value={data.state}
                                        onChange={(e) => setData('state', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-slate-800 focus:ring-2 focus:ring-[#00e5ff]/30 transition-all text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Kode Pos</label>
                                    <input
                                        type="text"
                                        value={data.zip}
                                        onChange={(e) => setData('zip', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-slate-800 focus:ring-2 focus:ring-[#00e5ff]/30 transition-all text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Negara</label>
                                    <input
                                        type="text"
                                        value={data.country}
                                        className="w-full bg-slate-100 border border-slate-200 rounded-2xl py-4 px-6 text-slate-400 text-sm italic"
                                        readOnly
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-5 bg-[#00e5ff] text-[#0c141b] font-black rounded-2xl uppercase tracking-widest shadow-lg shadow-cyan-500/20 hover:brightness-105 active:scale-95 transition-all disabled:opacity-50 text-xs"
                            >
                                Simpan Detail Alamat
                            </button>
                        </form>
                    </div>

                    {/* Map Panel */}
                    <div className="xl:col-span-7 relative min-h-[550px] bg-slate-100 border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl">
                        {!mapLoaded && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-[2000] backdrop-blur-sm">
                                <div className="w-10 h-10 border-2 border-slate-200 border-t-[#00e5ff] rounded-full animate-spin mb-4"></div>
                                <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Memuat Peta Terang...</div>
                            </div>
                        )}
                        <div id="map-container" className="absolute inset-0 z-0 h-full w-full"></div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .leaflet-control-geocoder {
                    border-radius: 12px !important;
                    border: 1px solid #e2e8f0 !important;
                    background: white !important;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important;
                    width: 320px !important;
                    margin-top: 20px !important;
                    margin-left: 20px !important;
                }
                .leaflet-control-geocoder-form input {
                    background: transparent !important;
                    color: #1e293b !important;
                    padding: 12px 15px !important;
                    font-size: 11px !important;
                    font-weight: 600;
                    width: 100% !important;
                }
                .leaflet-control-geocoder-results {
                    background: white !important;
                    border-top: 1px solid #f1f5f9 !important;
                }
                .leaflet-control-geocoder-result {
                    padding: 10px 15px !important;
                    color: #64748b !important;
                    font-size: 10px !important;
                    border-bottom: 1px solid #f8fafc !important;
                }
                .leaflet-control-geocoder-result:hover {
                    background: #f8fafc !important;
                    color: #00e5ff !important;
                }
                .leaflet-bar a {
                    background: white !important;
                    color: #1e293b !important;
                    border: 1px solid #e2e8f0 !important;
                }
                .leaflet-control-layers {
                    border-radius: 12px !important;
                    background: white !important;
                    color: #1e293b !important;
                    border: 1px solid #e2e8f0 !important;
                    font-size: 9px !important;
                    font-weight: 800;
                    text-transform: uppercase;
                    padding: 8px !important;
                }
            `}} />
        </CollectorLayout>
    );
}
