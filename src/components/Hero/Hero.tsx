import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="inicio">

            <div className="hero-container">

                <div className="hero-left">

                    <p className="hero-eyebrow">
                        VANTI COSMÉTICOS • QUERIDINHO SUPREME
                    </p>

                    <div className="hero-rating">

                        <span className="stars">
                            ★★★★★
                        </span>

                        <span>
                            4,9 • Avaliações Reais
                        </span>

                    </div>

                    <h1>
                        O Reparador que seus cabelos <span>merecem.</span>
                    </h1>

                    <p className="hero-description">

                        Brilho intenso, toque sedoso e uma fragrância
                        inspirada no Olympea para transformar o acabamento
                        do seu cabelo todos os dias.

                    </p>

                    <div className="hero-benefits">

                        <span>✔ Brilho imediato</span>

                        <span>✔ Frizz controlado</span>

                        <span>✔ Perfume inspirado no Olympea</span>

                        <span>✔ Toque sedoso</span>

                    </div>

                    <a
                        href="#comprar"
                        className="hero-button"
                    >
                        Comprar Agora
                    </a>

                    <div className="hero-trust">

                        <span>🔒 Compra Segura</span>

                        <span>🚚 Envio para todo o Brasil</span>

                        <span>💳 Pix e Cartão</span>

                    </div>

                </div>

                <div className="hero-right">

                    <img
                        src="/images/hero-application.webp"
                        alt="Queridinho Supreme"
                    />

                </div>

            </div>

        </section>
    );
}

export default Hero;