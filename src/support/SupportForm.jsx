import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Send, Mail, MessageSquare, Sparkles, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const GradientOrb = ({ className, style }) => (
    <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} style={style} />
);

const SupportForm = () => {
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!subject || !message) {
            toast.warning("Subject and message are required.");
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem("token");

            await axios.post("http://localhost:5000/api/support",
                { subject, message, email },
                { headers: token ? { Authorization: `Bearer ${token}` } : {} }
            );

            toast.success("Experience Shared: Thank you for your story!");
            setSubject("");
            setMessage("");
            setEmail("");

            setTimeout(() => navigate("/"), 2000);
        } catch (err) {
            console.error("Support Error:", err);
            toast.error(err.response?.data?.message || "Failed to share experience.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* ===== MEDIA QUERIES ===== */}
            <style>{`
        @media (max-width: 900px) {
          .support-grid {
            flex-direction: column !important;
            align-items: center !important;
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 600px) {
          .support-container {
            padding: 40px 16px !important;
          }

          .support-box {
            padding: 32px !important;
          }

          .support-title {
            font-size: 2.2rem !important;
          }
        }
      `}</style>

            <div
                className="support-container bg-mesh-gradient-light animate-fade-in"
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

                {/* PAGE CONTAINER */}
                <div
                    className="support-grid relative z-10"
                    style={{
                        maxWidth: "1000px",
                        margin: "0 auto",
                        display: "grid",
                        gridTemplateColumns: "1fr 1.2fr",
                        gap: "40px",
                        alignItems: "start"
                    }}
                >
                    {/* LEFT: INFO & CONTACT */}
                    <div
                        className="glass-card animate-slide-up"
                        style={{
                            padding: "48px",
                            borderRadius: "32px",
                        }}
                    >
                        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 border border-indigo-100 shadow-sm">
                            <Sparkles size={12} /> Community
                        </div>
                        <h1
                            className="support-title gradient-text-brand section-title-accent"
                            style={{
                                fontSize: "2.8rem",
                                fontWeight: 900,
                                marginBottom: "24px",
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em"
                            }}
                        >
                            Share Your <br />Experience
                        </h1>

                        <p
                            style={{
                                color: "#64748b",
                                lineHeight: 1.7,
                                fontSize: "1.05rem",
                                marginBottom: "40px"
                            }}
                        >
                            Your journey inspires others. Share your internship story, the challenges you faced, and the victories you celebrated.
                        </p>

                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "24px",
                                marginTop: "40px",
                                borderTop: "1px solid rgba(229, 231, 235, 0.5)",
                                paddingTop: "40px"
                            }}
                        >
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 transition-transform group-hover:scale-110">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Support Hub</p>
                                    <p style={{ margin: 0, fontSize: "1rem", fontWeight: 600, color: "#1e293b" }}>support@internhub.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 transition-transform group-hover:scale-110">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Quick Response</p>
                                    <p style={{ margin: 0, fontSize: "1rem", fontWeight: 600, color: "#1e293b" }}>Usually within 24 hours</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: SUBMISSION FORM */}
                    <div
                        className="glass-card animate-slide-up"
                        style={{
                            padding: "48px",
                            borderRadius: "32px",
                            animationDelay: "0.1s"
                        }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="your@email.com"
                                        style={{
                                            width: "100%",
                                            padding: "16px 16px 16px 48px",
                                            borderRadius: "16px",
                                            border: "1px solid #e2e8f0",
                                            fontSize: "1rem",
                                            outline: "none",
                                            background: "rgba(255, 255, 255, 0.5)"
                                        }}
                                        className="focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>
                                    Subject
                                </label>
                                <div className="relative">
                                    <MessageSquare size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        required
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        placeholder="Sum up your experience"
                                        style={{
                                            width: "100%",
                                            padding: "16px 16px 16px 48px",
                                            borderRadius: "16px",
                                            border: "1px solid #e2e8f0",
                                            fontSize: "1rem",
                                            outline: "none",
                                            background: "rgba(255, 255, 255, 0.5)"
                                        }}
                                        className="focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>
                                    Your Story
                                </label>
                                <textarea
                                    required
                                    rows="6"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Write your experience here..."
                                    style={{
                                        width: "100%",
                                        padding: "20px",
                                        borderRadius: "20px",
                                        border: "1px solid #e2e8f0",
                                        fontSize: "1rem",
                                        resize: "none",
                                        outline: "none",
                                        background: "rgba(255, 255, 255, 0.5)",
                                        lineHeight: 1.6
                                    }}
                                    className="focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    width: "100%",
                                    padding: "18px",
                                    borderRadius: "18px",
                                    border: "none",
                                    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                                    color: "#ffffff",
                                    fontWeight: 800,
                                    fontSize: "1rem",
                                    cursor: loading ? "not-allowed" : "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "10px",
                                    boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.4)",
                                    opacity: loading ? 0.7 : 1,
                                    transition: "all 0.3s ease",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.05em"
                                }}
                                className="hover:scale-[1.02] active:scale-[0.98]"
                            >
                                {loading ? "Publishing..." : (
                                    <>
                                        Share Story <Send size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SupportForm;
