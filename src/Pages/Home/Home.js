import "./Home.css";

function Home() {

  return (

    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <h1>
            Let your dreams become your Passion
          </h1>

          <p>
            Welcome to Harisree Jeevan's Music Academy —
            where passion meets creativity and talent
            becomes excellence.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Explore Courses
            </button>

            <button className="secondary-btn">
              Contact Us
            </button>

          </div>

        </div>

      </section>

      {/* COURSES SECTION */}

      <section className="courses-section">

        <h2>Popular Courses</h2>

        <div className="courses-grid">

          <div className="course-card">
            <h3>🎹 Piano</h3>

            <p>
              Learn classical and modern piano techniques.
            </p>
          </div>

          <div className="course-card">
            <h3>🎸 Guitar</h3>

            <p>
              Acoustic, electric, and fingerstyle guitar training.
            </p>
          </div>

          <div className="course-card">
            <h3>🎤 Vocal Training</h3>

            <p>
              Improve pitch, confidence, and stage performance.
            </p>
          </div>

          <div className="course-card">
            <h3>🥁 Drums</h3>

            <p>
              Master rhythm, timing, and percussion techniques.
            </p>
          </div>

        </div>

      </section>

    </div>

  );
}

export default Home;