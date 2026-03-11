import React, { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{
        marginBottom: "14px",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        overflow: "hidden",
        background: "#ffffff",
        boxShadow: "0 10px 25px rgba(15,23,42,0.05)",
        transition: "all 0.3s ease"
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "20px 22px",
          background: isOpen ? "#f8fafc" : "#ffffff",
          border: "none",
          textAlign: "left",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 700,
          color: "#0f172a",
          fontSize: "1rem"
        }}
      >
        {question}
        <span
          style={{
            fontSize: "1.4rem",
            fontWeight: 800,
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "0.3s"
          }}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div
          style={{
            padding: "0 22px 22px",
            background: "#f8fafc",
            color: "#475569",
            fontSize: "0.95rem",
            lineHeight: 1.7
          }}
        >
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "How do I apply for internships on InternHub?",
      a: "First, register or log in to your account. Then go to the 'Find Internships' section, choose a suitable role, and click on the 'Apply' button."
    },
    {
      q: "Are internships on InternHub paid?",
      a: "Most internships listed on InternHub are paid. The stipend amount is clearly mentioned on each internship card before applying."
    },
    {
      q: "How will I know if I am shortlisted?",
      a: "You can check your application status on the 'Application Status' dashboard. Updates are shown when a company reviews or responds to your application."
    },
    {
      q: "Is InternHub free for students?",
      a: "Yes, InternHub is completely free for students. There are no charges for registration or applying for internships."
    },
    {
      q: "Can I apply for multiple internships at the same time?",
      a: "Yes, students can apply for multiple internships based on their skills and interests."
    },
    {
      q: "Do companies on InternHub verify internship listings?",
      a: "Yes, all companies are verified before posting internships to ensure safe and genuine opportunities for students."
    },
    {
      q: "What documents are required to apply?",
      a: "Usually, a basic profile with your skills and education is enough. Some companies may ask for a resume or portfolio."
    },
    {
      q: "Can freshers and beginners apply for internships?",
      a: "Absolutely. InternHub is designed especially for students and freshers looking to gain real-world experience."
    },
    {
      q: "How long does the application process take?",
      a: "Applying for an internship usually takes only a few minutes once your profile is completed."
    },
    {
      q: "Will I get notifications about my applications?",
      a: "Yes, you will receive updates and notifications regarding your application status on your dashboard."
    },
    {
      q: "Can companies contact me directly?",
      a: "Yes, if a company shortlists you, they may contact you directly through the platform or via email."
    },
    {
      q: "Is remote internship available on InternHub?",
      a: "Yes, InternHub offers both remote and on-site internship opportunities depending on the company."
    },
    {
      q: "How can I improve my chances of getting selected?",
      a: "Make sure your profile is complete, highlight relevant skills, and apply to internships that match your interests."
    }
  ];

  return (
    <div
      style={{
        padding: "90px 20px",
        maxWidth: "900px",
        margin: "0 auto",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.6rem",
          fontWeight: 900,
          marginBottom: "16px",
          color: "#0f172a"
        }}
      >
        Frequently Asked Questions
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#64748b",
          marginBottom: "50px",
          fontSize: "1.05rem"
        }}
      >
        Everything you need to know about using InternHub
      </p>

      {faqs.map((f, i) => (
        <FAQItem key={i} question={f.q} answer={f.a} />
      ))}
    </div>
  );
};

export default FAQ;
