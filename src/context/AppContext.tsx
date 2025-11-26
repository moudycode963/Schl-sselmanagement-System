import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Apartment, LogEntry } from '../types';
import { DataService } from '../services/DataService';

interface AppContextType {
    apartments: Apartment[];
    logs: LogEntry[];
    isLoading: boolean;
    isAdminMode: boolean;
    toggleAdminMode: () => void;
    refreshData: () => Promise<void>;
    toggleKeyStatus: (apartmentId: string, residentId: string) => Promise<void>;
    createApartment: (number: string) => Promise<void>;
    deleteApartment: (id: string) => Promise<void>;
    addResident: (apartmentId: string, name: string) => Promise<void>;
    removeResident: (apartmentId: string, residentId: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [apartments, setApartments] = useState<Apartment[]>([]);
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdminMode, setIsAdminMode] = useState(false);

    const refreshData = async () => {
        setIsLoading(true);
        try {
            const [fetchedApartments, fetchedLogs] = await Promise.all([
                DataService.fetchApartments(),
                DataService.fetchLogs(),
            ]);
            setApartments(fetchedApartments);
            setLogs(fetchedLogs);
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        refreshData();
    }, []);

    const toggleAdminMode = () => setIsAdminMode(prev => !prev);

    const toggleKeyStatus = async (apartmentId: string, residentId: string) => {
        await DataService.toggleKeyStatus(apartmentId, residentId);
        await refreshData();
    };

    const createApartment = async (number: string) => {
        await DataService.createApartment(number);
        await refreshData();
    };

    const deleteApartment = async (id: string) => {
        await DataService.deleteApartment(id);
        await refreshData();
    };

    const addResident = async (apartmentId: string, name: string) => {
        await DataService.addResident(apartmentId, name);
        await refreshData();
    };

    const removeResident = async (apartmentId: string, residentId: string) => {
        await DataService.removeResident(apartmentId, residentId);
        await refreshData();
    };

    return (
        <AppContext.Provider
            value={{
                apartments,
                logs,
                isLoading,
                isAdminMode,
                toggleAdminMode,
                refreshData,
                toggleKeyStatus,
                createApartment,
                deleteApartment,
                addResident,
                removeResident,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
