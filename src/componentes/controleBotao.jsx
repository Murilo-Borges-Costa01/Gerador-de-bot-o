export default function ControleBotao({
    background,
    setBackground,
    fontSize,
    setFontSize,
    color,
    setColor,
    borderRadius,
    setBorderRadius
}) {
    return (
        <div className="painel-controles">
            <h3>Configurações</h3>

            <label className="campo">
                <span>Background</span>
                <input type="color" 
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                />
            </label>

            <label className="campo">
                <span>Tamanho da fonte</span>
                <input type="number" 
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                />
            </label>

            <label className="campo">
                <span>Cor da fonte</span>
                <input type="color" 
                value={color}
                onChange={(e) => setColor(e.target.value)}
                />
            </label>

            <label className="campo">
                <span>Raio da Borda</span>
                <input type="number" 
                value={borderRadius}
                onChange={(e) => setBorderRadius(Number(e.target.value))}
                />
            </label>
        </div>
    )
}