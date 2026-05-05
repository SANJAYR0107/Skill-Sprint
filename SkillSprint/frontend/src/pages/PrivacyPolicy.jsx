import "../styles/privacy-policy.css";

export default function PrivacyPolicy() {
  return (
    <div className="privacy-page">
      <div className="privacy-card">
        <h1>Privacy Policy</h1>
        <p className="privacy-updated">Last updated: February 17, 2026</p>

        <section>
          <h2>What we collect</h2>
          <p>
            SkillSprint stores account data (name/email), learning telemetry, adaptive scoring data,
            and optional placement-tracker information.
          </p>
        </section>

        <section>
          <h2>Why we collect it</h2>
          <p>
            We use this data to deliver coding practice features, personalize recommendations,
            and keep the platform secure and reliable.
          </p>
        </section>

        <section>
          <h2>Your controls</h2>
          <p>
            You can export your data using <code>/api/users/data-export</code> and delete your
            account using <code>/api/users/delete-account</code>.
          </p>
        </section>

        <section>
          <h2>Retention</h2>
          <p>
            Operational logs and analytics are retained for a limited period (default 180 days) and
            then removed by scheduled cleanup.
          </p>
        </section>

        <section>
          <h2>Security</h2>
          <p>
            Passwords are hashed, refresh tokens are stored as hashes, and authentication/comment
            endpoints are rate-limited to reduce abuse.
          </p>
        </section>
      </div>
    </div>
  );
}
