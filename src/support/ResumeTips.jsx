// import React from "react";

// const ResumeTips = () => {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#f8fafc",
//         padding: "80px 20px",
//         fontFamily: "'Inter', sans-serif"
//       }}
//     >
//       {/* PAGE HEADER */}
//       <div style={{ maxWidth: "1100px", margin: "0 auto 50px" ,textAlign:"center"}}>
//         <h1
//           style={{
//             fontSize: "2.6rem",
//             fontWeight: 900,
//             color: "#0f172a",
//             marginBottom: "10px"
//           }}
//         >
//           Resume Tips for Students
//         </h1>
//         <p
//           style={{
//             fontSize: "1.1rem",
//             color: "#64748b",
//             lineHeight: 1.6
//           }}
//         >
//           Practical guidance to help students create a strong resume and get
//           shortlisted faster.
//         </p>
//       </div>

//       {/* CARD GRID */}
//       <div
//         style={{
//           maxWidth: "1100px",
//           margin: "0 auto",
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))",
//           gap: "28px"
//         }}
//       >
//         <Card
//           title="Resume Basics"
//           points={[
//             "Keep your resume limited to one page.",
//             "Use a clean and simple format.",
//             "Avoid spelling and grammar mistakes.",
//             "Use a professional email address."
//           ]}
//         />

//         <Card
//           title="What to Include in Resume"
//           points={[
//             "Personal details (Name, Email, Phone).",
//             "Education details.",
//             "Skills (technical & soft).",
//             "Projects or internship experience.",
//             "Certifications (if any)."
//           ]}
//         />

//         <Card
//           title="Skills Section Tips"
//           points={[
//             "Mention only relevant skills.",
//             "Do not add skills you don’t know.",
//             "Group skills for better readability."
//           ]}
//           extra="Example: Frontend – HTML, CSS, React | Backend – Node.js, MongoDB"
//         />

//         <Card
//           title="Project Section (Very Important)"
//           points={[
//             "Mention both college and personal projects.",
//             "Explain projects in 2–3 short lines.",
//             "Clearly state technologies used."
//           ]}
//           extra="Example: Developed InternHub using React & Node.js with student and admin modules."
//         />

//         <Card
//           title="Common Resume Mistakes"

//           points={[
//             "Writing long paragraphs.",
//             "Adding unnecessary personal details.",
//             "Using copied resume templates.",
//             "Mentioning fake skills."
//           ]}
//         />

//         <Card
//           title="Final Resume Checklist"
//           points={[
//             "Resume is one page.",
//             "No spelling mistakes.",
//             "Relevant skills mentioned.",
//             "Projects explained clearly.",
//             "Professional file name (Aditi_Resume.pdf)."
//           ]}
//         />
//       </div>
//     </div>
//   );
// };

// /* ===== CARD COMPONENT ===== */

// const Card = ({ title, points, extra, danger }) => (
//   <div
//     style={{
//       background: "#ffffff",
//       borderRadius: "18px",
//       padding: "32px",
//       border: danger ? "1px solid #fecaca" : "1px solid #e5e7eb",
//       boxShadow: "0 12px 28px rgba(15,23,42,0.06)"
//     }}
//   >
//     <h2
//       style={{
//         fontSize: "1.4rem",
//         fontWeight: 800,
//         color: danger ? "#b91c1c" : "#0f172a",
//         marginBottom: "16px"
//       }}
//     >
//       {title}
//     </h2>

//     <ul style={{ paddingLeft: "20px", color: "#334155", lineHeight: 1.8 }}>
//       {points.map((p, i) => (
//         <li key={i}>{p}</li>
//       ))}
//     </ul>

//     {extra && (
//       <div
//         style={{
//           marginTop: "16px",
//           padding: "12px 14px",
//           background: "#f8fafc",
//           borderLeft: "4px solid #4f46e5",
//           borderRadius: "8px",
//           color: "#0f172a",
//           fontSize: "0.95rem",
//           fontWeight: 600
//         }}
//       >
//         {extra}
//       </div>
//     )}
//   </div>
// );

// export default ResumeTips;





//responsive code ui 

import React from "react";

const GradientOrb = ({ className }) => (
    <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} />
);

const ResumeTips = () => {
    return (
        <>
            <style>{`
        @media (max-width: 768px) {
          .resume-container {
            padding: 60px 16px !important;
          }

          .resume-header h1 {
            font-size: 2.2rem !important;
          }

          .resume-grid {
            grid-template-columns: 1fr !important;
          }

          .resume-card {
            padding: 24px !important;
          }
        }
      `}</style>

            <div
                className="resume-container bg-mesh-gradient-light animate-fade-in"
                style={{
                    minHeight: "100vh",
                    padding: "100px 20px",
                    fontFamily: "'Inter', sans-serif",
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                {/* DECORATIVE ORBS */}
                <GradientOrb className="w-96 h-96 bg-indigo-300/20 -top-20 -left-20 animate-pulse-slow" />
                <GradientOrb className="w-80 h-80 bg-purple-300/15 top-40 right-0 animate-pulse-slow" style={{ animationDelay: "2s" }} />
                <GradientOrb className="w-64 h-64 bg-pink-300/10 bottom-10 left-1/4 animate-pulse-slow" style={{ animationDelay: "4s" }} />

                {/* PAGE HEADER */}
                <div
                    className="resume-header relative z-10"
                    style={{
                        maxWidth: "900px",
                        margin: "0 auto 64px",
                        textAlign: "center",
                    }}
                >

                    <h1
                        className="gradient-text-brand section-title-accent animate-slide-up"
                        style={{
                            fontSize: "3.5rem",
                            fontWeight: 900,
                            marginBottom: "24px",
                            letterSpacing: "-0.02em"
                        }}
                    >
                        Resume Tips for Students
                    </h1>
                    <p
                        className="animate-slide-up-delay"
                        style={{
                            fontSize: "1.15rem",
                            color: "#64748b",
                            lineHeight: 1.7,
                            maxWidth: "600px",
                            margin: "0 auto"
                        }}
                    >
                        Master the art of resume building and stand out from the crowd. Our guided tips help you get shortlisted by top companies faster.
                    </p>
                </div>

                {/* CARD GRID */}
                <div
                    className="resume-grid relative z-10"
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
                        gap: "32px",
                    }}
                >
                    <div className="animate-slide-up">
                        <Card
                            icon="💡"
                            title="Resume Basics"
                            points={[
                                "Keep your resume strictly to one page.",
                                "Use a clean, modern, and simple format.",
                                "Zero tolerance for spelling or grammar errors.",
                                "Ensure you use a professional email handle.",
                            ]}
                        />
                    </div>

                    <div className="animate-slide-up-delay">
                        <Card
                            icon="📦"
                            title="Essential Components"
                            points={[
                                "Contact Info: Name, Email, LinkedIn, Phone.",
                                "Education: Degree, CGPA, Graduation Year.",
                                "Skills: Categorize into Technical & Soft skills.",
                                "Experience: Projects, Internships, Volunteering.",
                                "Certifications: Highlighting relevant achievements.",
                            ]}
                        />
                    </div>

                    <div className="animate-slide-up-delay-2">
                        <Card
                            icon="⚡"
                            title="Skills Section Tips"
                            points={[
                                "Prioritize skills relevant to the job role.",
                                "Honesty is key—only list what you know.",
                                "Group skills (e.g., Languages, Frameworks).",
                            ]}
                            extra="Pro-Tip: Frontend: React, Tailwind | Backend: Node.js, Express"
                        />
                    </div>

                    <div className="animate-slide-up-delay-3">
                        <Card
                            icon="🚀"
                            title="Projects (Critical)"
                            points={[
                                "Showcase both academic and personal projects.",
                                "Use the 'Action Verb + Result' format.",
                                "Clearly define the tech stack for each project.",
                            ]}
                            extra="Example: Architected InternHub using MERN stack to facilitate seamless student-to-company matching."
                        />
                    </div>

                    <div className="animate-slide-up" style={{ animationDelay: "0.6s" }}>
                        <Card
                            icon="⚠️"
                            title="Fatal Mistakes"
                            danger
                            points={[
                                "Writing long, unreadable paragraphs.",
                                "Including irrelevant personal details (age, religion).",
                                "Using generic, over-used resume templates.",
                                "Inflating skills or experience.",
                            ]}
                        />
                    </div>

                    <div className="animate-slide-up" style={{ animationDelay: "0.75s" }}>
                        <Card
                            icon="✅"
                            title="Final Checklist"
                            points={[
                                "File is exported as a high-quality PDF.",
                                "Naming convention: FirstName_LastName_Resume.pdf",
                                "All hyperlinks (GitHub, Portfolio) are clickable.",
                                "Layout is balanced with adequate whitespace.",
                                "Keywords match the job description.",
                            ]}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

/* ===== ENHANCED CARD COMPONENT ===== */

const Card = ({ icon, title, points, extra, danger }) => (
    <div
        className="resume-card glass-card card-hover"
        style={{
            borderRadius: "24px",
            padding: "40px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            border: danger ? "1px solid rgba(239, 68, 68, 0.2)" : "1px solid rgba(255, 255, 255, 0.3)",
        }}
    >
        <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-sm ${danger ? "bg-red-50" : "bg-indigo-50"}`}>
                {icon}
            </div>
            <h2
                style={{
                    fontSize: "1.4rem",
                    fontWeight: 800,
                    color: danger ? "#991b1b" : "#1e293b",
                    margin: 0,
                    letterSpacing: "-0.01em"
                }}
            >
                {title}
            </h2>
        </div>

        <ul style={{
            padding: 0,
            margin: 0,
            listStyle: "none",
            color: "#475569",
            lineHeight: 1.7,
            fontSize: "0.95rem",
            flexGrow: 1
        }}>
            {points.map((p, i) => (
                <li key={i} className="flex gap-3 mb-3 items-start">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${danger ? "bg-red-400" : "bg-indigo-500"}`} />
                    {p}
                </li>
            ))}
        </ul>

        {extra && (
            <div
                style={{
                    marginTop: "24px",
                    padding: "16px",
                    background: "rgba(79, 70, 229, 0.04)",
                    borderLeft: "4px solid #4f46e5",
                    borderRadius: "12px",
                    color: "#1e293b",
                    fontSize: "0.85rem",
                    lineHeight: 1.5,
                    fontWeight: 500
                }}
            >
                {extra}
            </div>
        )}
    </div>
);

export default ResumeTips;
