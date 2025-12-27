import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black">
      <Navbar />
      <section className="py-20">
        <div className="container max-w-5xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-12">My Bookings</h1>
          <div className="glass rounded-2xl p-8 border border-white/10">
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <div>
                  <p className="font-semibold">Wedding Decoration</p>
                  <p className="text-sm text-slate-400">2024-12-31</p>
                </div>
                <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm">Confirmed</span>
              </div>
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <div>
                  <p className="font-semibold">Birthday Party</p>
                  <p className="text-sm text-slate-400">2025-01-15</p>
                </div>
                <span className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default Dashboard;
