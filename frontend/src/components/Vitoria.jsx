import { gerarResumo } from '../utils/resumo'

function Vitoria({ tentativas, maxTentativas }) {
    function copiarResultado() {
        const resumo = gerarResumo(tentativas, maxTentativas, true)
        navigator.clipboard.writeText(resumo)
    }

    return(
        <>
            <h1>PARÁBENS PELA VITÓRIA</h1>
            <h2>Você acertou em {tentativas} tentativa{tentativas > 1 ? "s" : ""}!</h2>
            <button onClick={copiarResultado}>Copiar resultado</button>
            <p>Te esperamos amanhã s2</p>
        </>
    )
}
export default Vitoria