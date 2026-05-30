import "./Courses.css";

function Courses() {
  return (
    <div className="courses-page">

      <section className="courses-hero">

        <h1>Our Courses</h1>

        <p>
          Professional music training programs for students
          of all age groups and skill levels.
        </p>

      </section>

      <section className="courses-container">

        <div className="course-card">
          <h2>🎤Classical Music (Carnatic)</h2>

          <p>
            Learn the fundamentals of Carnatic music, including ragas, talas, and vocal techniques.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>

        </div>

        <div className="course-card">
          <h2>🎻 Violin (Eastern)</h2>

          <p>
            Learn the fundamentals of Violin, get to know Ragas, Talas, Gamakas and bowing techniques.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>

        </div>

        <div className="course-card">
          <h2>🪈 Flute (Carnatic and Hindustani)</h2>

          <p>
            Learn the fundamentals of Flute, including breath control, finger techniques, and improvisation.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>

        </div>

        <div className="course-card">
          <h2>🪘 Tabala</h2>

          <p>
            Rhythm training and professional Tabala performance techniques.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>

        </div>

        <div className="course-card">
          <h2>🎹 Keyboard & Piano</h2>

          <p>
            Learn classical, western, and contemporary piano techniques.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>
        </div>

        <div className="course-card">
          <h2>🎸 Guitar</h2>

          <p>
            Acoustic and electric guitar lessons from beginner to advanced.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>
        </div>

        <div className="course-card">
          <h2>🎤 Karaoke classes</h2>

          <p>
            Stage performance vocal coaching.
          </p>

          <span>Class Duration: 1 Hour<br></br></span>

          <span>Frequency: Weekly Once<br></br></span>

          <span>Monthly Classes: 4</span>
        </div>

        <div className="course-card">
          <h2>Dance</h2>
          
          <p>
            Rhythm training and professional drum performance techniques.
          </p>

          <span>Duration: 8 Months</span>
        </div>

      </section>

    </div>
  );
}

export default Courses;