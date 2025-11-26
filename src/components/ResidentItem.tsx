import { useApp } from '../context/AppContext';
import type { Resident } from '../types';
import { User, Key, Trash2 } from 'lucide-react';

interface ResidentItemProps {
    resident: Resident;
    apartmentId: string;
}

export const ResidentItem = ({ resident, apartmentId }: ResidentItemProps) => {
    const { toggleKeyStatus, removeResident, isAdminMode } = useApp();

    const handleToggle = async () => {
        await toggleKeyStatus(apartmentId, resident.id);
    };

    const handleDelete = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm(`Sind Sie sicher, dass Sie ${resident.name} entfernen möchten?`)) {
            await removeResident(apartmentId, resident.id);
        }
    };

    return (
        <div
            onClick={handleToggle}
            className={`
        flex items-center justify-between p-3 rounded-lg cursor-pointer border transition-all
        ${resident.keyAtReception
                    ? 'bg-orange-50 border-orange-200 hover:bg-orange-100'
                    : 'bg-green-50 border-green-200 hover:bg-green-100'
                }
      `}
        >
            <div className="flex items-center gap-3">
                <div className={`
          p-2 rounded-full 
          ${resident.keyAtReception ? 'bg-orange-200 text-orange-700' : 'bg-green-200 text-green-700'}
        `}>
                    <User className="w-4 h-4" />
                </div>
                <div>
                    <p className="font-medium text-gray-800">{resident.name}</p>
                    <p className={`text-xs font-medium ${resident.keyAtReception ? 'text-orange-600' : 'text-green-600'}`}>
                        {resident.keyAtReception ? 'Abwesend (Schlüssel Rezeption)' : 'Anwesend (Schlüssel ausgegeben)'}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                {isAdminMode && (
                    <button
                        onClick={handleDelete}
                        className="p-2 text-red-500 hover:bg-red-100 rounded-full transition-colors"
                        title="Bewohner entfernen"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}
                <div className={`
          p-1.5 rounded-full
          ${resident.keyAtReception ? 'bg-orange-200 text-orange-700' : 'bg-green-200 text-green-700'}
        `}>
                    <Key className="w-4 h-4" />
                </div>
            </div>
        </div>
    );
};
