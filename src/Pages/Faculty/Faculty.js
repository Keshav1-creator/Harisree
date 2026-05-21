import "./Faculty.css";

function Faculty() {

  return (

    <div className="faculty-page">

      <section className="faculty-hero">

        <h1>Our Faculty</h1>

        <p>
          Learn from experienced musicians and professional trainers.
        </p>

      </section>

      <section className="faculty-container">

        <div className="faculty-card">

          <div className="faculty-image"></div>

          <h2>Jeevan Harisree</h2>

          <h4>Founder & Music Director</h4>

          <p>
            Expert in vocal training and live performance coaching.
          </p>

        </div>

        <div className="faculty-card">

          <div className="faculty-image"></div>

          <h2>Arun Krishna</h2>

          <h4>Guitar Trainer</h4>

          <p>
            Specialised in acoustic and electric guitar training.
          </p>

        </div>

        <div className="faculty-card">

          <div className="faculty-image"></div>

          <h2>Anjali Menon</h2>

          <h4>Piano Instructor</h4>

          <p>
            Classical piano expert with international certifications.
          </p>

        </div>

      </section>

    </div>

  );
}

export default Faculty;