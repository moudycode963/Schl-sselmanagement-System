import { useApp } from '../context/AppContext';
import { Clock, Key, UserPlus, UserMinus, Home, Trash2 } from 'lucide-react';

const LogIcon = ({ action }: { action: string }) => {
    switch (action) {
        case 'KEY_RETURN': return <Key className="w-4 h-4 text-green-500" />;
        case 'KEY_ISSUE': return <Key className="w-4 h-4 text-orange-500" />;
        case 'CREATE_RESIDENT': return <UserPlus className="w-4 h-4 text-blue-500" />;
        case 'DELETE_RESIDENT': return <UserMinus className="w-4 h-4 text-red-500" />;
        case 'CREATE_APARTMENT': return <Home className="w-4 h-4 text-purple-500" />;
        case 'DELETE_APARTMENT': return <Trash2 className="w-4 h-4 text-red-500" />;
        default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
};

export const Sidebar = () => {
    const { logs } = useApp();

    return (
        <div className="w-80 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Protokoll
                </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {logs.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center italic">Keine Einträge vorhanden.</p>
                ) : (
                    logs.map((log) => (
                        <div key={log.id} className="flex gap-3 text-sm border-b border-gray-100 pb-3 last:border-0">
                            <div className="mt-1">
                                <LogIcon action={log.action} />
                            </div>
                            <div>
                                <p className="text-gray-800 font-medium">{log.message}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(log.timestamp).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
