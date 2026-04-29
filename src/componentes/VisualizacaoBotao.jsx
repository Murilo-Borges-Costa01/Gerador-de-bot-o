export function VisualizacaoBotao({estiloBotao}){
return(
    <div className="painel-preview">
        <h2>Botao Gerado</h2>
        <button style={estiloBotao} className="botao-gerado">
            Meu Botão
        </button>
    </div>
)
}