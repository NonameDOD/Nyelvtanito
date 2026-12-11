import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { gyakorlatType } from "../types/feladatType";
import { getGyakorlat } from "../services/FeladatService";

interface FeladatContextType {
    gyakorlat: gyakorlatType | null,
    load: boolean,
    error: string | null,
}

const FeladatContext = createContext<FeladatContextType | undefined>(undefined);

export function FeladatProvider({ children }: { children: ReactNode }) {
    const [gyakorlat, setGyakorlat] = useState<gyakorlatType | null>(null)
    const [load, setLoad] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        getGyakorlat()
            .then(data => {
                setGyakorlat(data)
                setError(null)
            })
            .catch(() => {
                setError("Nem sikerült betölteni a feladatokat!")
            })
            .finally(() => {
                setLoad(false)
            })
    }, [])

    return (
        <FeladatContext.Provider value={{ gyakorlat, load, error }}>
            {children}
        </FeladatContext.Provider>
    )
}

export function useFeladatContext() {
    const context = useContext(FeladatContext)

    if (context === undefined) {
        throw new Error("A useFeladatContext csak a FeladatProvider-en keresztül használható");
    }
    return context
}
