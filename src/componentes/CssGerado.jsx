export default function CssGerado ({cssGerado}){
    return(
        <div className="painel-css">
            <h2>Css para copiar</h2>
            <pre>{cssGerado}</pre>
            <button type="button" className="botao-copiar">
                Copiar CSS
            </button>
        </div>
    )
}