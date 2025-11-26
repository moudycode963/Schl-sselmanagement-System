import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Dashboard } from './Dashboard';

export const Layout = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="flex min-h-screen bg-gray-100 font-sans">
            <Sidebar />
            <div className="flex-1 ml-80 flex flex-col h-screen">
                <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <main className="flex-1 overflow-y-auto p-6">
                    <Dashboard searchTerm={searchTerm} />
                </main>
            </div>
        </div>
    );
};
