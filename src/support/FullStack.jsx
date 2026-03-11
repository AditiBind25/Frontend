import React from "react";

const FullStack = () => {
  return (
    <>
      <style>{`
        .fs-page {
          background: #f8fafc;
          min-height: 100vh;
          padding: 60px 20px;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .fs-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .fs-hero {
          text-align: center;
          margin-bottom: 60px;
        }

        .fs-hero h1 {
          font-size: 2.6rem;
          font-weight: 900;
          color: #0f172a;
          margin-bottom: 14px;
        }

        .fs-hero p {
          font-size: 1.05rem;
          color: #64748b;
          max-width: 720px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .fs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 28px;
          margin-bottom: 70px;
        }

        .fs-card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 18px;
          padding: 26px 24px;
          box-shadow: 0 12px 28px rgba(15,23,42,0.05);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .fs-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 36px rgba(15,23,42,0.08);
        }

        .fs-icon {
          font-size: 2rem;
          margin-bottom: 14px;
        }

        .fs-card h3 {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 10px;
        }

        .fs-card p {
          font-size: 0.92rem;
          color: #475569;
          line-height: 1.6;
        }

        .fs-section {
          margin-bottom: 70px;
        }

        .fs-section h2 {
          font-size: 1.9rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 18px;
        }

        .fs-section p {
          font-size: 1rem;
          color: #475569;
          line-height: 1.8;
          max-width: 900px;
        }

        .fs-stack {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
          margin-top: 28px;
        }

        .fs-stack-item {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 20px;
          text-align: center;
        }

        .fs-stack-item h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .fs-stack-item span {
          font-size: 0.85rem;
          color: #64748b;
        }

        .fs-cta {
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          border-radius: 22px;
          padding: 50px 30px;
          text-align: center;
          color: #ffffff;
        }

        .fs-cta h2 {
          font-size: 2rem;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .fs-cta p {
          font-size: 1rem;
          opacity: 0.95;
          margin-bottom: 24px;
        }

        .fs-cta a {
          display: inline-block;
          padding: 14px 32px;
          background: #ffffff;
          color: #4f46e5;
          border-radius: 14px;
          font-weight: 800;
          text-decoration: none;
        }

        @media (max-width: 640px) {
          .fs-hero h1 {
            font-size: 2.1rem;
          }
        }
      `}</style>

      <div className="fs-page">
        <div className="fs-container">
          {/* HERO */}
          <section className="fs-hero">
            <h1>What is Full Stack Development?</h1>
            <p>
              Full Stack Development refers to building complete web applications
              — from user interfaces to backend logic and databases. A full stack
              developer works on both the frontend and backend of an application.
            </p>
          </section>

          {/* FEATURES */}
          <section className="fs-grid">
            <div className="fs-card">
              <div className="fs-icon">🎨</div>
              <h3>Frontend Development</h3>
              <p>
                Focuses on user interfaces and user experience using technologies
                like HTML, CSS, JavaScript, React, and modern UI frameworks.
              </p>
            </div>

            <div className="fs-card">
              <div className="fs-icon">⚙️</div>
              <h3>Backend Development</h3>
              <p>
                Handles server-side logic, APIs, authentication, and business
                logic using Node.js, Express, Java, Python, etc.
              </p>
            </div>

            <div className="fs-card">
              <div className="fs-icon">🗄️</div>
              <h3>Database Management</h3>
              <p>
                Manages data using databases like MongoDB, MySQL, PostgreSQL,
                ensuring security, performance, and scalability.
              </p>
            </div>
          </section>

          {/* STACK */}
          <section className="fs-section">
            <h2>Popular Full Stack Technologies</h2>
            <p>
              A full stack developer uses a combination of frontend, backend, and
              database technologies to build scalable applications.
            </p>

            <div className="fs-stack">
              <div className="fs-stack-item">
                <h4>Frontend</h4>
                <span>HTML, CSS, JavaScript, React</span>
              </div>
              <div className="fs-stack-item">
                <h4>Backend</h4>
                <span>Node.js, Express</span>
              </div>
              <div className="fs-stack-item">
                <h4>Database</h4>
                <span>MongoDB, MySQL</span>
              </div>
              <div className="fs-stack-item">
                <h4>Tools</h4>
                <span>Git, GitHub, Postman</span>
              </div>
            </div>
          </section>

          {/* CAREER */}
          <section className="fs-section">
            <h2>Why Choose Full Stack Development?</h2>
            <p>
              Full stack developers are highly in demand because they understand
              the complete application lifecycle. They can build, deploy, and
              maintain products independently or as part of a team.
            </p>
          </section>

          {/* CTA */}
          <section className="fs-cta">
            <h2>Start Your Full Stack Journey</h2>
            <p>
              Learn modern technologies, build real projects, and become job-ready
              with full stack development skills.
            </p>
            <a href="/register">Get Started</a>
          </section>
        </div>
      </div>
    </>
  );
};

export default FullStack;
