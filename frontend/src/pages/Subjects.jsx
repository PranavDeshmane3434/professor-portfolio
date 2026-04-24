const courses = [
  {
    title: "Algorithms I",
    code: "CS301",
    desc: "Design and analysis of algorithms. Sorting, searching, dynamic programming, graph algorithms, NP-completeness. Weekly programming assignments.",
    level: "Undergraduate",
materials: [
      { name: "Unit 1 - Asymptotic Analysis", href: "/teaching/algorithms/unit1.pdf", type: "pdf" }
    ]
  },
  {
    title: "Machine Learning",
    code: "CS451",
    desc: "Supervised/unsupervised learning, neural networks, SVMs, clustering, reinforcement learning. Projects with TensorFlow/PyTorch.",
    level: "Undergraduate",
materials: [
      { name: "Unit 1 - Introduction", href: "/teaching/ml/unit1.pdf", type: "pdf" },
      { name: "PYQs", href: "/teaching/ml/pyq.pdf", type: "pdf" }
    ]
  },
  {
    title: "Distributed Systems",
    code: "CS520",
    desc: "CAP theorem, consensus protocols (Raft/Paxos), MapReduce, microservices, fault tolerance. Build distributed key-value store project.",
    level: "Graduate",
materials: [
      { name: "Unit 1", href: "/teaching/Distributed_Systems/UNIT-1.pdf", type: "pdf" }
    ]
  },
  {
    title: "Advanced AI",
    code: "CS552",
    desc: "Deep reinforcement learning, transformers, multimodal AI, AI ethics. Research paper presentations and original research project.",
    level: "Graduate",
    materials: []
  },
  {
    title: "Database Systems",
    code: "CS421",
    desc: "Relational model, SQL, NoSQL, query optimization, transactions, recovery. PostgreSQL implementation project.",
    level: "Undergraduate",
    materials: [
      { name: "Unit 1 - ER Model", href: "/teaching/databases/unit1.pdf", type: "pdf" }
    ]
  }
];

const Subjects = () => {
  return (
    <div className="section min-h-screen pt-24">
      <div className="container">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
            Teaching
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Teaching 500+ students across 5 core Computer Science courses with hands-on projects, unit-wise PPTs, and PYQs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div key={index} className="card group hover:scale-[1.02] hover:shadow-3xl transition-all duration-500 border-t-4 border-indigo-500 hover:border-purple-500 overflow-hidden">
              <div className="p-8 h-full flex flex-col">
                <div className="flex items-start gap-3 mb-6">
                  <div className="text-3xl font-bold text-indigo-400 group-hover:text-purple-400 transition-colors">
                    📚
                  </div>
                  <span className="text-indigo-400 bg-indigo-500/20 px-3 py-1 rounded-lg font-mono font-bold text-sm">
                    {course.code}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-100 mb-4 leading-tight group-hover:text-indigo-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-400 flex-1 leading-relaxed mb-6 line-clamp-4">
                  {course.desc}
                </p>
                
                {course.materials.length > 0 && (
                  <div className="mt-auto space-y-2">
                    <p className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">📁 Materials</p>
                    <div className="space-y-1">
                      {course.materials.map((mat, i) => (
                        <a
                          key={i}
                          href={mat.href}
                          download
                          className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 rounded-lg transition-all group/material"
                        >
                          📄 {mat.name}
                          <svg className="w-4 h-4 group/material-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                <span className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-slate-500 bg-slate-800/50 px-4 py-2 rounded-xl group-hover:bg-slate-700/50 transition-all self-start">
                  {course.level}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subjects;

