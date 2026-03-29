import "./App.css";

function App() {
  return (
    <main className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow hero-glow-left" aria-hidden="true" />
        <div className="hero-glow hero-glow-right" aria-hidden="true" />

        <div className="hero-card">
          <p className="eyebrow">CTSE LAB 07</p>
          <h1 id="hero-title">Static Frontend Demo</h1>
          <p className="subtitle">
            This is a dummy hero-only interface built for presentation.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary">
              Explore Design
            </button>
            <button type="button" className="btn btn-ghost">
              Learn More
            </button>
          </div>
          <p className="helper-text">
            Single hero section • responsive layout • static content
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
