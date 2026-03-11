import React, { useState } from "react";
import { toast } from "react-toastify";
import { Star, Send, Sparkles, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const GradientOrb = ({ className, style }) => (
    <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} style={style} />
);

const Feedback = () => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rating === 0) {
            toast.warning("Please select a rating level.");
            return;
        }

        if (!subject || !message) {
            toast.warning("Subject and message are required.");
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                toast.error("Please login to submit feedback.");
                navigate("/login");
                return;
            }

            await axios.post("http://localhost:5000/api/support/feedback", 
                { subject, message, rating },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("Feedback Received: Thank you for your contribution!");
            setRating(0);
            setSubject("");
            setMessage("");
            
            setTimeout(() => navigate("/"), 2000);
        } catch (err) {
            console.error("Feedback Error:", err);
            toast.error(err.response?.data?.message || "Failed to submit feedback.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="bg-mesh-gradient-light animate-fade-in"
            style={{
                minHeight: "100vh",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "'Inter', sans-serif",
                position: "relative",
                overflow: "hidden",
                padding: "40px 20px"
            }}
        >
            {/* DECORATIVE ORBS */}
            <GradientOrb className="w-96 h-96 bg-indigo-300/20 -top-20 -left-20 animate-pulse-slow" />
            <GradientOrb className="w-80 h-80 bg-purple-300/15 top-40 right-0 animate-pulse-slow" style={{ animationDelay: "2s" }} />
            <GradientOrb className="w-64 h-64 bg-pink-300/10 bottom-10 left-1/4 animate-pulse-slow" style={{ animationDelay: "4s" }} />

            {/* FEEDBACK CARD */}
            <div
                className="glass-card animate-slide-up relative z-10"
                style={{
                    width: "100%",
                    maxWidth: "600px",
                    padding: "60px",
                    borderRadius: "32px",
                    boxShadow: "0 20px 40px rgba(15,23,42,0.08)",
                    textAlign: "center"
                }}
            >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 border border-indigo-100 shadow-sm">
                    <Sparkles size={12} /> Feedback Loop
                </div>
                
                <h1
                    className="gradient-text-brand section-title-accent"
                    style={{
                        fontSize: "2.5rem",
                        fontWeight: 900,
                        marginBottom: "16px",
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em"
                    }}
                >
                    Share Your Thoughts
                </h1>

                <p
                    style={{
                        color: "#64748b",
                        fontSize: "1.05rem",
                        marginBottom: "48px",
                        lineHeight: 1.6,
                        maxWidth: "400px",
                        margin: "0 auto 48px"
                    }}
                >
                    Help us shape the future of InternHub. Your insights drive our innovation.
                </p>

                {/* FORM */}
                <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
                    {/* RATING */}
                    <div style={{ marginBottom: "40px", textAlign: "center" }}>
                        <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "#1e293b", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                            Overall Experience
                        </p>
                        <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        padding: 0,
                                        transition: "transform 0.2s ease"
                                    }}
                                    className="hover:scale-125 transition-transform"
                                >
                                    <Star
                                        size={36}
                                        fill={(hover || rating) >= star ? "#facc15" : "transparent"}
                                        color={(hover || rating) >= star ? "#facc15" : "#e2e8f0"}
                                        strokeWidth={(hover || rating) >= star ? 0 : 2}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* SUBJECT */}
                    <div style={{ marginBottom: "24px" }}>
                        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px", marginLeft: "4px" }}>
                            Subject
                        </label>
                        <div style={{ position: "relative" }}>
                            <MessageSquare size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
                            <input
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="What's this about?"
                                style={{
                                    width: "100%",
                                    padding: "16px 16px 16px 48px",
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    fontSize: "1rem",
                                    outline: "none",
                                    background: "rgba(255, 255, 255, 0.5)",
                                    fontFamily: "'Inter', sans-serif"
                                }}
                                className="focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                            />
                        </div>
                    </div>

                    {/* MESSAGE */}
                    <div style={{ marginBottom: "40px" }}>
                        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px", marginLeft: "4px" }}>
                            Your Message
                        </label>
                        <textarea
                            rows="5"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell us what you loved or what we can improve..."
                            style={{
                                width: "100%",
                                padding: "20px",
                                borderRadius: "20px",
                                border: "1px solid #e2e8f0",
                                fontSize: "1rem",
                                resize: "none",
                                outline: "none",
                                background: "rgba(255, 255, 255, 0.5)",
                                fontFamily: "'Inter', sans-serif",
                                lineHeight: 1.6
                            }}
                            className="focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                        />
                    </div>

                    {/* SUBMIT */}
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
                        {loading ? "Transmitting..." : (
                            <>
                                Send Feedback <Send size={18} />
                            </>
                        )}
                    </button>
                    
                    <p style={{ textAlign: "center", marginTop: "24px", color: "#94a3b8", fontSize: "0.85rem" }}>
                        Your data is secured with enterprise-grade encryption.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Feedback;

