const express = require("express")
const router = express.Router()
const db = require("../db")

router.get("/", async(req, res) => {
    try {
        const name = String(req.query.name || "")
        let r;
        if(name.length > 0){
            let termo = ""
            for(let i = 0; i < name.length; i++){
                if(name[i] == "\\" || name[i] == "%" || name[i] == "_"){
                    termo = termo + "\\"
                }
                termo = termo + name[i]
            }
            r = await db.query(
                "SELECT * FROM herois WHERE unaccent(nome) ILIKE unaccent($1) ORDER BY CASE WHEN unaccent(nome) ILIKE unaccent($2) THEN 0 ELSE 1 END, nome",
                [`%${termo}%`, `${termo}%`])
        } else{
            r = await db.query("SELECT * FROM herois ORDER BY nome")
        }
        return res.status(200).json(r.rows)
    } catch (error) {
        return res.status(500).json({msg: `${error}`, codigo: 0})
    }
})

router.post("/", async(req, res) => {
    try {
        const { nome, universo, equipe_atual, especie, genero, ano_aparicao } = req.body || {}
        if(!nome || !universo || !equipe_atual || !especie || !genero || !ano_aparicao){
            throw new Error("Parâmetros incompletos")
        }
        const r = await db.query("INSERT INTO herois(nome, universo, equipe_atual, especie, genero, ano_aparicao) VALUES($1, $2, $3, $4, $5, $6) RETURNING *",
            [nome, universo, equipe_atual, especie, genero, ano_aparicao])
        if(!r.rowCount){
            throw new Error("Erro ao adicionar heroi");
        }
        return res.status(201).json(r.rows)
    } catch (error) {
        return res.status(400).json({msg: `${error}`, codigo: 0})
    }
})

router.get("/heroi_hoje", async(req, res) => {
    try {
        const r = await db.query("SELECT * FROM heroi_hoje")
        if(!r.rowCount){
            throw new Error("Sem heroí hoje :(")
        }
        return res.status(200).json(r.rows[0])
    } catch (error) {
        return res.status(404).json({msg: `${error}`, codigo: 0})
    }
})

router.post("/heroi_hoje", async(req, res) => {
    try {
        const { id } = req.body || {}
        if(!id){
            throw new Error("Parâmetros incompletos")
        }
        // valida o id antes de apagar e troca o herói numa transação,
        // assim nunca ficamos sem herói do dia se algo der errado
        const r = await db.transaction(async (conexao) => {
            await conexao.query("DELETE FROM heroi_hoje")
            return conexao.query("INSERT INTO heroi_hoje(id) VALUES($1) RETURNING *", [id])
        })
        return res.status(201).json(r.rows)
    } catch (error) {
        return res.status(400).json({msg: `${error}`, codigo: 0})
    }
})

module.exports = router;