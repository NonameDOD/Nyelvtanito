import { useState } from "react"
import type { feladatType } from "../types/feladatType"
import { helyesValasz, normalizal } from "../utils/segedek"

interface GepeldProps {
    feladat: feladatType
    onValasz: (jo: boolean) => void
}

export function Gepeld({ feladat, onValasz }: GepeldProps) {
    const [szoveg, setSzoveg] = useState("")
    const [kesz, setKesz] = useState(false)

    const [elol, utan] = feladat.mondat.split("_")
    const helyes = helyesValasz(feladat)
    const jo = normalizal(szoveg) === normalizal(helyes)

    function ellenoriz(e: React.FormEvent) {
        e.preventDefault()
        if (kesz || szoveg.trim() === "") return
        setKesz(true)
        onValasz(jo)
    }

    return (
        <form onSubmit={ellenoriz}>
            {feladat.magyar && <p className="magyar">{feladat.magyar}</p>}

            <p className="mondat">
                {elol}
                <input
                    type="text"
                    value={szoveg}
                    disabled={kesz}
                    onChange={e => setSzoveg(e.target.value)}
                    className={kesz ? (jo ? "jo" : "rossz") : ""}
                    size={Math.max(helyes.length + 2, 8)}
                    autoFocus
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    aria-label="Írd be a hiányzó szóalakot"
                />
                {utan}
                <span className="alap"> ({feladat.alap})</span>
            </p>

            {!kesz && <button type="submit" disabled={szoveg.trim() === ""}>Ellenőrzés</button>}

            {kesz && (
                <p className={jo ? "visszajelzes jo" : "visszajelzes rossz"}>
                    {jo ? "Helyes!" : <>Nem jó. A helyes válasz: <strong>{helyes}</strong></>}
                </p>
            )}
        </form>
    )
}

export default Gepeld
