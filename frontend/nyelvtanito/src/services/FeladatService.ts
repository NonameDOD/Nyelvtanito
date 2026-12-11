import type { feladatType, gyakorlatType, nyersListaType } from "../types/feladatType";
import { szenvedoMondatok } from "../angol";

// const API_URL = 'http://127.0.0.1:8000/api/'

function feldolgoz(lista: nyersListaType): gyakorlatType {
    const [cim, magyarazat, ...tobbi] = lista

    if (typeof cim !== "string" || typeof magyarazat !== "string") {
        throw new Error("A lista 0. és 1. eleme szöveg kell legyen")
    }

    const feladatok = tobbi.filter((e): e is feladatType => typeof e !== "string")
        .map((f) => ({
            ...f,
            valasztas: [...new Set(f.valasztas.map((v) => v.trim()).filter(Boolean))],
        }))

    return { cim, magyarazat, feladatok }
}

export function getGyakorlat(): Promise<gyakorlatType> {
    return new Promise((resolve, reject) => {
        try {
            resolve(feldolgoz(szenvedoMondatok))
            
        } catch (e) {
            reject(e)
        }
    })
}
