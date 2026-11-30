import { useState, useEffect } from 'react'
import './App.css'
import Busca from './components/Busca'
import ListaChute from './components/ListaChute'
import Vitoria from './components/Vitoria'
import ComoJogar from './components/ComoJogar'
import Derrota from './components/Derrota'
import { carregarProgresso, salvarProgresso } from './utils/progresso'

const MAX_TENTATIVAS = 6
const ATRASO_BUSCA = 300
const API = "http://localhost:3000/personagens"

function App() {
  const [dadosOriginais, setDadosOriginais] = useState([])
  const [resultados, setResultados] = useState([])
  const [nome, setNome] = useState("")
  const [buscando, setBuscando] = useState(false)
  const [erroBusca, setErroBusca] = useState(false)
  const [listaIdChute, setListaIdChute] = useState([])
  const [idHeroiHoje, setIdHeroiHoje] = useState(null)
  const [erroCarregamento, setErroCarregamento] = useState(false)

  function mudaNome(e) {
    setNome(e.target.value)
    setBuscando(e.target.value != "")
  }

  function tentativa(personagem) {
    const novaLista = [...listaIdChute, personagem.id]
    setListaIdChute(novaLista)
    salvarProgresso(idHeroiHoje, novaLista)
  }

  useEffect(() => {
    fetch(API + "/heroi_hoje")
      .then(response => response.json())
      .then(data => {
        setIdHeroiHoje(data.id)
        setListaIdChute(carregarProgresso(data.id))
      })
      .catch(() => setErroCarregamento(true))

    fetch(API)
      .then(response => response.json())
      .then(data => setDadosOriginais(data))
      .catch(() => setErroCarregamento(true))
  }, [])

  useEffect(() => {
    if (!nome) {
      return
    }

    const controlador = new AbortController()
    const espera = setTimeout(() => {
       fetch(API + "?name=" + encodeURIComponent(nome), { signal: controlador.signal })
        .then(response => response.json())
        .then(data => {
          if (Array.isArray(data)) {
            setResultados(data)
            setErroBusca(false)
          } else {
            setResultados([])
            setErroBusca(true)
          }
          setBuscando(false)
        })
        .catch((erro) => {
          if (erro.name != "AbortError") {
            setResultados([])
            setErroBusca(true)
            setBuscando(false)
          }
        })
    }, ATRASO_BUSCA)

    return () => {
      clearTimeout(espera)
      controlador.abort()
    }
  }, [nome])

  let base = dadosOriginais
  if (nome) {
    base = resultados
  }

  const dados = []
  for (let i = 0; i < base.length; i++) {
    let jaChutado = false
    for (let j = 0; j < listaIdChute.length; j++) {
      if (listaIdChute[j] == base[i].id) {
        jaChutado = true
      }
    }
    if (!jaChutado) {
      dados.push(base[i])
    }
  }

  let heroiHoje = {}
  for (let i = 0; i < dadosOriginais.length; i++) {
    if (dadosOriginais[i].id == idHeroiHoje) {
      heroiHoje = dadosOriginais[i]
    }
  }

  let acertou = false
  for (let i = 0; i < listaIdChute.length; i++) {
    if (idHeroiHoje != null && listaIdChute[i] == idHeroiHoje) {
      acertou = true
    }
  }
  const perdeu = !acertou && listaIdChute.length >= MAX_TENTATIVAS

  if (erroCarregamento) {
    return (
      <>
        <h1>HeroDle</h1>
        <p>Não foi possível carregar o jogo agora. Tente novamente mais tarde.</p>
      </>
    )
  }

  if (acertou) {
    return (
      <>
        <Vitoria tentativas={listaIdChute.length} maxTentativas={MAX_TENTATIVAS}></Vitoria>
      </>
    )
  }

  if (perdeu) {
    return (
      <>
        <Derrota heroi={heroiHoje} tentativas={listaIdChute.length} maxTentativas={MAX_TENTATIVAS}></Derrota>
      </>
    )
  }

  return (
    <>
      <h1>HeroDle</h1>
      <h2>Teste seus conhecimentos</h2>
      <ComoJogar></ComoJogar>
      <p>Tentativas: {listaIdChute.length}/{MAX_TENTATIVAS}</p>
      <Busca mudaNome={mudaNome} dados={dados} nome={nome} mostrarLista={!!dados.length} tentativa={tentativa} buscando={buscando} erroBusca={erroBusca}></Busca> <br />
      <ListaChute listaChute={listaIdChute} dados={dadosOriginais} heroiHoje={heroiHoje}></ListaChute>
    </>
  )
}

export default App