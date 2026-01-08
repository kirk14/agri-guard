import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CloudRain, Globe } from 'lucide-react';

const Home = () => {
    const { t, lang, setLang } = useLanguage();

    const cycleLang = () => {
        if (lang === 'en') setLang('hi');
        else if (lang === 'hi') setLang('bn');
        else setLang('en');
    };

    return (
        <div className="p-6 pt-12 flex flex-col gap-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-green-900 tracking-tight">AgriGuard</h1>
                    <p className="text-gray-500 font-medium">{t.welcome}</p>
                </div>
                <button onClick={cycleLang} className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-bold flex items-center gap-2 active:scale-95 transition-transform">
                    <Globe size={18} />
                    {lang.toUpperCase()}
                </button>
            </div>

            {/* Weather Widget (Funky Card) */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                <CloudRain className="absolute -right-4 -top-4 text-white opacity-20 w-32 h-32" />
                <div className="relative z-10">
                    <h2 className="text-lg font-bold opacity-90">{t.weather}</h2>
                    <p className="text-2xl font-black mt-2">24°C</p>
                    <p className="mt-1 font-medium">{t.weatherDesc}</p>
                </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-orange-50 p-6 rounded-3xl border-2 border-orange-100 flex flex-col justify-between h-40">
                    <span className="text-4xl">🌾</span>
                    <span className="font-bold text-orange-900">Crop Health</span>
                </div>
                <div className="bg-green-50 p-6 rounded-3xl border-2 border-green-100 flex flex-col justify-between h-40">
                    <span className="text-4xl">💊</span>
                    <span className="font-bold text-green-900">Medicines</span>
                </div>
            </div>
        </div>
    );
};

export default Home;