import type { feladatType } from "../types/feladatType";

export function kever<T>(tomb: T[]): T[] {
    const m = [...tomb]
    for (let i = m.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [m[i], m[j]] = [m[j], m[i]]
    }
    return m
}

export function helyesValasz(f: feladatType): string {
    return f.valasztas[0]
}

export function teljesMondat(f: feladatType): string {
    return f.mondat.replace("_", helyesValasz(f))
}

export function normalizal(s: string): string {
    return s
        .replace(/[’‘`´]/g, "'")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()
}
