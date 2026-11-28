import { useRef, useState } from 'react'

function Busca(props) {
    const inputRef = useRef(null)
    const [aberto, setAberto] = useState(false)

    function limpar() {
        if (inputRef.current) {
            inputRef.current.value = ""
        }
        props.mudaNome({ target: { value: "" } })
    }

    function selecionar(personagem) {
        props.tentativa(personagem)
        limpar()
        setAberto(false)
    }

    function digitar(e) {
        setAberto(true)
        props.mudaNome(e)
    }

    function teclar(e) {
        if (e.key == "Enter" && props.nome.length > 0 && props.dados.length > 0) {
            selecionar(props.dados[0])
        }
        if (e.key == "Escape") {
            setAberto(false)
        }
    }

    const temResultado = props.dados && props.dados.length > 0
    const semResultado = props.nome && !props.buscando && !props.erroBusca && props.dados && props.dados.length == 0

    return (
        <div className="busca-container">
            <input
                ref={inputRef}
                type="text"
                placeholder="Buscar personagem..."
                onChange={digitar}
                onFocus={() => setAberto(true)}
                onBlur={() => setAberto(false)}
                onKeyDown={teclar}
                className="busca-input"
            />
            {aberto && props.nome && props.erroBusca && (
                <p className="busca-sem-resultado">Erro ao buscar heróis. Tente novamente.</p>
            )}
            {aberto && temResultado && (
                <ul className="busca-lista">
                    {props.dados.map((personagem) => (
                        <li key={personagem.id} className="busca-item"
                            onMouseDown={(e) => {
                                e.preventDefault()
                                selecionar(personagem)
                            }}
                        >
                            {personagem.nome}
                        </li>
                    ))}
                </ul>
            )}
            {aberto && semResultado && (
                <p className="busca-sem-resultado">Nenhum herói encontrado</p>
            )}
        </div>
    )
}

export default Busca