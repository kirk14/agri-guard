import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Scan, Mic, Map } from 'lucide-react';

const NavBar = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed bottom-0 w-full bg-white border-t-2 border-green-100 p-2 pb-6 flex justify-around items-center z-50 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">

            {/* Home Tab */}
            <Link to="/" className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${isActive('/') ? "text-green-700 -translate-y-2" : "text-gray-400"}`}>
                <Home size={24} strokeWidth={isActive('/') ? 3 : 2} />
                <span className="text-[10px] font-bold">Home</span>
            </Link>

            {/* Map Tab */}
            <Link to="/map" className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${isActive('/map') ? "text-orange-600 -translate-y-2" : "text-gray-400"}`}>
                <Map size={24} strokeWidth={isActive('/map') ? 3 : 2} />
                <span className="text-[10px] font-bold">Map</span>
            </Link>

            {/* The Big Scanner Button (Center) */}
            <Link to="/scan" className="relative -top-8 bg-green-600 p-5 rounded-[2rem] border-[6px] border-white shadow-xl text-white active:scale-90 transition-transform">
                <Scan size={32} />
            </Link>

            {/* Voice Tab */}
            <Link to="/voice" className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${isActive('/voice') ? "text-orange-600 -translate-y-2" : "text-gray-400"}`}>
                <Mic size={24} strokeWidth={isActive('/voice') ? 3 : 2} />
                <span className="text-[10px] font-bold">Voice</span>
            </Link>

            {/* Profile Placeholder (Just for balance) */}
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200"></div>
        </nav>
    );
};
export default NavBar;