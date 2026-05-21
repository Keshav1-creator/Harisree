import "./Contact.css";

function Contact() {

  return (

    <div className="contact-page">

      <section className="contact-hero">

        <h1>Contact Us</h1>

        <p>
          Reach out to Harisree Jeevan's Music Academy.
        </p>

      </section>

      <section className="contact-container">
       
       <div className="main-contact-container">

        <div className="contact-info">

          <h2>Academy Details</h2>

          <p>📍 Pantheerankavu | Eranjipalam</p>

          <p>📞 +91 9744547790, +91 7356358460
          </p>

          <p>✉️ jeevannandan@gmail.com</p>

        </div>

        <div className="address-info">

          <h2>Academy Address</h2>

          <p>📍 Pantheerankavu:</p>
              <p>   2nd Floor, Ayisha Building
                    Near Ponkudam Jewellery
                    Old Manakkadavu road
              </p>
          <p>📍 Eranjippalam:</p>
              <p>   3rd Floor, City Light Building
                    Near Surya Silks
                    Wayanad road
          </p>


        </div>

     </div>

      </section>

    </div>

  );
}

export default Contact;