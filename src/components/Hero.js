import "../styles/hero.css";
import port from "../assets/port.jpeg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I’m BUDDA VENU</h1>
          <h2>Frontend Developer</h2>
          <p>
            I build responsive and interactive web applications using
            HTML, CSS, JavaScript, and React.
          </p>

          <div className="hero-buttons">
            <button className="btn primary">View Projects</button>
            <button className="btn secondary">Contact Me</button>
          </div>
        </div>

        <div className="hero-image">
          <img src={port} alt="Buda Venu" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
