import "./Admissions.css";
import { useNavigate } from "react-router-dom";


function Admissions() {
  const navigate = useNavigate();

  return (

    <div className="admissions-page">

      <section className="admissions-hero">

        <h1>Admissions</h1>

        <p>
          Begin your musical journey with Harisree Jeevan's Music Academy.
        </p>

      </section>

      <section className="admissions-container">

        <div 
          className="admission-card" 
          onClick={() => navigate("/courses")}
        >
          <h2>Step 1</h2>

          <p>
            Choose your preferred music course.
          </p>

        </div>

        <div className="admission-card">

          <h2>Step 2</h2>

          <p>
            Submit the admission enquiry form.
          </p>

        </div>

        <div className="admission-card">

          <h2>Step 3</h2>

          <p>
            Attend a basic assessment session.
          </p>

        </div>

        <div className="admission-card">

          <h2>Step 4</h2>

          <p>
            Start your music classes.
          </p>

        </div>

      </section>

    </div>

  );
}

export default Admissions;