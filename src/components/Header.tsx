import { useApp } from '../context/AppContext';
import { Search, Shield, ShieldAlert } from 'lucide-react';

interface HeaderProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

export const Header = ({ searchTerm, setSearchTerm }: HeaderProps) => {
    const { isAdminMode, toggleAdminMode } = useApp();

    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Suche Apartment oder Bewohner..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleAdminMode}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isAdminMode
                            ? 'bg-red-100 text-red-700 hover:bg-red-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                >
                    {isAdminMode ? <ShieldAlert className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
                    <span className="font-medium">{isAdminMode ? 'Verwaltungs-Modus AN' : 'Verwaltungs-Modus AUS'}</span>
                </button>
            </div>
        </header>
    );
};
