const About = () => {
  const education = [
    {
      year: '2015',
      degree: 'PhD in Computer Science',
      institution: 'MIT',
      field: 'Artificial Intelligence'
    },
    {
      year: '2011',
      degree: "Master's in Computer Science",
      institution: 'Stanford University',
      field: 'Distributed Systems'
    },
    {
      year: '2009',
      degree: 'B.Tech Computer Science',
      institution: 'IIT Bombay',
      field: 'Algorithms & Data Structures'
    }
  ];

  const experience = [
    {
      period: '2017 - Present',
      position: 'Professor',
      institution: 'University Tech',
      desc: 'Leading AI/ML research group, teaching graduate/undergrad courses'
    },
    {
      period: '2015 - 2017',
      position: 'Assistant Professor',
      institution: 'Stanford University',
      desc: 'Post-PhD academic position, 5 publications'
    },
    {
      period: '2011 - 2015',
      position: 'Research Scientist',
      institution: 'Google Research',
      desc: 'Distributed ML systems team'
    }
  ];

  return (
    <>
      <div className="section min-h-screen">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Bio */}
            <div className="text-center mb-24">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
                About Me
              </h1>
              <div className="card p-12 max-w-3xl mx-auto">
                <p className="text-xl text-slate-300 leading-relaxed text-lg">
                  Dr. Anjali Deshmukh is a leading researcher in Artificial Intelligence and Distributed Systems with over 35 publications 
                  in top-tier conferences and journals. Her work focuses on scalable machine learning systems and explainable AI.
                </p>
                <p className="text-slate-400 mt-6 text-lg leading-relaxed">
                  Passionate educator mentoring 50+ graduate students. Recipient of NSF CAREER Award 2020 and ACM Distinguished Member.
                </p>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="mb-24">
              <h2 className="text-4xl font-bold text-slate-100 mb-16 text-center">Education</h2>
              <div className="grid md:grid-cols-2 gap-12">
                {education.map((item, index) => (
                  <div key={index} className="card hover:scale-105 group relative pl-12 md:pl-20">
                    <div className="absolute left-4 md:left-8 top-8 w-px h-12 bg-gradient-to-b from-indigo-500 to-purple-500"></div>
                    <div className="absolute left-0 md:left-12 top-8 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 shadow-lg group-hover:scale-125 transition-transform"></div>
                    <div>
                      <span className="text-indigo-400 font-mono text-sm font-bold">{item.year}</span>
                      <h3 className="text-2xl font-bold text-slate-100 mt-2">{item.degree}</h3>
                      <p className="text-slate-400 font-semibold mt-1">{item.institution}</p>
                      <p className="text-slate-400 mt-3">{item.field}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-4xl font-bold text-slate-100 mb-16 text-center">Professional Experience</h2>
              <div className="space-y-8">
                {experience.map((job, index) => (
                  <div key={index} className="card group p-10 relative overflow-hidden hover:shadow-3xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all duration-500"></div>
                    <div className="relative z-10">
                      <span className="text-indigo-400 font-mono text-sm font-bold block mb-2">{job.period}</span>
                      <h3 className="text-2xl font-bold text-slate-100 mb-2">{job.position}</h3>
                      <p className="text-slate-300 font-semibold text-xl mb-4">{job.institution}</p>
                      <p className="text-slate-400 leading-relaxed">{job.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;

