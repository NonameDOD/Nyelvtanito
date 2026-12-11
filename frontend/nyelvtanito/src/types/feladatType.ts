export interface feladatType {
    magyar?: string,
    mondat: string,
    alap: string,
    valasztas: string[],
}
export type nyersListaType = (string | feladatType)[]

export interface gyakorlatType {
    cim: string,
    magyarazat: string,
    feladatok: feladatType[],
}

export type modType = "valaszd" | "gepeld" | "rakd"
