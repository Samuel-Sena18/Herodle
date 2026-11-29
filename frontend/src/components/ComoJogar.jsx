import { useState } from 'react'

function ComoJogar() {
    const [aberto, setAberto] = useState(false)

    if (!aberto) {
        return <button onClick={() => setAberto(true)}>Como jogar</button>
    }

    return (
        <div className="como-jogar">
            <h3>Como jogar</h3>
            <p>Descubra o herói do dia em até 6 tentativas.</p>
            <p>Cada chute mostra as características do herói escolhido:</p>
            <ul>
                <li><span className="legenda acerto"></span> igual ao herói do dia</li>
                <li><span className="legenda erro"></span> diferente do herói do dia</li>
                <li>⬆️ o herói do dia apareceu depois</li>
                <li>⬇️ o herói do dia apareceu antes</li>
            </ul>
            <button onClick={() => setAberto(false)}>Fechar</button>
        </div>
    )
}

export default ComoJogar