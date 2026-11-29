export function gerarResumo(tentativas, maxTentativas, acertou) {
    const linhas = []
    for (let i = 0; i < maxTentativas; i++) {
        if (i < tentativas - 1) {
            linhas.push("🟥")
        } else if (i == tentativas - 1) {
            if (acertou) {
                linhas.push("🟩")
            } else {
                linhas.push("🟥")
            }
        } else {
            linhas.push("⬜")
        }
    }

    let placar = tentativas + "/" + maxTentativas
    if (!acertou) {
        placar = "X/" + maxTentativas
    }
    return `HeroDle ${placar}\n${linhas.join("")}`
}