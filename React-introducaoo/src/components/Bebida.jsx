// Crie um arquivo component para bebidas

// Ele terá uma lista de objetos representando as bebidas
// exiba corretamente o NOME da bebida e o preço de todas as bebidas em <li>

function Bebida() {
    const bebidas = [
        { id: 1, nome: 'Coca-cola 🥤', preco: 5.0 },
        { id: 2, nome: 'Pepsi 🥤', preco: 4.5 },
        { id: 3, nome: 'Guaraná 🥤', preco: 4.0 },
    ];

    return (
        <ul>
            {bebidas.map((bebida) => (
                <li key={bebida.id}>
                    {bebida.nome} - R$ {bebida.preco.toFixed(2)}
                </li>
            ))}
        </ul>
    );
}

export default Bebida;
