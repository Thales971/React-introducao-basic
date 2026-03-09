import './Botao.css';
import { useState } from 'react';

// Botão contador.jsx - componentes com funções para alterar o contador
function BotaoContador() {
    const [contador, setContador] = useState(0);

    const aumentar = () => setContador((prev) => prev + 1);
    const diminuir = () => setContador((prev) => prev - 1);
    const resetar = () => setContador(0);

    return (
        <div className="contador-container">
            <button className="meu-botao" onClick={diminuir}>
                –
            </button>

            <span className="contador-valor">{contador}</span>

            <button className="meu-botao" onClick={aumentar}>
                +
            </button>

            <button className="meu-botao reset" onClick={resetar}>
                reset
            </button>
        </div>
    );
}

export default BotaoContador;
