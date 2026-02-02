'use client';

import { createContext, useContext } from 'react';
import data from '@/app/data/data.json';

type DataType = {
    skills: string[];
    name: string;
    myEmail: string;
};

const DataContext = createContext<DataType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
    return (
        <DataContext.Provider value={data}>
        {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) throw new Error("useData must be used inside DataProvider");
    return context;
}
