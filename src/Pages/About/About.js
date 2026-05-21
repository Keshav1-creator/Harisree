import "./About.css";

function About() {

  return (

    <div className="about-page">

      {/* HERO SECTION */}

      <section className="about-hero">
        <h1 align="center">   
            About Harisree
        </h1>

        <p>
          Inspiring creativity, passion, and musical excellence
          through professional music education.
        </p>

      </section>

      {/* ABOUT CONTENT */}

      <section className="about-content">

        <div className="about-text">

          <h2>
            Our Story
          </h2>

          <p>
            Harisree Jeevan's Music Academy was founded
            with the vision of nurturing musical talent
            and creating a space where students can
            confidently express themselves through music.
          </p>

          <p>
            We provide professional training in vocals,
            piano, keyboard, guitar, drums, and more,
            helping students of all ages build both
            technical skill and artistic confidence.
          </p>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070"
            alt="Music Academy"
          />

        </div>

      </section>

      {/* VISION MISSION */}

      <section className="vision-section">

        <div className="vision-card">

          <h2>
            🎯 Our Vision
          </h2>

          <p>
            To become one of the leading music academies
            that empowers students through creativity,
            discipline, and artistic excellence.
          </p>

        </div>

        <div className="vision-card">

          <h2>
            🚀 Our Mission
          </h2>

          <p>
            To provide high-quality music education
            using modern teaching methods and
            experienced mentors.
          </p>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="why-section">

        <h2>
          Why Choose Us
        </h2>

        <div className="why-grid">

          <div className="why-card">

            <h3>🎵 Expert Trainers</h3>

            <p>
              Learn from experienced musicians
              and certified instructors.
            </p>

          </div>

          <div className="why-card">

            <h3>🏆 Performance Opportunities</h3>

            <p>
              Participate in concerts, workshops,
              and live events regularly.
            </p>

          </div>

          <div className="why-card">

            <h3>🎹 Modern Learning</h3>

            <p>
              Practical and interactive classes
              for all skill levels.
            </p>

          </div>

          <div className="why-card">

            <h3>🌟 Friendly Environment</h3>

            <p>
              Positive and supportive atmosphere
              for creative growth.
            </p>

          </div>

        </div>

      </section>

    </div>

  );
}

export default About;