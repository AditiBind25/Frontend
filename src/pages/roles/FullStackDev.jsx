import React, { useEffect } from "react";
import { Code2, ArrowRight, CheckCircle2, Server, Globe, Cpu } from "lucide-react";

const FullStackDev = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const highlights = [
        { title: "Frontend Mastery", desc: "Build responsive, interactive UIs using React, Next.js, and modern CSS frameworks.", icon: <Globe size={20} className="text-indigo-500" /> },
        { title: "Backend Architecture", desc: "Develop robust server-side logic and APIs with Node.js, Python, or Go.", icon: <Server size={20} className="text-blue-500" /> },
        { title: "Database Design", desc: "Architect efficient data models using SQL and NoSQL databases like PostgreSQL and MongoDB.", icon: <Cpu size={20} className="text-purple-500" /> }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20 font-['Inter',sans-serif]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="relative bg-white rounded-[3rem] p-10 lg:p-16 shadow-sm border border-slate-100 overflow-hidden mb-12">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-[100px] -mr-40 -mt-40 opacity-60" />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-6">
                                <Code2 size={14} />
                                Web Development
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                                Full Stack <span className="text-indigo-600">Developer</span>
                            </h1>
                            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
                                Becoming a Full Stack Developer means mastering the entire web ecosystem. From the first pixel on the screen to the last byte in the database, you'll have the power to build complete products.
                            </p>
                            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                                <a href="/student/search" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-500 transition-all text-sm no-underline shadow-lg shadow-indigo-500/20">
                                    Find Internships
                                </a>

                            </div>
                        </div>
                        <div className="lg:w-1/3 w-full">
                            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl">
                                <h3 className="text-sm font-black uppercase tracking-widest text-indigo-400 mb-6">Core Tech Stack</h3>
                                <div className="space-y-4">
                                    {['React & Redux', 'Node.js & Express', 'PostgreSQL & MongoDB', 'Cloud Deployment'].map(tech => (
                                        <div key={tech} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl">
                                            <CheckCircle2 size={16} className="text-indigo-400" />
                                            <span className="font-bold text-sm tracking-tight">{tech}</span>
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
                <div className="bg-indigo-600 rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                    <h2 className="text-3xl lg:text-5xl font-black mb-6 tracking-tight relative z-10">Start Your Journey Today</h2>
                    <p className="text-indigo-100 max-w-2xl mx-auto mb-10 text-lg relative z-10 leading-relaxed">
                        Join our ecosystem and get matched with top tech companies looking for Full Stack interns.
                    </p>
                    <a href="/register" className="inline-flex items-center gap-2 px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-50 transition-all text-sm no-underline relative z-10">
                        Register Now
                        <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FullStackDev;
