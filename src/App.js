import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Courses from "./Pages/Courses/Courses";
import Faculty from "./Pages/Faculty/Faculty";
import Events from "./Pages/Events/Events";
import Admissions from "./Pages/Admissions/Admissions";
import Contact from "./Pages/Contact/Contact";
import Products from "./Pages/Products/Products";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Navigation */}
        <Navbar />

        {/* Main Routes */}
        <main>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/courses" element={<Courses />} />

            <Route path="/faculty" element={<Faculty />} />

            <Route path="/events" element={<Events />} />

            <Route path="/admissions" element={<Admissions />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <div
                  style={{
                    padding: "120px 20px",
                    textAlign: "center",
                    minHeight: "60vh",
                  }}
                >
                  <h1>404</h1>
                  <p>Page Not Found</p>
                </div>
              }
            />

          </Routes>
        </main>

        {/* Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
};

export default App;
