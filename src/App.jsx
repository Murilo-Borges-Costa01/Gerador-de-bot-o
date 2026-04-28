import { useState } from "react"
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
    if(!configuracaoPadrao){
      return configuracaoPadrao
    }

    const configuracaoConvertidaParaStorage = JSON.parse(configuracaoSalva)

    return {
      background: configuracaoConvertidaParaStorage.background || configuracaoPadrao.background,
  fontSize: configuracaoConvertidaParaStorage.fontSize || configuracaoPadrao.fontSize,
  borderRadius: configuracaoConvertidaParaStorage.borderRadius || configuracaoPadrao.borderRadius,
  color: configuracaoConvertidaParaStorage.color || configuracaoPadrao.color
    }

  } catch (error) {
    return configuracaoPadrao
  }
}
export default function App () {
  const [configuracaoInicial] = useState(lerConfiguracoesDoBotao)
  const [background, setBackground] = useState(configuracaoInicial.background)
  const [color, setBackground] = useState(configuracaoInicial.color)
  const [fontSize, setBackground] = useState(configuracaoInicial.fontSize)
  const [borderRadius, setBackground] = useState(configuracaoInicial.borderRadius)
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
  const cssTexto = `.meu-botao{
  background: ${background};
  font-size: ${fontSize}px;
  border-radius: ${borderRadius}px;
  color: ${color};
  `
  return(
    <>
    
    
    </>
  )

}