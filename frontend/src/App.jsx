import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>CollabAI</h2>

        <div className="nav-links">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      <section className="hero">
        <span className="tag">AI-Powered Workspace</span>

        <h1>
          Collaborate smarter,
          <br />
          create together.
        </h1>

        <p>
          A real-time collaborative workspace for teams with
          AI-powered tools, document editing and task management.
        </p>

        <button className="start-btn">
          Start Collaborating
        </button>
      </section>
    </>
  );
}

export default App;