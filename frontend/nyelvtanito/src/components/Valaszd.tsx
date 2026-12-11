import { useMemo, useState } from "react"
import type { feladatType } from "../types/feladatType"
import { helyesValasz, kever } from "../utils/segedek"

interface ValaszdProps {
    feladat: feladatType
    onValasz: (jo: boolean) => void
}

export function Valaszd({ feladat, onValasz }: ValaszdProps) {
    const [valasztott, setValasztott] = useState("")
    const [kesz, setKesz] = useState(false)

    const lehetosegek = useMemo(() => kever(feladat.valasztas), [feladat])
    const [elol, utan] = feladat.mondat.split("_")
    const helyes = helyesValasz(feladat)
    const jo = valasztott === helyes

    function ellenoriz(e: React.FormEvent) {
        e.preventDefault()
        if (kesz || valasztott === "") return
        setKesz(true)
        onValasz(jo)
    }

    return (
        <form onSubmit={ellenoriz}>
            {feladat.magyar && <p className="magyar">{feladat.magyar}</p>}

            <p className="mondat">
                {elol}
                <select
                    value={valasztott}
                    disabled={kesz}
                    onChange={e => setValasztott(e.target.value)}
                    className={kesz ? (jo ? "jo" : "rossz") : ""}
                    aria-label="Válaszd ki a megfelelő alakot"
                >
                    <option value="">–</option>
                    {lehetosegek.map(v => (
                        <option key={v} value={v}>{v}</option>
                    ))}
                </select>
                {utan}
                <span className="alap"> ({feladat.alap})</span>
            </p>

            {!kesz && <button type="submit" disabled={valasztott === ""}>Ellenőrzés</button>}

            {kesz && (
                <p className={jo ? "visszajelzes jo" : "visszajelzes rossz"}>
                    {jo ? "Helyes!" : <>Nem jó. A helyes válasz: <strong>{helyes}</strong></>}
                </p>
            )}
        </form>
    )
}

export default Valaszd
