const researchAreas = [
  {
    title: "Artificial Intelligence",
    icon: "🧠",
    desc: "Advanced reasoning systems, cognitive architectures, neurosymbolic AI, AI safety & alignment. Developing interpretable reasoning engines combining neural networks with symbolic logic.",
    projects: ["NeuroLogic Engine", "SafeRL Framework", "Multi-Agent Coordination"],
    impact: "NSF-funded ($1.2M), deployed in 3 healthcare systems"
  },
  {
    title: "Machine Learning",
    icon: "📊",
    desc: "Federated learning, self-supervised learning, continual learning, neural architecture search. Focus on privacy-preserving ML for edge devices and distributed environments.",
    projects: ["FedHealth (IEEE TAI 2024)", "ContinualGraph", "AutoDist (ICML 2021)"],
    impact: "10K+ GitHub stars, deployed by 50+ organizations"
  },
  {
    title: "Distributed Systems",
    icon: "☁️",
    desc: "Scalable training of GNNs at billion-node scale, serverless ML, distributed optimization. GraphScale system achieves 4x speedup over state-of-the-art.",
    projects: ["GraphScale (ACM SIGMOD 2023)", "ServerlessML", "DistOpt"],
    impact: "AWS Research Credit Award, production use at FAANG"
  },
  {
    title: "Data Structures & Algorithms",
    icon: "📈",
    desc: "Quantum-inspired approximate algorithms, dynamic graph algorithms, parallel algorithms for sparse computing. Theoretical breakthroughs with practical implementations.",
    projects: ["QANN (NeurIPS 2022)", "DynGraph", "SparsePar"],
    impact: "Fastest ANN library for billion-scale data"
  }
];

const Research = () => {
  return (
    <div className="section min-h-screen pt-24">
      <div className="container">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
            Research
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Pioneering scalable AI systems. $3M+ research funding. 28 h-index, 2500+ citations. Collaborations with Google, AWS, NSF.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {researchAreas.map((area, index) => (
            <div key={index} className="card group p-10 lg:p-12 hover:shadow-3xl hover:scale-[1.02] transition-all duration-500 border-t-8 border-indigo-500 hover:border-purple-500 bg-gradient-to-br group-hover:from-indigo-500/5">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform">{area.icon}</div>
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors mb-2">
                    {area.title}
                  </h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {area.projects.slice(0, 2).map((proj, i) => (
                      <span key={i} className="bg-indigo-500/20 text-indigo-300 px-4 py-1 rounded-full text-sm font-semibold hover:bg-indigo-500/30 transition-colors">
                        {proj}
                      </span>
                    ))}
                    {area.projects.length > 2 && (
                      <span className="bg-slate-800 text-slate-500 px-4 py-1 rounded-full text-sm font-mono">
                        +{area.projects.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">{area.desc}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-xl font-semibold">
                  {area.impact}
                </span>
                <span className="text-slate-500 inline-flex items-center gap-1">
                  💰 Funded
                </span>
                <span className="text-slate-500 inline-flex items-center gap-1">
                  📊 h-index 28
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="/publications" 
            className="btn-primary text-xl px-16 py-8 inline-flex items-center gap-4 shadow-3xl hover:shadow-4xl transform hover:-translate-y-3 transition-all duration-500 group"
          >
            View Publications
            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Research;

