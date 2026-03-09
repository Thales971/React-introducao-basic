function Footer() {
    return (
        <footer>
            <p>&copy; {newDate.getFullYear()} - Todos os direitos reservados</p>
        </footer>
    );
}

const newDate = new Date(); //criando uma constante para pegar a data atual

export default Footer;
