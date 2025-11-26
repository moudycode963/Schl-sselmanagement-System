import { useState } from 'react';
import type { Apartment } from '../types';
import { ResidentItem } from './ResidentItem';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Home } from 'lucide-react';

interface ApartmentCardProps {
    apartment: Apartment;
}

export const ApartmentCard = ({ apartment }: ApartmentCardProps) => {
    const { addResident, deleteApartment, isAdminMode } = useApp();
    const [newResidentName, setNewResidentName] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const handleAddResident = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newResidentName.trim()) return;
        await addResident(apartment.id, newResidentName);
        setNewResidentName('');
        setIsAdding(false);
    };

    const handleDeleteApartment = async () => {
        if (confirm(`Sind Sie sicher, dass Sie Apartment ${apartment.number} löschen möchten?`)) {
            await deleteApartment(apartment.id);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <div className="flex items-center gap-2">
                    <Home className="w-5 h-5 text-blue-500" />
                    <h3 className="font-bold text-lg text-gray-800">Apt {apartment.number}</h3>
                    <span className="text-xs font-medium px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full">
                        {apartment.residents.length} Bewohner
                    </span>
                </div>
                {isAdminMode && (
                    <button
                        onClick={handleDeleteApartment}
                        className="text-red-400 hover:text-red-600 p-1 hover:bg-red-50 rounded transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="p-4 flex-1 flex flex-col gap-3">
                {apartment.residents.length === 0 ? (
                    <div className="text-center py-6 text-gray-400 text-sm italic">
                        Keine Bewohner zugewiesen.
                    </div>
                ) : (
                    apartment.residents.map((resident) => (
                        <ResidentItem key={resident.id} resident={resident} apartmentId={apartment.id} />
                    ))
                )}

                {isAdminMode && (
                    <div className="mt-auto pt-2">
                        {isAdding ? (
                            <form onSubmit={handleAddResident} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Name des Bewohners"
                                    className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={newResidentName}
                                    onChange={(e) => setNewResidentName(e.target.value)}
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    className="px-3 py-1.5 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                                >
                                    Add
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsAdding(false)}
                                    className="px-2 py-1.5 text-gray-500 hover:bg-gray-100 rounded"
                                >
                                    ✕
                                </button>
                            </form>
                        ) : (
                            <button
                                onClick={() => setIsAdding(true)}
                                className="w-full py-2 border-2 border-dashed border-gray-200 rounded-lg text-gray-400 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                            >
                                <Plus className="w-4 h-4" />
                                Bewohner hinzufügen
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
