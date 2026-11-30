function chave(idHeroi) {
    return "herodle:progresso:" + idHeroi
}

export function carregarProgresso(idHeroi) {
    if (idHeroi == null) {
        return []
    }
    try {
        const salvo = localStorage.getItem(chave(idHeroi))
        if (!salvo) {
            return []
        }
        const lista = JSON.parse(salvo)
        if (Array.isArray(lista)) {
            return lista
        }
        return []
    } catch (erro) {
        console.warn("Não foi possível carregar o progresso:", erro)
        return []
    }
}

export function salvarProgresso(idHeroi, lista) {
    if (idHeroi == null) {
        return
    }
    try {
        localStorage.setItem(chave(idHeroi), JSON.stringify(lista))
    } catch (erro) {
        console.warn("Não foi possível salvar o progresso:", erro)
    }
}