import type { Apartment, LogEntry, Resident, LogAction } from '../types';

const STORAGE_KEY_APARTMENTS = 'sms_apartments';
const STORAGE_KEY_LOGS = 'sms_logs';

const generateId = () => Math.random().toString(36).substr(2, 9);

const initialApartments: Apartment[] = [
    {
        id: '1',
        number: '101',
        residents: [
            { id: 'r1', name: 'John Doe', keyAtReception: true },
            { id: 'r2', name: 'Jane Smith', keyAtReception: false },
        ],
    },
    {
        id: '2',
        number: '102',
        residents: [
            { id: 'r3', name: 'Alice Johnson', keyAtReception: false },
        ],
    },
    {
        id: '3',
        number: '103',
        residents: [],
    },
];

export class DataService {
    private static getApartments(): Apartment[] {
        const stored = localStorage.getItem(STORAGE_KEY_APARTMENTS);
        return stored ? JSON.parse(stored) : initialApartments;
    }

    private static saveApartments(apartments: Apartment[]) {
        localStorage.setItem(STORAGE_KEY_APARTMENTS, JSON.stringify(apartments));
    }

    private static getLogs(): LogEntry[] {
        const stored = localStorage.getItem(STORAGE_KEY_LOGS);
        return stored ? JSON.parse(stored) : [];
    }

    private static saveLog(log: LogEntry) {
        const logs = this.getLogs();
        logs.unshift(log); // Add to beginning
        localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
    }

    static async fetchApartments(): Promise<Apartment[]> {
        return new Promise((resolve) => {
            setTimeout(() => resolve(this.getApartments()), 300);
        });
    }

    static async fetchLogs(): Promise<LogEntry[]> {
        return new Promise((resolve) => {
            setTimeout(() => resolve(this.getLogs()), 300);
        });
    }

    static async toggleKeyStatus(apartmentId: string, residentId: string): Promise<void> {
        const apartments = this.getApartments();
        const apartment = apartments.find(a => a.id === apartmentId);
        if (!apartment) throw new Error('Apartment nicht gefunden');

        const resident = apartment.residents.find(r => r.id === residentId);
        if (!resident) throw new Error('Bewohner nicht gefunden');

        resident.keyAtReception = !resident.keyAtReception;
        this.saveApartments(apartments);

        const action: LogAction = resident.keyAtReception ? 'KEY_RETURN' : 'KEY_ISSUE';
        const message = resident.keyAtReception
            ? `Schlüssel abgegeben von ${resident.name} (Apt ${apartment.number})`
            : `Schlüssel ausgegeben an ${resident.name} (Apt ${apartment.number})`;

        this.saveLog({
            id: generateId(),
            timestamp: new Date().toISOString(),
            action,
            message,
        });
    }

    static async createApartment(number: string): Promise<void> {
        const apartments = this.getApartments();
        if (apartments.some(a => a.number === number)) throw new Error('Apartmentnummer existiert bereits');

        const newApartment: Apartment = {
            id: generateId(),
            number,
            residents: [],
        };
        apartments.push(newApartment);
        this.saveApartments(apartments);

        this.saveLog({
            id: generateId(),
            timestamp: new Date().toISOString(),
            action: 'CREATE_APARTMENT',
            message: `Apartment ${number} erstellt`,
        });
    }

    static async deleteApartment(id: string): Promise<void> {
        let apartments = this.getApartments();
        const apartment = apartments.find(a => a.id === id);
        if (!apartment) return;

        apartments = apartments.filter(a => a.id !== id);
        this.saveApartments(apartments);

        this.saveLog({
            id: generateId(),
            timestamp: new Date().toISOString(),
            action: 'DELETE_APARTMENT',
            message: `Apartment ${apartment.number} gelöscht`,
        });
    }

    static async addResident(apartmentId: string, name: string): Promise<void> {
        const apartments = this.getApartments();
        const apartment = apartments.find(a => a.id === apartmentId);
        if (!apartment) throw new Error('Apartment nicht gefunden');

        const newResident: Resident = {
            id: generateId(),
            name,
            keyAtReception: true, // Default: key is at reception (resident hasn't picked it up yet)
        };
        apartment.residents.push(newResident);
        this.saveApartments(apartments);

        this.saveLog({
            id: generateId(),
            timestamp: new Date().toISOString(),
            action: 'CREATE_RESIDENT',
            message: `Bewohner ${name} zu Apt ${apartment.number} hinzugefügt`,
        });
    }

    static async removeResident(apartmentId: string, residentId: string): Promise<void> {
        const apartments = this.getApartments();
        const apartment = apartments.find(a => a.id === apartmentId);
        if (!apartment) throw new Error('Apartment nicht gefunden');

        const resident = apartment.residents.find(r => r.id === residentId);
        if (!resident) return;

        apartment.residents = apartment.residents.filter(r => r.id !== residentId);
        this.saveApartments(apartments);

        this.saveLog({
            id: generateId(),
            timestamp: new Date().toISOString(),
            action: 'DELETE_RESIDENT',
            message: `Bewohner ${resident.name} aus Apt ${apartment.number} entfernt`,
        });
    }
}
