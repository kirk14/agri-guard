import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mic, Volume2 } from 'lucide-react';

const VoiceHelper = () => {
    const { t } = useLanguage();
    const [isListening, setIsListening] = useState(false);

    return (
        <div className="h-screen bg-white flex flex-col p-6 pt-12 items-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">{t.voice}</h2>

            {/* Chat Bubble (Gemini Response) */}
            <div className="w-full bg-orange-50 p-6 rounded-tr-3xl rounded-br-3xl rounded-bl-3xl mb-12 relative shadow-sm border border-orange-100">
                <p className="text-gray-700 font-medium leading-relaxed">
                    "Based on your photo, that looks like Powdery Mildew. It's going to rain, so use organic sulfur spray."
                </p>
                <div className="absolute -top-3 -left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-md font-bold">GEMINI AI</div>
            </div>

            {/* Mic Button */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
                <button
                    onClick={() => setIsListening(!isListening)}
                    className={`w-32 h-32 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${isListening ? 'bg-red-500 animate-pulse' : 'bg-green-600'}`}
                >
                    <Mic className="w-12 h-12 text-white" />
                </button>
                <p className="text-gray-400 font-bold tracking-wide uppercase text-sm">
                    {isListening ? t.micListening : t.micTap}
                </p>
            </div>
        </div>
    );
};
export default VoiceHelper;