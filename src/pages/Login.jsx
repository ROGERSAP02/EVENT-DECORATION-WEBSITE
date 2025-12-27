import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black">
      <Navbar />
      <section className="py-20 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="container max-w-md mx-auto px-6">
          <div className="glass rounded-2xl p-8 border border-white/10">
            <h1 className="text-3xl font-bold text-center mb-8">
              {isLogin ? 'Login' : 'Register'}
            </h1>
            <form className="space-y-4">
              <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400" />
              <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400" />
              <button type="submit" className="w-full btn-primary">
                {isLogin ? 'Login' : 'Register'}
              </button>
            </form>
            <p className="text-center text-slate-400 mt-4">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                {isLogin ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default Login;
