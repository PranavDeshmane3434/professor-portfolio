const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-700 shadow-2xl">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Dr. Anjali Deshmukh
          </div>
          
          <ul className="flex space-x-8 items-center">
            <li><a href="/" className="px-3 py-2 rounded-lg text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-300">Home</a></li>
            <li><a href="/about" className="px-3 py-2 rounded-lg text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-300">About</a></li>
            <li><a href="/research" className="px-3 py-2 rounded-lg text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-300">Research</a></li>
            <li><a href="/publications" className="px-3 py-2 rounded-lg text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-300">Publications</a></li>
            <li><a href="/teaching" className="px-3 py-2 rounded-lg text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-300">Teaching</a></li>
            <li><a href="/contact" className="px-3 py-2 rounded-lg text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-300">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

