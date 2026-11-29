import { gerarResumo } from '../utils/resumo'

function Derrota({ heroi, tentativas, maxTentativas }) {
    function copiarResultado() {
        const resumo = gerarResumo(tentativas, maxTentativas, false)
        navigator.clipboard.writeText(resumo)
    }

    return (
        <>
            <h1>HeroDle</h1>
            <h2>Não foi dessa vez 😔</h2>
            <p>O herói de hoje era: <strong>{heroi.nome}</strong></p>
            <p>{heroi.universo} · {heroi.equipe_atual}</p>
            <button onClick={copiarResultado}>Copiar resultado</button>
            <p>Te esperamos amanhã!</p>
        </>
    )
}
export default Derrota