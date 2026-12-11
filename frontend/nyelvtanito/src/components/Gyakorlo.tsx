import { useState, type ReactNode } from "react"
import type { feladatType } from "../types/feladatType"

interface GyakorloProps {
    feladatok: feladatType[]
    renderFeladat: (feladat: feladatType, onValasz: (jo: boolean) => void) => ReactNode
}

export function Gyakorlo({ feladatok, renderFeladat }: GyakorloProps) {
    const [index, setIndex] = useState(0)
    const [pont, setPont] = useState(0)
    const [valaszolt, setValaszolt] = useState(false)
    const [kor, setKor] = useState(0)

    if (index >= feladatok.length) {
        const szazalek = Math.round((pont / feladatok.length) * 100)
        return (
            <div className="kartya eredmeny">
                <h2>Vége a gyakorlásnak!</h2>
                <p className="pont">{pont} / {feladatok.length} ({szazalek}%)</p>
                <button onClick={() => { setIndex(0); setPont(0); setValaszolt(false); setKor(k => k + 1) }}>
                    Újra
                </button>
            </div>
        )
    }

    function onValasz(jo: boolean) {
        setValaszolt(true)
        if (jo) setPont(p => p + 1)
    }

    function kovetkezo() {
        setValaszolt(false)
        setIndex(i => i + 1)
    }

    const feladat = feladatok[index]
    const utolso = index === feladatok.length - 1

    return (
        <div className="kartya">
            <div className="allapot">
                <span>{index + 1}. feladat / {feladatok.length}</span>
                <span>Pont: {pont}</span>
            </div>
            <progress value={index + (valaszolt ? 1 : 0)} max={feladatok.length} />

            <div key={`${kor}-${index}`}>
                {renderFeladat(feladat, onValasz)}
            </div>

            {valaszolt && (
                <button className="tovabb" onClick={kovetkezo} autoFocus>
                    {utolso ? "Eredmény" : "Következő"}
                </button>
            )}
        </div>
    )
}

export default Gyakorlo
