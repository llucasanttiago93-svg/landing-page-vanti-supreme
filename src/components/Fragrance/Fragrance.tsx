import "./Fragrance.css";

function Fragrance() {
  return (
    <section
      className="fragrance"
      id="fragrancia"
      style={{
        backgroundImage: "url('/images/fragrance-bg.png')",
      }}
    >
      <div className="fragrance-overlay">

        <div className="container">

          <div className="fragrance-content">



            <h2>
              Não é apenas um reparador.
            </h2>

            <h3>
              É uma fragrância inspirada no Olympea.
            </h3>

            <p className="fragrance-description">
              Uma combinação criada para que o seu cabelo
              continue sendo lembrado muito depois da aplicação.
              Cada movimento libera uma sensação sofisticada,
              elegante e marcante.
            </p>

          </div>

          <div className="fragrance-cards">

            <div className="fragrance-card">

              <div className="card-icon">
                ✨
              </div>

              <h4>Perfume sofisticado</h4>

              <p>
                Aroma marcante que acompanha você
                durante todo o dia.
              </p>

            </div>

            <div className="fragrance-card">

              <div className="card-icon">
                🌸
              </div>

              <h4>Inspirado no Olympea</h4>

              <p>
                Uma fragrância elegante inspirada
                em um clássico da perfumaria.
              </p>

            </div>

            <div className="fragrance-card">

              <div className="card-icon">
                ⏳
              </div>

              <h4>Longa duração</h4>

              <p>
                Sensação de cabelo recém-perfumado
                por muito mais tempo.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Fragrance;