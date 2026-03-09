import Header from './components/Header.jsx'; // Importando o componente Header
import Footer from './components/Footer.jsx'; // Importando o componente Footer
import BotaoContador from './components/BotaoContador.jsx';
import Prato from './components/Prato.jsx';
import Bebida from './components/Bebida.jsx';

function App() {
    // JSX é uma extensão do JavaScript que permite escrever HTML dentro do código JavaScript. Ele é usado para criar a estrutura da interface do usuário em aplicações React. O JSX é convertido em JavaScript puro durante o processo de compilação, permitindo que os desenvolvedores escrevam código mais legível e fácil de entender.

    return (
        <>
            <Header />
            <div>
                <h1>Olá, Mundo react!</h1>
                <p>Editando o App.jsx</p>
            </div>
            <div>
                <h2>Testando novos elementos</h2>
            </div>
            <div>
                <BotaoContador />
            </div>
            <div>
                <Prato />
            </div>
            <div>
                <Bebida />
            </div>
            <Footer />
        </>
    );
}

export default App;
