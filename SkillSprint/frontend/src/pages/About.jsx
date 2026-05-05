import "../styles/about.css";

export default function About() {
  return (
    <div className="about">
      <div className="about-hero">
        <h2>About SkillSprint</h2>
        <p>
          SkillSprint helps you prepare smarter with AI planners, mock tests, and
          progress tracking.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>Personalized Focus</h3>
          <p>Curate what matters with guided paths and bite-sized tasks.</p>
        </div>
        <div className="about-card">
          <h3>Mock Interview Ready</h3>
          <p>Practice real questions with testcases and instant feedback.</p>
        </div>
        <div className="about-card">
          <h3>Progress That Sticks</h3>
          <p>Track your consistency and celebrate every milestone.</p>
        </div>
      </div>
    </div>
  );
}
