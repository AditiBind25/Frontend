// //final code 
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const styles = {
//   container: {
//     minHeight: "100vh",
//     backgroundColor: "#ffffff",
//     backgroundImage: "radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.08) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(16, 185, 129, 0.05) 0px, transparent 50%)",
//     padding: "100px 20px 80px",
//     fontFamily: "'Inter', sans-serif",
//   },
//   inner: {
//     maxWidth: "1000px",
//     margin: "0 auto",
//   },
//   header: {
//     textAlign: "center",
//     marginBottom: "80px",
//   },
//   badge: {
//     background: "#f1f5f9",
//     color: "#4f46e5",
//     padding: "8px 16px",
//     borderRadius: "20px",
//     fontSize: "0.85rem",
//     fontWeight: 700,
//     marginBottom: "20px",
//     display: "inline-block"
//   },
//   title: {
//     fontSize: "clamp(2.5rem, 6vw, 4rem)",
//     fontWeight: 900,
//     letterSpacing: "-0.04em",
//     marginBottom: "20px",
//     background: "linear-gradient(to right, #0f172a, #4f46e5, #06b6d4)",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//   },
//   desc: {
//     fontSize: "1.2rem",
//     lineHeight: 1.8,
//     color: "#475569",
//     maxWidth: "800px",
//     margin: "0 auto",
//   },
//   bentoGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//     gap: "28px",
//     marginTop: "60px",
//   },
//   card: {
//     background: "rgba(255, 255, 255, 0.8)",
//     backdropFilter: "blur(12px)",
//     borderRadius: "32px",
//     padding: "40px",
//     border: "1px solid rgba(226, 232, 240, 0.8)",
//     transition: "transform 0.3s ease",
//   },
//   statValue: {
//     fontSize: "3.5rem",
//     fontWeight: 900,
//     color: "#4f46e5",
//     marginBottom: "8px",
//     display: "block",
//     letterSpacing: "-2px"
//   },
//   statLabel: {
//     fontSize: "1.2rem",
//     fontWeight: 800,
//     color: "#1e293b",
//   }
// };

// const About = () => {
//   const navigate = useNavigate();

//   return (
//     <div style={styles.container}>
//       <div style={styles.inner}>
//         {/* Hero Section */}
//         <section style={styles.header}>
//           <div style={styles.badge}>Our Story & Vision</div>
//           <h1 style={styles.title}>Bridging the Gap Between Learning & Earning.</h1>
//           <p style={styles.desc}>
//             At InternHub, we believe that practical experience is the true currency of the modern world. 
//             Our platform is designed to help students transition from college theory to corporate reality 
//             with high-impact internship opportunities.
//           </p>
//         </section>

//         {/* Bento Grid Stats */}
//         <div style={styles.bentoGrid}>
//           {/* Card 1: Verified Roles */}
//           <div style={styles.card}>
//             <span style={styles.statValue}>2,500+</span>
//             <span style={styles.statLabel}>Verified Internships</span>
//             <p style={{marginTop: "16px", color: "#64748b", lineHeight: 1.6}}>
//               Every single listing on our platform is hand-verified to ensure quality and safety for students.
//             </p>
//           </div>

//           {/* Card 2: Community Impact */}
//           <div style={{...styles.card, backgroundColor: "#0f172a", color: "#fff", border: "none"}}>
//             <span style={{...styles.statValue, color: "#818cf8"}}>10k+</span>
//             <span style={{...styles.statLabel, color: "#fff"}}>Success Stories</span>
//             <p style={{marginTop: "16px", opacity: 0.8, fontSize: "0.95rem", lineHeight: 1.6}}>
//               Over 10,000 students have successfully completed their internships and landed full-time roles through our network.
//             </p>
//           </div>

//           {/* Card 3: Partners */}
//           <div style={styles.card}>
//             <span style={styles.statValue}>400+</span>
//             <span style={styles.statLabel}>Industry Partners</span>
//             <p style={{marginTop: "16px", color: "#64748b", lineHeight: 1.6}}>
//               Partnering with top tech giants, creative agencies, and fast-growing startups across India.
//             </p>
//           </div>
//         </div>

//         {/* Call to Action */}
//         <section style={{marginTop: "120px", textAlign: "center"}}>
//           <h2 style={{fontSize: "2.5rem", fontWeight: 900, color: "#0f172a", marginBottom: "24px", letterSpacing: "-0.02em"}}>
//             Your Career Journey Starts With a Single Click.
//           </h2>
//           <button 
//             onClick={() => navigate('/student/search')}
//             style={{ 
//               padding: "20px 48px", 
//               background: "#4f46e5", 
//               color: "#fff", 
//               borderRadius: "18px", 
//               border: "none", 
//               fontWeight: 800, 
//               fontSize: "1.1rem",
//               cursor: "pointer",
//               boxShadow: "0 20px 40px rgba(79, 70, 229, 0.3)",
//               transition: "all 0.2s ease"
//             }}
//             onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
//             onMouseOut={(e) => e.target.style.transform = "scale(1)"}
//           >
//             Start Applying Now
//           </button>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default About;


//final code
import React from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  container: {
    minHeight: "100vh",
    padding: "100px 20px 80px",
    fontFamily: "'Inter', sans-serif",
    backgroundImage: `
      linear-gradient(
        to bottom right,
        rgba(255,255,255,0.85),
        rgba(255,255,255,0.85)
      ),
      url("https://images.unsplash.com/photo-1522071820081-009f0129c71c")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  inner: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "90px",
  },
  badge: {
    background: "rgba(79,70,229,0.12)",
    color: "#4f46e5",
    padding: "10px 20px",
    borderRadius: "999px",
    fontSize: "0.85rem",
    fontWeight: 800,
    marginBottom: "24px",
    display: "inline-block",
    backdropFilter: "blur(6px)",
  },
  title: {
    fontSize: "clamp(2.8rem, 6vw, 4.2rem)",
    fontWeight: 900,
    letterSpacing: "-0.04em",
    marginBottom: "24px",
    background: "linear-gradient(to right, #0f172a, #4f46e5, #06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  desc: {
    fontSize: "1.15rem",
    lineHeight: 1.9,
    color: "#475569",
    maxWidth: "820px",
    margin: "0 auto",
  },
  bentoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "32px",
    marginTop: "70px",
  },
  card: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(16px)",
    borderRadius: "32px",
    padding: "44px",
    border: "1px solid rgba(226,232,240,0.9)",
    transition: "all 0.35s ease",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
  },
  statValue: {
    fontSize: "3.6rem",
    fontWeight: 900,
    color: "#4f46e5",
    marginBottom: "10px",
    display: "block",
    letterSpacing: "-2px",
  },
  statLabel: {
    fontSize: "1.25rem",
    fontWeight: 800,
    color: "#0f172a",
  },
};

const About = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        {/* Hero Section */}
        <section style={styles.header}>
          <div style={styles.badge}>Our Story & Vision</div>
          <h1 style={styles.title}>
            Bridging the Gap Between Learning & Earning.
          </h1>
          <p style={styles.desc}>
            At InternHub, we believe that practical experience is the true
            currency of the modern world. Our platform is designed to help
            students transition from college theory to corporate reality with
            high-impact internship opportunities.
          </p>
        </section>

        {/* Bento Grid Stats */}
        <div style={styles.bentoGrid}>
          <div style={styles.card}>
            <span style={styles.statValue}>2,500+</span>
            <span style={styles.statLabel}>Verified Internships</span>
            <p style={{ marginTop: "18px", color: "#64748b", lineHeight: 1.7 }}>
              Every single listing on our platform is hand-verified to ensure
              quality and safety for students.
            </p>
          </div>

          <div
            style={{
              ...styles.card,
              background:
                "linear-gradient(135deg, #0f172a, #1e293b)",
              color: "#fff",
              border: "none",
            }}
          >
            <span style={{ ...styles.statValue, color: "#818cf8" }}>
              10k+
            </span>
            <span style={{ ...styles.statLabel, color: "#fff" }}>
              Success Stories
            </span>
            <p
              style={{
                marginTop: "18px",
                opacity: 0.85,
                fontSize: "1rem",
                lineHeight: 1.7,
              }}
            >
              Over 10,000 students have successfully completed internships and
              landed full-time roles through our network.
            </p>
          </div>

          <div style={styles.card}>
            <span style={styles.statValue}>400+</span>
            <span style={styles.statLabel}>Industry Partners</span>
            <p style={{ marginTop: "18px", color: "#64748b", lineHeight: 1.7 }}>
              Partnering with top tech companies, creative agencies, and
              fast-growing startups across India.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <section style={{ marginTop: "130px", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "2.6rem",
              fontWeight: 900,
              color: "#0f172a",
              marginBottom: "30px",
              letterSpacing: "-0.02em",
            }}
          >
            Your Career Journey Starts With a Single Click.
          </h2>

          <button
            onClick={() => navigate("/student/search")}
            style={{
              padding: "22px 52px",
              background: "linear-gradient(to right, #4f46e5, #6366f1)",
              color: "#fff",
              borderRadius: "18px",
              border: "none",
              fontWeight: 800,
              fontSize: "1.1rem",
              cursor: "pointer",
              boxShadow: "0 25px 50px rgba(79,70,229,0.35)",
              transition: "all 0.25s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "scale(1.06)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          >
            Start Applying Now
          </button>
        </section>
      </div>
    </div>
  );
};

export default About;
