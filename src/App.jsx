import { useState } from "react"
import ControleBotao from "./componentes/ControleBotao"
import { VisualizacaoBotao } from "./componentes/VisualizacaoBotao"
import CssGerado from "./componentes/CssGerado"
import Swal from "sweetalert2"
const CHAVE_CONFIG = 'gerador-botoes'

const configuracaoPadrao = {
  background: "#0ea5e9",
  fontSize: '16',
  borderRadius: '8',
  color: "#fff"
}
function lerConfiguracoesDoBotao(){
  try{
    const configuracaoSalva = localStorage.getItem(CHAVE_CONFIG)
    if(!configuracaoSalva){
      return configuracaoPadrao
    }

    const configuracaoConvertidaParaStorage = JSON.parse(configuracaoSalva || '{}')

    return {
      background: configuracaoConvertidaParaStorage?.background || configuracaoPadrao.background,
      fontSize: configuracaoConvertidaParaStorage?.fontSize || configuracaoPadrao.fontSize,
      borderRadius: configuracaoConvertidaParaStorage?.borderRadius || configuracaoPadrao.borderRadius,
      color: configuracaoConvertidaParaStorage?.color || configuracaoPadrao.color
    }

  } catch (error) {
    return configuracaoPadrao
  }
}
export default function App () {
  const configuracaoInicial = lerConfiguracoesDoBotao()
  const [background, setBackground] = useState(configuracaoInicial.background)
  const [color, setColor] = useState(configuracaoInicial.color)
  const [fontSize, setFontSize] = useState(configuracaoInicial.fontSize)
  const [borderRadius, setBorderRadius] = useState(configuracaoInicial.borderRadius)

  const estiloDoBotao = {
    background,
    fontSize: fontSize+'px',
    borderRadius: borderRadius+'px',
    color,
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    padding: '14px 28px'
  }

  async function salvarConfiguracao(){
    const configuracaoAtual = {
      background,
      fontSize,
      borderRadius,
      color
    }

    localStorage.setItem(CHAVE_CONFIG, JSON.stringify(configuracaoAtual))
    await Swal.fire({
      icon: 'success',
      title: "Configuracao salva",
      text: "As preferencias foram salvas",
      timer: 1500,
      showConfirmButton: false
    })
  }

  const cssTexto = `.meu-botao{
  background: ${background};
  font-size: ${fontSize}px;
  border-radius: ${borderRadius}px;
  color: ${color};
  border: none;
}
`
  return(
    <main className="app">

    <section className="container-principal">
      <h1>Gerador de Botoes</h1>
      <div className="area-salvar-config">
        <button onClick={salvarConfiguracao} type="button" className="botao-salvar-config">
          Salvar Configuracoes
        </button>
      </div>

      <div className="grid-conteudo">
        <ControleBotao background={background} borderRadius={borderRadius} color={color} fontSize={fontSize} setBackground={setBackground} setBorderRadius={setBorderRadius} setColor={setColor} setFontSize={setFontSize}/>

        <div className="lado-direito">
          <VisualizacaoBotao estiloBotao={estiloDoBotao}/>
          <CssGerado cssGerado={cssTexto}/>
        </div>
      </div>
    </section>
    
    </main>
  )

}