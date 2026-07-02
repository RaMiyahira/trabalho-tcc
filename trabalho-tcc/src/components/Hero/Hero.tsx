import "./Hero.css";

function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">

                <h1>
                    Organize suas <br />
                    finanças de forma <br />
                    simples e eficiente.
                </h1>

                <p>
                    O MiyCash ajuda você a controlar seus gastos,
                    acompanhar suas receitas e organizar sua vida
                    financeira de maneira simples.
                </p>

                <button>
                    Comece Agora
                </button>

            </div>

            <div className="hero-image">
                <div className="placeholder">
                    Dashboard do MiyCash
                </div>
            </div>

        </section>
    );
}

export default Hero;