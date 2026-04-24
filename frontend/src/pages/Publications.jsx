const publications = [
  {
    title: "Federated Learning for Privacy-Preserving AI in Healthcare",
    venue: "IEEE Transactions on Artificial Intelligence, 2024",
    authors: "A. Deshmukh et al.",
    desc: "Introducing FedHealth, a federated learning framework that maintains patient privacy while achieving 95% accuracy in medical diagnosis models across 10 hospitals.",
    pdf: "/papers/fedhealth.pdf"
  },
  {
    title: "Scalable Distributed Graph Neural Networks for Billion-Scale Graphs",
    venue: "ACM SIGMOD International Conference on Management of Data, 2023",
    authors: "A. Deshmukh, J. Smith et al.",
    desc: "GraphScale: A novel distributed GNN training system handling graphs with over 1B nodes, 4x faster than GraphSAGE on AWS clusters.",
    pdf: "/papers/graphscale.pdf"
  },
  {
    title: "Explainable AI: LIME vs SHAP in Medical Imaging Diagnosis",
    venue: "Nature Machine Intelligence, 2023",
    authors: "A. Deshmukh et al.",
    desc: "Comprehensive comparison of post-hoc explanation methods for CNN-based chest X-ray diagnosis, demonstrating SHAP's superior fidelity.",
    pdf: "#"
  },
  {
    title: "Quantum-Inspired Algorithms for Approximate Nearest Neighbors",
    venue: "NeurIPS 2022",
    authors: "A. Deshmukh, M. Chen",
    desc: "QANN: Quantum-inspired sketching reduces ANN search time from O(n) to O(log n) with minimal accuracy loss.",
    pdf: "#"
  },
  {
    title: "AutoML for Distributed Systems Optimization",
    venue: "ICML 2021",
    authors: "A. Deshmukh et al.",
    desc: "AutoDist: Neural architecture search discovers optimal distributed training configurations, outperforming hand-tuned setups by 28%.",
    pdf: "#"
  },
  {
    title: "Secure Multi-Party Computation for Federated Analytics",
    venue: "IEEE S&P 2021",
    authors: "A. Deshmukh, R. Patel et al.",
    desc: "Privacy-preserving analytics across 50 organizations without trusted third party, achieving 10x speedup over MPC baselines.",
    pdf: "#"
  }
];

const Publications = () => {
  return (
    <div className="section min-h-screen pt-24">
      <div className="container">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
            Publications
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            35+ publications in top conferences and journals (h-index: 28, 2500+ citations)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {publications.map((pub, index) => (
            <div key={index} className="card group hover:shadow-3xl border-l-4 border-indigo-500 hover:border-purple-500 transition-all duration-300 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-indigo-400 font-mono text-sm font-bold px-3 py-1 bg-indigo-500/20 rounded-full group-hover:bg-purple-500/30 transition-colors">
                    {pub.venue.match(/\d{4}/)?.[0] || '2024'}
                  </span>
                  {pub.pdf !== '#' && (
                    <a href={pub.pdf} download className="text-emerald-400 hover:text-emerald-300 font-semibold text-sm group-hover:translate-x-1 transition-all flex items-center gap-1">
                      📥 PDF
                    </a>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-slate-100 mb-4 leading-tight group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {pub.title}
                </h3>
                <p className="text-slate-400 text-sm font-medium mb-3">{pub.authors}</p>
                <p className="text-slate-400 leading-relaxed line-clamp-3">{pub.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-slate-500 mb-8">Full list available on <a href="#" className="text-indigo-400 hover:text-indigo-300 font-semibold">Google Scholar</a></p>
          <a 
            href="https://scholar.google.com" 
            target="_blank"
            className="btn-primary text-xl px-16 py-6 shadow-2xl hover:shadow-3xl inline-flex items-center gap-3"
            rel="noopener noreferrer"
          >
            Google Scholar
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Publications;

