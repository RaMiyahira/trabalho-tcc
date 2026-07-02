import "./Header.css";
import logo from "../../assets/logo/logoMiyCash.svg";
import { useNavigate } from "react-router-dom";

function Header() {
    const navigate = useNavigate();

    const usuario = localStorage.getItem("usuario");

    function sair() {
        localStorage.removeItem("usuario");
        navigate("/");
        window.location.reload();
    }

    return (
        <header className="header">
            <div className="logo">
                <img src={logo} alt="Logo MiyCash" />
            </div>

            <nav>
                <button className="menu-button">Sobre</button>
                <button className="menu-button">Contato</button>

                {usuario ? (
                    <>
                        <span className="user-name">
                            Olá, {usuario}
                        </span>

                        <button className="logout-button" onClick={sair}>
                            Sair
                        </button>
                    </>
                ) : (
                    <button onClick={() => navigate("/login")}>
                        Entrar
                    </button>
                )}
            </nav>
        </header>
    );
}

export default Header;