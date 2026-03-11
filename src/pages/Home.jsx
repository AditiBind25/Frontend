import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import InternshipCard from "../components/InternshipCard";

// Background images
import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";

// How InternHub Works images
import step1 from "../assets/step1.jpg";
import step2 from "../assets/step2.jpg";
import step3 from "../assets/step3.jpg";

/* ── small helpers ── */
const GradientOrb = ({ className }) => (
  <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} />
);

const features = [
  {
    icon: "📋",
    num: "01",
    title: "Verified Opportunities",
    desc: "Every internship is verified by our team. No scams, no fake offers — only legitimate opportunities from real companies.",
    from: "from-indigo-500",
    to: "to-blue-500",
  },
  {
    icon: "⚡",
    num: "02",
    title: "Quick Applications",
    desc: "Apply in under a minute with your pre-built profile. We streamline the process so you focus on what matters.",
    from: "from-purple-500",
    to: "to-indigo-500",
  },
  {
    icon: "🎯",
    num: "03",
    title: "Targeted Matching",
    desc: "Our smart matching connects you with internships that align perfectly with your skills and career aspirations.",
    from: "from-pink-500",
    to: "to-purple-500",
  },
];

const steps = [
  {
    img: step1,
    num: "1",
    title: "Tell us about yourself",
    desc: "Create your profile with skills, interests, and career goals so we can recommend the most relevant internships.",
    accent: "from-indigo-500 to-blue-500",
    bg: "from-indigo-50 to-blue-50",
  },
  {
    img: step2,
    num: "2",
    title: "Get applying",
    desc: "Browse internships, apply easily, and track your application status from your dashboard.",
    accent: "from-purple-500 to-indigo-500",
    bg: "from-purple-50 to-indigo-50",
  },
  {
    img: step3,
    num: "3",
    title: "It's time to celebrate",
    desc: "Get selected, receive confirmation, and begin your internship journey with confidence.",
    accent: "from-pink-500 to-purple-500",
    bg: "from-pink-50 to-purple-50",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const bgImages = [image1, image2];
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen font-['Inter',sans-serif] overflow-x-hidden">

      {/* ─────────────── HERO ─────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.88)),
            url(${bgImages[currentBg]})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "background-image 1.2s ease-in-out",
        }}
      >
        {/* Ambient orbs */}
        <GradientOrb className="w-96 h-96 bg-indigo-300/30 -top-20 -left-20 animate-pulse-slow" />
        <GradientOrb className="w-80 h-80 bg-purple-300/25 top-10 right-0 animate-pulse-slow" style={{ animationDelay: "2s" }} />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-20 pb-28">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

            {/* Left — Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="animate-slide-up inline-flex items-center gap-2 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-7 border border-indigo-100 shadow-sm">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                🚀 The #1 Internship Platform
              </div>

              <h1 className="animate-slide-up text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.08] mb-7 tracking-tight">
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 bg-clip-text text-transparent">
                  Find Your Dream
                </span>
                <br />
                <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Internship Today.
                </span>
              </h1>

              <p className="animate-slide-up-delay text-slate-500 text-lg max-w-lg mx-auto lg:mx-0 mb-9 leading-relaxed">
                InternHub connects ambitious students with top IT companies in Anand.
                Start your professional journey with verified local opportunities.
              </p>

              <div className="animate-slide-up-delay flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <button
                  onClick={() => navigate("/student/search")}
                  className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-base
                    shadow-[0_8px_30px_rgba(79,70,229,0.35)]
                    hover:shadow-[0_14px_40px_rgba(79,70,229,0.5)]
                    hover:scale-105 active:scale-95
                    transition-all duration-200"
                >
                  Find Internships
                  <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform duration-200">→</span>
                </button>

                <button
                  onClick={() => navigate("/about")}
                  className="px-8 py-4 bg-white text-slate-800 rounded-2xl font-bold text-base border border-slate-200
                    hover:border-indigo-300 hover:bg-indigo-50/60
                    hover:scale-105 active:scale-95
                    shadow-sm hover:shadow-md
                    transition-all duration-200"
                >
                  How it Works
                </button>
              </div>

              {/* Stats */}
              <div className="animate-slide-up-delay-2 flex gap-0 justify-center lg:justify-start">
                {[
                  { value: "200+", label: "Opportunities" },
                  { value: "50+", label: "Companies" },
                  { value: "1K+", label: "Students" },
                ].map((stat, i) => (
                  <div key={i} className={`text-center px-6 ${i < 2 ? "border-r border-slate-200" : ""}`}>
                    <div className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Decorative card */}
            <div className="flex-1 hidden lg:flex justify-center">
              <div className="relative">
                {/* Main shape */}
                <div className="w-80 h-80 xl:w-96 xl:h-96 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-400 rounded-[3rem] rotate-6 animate-float shadow-2xl shadow-indigo-300/40">
                  <div className="absolute inset-4 bg-white/20 backdrop-blur-sm rounded-[2.5rem] flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-7xl mb-3 drop-shadow-lg">🎓</div>
                      <div className="text-xl font-semibold opacity-90">Start Your</div>
                      <div className="text-2xl font-black">Career Journey</div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-5 -left-10 bg-white px-4 py-2.5 rounded-2xl shadow-xl text-sm font-bold text-indigo-600 flex items-center gap-2 animate-slide-up border border-indigo-50">
                  <span className="text-green-500">✅</span> Verified
                </div>
                <div className="absolute -bottom-5 -right-10 bg-white px-4 py-2.5 rounded-2xl shadow-xl text-sm font-bold text-green-600 flex items-center gap-2 animate-slide-up-delay border border-green-50">
                  <span>💼</span> Hiring Now
                </div>
                <div className="absolute top-1/2 -right-14 bg-white px-3 py-2 rounded-2xl shadow-xl text-xs font-bold text-purple-600 flex items-center gap-2 animate-float-delayed border border-purple-50">
                  <span>⭐</span> 4.9/5 Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── FEATURED OPPORTUNITIES ─────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3 section-title-accent">
            Featured Opportunities
          </h2>
          <p className="text-slate-500 text-lg mt-6">Latest roles from top IT firms in Anand &amp; Vidyanagar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((_, i) => (
            <div
              key={i}
              className={i === 0 ? "animate-slide-up" : i === 1 ? "animate-slide-up-delay" : "animate-slide-up-delay-2"}
            >
              <InternshipCard
                internship={{
                  id: i + 1,
                  company: "Sample Company",
                  role: "Internship Role",
                  location: "Anand",
                  type: "Full-time",
                  stipend: "₹10,000",
                  skills: ["React", "Node"],
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────── WHY CHOOSE INTERNHUB ─────────────── */}
      <section className="bg-slate-50 py-24 relative overflow-hidden">
        {/* decorative accent */}
        <GradientOrb className="w-64 h-64 bg-indigo-200/20 -bottom-10 -right-10" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3 section-title-accent">
              Why Choose InternHub?
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto mt-6">
              We make finding and landing your dream internship effortless
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className={`relative bg-white rounded-3xl p-8 border border-slate-100 overflow-hidden
                  shadow-[0_4px_20px_rgba(15,23,42,0.06)]
                  hover:shadow-[0_20px_50px_rgba(79,70,229,0.12)]
                  hover:-translate-y-2
                  transition-all duration-300
                  ${i === 0 ? "animate-slide-up" : i === 1 ? "animate-slide-up-delay" : "animate-slide-up-delay-2"}`}
              >
                {/* Number accent */}
                <span className="absolute top-5 right-6 text-5xl font-black text-slate-100 select-none leading-none">
                  {f.num}
                </span>

                {/* Icon circle */}
                <div className={`w-14 h-14 bg-gradient-to-br ${f.from} ${f.to} rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-md`}>
                  {f.icon}
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── HOW INTERNHUB WORKS ─────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 section-title-accent">
            How InternHub Works
          </h2>
          <p className="text-slate-500 text-lg mt-6 max-w-xl mx-auto">
            Three simple steps to land your dream internship
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`bg-gradient-to-b ${step.bg} rounded-3xl p-8 text-center border border-white
                shadow-[0_4px_20px_rgba(15,23,42,0.06)]
                hover:shadow-[0_20px_50px_rgba(79,70,229,0.13)]
                hover:-translate-y-3
                transition-all duration-300
                ${i === 0 ? "animate-slide-up" : i === 1 ? "animate-slide-up-delay" : "animate-slide-up-delay-2"}`}
            >
              {/* Step number */}
              <div className="flex justify-center mb-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${step.accent} text-white rounded-full flex items-center justify-center font-black text-lg shadow-lg`}>
                  {step.num}
                </div>
              </div>

              {/* Image */}
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-3 mb-6 shadow-inner">
                <img
                  src={step.img}
                  alt={step.title}
                  className="max-w-[180px] w-full mx-auto rounded-xl object-cover"
                  style={{ maxHeight: "160px" }}
                />
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
