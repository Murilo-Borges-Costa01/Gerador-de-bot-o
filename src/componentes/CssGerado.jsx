import Swal from "sweetalert2"

export default function CssGerado ({cssGerado}){
    async function CopiarCssGerado(cssTexto) {
        try{
            await navigator.clipboard.writeText(cssTexto)
            await Swal.fire({
                icon: 'success',
                title: "CSS copiado",
                text: "Agora voce pode usar em algum projeto muito bom",
                timer: 1500,
                showConfirmButton: false
            })
        } catch(erro){
            await Swal.fire({
                 icon: 'Erro',
                title: "Erro ao copiar CSS",
                text: "Não foi possivel copiar seu css",
            })
        }
    }
    return(
        <div className="painel-css">
            <h2>Css para copiar</h2>
            <pre>{cssGerado}</pre>
            <button onClick={() => CopiarCssGerado(cssGerado)} type="button" className="botao-copiar">
                Copiar CSS
            </button>
        </div>
    )
}