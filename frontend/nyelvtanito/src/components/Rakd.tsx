import { useMemo, useState } from "react"
import type { feladatType } from "../types/feladatType"
import { kever, teljesMondat } from "../utils/segedek"

interface RakdProps {
    feladat: feladatType
    onValasz: (jo: boolean) => void
}

interface Szo {
    id: number
    szo: string
}

export function Rakd({ feladat, onValasz }: RakdProps) {
    const helyesSzavak = useMemo(
        () => teljesMondat(feladat).trim().split(/\s+/),
        [feladat]
    )

    const szavak = useMemo<Szo[]>(() => {
        const lista = helyesSzavak.map((szo, id) => ({ id, szo }))
        let kevert = kever(lista)
        for (let i = 0; i < 10 && lista.length > 1 && kevert.every((s, j) => s.id === j); i++) {
            kevert = kever(lista)
        }
        return kevert
    }, [helyesSzavak])

    const [sorrend, setSorrend] = useState<number[]>([])
    const [kesz, setKesz] = useState(false)

    const szoById = (id: number) => szavak.find(s => s.id === id)!.szo
    const osszeall = sorrend.length === szavak.length
    const jo = osszeall && sorrend.every((id, i) => szoById(id) === helyesSzavak[i])

    function hozzaad(id: number) {
        if (kesz) return
        setSorrend(s => [...s, id])
    }

    function elvesz(id: number) {
        if (kesz) return
        setSorrend(s => s.filter(x => x !== id))
    }

    function ellenoriz() {
        if (kesz || !osszeall) return
        setKesz(true)
        onValasz(jo)
    }

    return (
        <div>
            {feladat.magyar && <p className="magyar">{feladat.magyar}</p>}

            <div className={"sor" + (kesz ? (jo ? " jo" : " rossz") : "")} aria-label="A kirakott mondat">
                {sorrend.length === 0 && <span className="ures">Kattints a szavakra a megfelelő sorrendben!</span>}
                {sorrend.map(id => (
                    <button key={id} type="button" className="szo" onClick={() => elvesz(id)} disabled={kesz}>
                        {szoById(id)}
                    </button>
                ))}
            </div>

            <div className="szavak" aria-label="Szavak">
                {szavak.map(s => (
                    <button
                        key={s.id}
                        type="button"
                        className="szo"
                        onClick={() => hozzaad(s.id)}
                        disabled={kesz || sorrend.includes(s.id)}
                    >
                        {s.szo}
                    </button>
                ))}
            </div>

            {!kesz && (
                <div className="gombsor">
                    <button type="button" onClick={ellenoriz} disabled={!osszeall}>Ellenőrzés</button>
                    <button type="button" className="masodlagos" onClick={() => setSorrend([])} disabled={sorrend.length === 0}>
                        Törlés
                    </button>
                </div>
            )}

            {kesz && (
                <p className={jo ? "visszajelzes jo" : "visszajelzes rossz"}>
                    {jo ? "Helyes!" : <>Nem jó. A helyes mondat: <strong>{helyesSzavak.join(" ")}</strong></>}
                </p>
            )}
        </div>
    )
}

export default Rakd
