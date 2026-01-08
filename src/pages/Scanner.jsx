import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Camera } from 'lucide-react';

const Scanner = () => {
    const { t } = useLanguage();

    return (
        <div className="h-screen flex flex-col bg-black relative">
            {/* Camera Feed Placeholder */}
            <div className="flex-1 bg-gray-800 flex items-center justify-center relative">
                <p className="text-white opacity-50 font-bold">{t.processing}</p>

                {/* Viewfinder Brackets */}
                <div className="absolute w-64 h-64 border-2 border-white/30 rounded-3xl">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-400 rounded-tl-xl"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-400 rounded-tr-xl"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-400 rounded-bl-xl"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-400 rounded-br-xl"></div>
                </div>
            </div>

            {/* Floating Tip */}
            <div className="absolute top-8 left-0 right-0 flex justify-center">
                <span className="bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium">
                    {t.cameraTip}
                </span>
            </div>

            {/* Controls */}
            <div className="h-32 bg-white rounded-t-3xl flex items-center justify-center pb-6">
                <button className="w-20 h-20 bg-green-600 rounded-full border-4 border-green-200 shadow-xl active:scale-95 transition-transform flex items-center justify-center">
                    <Camera className="text-white w-8 h-8" />
                </button>
            </div>
        </div>
    );
};
export default Scanner;