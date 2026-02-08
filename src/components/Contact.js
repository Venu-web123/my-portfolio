import "../styles/contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p>
        I’m currently learning and building projects. Feel free to connect with
        me!
      </p>

      <div className="contact-links">
        <a
          href="https://www.linkedin.com/in/budda-venu-8bb405332"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/Venu-web123"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a href="mailto:venubudda6@gmail.com">Email</a>
      </div>
    </section>
  );
}

export default Contact;

