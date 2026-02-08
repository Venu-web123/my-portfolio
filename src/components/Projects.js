import "../styles/projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-list">
        <div className="project-card">
          <h3>To-Do List App</h3>
          <p>
            A simple to-do list application to add, delete, and manage daily
            tasks using HTML, CSS, and JavaScript.
          </p>
          <p className="tech">Tech: HTML, CSS, JavaScript</p>
          <button className="btn primary" disabled>
            Code coming soon
          </button>
        </div>

        <div className="project-card">
          <h3>Random Password Generator</h3>
          <p>
            A Python program that generates strong and random passwords based on
            user-defined length.
          </p>
          <p className="tech">Tech: Python</p>
          <button className="btn primary" disabled>
            Code coming soon
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;




