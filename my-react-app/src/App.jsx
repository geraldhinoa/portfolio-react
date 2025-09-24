import "./App.css";

function App() {
  return (
    <div className="container">
      {/* ==== NAVBAR ==== */}
      <nav className="navbar">
        <h1 className="logo">My Portfolio</h1>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* ==== HEADER ==== */}
      <header>
        <h1 className="fade-in">Halo Broo 👋</h1>
        <h2 className="fade-in">Ini React pertamaku 🚀</h2>
        <p className="fade-in">Welcome to my simple portfolio website!</p>

        <img
          src="https://via.placeholder.com/150"
          alt="Foto Profil"
          className="profile-pic fade-in"
        />

        <h3 className="fade-in">Geraldhino</h3>
        <p className="fade-in">Mahasiswa Informatika | Belajar React JS 🚀</p>

        <div className="links fade-in">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-github"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-linkedin"
          >
            LinkedIn
          </a>
        </div>
      </header>

      {/* ==== ABOUT ==== */}
      <section id="about" className="fade-in">
        <h2>About Me</h2>
        <p>
          Halo, saya <b>Geraldhino</b> 👋. Mahasiswa Informatika yang lagi
          belajar React JS. Suka ngoding, desain, dan bikin project seru 🚀.
        </p>
      </section>

      {/* ==== PROJECTS ==== */}
      <section id="projects" className="fade-in">
        <h2>My Projects</h2>
        <div className="projects">
          <div className="project-card">🎯 Portfolio Website</div>
          <div className="project-card">📚 Aplikasi Perpustakaan</div>
          <div className="project-card">🍔 Website Kantin Online</div>
        </div>
      </section>

      {/* ==== CONTACT ==== */}
      <section id="contact" className="fade-in">
        <h2>Contact Me</h2>
        <p>Email: geraldhino@example.com</p>
        <button className="btn btn-glow">Klik Aku</button>
      </section>
    </div>
  );
}

export default App;
