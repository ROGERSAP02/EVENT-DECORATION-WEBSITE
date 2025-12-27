import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="font-bold text-white">E</span>
              </div>
              <span className="font-bold text-lg">PRAJAPATI EVENTS</span>
            </div>
            <p className="text-slate-400">
              Creating unforgettable moments with elegant event decoration services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="/" className="text-slate-400 hover:text-white transition">Home</a>
              <a href="/gallery" className="text-slate-400 hover:text-white transition block">Gallery</a>
              <a href="/booking" className="text-slate-400 hover:text-white transition block">Book Now</a>
              <a href="/contact" className="text-slate-400 hover:text-white transition block">Contact</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-400 hover:text-white transition cursor-pointer">
                <Phone className="w-5 h-5" />
                <span>7404765808</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 hover:text-white transition cursor-pointer">
                <Mail className="w-5 h-5" />
                <span>contact@prajapatiévents.com</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="space-y-2">
              <a href="https://instagram.com/prajapati_events_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-pink-400 transition">
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </a>
              <a href="https://wa.me/917404765808" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-green-400 transition">
                <Phone className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © {currentYear} PRAJAPATI EVENTS. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-white text-sm transition">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
