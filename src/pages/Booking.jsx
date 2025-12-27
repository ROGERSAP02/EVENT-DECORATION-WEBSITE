import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Booking() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black">
      <Navbar />
      <section className="py-20">
        <div className="container max-w-2xl mx-auto px-6">
          <h1 className="text-5xl font-bold text-center mb-4">Book Your Event</h1>
          <p className="text-xl text-slate-400 text-center mb-12">
            Reserve our decoration services for your special occasion
          </p>
          <div className="glass rounded-2xl p-8 border border-white/10">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Event Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400">
                  <option value="">Select event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="birthday">Birthday</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="party">Party</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Event Date</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400" />
              </div>
              <button type="submit" className="w-full btn-primary">
                Proceed to Booking
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default Booking;
