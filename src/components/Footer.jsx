import { Link } from "react-router-dom";

/* ---- Inline SVG Social Icons ---- */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19 0H5C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zM8 19H5V9h3v10zM6.5 7.73A1.77 1.77 0 1 1 8.27 6 1.77 1.77 0 0 1 6.5 7.73zM20 19h-3v-5.6c0-3.37-4-3.12-4 0V19h-3V9h3v1.76C14.4 8.05 20 7.86 20 13.15V19z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const socials = [
  { Icon: LinkedInIcon, label: "LinkedIn", color: "hover:bg-blue-600 hover:shadow-blue-500/40" },
  { Icon: TwitterIcon, label: "Twitter", color: "hover:bg-sky-500 hover:shadow-sky-500/40" },
  { Icon: InstagramIcon, label: "Instagram", color: "hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-600 hover:shadow-pink-500/40" },
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 font-['Inter',sans-serif] relative overflow-hidden" style={{ borderTop: "1px solid rgba(79,70,229,0.2)" }}>
      {/* GLOW DECORATION */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent blur-sm" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-20 pb-12 relative z-10">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 no-underline group w-fit">
              <span className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white w-10 h-10 flex items-center justify-center rounded-xl text-sm font-black group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-indigo-500/20">
                IH
              </span>
              <span className="text-2xl font-black text-white tracking-tight">
                Intern<span className="text-indigo-500">Hub</span>
              </span>
            </Link>
            <p className="text-[15px] leading-relaxed text-slate-500 max-w-[280px]">
              Revolutionizing the way Bharat finds opportunities. Verified internships for the next generation of builders.
            </p>
            <div className="flex gap-4">
              {socials.map(({ Icon, label, color }) => (
                <button
                  key={label}
                  title={label}
                  className={`w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400
                    ${color} hover:text-white hover:-translate-y-1 hover:border-transparent
                    transition-all duration-300 cursor-pointer shadow-none hover:shadow-xl`}
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>

          {/* Trending Roles */}
          <div>
            <h4 className="text-xs font-black text-white/90 uppercase tracking-[0.2em] mb-8">
              Trending Roles
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: "Full Stack Dev", to: "/roles/full-stack-developer" },
                { label: "UI/UX Design", to: "/roles/ui-ux-designer" },
                { label: "Data Science", to: "/roles/data-science" },
                { label: "AI Engineer", to: "/roles/ai-engineer" },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-slate-400 text-sm no-underline hover:text-indigo-400 transition-all duration-200 flex items-center gap-3 group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-indigo-500 group-hover:scale-125 transition-all" />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-black text-white/90 uppercase tracking-[0.2em] mb-8">
              Support
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: "FAQs", to: "/support/faq" },
                { label: "Resume Tips", to: "/support/resume" },
                { label: "Contact Us", to: "/support/contact" },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-slate-400 text-sm no-underline hover:text-indigo-400 transition-all duration-200 flex items-center gap-3 group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-indigo-500 group-hover:scale-125 transition-all" />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* User Voice */}
          <div>
            <h4 className="text-xs font-black text-white/90 uppercase tracking-[0.2em] mb-8">
              User Voice
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: "Share Experience", to: "/support/" },
                { label: "Feedback", to: "/support/feedback" },
                { label: "Suggestions", to: "/support/faq" },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-slate-400 text-sm no-underline hover:text-indigo-400 transition-all duration-200 flex items-center gap-3 group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-indigo-500 group-hover:scale-125 transition-all" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider & Bottom Bar */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-xs font-medium text-slate-500">
              © 2026 InternHub Inc. Built with ❤️ for the student community.
            </p>
          </div>
          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest">
            <Link to="#" className="text-slate-500 no-underline hover:text-white transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="#" className="text-slate-500 no-underline hover:text-white transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
