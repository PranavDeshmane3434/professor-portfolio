import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setStatus('Thank you! Your message has been sent. I&apos;ll respond within 48 hours.');
    setFormData({ name: '', email: '', message: '' });
    setIsLoading(false);
  };

  return (
    <div className="section min-h-screen pt-24 flex items-center">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
            Get In Touch
          </h1>
          <p className="text-xl text-slate-400">
            Interested in research collaboration, course projects, or just want to say hi?
          </p>
        </div>

        <div className="card p-12">
          {status && (
            <div className="mb-8 p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-center font-semibold">
              {status}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-slate-300 font-semibold mb-3">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all duration-300 text-lg"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-slate-300 font-semibold mb-3">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all duration-300 text-lg"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-slate-300 font-semibold mb-3">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all duration-300 resize-vertical text-lg"
                placeholder="Tell me about your project idea, research interests, or course questions..."
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary text-xl py-6 font-semibold shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-6 h-6 mr-3 inline" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-700 text-center">
            <p className="text-slate-500 text-sm">
              Or email directly: <a href="mailto:anjali.deshmukh@university.edu" className="text-indigo-400 hover:text-indigo-300 font-semibold">anjali.deshmukh@university.edu</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

