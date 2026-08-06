import "./Ingredients.css";

function Ingredients() {
  return (
    <section className="ingredients" id="ingredientes">

      <div className="container ingredients-container">

        <div className="ingredients-image">

          <img
            src="/images/product-angle.png"
            alt="Queridinho Supreme"
          />

        </div>

        <div className="ingredients-content">

          <p className="ingredients-eyebrow">
            COMO FUNCIONA
          </p>

          <h2>
            A combinação perfeita entre
            tratamento e perfumação.
          </h2>

          <p className="ingredients-description">
            Uma seleção de óleos vegetais nutritivos aliada a uma
            fragrância premium para deixar seus fios macios,
            luminosos e deliciosamente perfumados.
          </p>

          <div className="ingredients-list">

            <div className="ingredient">

              <div className="ingredient-icon">
                🌿
              </div>

              <div>

                <h3>Óleo de Jojoba</h3>

                <p>
                  Nutre profundamente sem deixar os fios pesados.
                </p>

              </div>

            </div>

            <div className="ingredient">

              <div className="ingredient-icon">
                🥥
              </div>

              <div>

                <h3>Óleo de Buriti</h3>

                <p>
                  Intensifica o brilho natural e protege os cabelos.
                </p>

              </div>

            </div>

            <div className="ingredient">

              <div className="ingredient-icon">
                🍃
              </div>

              <div>

                <h3>Óleo de Patauá</h3>

                <p>
                  Reduz o frizz e proporciona toque extremamente sedoso.
                </p>

              </div>

            </div>

            <div className="ingredient">

              <div className="ingredient-icon">
                🌸
              </div>

              <div>

                <h3>Fragrância Premium</h3>

                <p>
                  Inspirada no Olympea para perfumar seus fios durante horas.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Ingredients;