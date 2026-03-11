import React from "react";
import { Mail, Phone, MapPin, Clock, Send, Sparkles } from "lucide-react";

const GradientOrb = ({ className, style }) => (
    <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} style={style} />
);

const Contact = () => {
    return (
        <>
            <style>{`
                @media (max-width: 900px) {
                    .contact-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
                @media (max-width: 600px) {
                    .contact-container {
                        padding: 40px 16px !important;
                    }
                    .contact-title {
                        font-size: 2.2rem !important;
                    }
                }
            `}</style>

            <div
                className="contact-container bg-mesh-gradient-light animate-fade-in"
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
                
                <div
                    className="relative z-10"
                    style={{
                        maxWidth: "1100px",
                        margin: "0 auto",
                    }}
                >
                    <div className="text-center mb-16 animate-slide-up">
                        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 border border-indigo-100 shadow-sm">
                            <Sparkles size={12} /> Contact Us
                        </div>
                        <h1
                            className="contact-title gradient-text-brand section-title-accent"
                            style={{
                                fontSize: "3.5rem",
                                fontWeight: 900,
                                marginBottom: "20px",
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em"
                            }}
                        >
                            Get in Touch
                        </h1>
                        <p style={{ color: "#64748b", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
                            Have questions or need assistance? Our team is here to help you navigate your journey.
                        </p>
                    </div>

                    <div
                        className="contact-grid"
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1.5fr",
                            gap: "40px",
                        }}
                    >
                        {/* CONTACT INFO */}
                        <div className="space-y-6">
                            {[
                                { 
                                    icon: <Mail size={24} />, 
                                    title: "Email Us", 
                                    detail: "support@internhub.com", 
                                    sub: "Email support is available 24/7",
                                    color: "bg-indigo-50 text-indigo-600"
                                },
                                { 
                                    icon: <Phone size={24} />, 
                                    title: "Call Us", 
                                    detail: "+91 98765 43210", 
                                    sub: "Mon-Sat, 9AM to 6PM IST",
                                    color: "bg-purple-50 text-purple-600"
                                },
                                { 
                                    icon: <MapPin size={24} />, 
                                    title: "Visit Us", 
                                    detail: "Tech Park, Hitech City", 
                                    sub: "Hyderabad, India",
                                    color: "bg-pink-50 text-pink-600"
                                },
                                { 
                                    icon: <Clock size={24} />, 
                                    title: "Working Hours", 
                                    detail: "9:00 AM - 6:00 PM", 
                                    sub: "Monday to Saturday",
                                    color: "bg-blue-50 text-blue-600"
                                }
                            ].map((item, idx) => (
                                <div 
                                    key={idx}
                                    className="glass-card animate-slide-up"
                                    style={{ 
                                        padding: "32px", 
                                        borderRadius: "24px",
                                        animationDelay: `${idx * 0.1}s`
                                    }}
                                >
                                    <div className="flex gap-6">
                                        <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center shrink-0`}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 style={{ margin: "0 0 4px 0", fontSize: "1.2rem", fontWeight: 700, color: "#1e293b" }}>{item.title}</h3>
                                            <p style={{ margin: "0 0 4px 0", fontSize: "1rem", fontWeight: 600, color: "#4f46e5" }}>{item.detail}</p>
                                            <p style={{ margin: 0, fontSize: "0.85rem", color: "#64748b" }}>{item.sub}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* QUICK MESSAGE FORM */}
                        <div
                            className="glass-card animate-slide-up"
                            style={{
                                padding: "48px",
                                borderRadius: "32px",
                                animationDelay: "0.4s"
                            }}
                        >
                            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "32px", color: "#1e293b" }}>Send a Quick Message</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>Name</label>
                                        <input 
                                            type="text" 
                                            placeholder="Your Name"
                                            className="w-full focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            style={{ padding: "16px", borderRadius: "16px", border: "1px solid #e2e8f0", background: "rgba(255, 255, 255, 0.5)", outline: "none" }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>Email</label>
                                        <input 
                                            type="email" 
                                            placeholder="your@email.com"
                                            className="w-full focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            style={{ padding: "16px", borderRadius: "16px", border: "1px solid #e2e8f0", background: "rgba(255, 255, 255, 0.5)", outline: "none" }}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>Subject</label>
                                    <input 
                                        type="text" 
                                        placeholder="How can we help?"
                                        className="w-full focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                        style={{ padding: "16px", borderRadius: "16px", border: "1px solid #e2e8f0", background: "rgba(255, 255, 255, 0.5)", outline: "none" }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#475569", marginBottom: "8px" }}>Message</label>
                                    <textarea 
                                        rows="5" 
                                        placeholder="Type your message here..."
                                        className="w-full focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                        style={{ padding: "20px", borderRadius: "20px", border: "1px solid #e2e8f0", background: "rgba(255, 255, 255, 0.5)", outline: "none", resize: "none" }}
                                    />
                                </div>
                                <button
                                    type="button"
                                    style={{
                                        width: "100%",
                                        padding: "18px",
                                        borderRadius: "18px",
                                        border: "none",
                                        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                                        color: "#ffffff",
                                        fontWeight: 800,
                                        fontSize: "1rem",
                                        cursor: "pointer",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: "10px",
                                        boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.4)",
                                        transition: "all 0.3s ease",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.05em"
                                    }}
                                    className="hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Send Message <Send size={18} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contact;
