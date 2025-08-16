
import React, { useState , useEffect} from "react";

import { TbCirclesRelation } from "react-icons/tb";
<TbCirclesRelation />

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
    useEffect(() => {
    const onScroll = () => {
      const nav = document.querySelector(".navbar");
      if (!nav) return;
      if (window.scrollY > 10) nav.classList.add("navbar-scrolled");
      else nav.classList.remove("navbar-scrolled");
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top bg-transparent">
          <div className="container">
           <span className="navbar-brand fw-bold">
  <TbCirclesRelation style={{ fontSize: "30px", color: "#cdd0d5ff" }} />
</span>


            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="mainNav">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
<li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "home" ? "active" : ""}`}
    onClick={() => {
      setActiveSection("home");
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }}
  >
   Home
  </button>
</li>
                 <li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "skills" ? "active" : ""}`}
    onClick={() => {setActiveSection("skills");document.getElementById("skills")?.scrollIntoView({behavior:"smooth"})}}>    Skills
  </button>
</li>
      
   <li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "services" ? "active" : ""}`}
    onClick={() => {setActiveSection("services");
document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
     } }>    Services
  </button>
</li>
          <li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "education" ? "active" : ""}`}
    onClick={() => {setActiveSection("education");document.getElementById("education")?.scrollIntoView({behavior:"smooth"})}}>    Education
  </button>
</li>
                <li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "experience" ? "active" : ""}`}
    onClick={() => {setActiveSection("experience");document.getElementById("experience")?.scrollIntoView({behavior:"smooth"})}}> Experience
  </button>
</li>
               <li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "projects" ? "active" : ""}`}
    onClick={() =>{ setActiveSection("projects");document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}}>    Our Works
  </button>
</li>
               <li className="nav-item">
  <button
    className={`nav-link btn ${activeSection === "testimonials" ? "active" : ""}`}
    onClick={() => {setActiveSection("testimonials");document.getElementById("testimonials")?.scrollIntoView({behavior:"smooth"})}}>    Reviews
  </button>
</li>
              </ul>
              <button className="btn btn-primary ms-3" onClick={() => {setActiveSection("contact");document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}}>Contact Us</button>
            </div>
          </div>
        </nav>
      </header>

    </>
  );
}

export default Navbar;


