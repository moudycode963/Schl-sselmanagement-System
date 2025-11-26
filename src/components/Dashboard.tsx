import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ApartmentCard } from './ApartmentCard';
import { Plus } from 'lucide-react';

interface DashboardProps {
    searchTerm: string;
}

export const Dashboard = ({ searchTerm }: DashboardProps) => {
    const { apartments, isAdminMode, createApartment, isLoading } = useApp();
    const [isCreating, setIsCreating] = useState(false);
    const [newAptNumber, setNewAptNumber] = useState('');

    const filteredApartments = apartments.filter(apt =>
        apt.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.residents.some(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleCreateApartment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newAptNumber.trim()) return;
        try {
            await createApartment(newAptNumber);
            setNewAptNumber('');
            setIsCreating(false);
        } catch (error) {
            alert(error instanceof Error ? error.message : 'Fehler beim Erstellen des Apartments');
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Apartment Übersicht</h1>

                {isAdminMode && (
                    <div>
                        {isCreating ? (
                            <form onSubmit={handleCreateApartment} className="flex items-center gap-2 bg-white p-1 rounded-lg shadow-sm border border-gray-200">
                                <input
                                    type="text"
                                    placeholder="Apt Nummer"
                                    className="w-32 px-3 py-1.5 text-sm border-none focus:outline-none"
                                    value={newAptNumber}
                                    onChange={(e) => setNewAptNumber(e.target.value)}
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    className="px-3 py-1.5 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                                >
                                    Erstellen
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsCreating(false)}
                                    className="px-2 py-1.5 text-gray-500 hover:bg-gray-100 rounded"
                                >
                                    ✕
                                </button>
                            </form>
                        ) : (
                            <button
                                onClick={() => setIsCreating(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                                Apartment hinzufügen
                            </button>
                        )}
                    </div>
                )}
            </div>

            {filteredApartments.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200 border-dashed">
                    <p className="text-gray-500">Keine Apartments gefunden.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredApartments.map((apt) => (
                        <ApartmentCard key={apt.id} apartment={apt} />
                    ))}
                </div>
            )}
        </div>
    );
};
