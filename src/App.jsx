import React, { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Home, Scan, Mic, Map, Camera, CloudRain, Globe, X, Check, Sun, Cloud, RefreshCw, ArrowUp, ArrowDown, Clock } from 'lucide-react';

// --- MAP IMPORTS ---
import { MapContainer, TileLayer, Marker, Popup, Circle, LayersControl, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// --- CONFIGURATION ---
// ⚠️ PASTE YOUR API KEY HERE
const API_KEY = "PASTE_YOUR_API_KEY_HERE";
const genAI = new GoogleGenerativeAI(API_KEY);

// Default to Kolkata/Kharagpur region
const DEFAULT_LOCATION = [22.5726, 88.3639];

function App() {
  const [page, setPage] = useState('home');
  const [lang, setLang] = useState('en');

  const content = {
    en: { welcome: "Welcome, Farmer", scan: "Scan", voice: "Voice", map: "Farm Map", weather: "Weather", rain: "Rain", clear: "Clear", high: "H", low: "L" },
    hi: { welcome: "स्वागत है, किसान", scan: "स्कैन", voice: "आवाज़", map: "नक्शा", weather: "मौसम", rain: "बारिश", clear: "साफ", high: "अधिक", low: "कम" },
    bn: { welcome: "স্বাগতম, কিষাণ", scan: "স্ক্যান", voice: "ভয়েস", map: "মানচিত্র", weather: "আবহাওয়া", rain: "বৃষ্টি", clear: "পরিষ্কার", high: "সর্বোচ্চ", low: "সর্বনিম্ন" }
  };
  const t = content[lang];

  // --- PAGE 1: HOME (With High/Low & Date) ---
  const HomePage = () => {
    // Added 'high' and 'low' to state
    const [weather, setWeather] = useState({ temp: '--', high: '--', low: '--', code: 0, desc: 'Locating...' });
    const [time, setTime] = useState(new Date());
    const [loadingWeather, setLoadingWeather] = useState(false);

    // Live Clock
    useEffect(() => {
      const timer = setInterval(() => setTime(new Date()), 1000);
      return () => clearInterval(timer);
    }, []);

    useEffect(() => { getLocationAndFetch(); }, []);

    const getLocationAndFetch = () => {
      setLoadingWeather(true);
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
          fetchWeather(pos.coords.latitude, pos.coords.longitude);
        }, (err) => {
          fetchWeather(DEFAULT_LOCATION[0], DEFAULT_LOCATION[1]);
        }, { enableHighAccuracy: true });
      } else {
        fetchWeather(DEFAULT_LOCATION[0], DEFAULT_LOCATION[1]);
      }
    };

    const fetchWeather = async (lat, lon) => {
      try {
        // 🌍 UPDATED API: Now fetching daily Max & Min as well
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;

        const response = await fetch(url);
        const data = await response.json();

        const code = data.current.weather_code;
        let desc = "Clear";
        if (code >= 1 && code <= 3) desc = "Cloudy";
        if (code >= 45 && code <= 48) desc = "Foggy";
        if (code >= 51 && code <= 67) desc = "Rainy";
        if (code >= 95) desc = "Stormy";

        setWeather({
          temp: Math.round(data.current.temperature_2m),
          // Fetching High/Low from the 'daily' array (Index 0 is today)
          high: Math.round(data.daily.temperature_2m_max[0]),
          low: Math.round(data.daily.temperature_2m_min[0]),
          code: code,
          desc: desc
        });
      } catch (e) {
        setWeather({ temp: '--', high: '--', low: '--', code: 0, desc: 'Offline' });
      }
      setLoadingWeather(false);
    };

    return (
      <div className="p-6 pt-12 flex flex-col gap-6 animate-fade-in pb-32">
        {/* Header: Date & Time */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black text-green-900 tracking-tight">AgriGuard</h1>
            <div className="flex flex-col mt-1">
              <span className="text-gray-500 font-bold text-sm uppercase tracking-wide">
                {time.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })}
              </span>
              <span className="text-green-700 font-bold text-2xl flex items-center gap-1">
                <Clock size={20} className="mb-0.5" />
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
          <button onClick={() => setLang(l => l === 'en' ? 'hi' : l === 'hi' ? 'bn' : 'en')} className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-bold flex items-center gap-2 border border-orange-200 active:scale-95 transition-transform">
            <Globe size={18} /> {lang.toUpperCase()}
          </button>
        </div>

        {/* Enhanced Weather Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden transition-all">
          <button onClick={getLocationAndFetch} className="absolute top-4 right-4 z-20 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <RefreshCw size={18} className={loadingWeather ? "animate-spin" : ""} />
          </button>

          {/* Background Icon */}
          {weather.code >= 50 ? (<CloudRain className="absolute -right-4 -top-4 text-white opacity-20 w-32 h-32" />) : weather.code <= 3 ? (<Sun className="absolute -right-4 -top-4 text-yellow-300 opacity-20 w-32 h-32" />) : (<Cloud className="absolute -right-4 -top-4 text-white opacity-20 w-32 h-32" />)}

          <div className="relative z-10">
            <div className="flex items-center gap-2 opacity-80 mb-1">
              <span className="uppercase font-bold tracking-wider text-xs">{t.weather}</span>
            </div>

            {/* Main Temp */}
            <div className="flex items-end gap-2">
              <p className="text-6xl font-black tracking-tighter">{weather.temp}°</p>
              <p className="text-xl font-medium mb-2 opacity-90">{weather.desc}</p>
            </div>

            {/* High / Low Section */}
            <div className="flex items-center gap-4 mt-4 bg-white/10 w-fit px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-1">
                <ArrowUp size={16} className="text-orange-200" />
                <span className="font-bold">{t.high}: {weather.high}°</span>
              </div>
              <div className="w-[1px] h-4 bg-white/30"></div>
              <div className="flex items-center gap-1">
                <ArrowDown size={16} className="text-blue-200" />
                <span className="font-bold">{t.low}: {weather.low}°</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="bg-green-50 p-6 rounded-3xl border-2 border-green-100 h-32 flex flex-col justify-end"><span className="text-2xl">🌱</span><span className="font-bold text-green-900 mt-2">My Crops</span></div>
          <div className="bg-orange-50 p-6 rounded-3xl border-2 border-orange-100 h-32 flex flex-col justify-end"><span className="text-2xl">💊</span><span className="font-bold text-orange-900 mt-2">Meds</span></div>
        </div>
      </div>
    );
  };

  // --- PAGE 2: MAP (Keep existing) ---
  const MapPage = () => {
    const [position, setPosition] = useState(DEFAULT_LOCATION);
    const [isLocating, setIsLocating] = useState(true);
    const [riskData, setRiskData] = useState({ level: 'LOADING', color: 'gray', reason: 'Consulting AI...' });
    const RecenterMap = ({ lat, lng }) => { const map = useMap(); useEffect(() => { map.flyTo([lat, lng], 18); }, [lat, lng]); return null; };

    useEffect(() => {
      if (!navigator.geolocation) return;
      const watchId = navigator.geolocation.watchPosition((pos) => { setPosition([pos.coords.latitude, pos.coords.longitude]); setIsLocating(false); }, (err) => { }, { enableHighAccuracy: true });
      return () => navigator.geolocation.clearWatch(watchId);
    }, []);
    useEffect(() => { checkPestRisk(position[0], position[1]); }, [position]);
    const checkPestRisk = async (lat, lng) => {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `I am a farmer at ${lat}, ${lng}. Assess 'Pest Risk Level'. Return JSON: {"level": "HIGH", "reason": "High humidity."}`;
        const result = await model.generateContent(prompt);
        const data = JSON.parse(result.response.text().replace(/```json|```/g, '').trim());
        setRiskData({ level: data.level, color: data.level === 'HIGH' ? 'red' : data.level === 'MEDIUM' ? 'orange' : 'green', reason: data.reason });
      } catch (error) { setRiskData({ level: 'UNKNOWN', color: 'gray', reason: 'Offline' }); }
    };
    return (
      <div className="h-screen w-full relative z-0">
        <MapContainer center={position} zoom={18} style={{ height: "100%", width: "100%" }} zoomControl={false}>
          <RecenterMap lat={position[0]} lng={position[1]} />
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="Satellite"><TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" attribution='&copy; Esri' /></LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Road"><TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OSM' /></LayersControl.BaseLayer>
            <LayersControl.Overlay checked name="Gemini Risk"><Circle center={[position[0] + 0.0003, position[1] + 0.0003]} pathOptions={{ color: riskData.color, fillColor: riskData.color, fillOpacity: 0.4 }} radius={50}><Popup><strong style={{ color: riskData.color }}>{riskData.level} RISK</strong><br />{riskData.reason}</Popup></Circle></LayersControl.Overlay>
          </LayersControl>
          <Marker position={position}><Popup>You</Popup></Marker>
        </MapContainer>
        <div className="absolute top-6 left-6 z-[400] bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg border border-green-200 flex flex-col gap-1">
          <div className="flex items-center gap-2">{isLocating ? <div className="animate-spin h-3 w-3 border-b-2 border-green-700 rounded-full"></div> : <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span>}<span className="text-xs font-bold text-green-900">{isLocating ? "Locating..." : "GPS Active"}</span></div>
          <div className="text-[10px] text-gray-500 border-t border-gray-200 pt-1 mt-1">Gemini: {riskData.level}</div>
        </div>
      </div>
    );
  };

  // --- PAGE 3: SCANNER (Keep existing) ---
  const ScannerPage = () => {
    const webcamRef = useRef(null);
    const [imgSrc, setImgSrc] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const capture = useCallback(() => setImgSrc(webcamRef.current.getScreenshot()), [webcamRef]);
    const analyzeImage = async () => {
      setLoading(true);
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const base64Data = imgSrc.split(',')[1];
        const imagePart = { inlineData: { data: base64Data, mimeType: "image/jpeg" } };
        const prompt = "Identify plant health issue. Short answer. 1 organic cure.";
        const result = await model.generateContent([prompt, imagePart]);
        setResult(result.response.text());
      } catch (error) { setResult("Check API Key."); }
      setLoading(false);
    };
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center relative z-50">
        <button onClick={() => setPage('home')} className="absolute top-6 right-6 z-50 bg-white/20 p-2 rounded-full text-white"><X size={24} /></button>
        <div className="relative w-full h-full flex items-center justify-center bg-black">
          {imgSrc ? (<img src={imgSrc} alt="captured" className="w-full h-full object-cover" />) : (
            <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" videoConstraints={{ facingMode: "environment" }} className="w-full h-full object-cover" />
          )}
        </div>
        {result && <div className="absolute bottom-32 left-4 right-4 bg-white p-6 rounded-3xl shadow-2xl z-50 border-2 border-green-500"><p className="font-bold">{result}</p><button onClick={() => { setImgSrc(null); setResult(null); }} className="mt-4 w-full bg-green-600 text-white font-bold py-3 rounded-xl">Scan Again</button></div>}
        {!result && <div className="absolute bottom-32 flex gap-6 items-center z-50">{imgSrc ? <button onClick={analyzeImage} className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-lg">{loading ? "..." : "Analyze"}</button> : <button onClick={capture} className="w-20 h-20 bg-white rounded-full border-4 border-gray-300 shadow-xl flex items-center justify-center"><div className="w-16 h-16 bg-white border-2 border-black rounded-full"></div></button>}</div>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 pb-24">
      {page === 'home' && <HomePage />}
      {page === 'scan' && <ScannerPage />}
      {page === 'voice' && <div className="p-10 text-center font-bold text-gray-400 mt-20">Voice Helper Coming Soon...</div>}
      {page === 'map' && <MapPage />}
      <nav className="fixed bottom-0 w-full bg-white border-t-2 border-green-50 p-2 pb-6 flex justify-around items-center z-40 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <button onClick={() => setPage('home')} className={`flex flex-col items-center gap-1 p-2 ${page === 'home' ? "text-green-700 -translate-y-1" : "text-gray-400"}`}><Home size={24} /><span className="text-[10px] font-bold">Home</span></button>
        <button onClick={() => setPage('map')} className={`flex flex-col items-center gap-1 p-2 ${page === 'map' ? "text-orange-600 -translate-y-1" : "text-gray-400"}`}><Map size={24} /><span className="text-[10px] font-bold">{t.map}</span></button>
        <button onClick={() => setPage('scan')} className="relative -top-8 bg-green-600 p-5 rounded-[2rem] border-[6px] border-white shadow-xl text-white active:scale-95 transition-transform"><Scan size={32} /></button>
        <button onClick={() => setPage('voice')} className={`flex flex-col items-center gap-1 p-2 ${page === 'voice' ? "text-orange-600" : "text-gray-400"}`}><Mic size={24} /><span className="text-[10px] font-bold">{t.voice}</span></button>
      </nav>
    </div>
  );
}

export default App;