export interface Resident {
    id: string;
    name: string;
    keyAtReception: boolean;
}

export interface Apartment {
    id: string;
    number: string;
    residents: Resident[];
}

export type LogAction = 'KEY_RETURN' | 'KEY_ISSUE' | 'CREATE_RESIDENT' | 'DELETE_RESIDENT' | 'CREATE_APARTMENT' | 'DELETE_APARTMENT';

export interface LogEntry {
    id: string;
    timestamp: string; // ISO string
    action: LogAction;
    message: string;
    details?: string;
}
