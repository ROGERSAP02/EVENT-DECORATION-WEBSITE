import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="font-bold text-white">E</span>
            </div>
            <span className="hidden md:block font-bold text-lg">PRAJAPATI</span>
          </Link>

          <div className="flex items-center gap-8">
            <Link to="/gallery" className="text-slate-300 hover:text-white transition">
              Gallery
            </Link>
            <Link to="/booking" className="text-slate-300 hover:text-white transition">
              Book Now
            </Link>
            <Link to="/contact" className="text-slate-300 hover:text-white transition">
              Contact
            </Link>
            <Link to="/login" className="btn-primary text-sm">
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
