import { FaInstagram, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa";




function Home() {
  return (
    <section id="home" className="hero-section d-flex align-items-center" aria-label="Home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 text-white">
            <p className="small-text">WELCOME TO MY WORLD ✨</p>
            <h1 className="display-5 fw-bold">Hi, I'm <span className="name">Adan Shoubaki</span></h1>
            <h2 className="display-6 fw-bold gradient-text">Front-end <span className="text-white">Devloper </span></h2>
            <p className="lead mt-3 text-muted-light">
             "Creating clean, modern, and interactive web experiences."
            </p>

            <div className="mt-4">
              <a className="btn btn-pill btn-light me-3" href="#projects">My Projects</a>
              <a className="btn btn-outline-light btn-pill" href="/resume.pdf">Download CV</a>

 
          <div className="social-icons mt-4">
            <button className="social-btn" aria-label="Instagram">
              <FaInstagram />
            </button>
            <button className="social-btn" aria-label="LinkedIn">
              <FaLinkedin />
            </button>
            <button className="social-btn" aria-label="Email">
              <FaEnvelope />
            </button>
            <button className="social-btn" aria-label="Facebook">
              <FaFacebook />
            </button>
          </div>
            </div>
          </div>

          <div className="col-lg-6 text-center mt-4 mt-lg-0">
            <div className="avatar-wrapper">
              <div className="avatar-frame" aria-hidden="true">
                <img src="/images/image.jpg" alt="Designer Avatar" className="avatar-img" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;
