import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Featured from '../components/Featured';
import Footer from '../components/Footer';

function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black">
      <Navbar />
      <Hero />
      <Services />
      <Featured />
      <Footer />
    </main>
  );
}

export default Home;
