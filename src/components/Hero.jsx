import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1606733026768-bc07009fd7d8?crop=entropy&cs=srgb&fm=jpg&q=85)',
          filter: 'brightness(0.4)'
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

      {/* Content */}
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white leading-tight">
            Transform Your Events
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-xl">
            Elevate your special moments with our exquisite event decoration services. 
            From weddings to corporate events, we bring your vision to life.
          </p>
          <div className="flex gap-4">
            <Link to="/booking" className="btn-primary">
              Book Now
            </Link>
            <Link to="/gallery" className="btn-secondary">
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
