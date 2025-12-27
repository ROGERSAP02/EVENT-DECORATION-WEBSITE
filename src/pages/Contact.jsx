import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black">
      <Navbar />
      <section className="py-20">
        <div className="container max-w-2xl mx-auto px-6">
          <h1 className="text-5xl font-bold text-center mb-4">Get in Touch</h1>
          <p className="text-xl text-slate-400 text-center mb-12">
            Have questions? We'd love to hear from you
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4">Contact Info</h3>
              <div className="space-y-4">
                <p className="text-slate-300">
                  <strong>Phone:</strong> 7404765808
                </p>
                <p className="text-slate-300">
                  <strong>WhatsApp:</strong> 7404765808
                </p>
                <p className="text-slate-300">
                  <strong>Instagram:</strong> @prajapati_events_
                </p>
              </div>
            </div>
            <div className="glass rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4">Send a Message</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400" />
                <input type="email" placeholder="Your Email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400" />
                <textarea placeholder="Your Message" rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"></textarea>
                <button type="submit" className="w-full btn-primary">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default Contact;
