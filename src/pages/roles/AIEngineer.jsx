import React, { useEffect } from "react";
import { Cpu, ArrowRight, CheckCircle2, Zap, Target, Binary } from "lucide-react";

const AIEngineer = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const highlights = [
        { title: "Neural Networks", desc: "Design and train deep learning models that mimic human cognition for complex task automation.", icon: <Binary size={20} className="text-orange-500" /> },
        { title: "NLP & LLMs", desc: "Master Natural Language Processing to build sophisticated chatbots and text analysis tools.", icon: <Target size={20} className="text-red-500" /> },
        { title: "Computer Vision", desc: "Develop systems that can see and interpret the world using OpenCV and advanced CNNs.", icon: <Zap size={20} className="text-yellow-500" /> }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20 font-['Inter',sans-serif]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="relative bg-white rounded-[3rem] p-10 lg:p-16 shadow-sm border border-slate-100 overflow-hidden mb-12">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50 rounded-full blur-[100px] -mr-40 -mt-40 opacity-60" />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest mb-6 border border-orange-200">
                                <Cpu size={14} />
                                Artificial Intelligence
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                                AI <span className="text-orange-600">Engineer</span>
                            </h1>
                            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
                                The future is being written in code. As an AI Engineer, you are the architect of the systems that will define the next generation of human progress.
                            </p>
                            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                                <a href="/student/search" className="px-8 py-4 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all text-sm no-underline shadow-lg shadow-orange-500/20">
                                    Apply for Internships
                                </a>

                            </div>
                        </div>
                        <div className="lg:w-1/3 w-full">
                            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl">
                                <h3 className="text-sm font-black uppercase tracking-widest text-orange-400 mb-6">In-Demand Tech</h3>
                                <div className="space-y-4">
                                    {['TensorFlow & PyTorch', 'Deep Learning NLP', 'Reinforcement Learning', 'AI Model Deployment'].map(skill => (
                                        <div key={skill} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl">
                                            <CheckCircle2 size={16} className="text-orange-400" />
                                            <span className="font-bold text-sm tracking-tight">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {highlights.map((h, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6">
                                {h.icon}
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{h.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{h.desc}</p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="bg-orange-600 rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                    <h2 className="text-3xl lg:text-5xl font-black mb-6 tracking-tight relative z-10">Engineer the Intelligence</h2>
                    <p className="text-orange-100 max-w-2xl mx-auto mb-10 text-lg relative z-10 leading-relaxed">
                        Step into the frontier of technology. Find high-impact AI internships at leading research labs and startups.
                    </p>
                    <a href="/register" className="inline-flex items-center gap-2 px-10 py-5 bg-white text-orange-600 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-50 transition-all text-sm no-underline relative z-10">
                        Register as Candidate
                        <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AIEngineer;
