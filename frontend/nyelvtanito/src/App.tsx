import { useState } from "react"
import "./App.css"
import { FeladatProvider, useFeladatContext } from "./contexts/FeladatContext"
import type { modType } from "./types/feladatType"
import Gyakorlo from "./components/Gyakorlo"
import Valaszd from "./components/Valaszd"
import Gepeld from "./components/Gepeld"
import Rakd from "./components/Rakd"

const MENU: { id: modType, nev: string }[] = [
    { id: "valaszd", nev: "Válaszd ki!" },
    { id: "gepeld", nev: "Gépeld be!" },
    { id: "rakd", nev: "Rakd sorba!" },
]

function Alkalmazas() {
    const { gyakorlat, load, error } = useFeladatContext()
    const [mod, setMod] = useState<modType>("valaszd")
    const [sugo, setSugo] = useState(false)

    if (load) return <p>Feladatok betöltése...</p>
    if (error || !gyakorlat) return <p className="visszajelzes rossz">{error ?? "Hiba történt."}</p>

    return (
        <main>
            <header>
                <h1>{gyakorlat.cim}</h1>
                <button type="button" className="masodlagos" onClick={() => setSugo(s => !s)} aria-expanded={sugo}>
                    {sugo ? "Súgó elrejtése" : "Súgó"}
                </button>
                {sugo && <p className="sugo">{gyakorlat.magyarazat}</p>}
            </header>

            <nav>
                {MENU.map(m => (
                    <button
                        key={m.id}
                        type="button"
                        className={m.id === mod ? "aktiv" : ""}
                        onClick={() => setMod(m.id)}
                    >
                        {m.nev}
                    </button>
                ))}
            </nav>

            {/* a key miatt menüváltáskor a gyakorlás elölről indul */}
            <Gyakorlo
                key={mod}
                feladatok={gyakorlat.feladatok}
                renderFeladat={(feladat, onValasz) => {
                    switch (mod) {
                        case "valaszd": return <Valaszd feladat={feladat} onValasz={onValasz} />
                        case "gepeld": return <Gepeld feladat={feladat} onValasz={onValasz} />
                        case "rakd": return <Rakd feladat={feladat} onValasz={onValasz} />
                    }
                }}
            />
        </main>
    )
}

export function App() {
    return (
        <FeladatProvider>
            <Alkalmazas />
        </FeladatProvider>
    )
}

export default App
