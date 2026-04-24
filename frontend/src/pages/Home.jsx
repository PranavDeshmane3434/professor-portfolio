const publicationsPreview = [
  {
    title: "Federated Learning for Privacy-Preserving AI",
    venue: "IEEE Transactions on AI, 2024",
    desc: "Novel approach to decentralized model training."
  },
  {
    title: "Scalable Distributed Graph Processing",
    venue: "ACM SIGMOD, 2023",
    desc: "High-performance graph analytics framework."
  },
  {
    title: "Explainable AI for Medical Diagnosis",
    venue: "Nature Machine Intelligence, 2023",
    desc: "Interpretable deep learning models for healthcare."
  }
];

const researchAreas = [
  { icon: "🧠", title: "Artificial Intelligence", desc: "Advanced reasoning systems and cognitive architectures" },
  { icon: "📊", title: "Machine Learning", desc: "Deep learning, reinforcement learning, federated learning" },
  { icon: "📈", title: "Data Structures & Algorithms", desc: "Advanced algorithmic techniques and data structures" },
  { icon: "☁️", title: "Distributed Systems", desc: "Scalable cloud computing and distributed ML systems" }
];

const Home = () => {
  return (
    <>
      <div className="section min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900/20 to-purple-900/20">
        <div className="container text-center">
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 drop-shadow-2xl">
            Dr. Anjali Deshmukh
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-300 mb-8 font-light tracking-wide">
            Professor of Computer Science
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Pioneering research in Artificial Intelligence, Machine Learning, and Distributed Systems. 
            Teaching the next generation of innovative computer scientists.
          </p>
          <a
            href="/publications"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-block text-lg"
          >
            View My Publications →
          </a>
        </div>
      </div>

      <div className="section bg-slate-900/50">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-slate-100 mb-20">Research Interests</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {researchAreas.map((area, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl hover:shadow-xl transition-all duration-300 text-center group hover:scale-105">
                <div className="text-5xl mb-6">{area.icon}</div>
                <h3 className="text-2xl font-bold text-indigo-400 mb-4 group-hover:text-indigo-300">
                  {area.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-100 mb-6">Recent Publications</h2>
            <a href="/publications" className="text-indigo-400 hover:text-indigo-300 text-lg font-semibold underline">
              View All →
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {publicationsPreview.map((pub, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl hover:shadow-xl transition-all group">
                <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-indigo-400">
                  {pub.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">{pub.venue}</p>
                <p className="text-slate-400 leading-relaxed">{pub.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

