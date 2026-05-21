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
          <h2>🎹 Keyboard & Piano</h2>

          <p>
            Learn classical, western, and contemporary piano techniques.
          </p>

          <span>Duration: 6 Months</span>
        </div>

        <div className="course-card">
          <h2>🎸 Guitar</h2>

          <p>
            Acoustic and electric guitar lessons from beginner to advanced.
          </p>

          <span>Duration: 6 Months</span>
        </div>

        <div className="course-card">
          <h2>🎤 Vocal Training</h2>

          <p>
            Carnatic, western, and stage performance vocal coaching.
          </p>

          <span>Duration: 1 Year</span>
        </div>

        <div className="course-card">
          <h2>🥁 Drums</h2>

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