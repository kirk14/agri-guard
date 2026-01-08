import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('en');

    // Simple Translation Dictionary
    const dictionary = {
        en: {
            welcome: "Welcome, Farmer",
            weather: "Weather Alert",
            weatherDesc: "Heavy rain expected tomorrow.",
            scan: "Scan Plant",
            voice: "Ask Helper",
            map: "Farm Map",
            processing: "Analyzing...",
            micListening: "Listening...",
            micTap: "Tap to Speak",
            cameraTip: "Point at the sick leaf"
        },
        hi: {
            welcome: "स्वागत है, किसान",
            weather: "मौसम की चेतावनी",
            weatherDesc: "कल भारी बारिश की संभावना है।",
            scan: "पौधा स्कैन करें",
            voice: "सहायक से पूछें",
            map: "खेत का नक्शा",
            processing: "विश्लेषण हो रहा है...",
            micListening: "सुन रहा हूँ...",
            micTap: "बोलने के लिए दबाएं",
            cameraTip: "बीमार पत्ते की ओर इशारा करें"
        },
        bn: {
            welcome: "স্বাগতম, কিষাণ",
            weather: "আবহাওয়া সতর্কতা",
            weatherDesc: "আগামীকাল ভারী বৃষ্টির সম্ভাবনা।",
            scan: "গাছ স্ক্যান করুন",
            voice: "সহায়তাকারী",
            map: "খামারের মানচিত্র",
            processing: "বিশ্লেষণ করা হচ্ছে...",
            micListening: "শুনছি...",
            micTap: "কথা বলতে ট্যাপ করুন",
            cameraTip: "অসুস্থ পাতার দিকে ধরুন"
        }
    };

    const t = dictionary[lang];

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);