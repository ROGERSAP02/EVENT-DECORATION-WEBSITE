import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Gallery() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black">
      <Navbar />
      <section className="py-20">
        <div className="container max-w-5xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">Gallery</h1>
          <p className="text-xl text-slate-400 text-center mb-12">
            Explore our stunning event decoration portfolio
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Gallery items will be displayed here */}
            <div className="aspect-square bg-slate-800 rounded-2xl border border-white/10 flex items-center justify-center">
              <p className="text-slate-400">Gallery Item</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default Gallery;
